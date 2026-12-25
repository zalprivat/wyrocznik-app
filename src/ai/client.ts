import { useSyncExternalStore } from 'react';

/**
 * Rozmowa działa przez Gemini z własnym kluczem API. Strona otwarta w claude.ai nie może łączyć się
 * z innymi serwerami, więc tam odpowiada Claude przez konto osoby, która ją ogląda.
 */

interface SampleResult {
  text: string;
  truncated?: boolean;
}
type Sample = (
  input: Array<{ role: 'user' | 'assistant'; content: string }>,
  options: { onText: (part: { text: string }) => void; signal: AbortSignal; cache: boolean }
) => Promise<SampleResult>;

const host = (window as { claude?: { use?: (name: string) => Promise<unknown> } }).claude;

export type AiStatus =
  /** Trwa sprawdzanie, czy strona może użyć konta Claude. */
  | 'checking'
  | 'account'
  | 'key'
  /** Potrzebny klucz API. */
  | 'setup'
  | 'unavailable';

/** Nazwy „latest” wskazują zawsze najnowszą wersję danego modelu. */
export const AI_MODELS = [
  { id: 'gemini-flash-latest', label: 'Gemini Flash, szybki' },
  { id: 'gemini-pro-latest', label: 'Gemini Pro, dokładniejszy i droższy' },
  { id: 'gemini-flash-lite-latest', label: 'Gemini Flash-Lite, najtańszy' },
] as const;
export type AiModel = (typeof AI_MODELS)[number]['id'];

const KEY = 'arkana_gemini_key';
const MODEL = 'arkana_gemini_model';
const API = 'https://generativelanguage.googleapis.com/v1beta';

function read(name: string): string {
  try {
    return localStorage.getItem(name) ?? '';
  } catch {
    return '';
  }
}

// Klucz Claude z wcześniejszej wersji nie jest już potrzebny, więc nie powinien zostawać na urządzeniu.
try {
  localStorage.removeItem('arkana_ai_key');
  localStorage.removeItem('arkana_ai_model');
} catch {
  // ignore storage errors
}

let sample: Sample | null = null;
let apiKey = host?.use ? '' : read(KEY);
let model: AiModel = AI_MODELS.find(({ id }) => id === read(MODEL))?.id ?? AI_MODELS[0].id;
let status: AiStatus = host?.use ? 'checking' : apiKey ? 'key' : 'setup';

const listeners = new Set<() => void>();
function setStatus(next: AiStatus) {
  status = next;
  listeners.forEach((listener) => listener());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

if (host?.use) {
  host.use('sample').then(
    (found) => {
      sample = found as Sample | null;
      setStatus(sample ? 'account' : 'unavailable');
    },
    () => setStatus('unavailable')
  );
}

export const useAiStatus = () => useSyncExternalStore(subscribe, () => status);
export const currentModel = () => model;
export const aiName = (value: AiStatus) => (value === 'account' ? 'Claude' : 'Gemini');

export function chooseModel(next: AiModel) {
  model = next;
  try {
    localStorage.setItem(MODEL, next);
  } catch {
    // Bez pamięci przeglądarki wybór działa do zamknięcia strony.
  }
}

class GeminiError extends Error {
  readonly status: number;
  readonly reason: string;

  constructor(status: number, reason: string) {
    super(`Gemini: ${status} ${reason}`);
    this.status = status;
    this.reason = reason;
  }
}

async function callGemini(path: string, key: string, init: RequestInit = {}): Promise<Response> {
  const response = await fetch(`${API}/${path}`, {
    ...init,
    // Klucz w nagłówku, a nie w adresie, nie trafia do historii ani dzienników.
    headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
  });
  if (response.ok) return response;
  const { error } = (await response.json().catch(() => ({}))) as {
    error?: { status?: string; details?: Array<{ reason?: string }> };
  };
  const reason = error?.details?.find((detail) => detail.reason)?.reason ?? error?.status ?? '';
  throw new GeminiError(response.status, reason);
}

/** Sprawdza klucz bezpłatnym zapytaniem i zapamiętuje go na urządzeniu. */
export async function connectKey(key: string) {
  await callGemini('models?pageSize=1', key);
  apiKey = key;
  try {
    localStorage.setItem(KEY, key);
  } catch {
    // Klucz działa wtedy do zamknięcia strony.
  }
  setStatus('key');
}

export function forgetKey() {
  apiKey = '';
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore storage errors
  }
  setStatus('setup');
}

export interface AiMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface AskOptions {
  system: string;
  messages: AiMessage[];
  /** Dostaje za każdym razem całą dotychczasową odpowiedź. */
  onText: (text: string) => void;
  signal: AbortSignal;
}

class AiRefusal extends Error {}

interface GeminiChunk {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string; thought?: boolean }> };
    finishReason?: string;
  }>;
  promptFeedback?: { blockReason?: string };
}

/** Kolejne zdarzenia „data: …” ze strumienia odpowiedzi. */
async function* readEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<GeminiChunk> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let rest = '';
  for (;;) {
    const { done, value } = await reader.read();
    rest += done ? decoder.decode() : decoder.decode(value, { stream: true });
    const rows = rest.split(/\r?\n/);
    rest = done ? '' : rows.pop()!;
    for (const row of rows) {
      if (row.startsWith('data:')) yield JSON.parse(row.slice(5)) as GeminiChunk;
    }
    if (done) return;
  }
}

async function askGemini({ system, messages, onText, signal }: AskOptions): Promise<SampleResult> {
  const response = await callGemini(`models/${model}:streamGenerateContent?alt=sse`, apiKey, {
    method: 'POST',
    signal,
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map(({ role, content }) => ({
        role: role === 'assistant' ? 'model' : 'user',
        parts: [{ text: content }],
      })),
      // Limit obejmuje też namysł modelu, dlatego jest dużo większy niż sama odpowiedź.
      generationConfig: { maxOutputTokens: 16384 },
    }),
  });

  let text = '';
  let finish = '';
  for await (const { candidates, promptFeedback } of readEvents(response.body!)) {
    if (promptFeedback?.blockReason) throw new AiRefusal();
    const candidate = candidates?.[0];
    const added = (candidate?.content?.parts ?? [])
      .map((part) => (part.thought ? '' : (part.text ?? '')))
      .join('');
    if (added) {
      text += added;
      onText(text);
    }
    finish = candidate?.finishReason ?? finish;
  }
  if (REFUSALS.includes(finish)) throw new AiRefusal();
  // Bez powodu zakończenia strumień urwał się w połowie.
  if (!finish) throw new TypeError('stream ended early');
  return { text, truncated: finish !== 'STOP' };
}

const REFUSALS = ['SAFETY', 'RECITATION', 'BLOCKLIST', 'PROHIBITED_CONTENT', 'SPII'];

export async function askAi(options: AskOptions): Promise<SampleResult> {
  if (!sample) return askGemini(options);
  // Konto Claude nie ma osobnych instrukcji, więc otwierają pierwszą wiadomość.
  const { system, messages, onText, signal } = options;
  const [first, ...rest] = messages;
  return sample([{ ...first, content: `${system}\n\n${first.content}` }, ...rest], {
    // Przed pierwszym słowem strona dostaje napis „Thinking...”.
    onText: ({ text }) => text !== 'Thinking...' && onText(text),
    signal,
    cache: false,
  });
}

function describeGeminiError({ status, reason }: GeminiError): string {
  if (reason === 'API_KEY_INVALID' || reason === 'API_KEY_EXPIRED' || status === 401) {
    return 'Klucz API jest nieprawidłowy lub wygasł. Sprawdź go w Google AI Studio.';
  }
  if (reason === 'FAILED_PRECONDITION') {
    return 'Bezpłatny plan nie działa dla tego klucza lub kraju. Włącz płatności w Google AI Studio.';
  }
  if (status === 403 || status === 404) {
    return 'Ten klucz nie ma dostępu do wybranego modelu. Zmień model albo klucz w ustawieniach AI.';
  }
  if (status === 429) {
    return 'Limit zapytań Gemini jest wyczerpany. Odczekaj minutę, a jeśli to nie pomoże, zmień model w ustawieniach AI albo spróbuj jutro.';
  }
  if (status >= 500) return 'Serwer Gemini jest przeciążony. Spróbuj ponownie za chwilę.';
  return 'Gemini odrzucił zapytanie. Spróbuj ująć je inaczej lub zmień model w ustawieniach AI.';
}

export function describeAiError(error: unknown): string {
  if (error instanceof AiRefusal) {
    return 'AI nie odpowie na to pytanie. Spróbuj ująć je inaczej.';
  }
  if (error instanceof GeminiError) return describeGeminiError(error);
  // Przeglądarka zgłasza tak brak sieci i zerwane połączenie.
  if (error instanceof TypeError) {
    return 'Brak połączenia z AI. Sprawdź internet i spróbuj ponownie.';
  }
  switch ((error as { code?: string } | null)?.code) {
    case 'not_granted':
      return 'Ta strona nie ma zgody na użycie Twojego konta Claude. Odśwież ją i wybierz zgodę.';
    case 'rate_limited':
      return 'Limit konta Claude jest chwilowo wyczerpany. Spróbuj później.';
    default:
      return 'Nie udało się uzyskać odpowiedzi. Spróbuj ponownie za chwilę.';
  }
}
