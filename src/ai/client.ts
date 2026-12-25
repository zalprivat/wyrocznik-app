import { useSyncExternalStore } from 'react';

/**
 * Rozmowa działa przez Gemini z własnym kluczem API. Strona otwarta w claude.ai nie może łączyć się
 * z innymi serwerami, więc tam odpowiada Claude przez konto osoby, która ją ogląda.
 */

interface SampleResult {
  text: string;
  truncated?: boolean;
  /** Model zapasowy, jeśli wybrany nie odpowiedział. */
  model?: string;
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
let apiKey = host?.use ? '' : read(KEY).replace(/[^\w.-]/g, '');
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
  lastWorking = null;
  try {
    localStorage.setItem(MODEL, next);
  } catch {
    // Bez pamięci przeglądarki wybór działa do zamknięcia strony.
  }
}

const AUTO = 'arkana_ai_auto';
/** Zgoda na podsumowanie bez pytania, gdy wszystkie karty są odkryte. Domyślnie wyłączona. */
export const isAutoSummary = () => read(AUTO) === '1';
export function setAutoSummary(on: boolean) {
  try {
    if (on) localStorage.setItem(AUTO, '1');
    else localStorage.removeItem(AUTO);
  } catch {
    // Bez pamięci przeglądarki podsumowanie tworzy się tylko przyciskiem.
  }
}

/* ---------- Zapytania do Gemini ---------- */

class GeminiError extends Error {
  readonly status: number;
  readonly reason: string;

  constructor(status: number, reason: string) {
    super(`${status} ${reason}`.trim());
    this.status = status;
    this.reason = reason;
  }
}

interface ErrorBody {
  code?: number;
  status?: string;
  details?: Array<{ reason?: string }>;
}

function toGeminiError(error: ErrorBody | undefined, status: number): GeminiError {
  const reason = error?.details?.find((detail) => detail.reason)?.reason ?? error?.status ?? '';
  return new GeminiError(error?.code ?? status, reason);
}

async function callGemini(path: string, key: string, init: RequestInit = {}): Promise<Response> {
  const response = await fetch(`${API}/${path}`, {
    ...init,
    // Klucz w nagłówku, a nie w adresie, nie trafia do historii ani dzienników.
    headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
  });
  if (response.ok) return response;
  const { error } = (await response.json().catch(() => ({}))) as { error?: ErrorBody };
  throw toGeminiError(error, response.status);
}

/* ---------- Modele zapasowe ---------- */

type Family = 'pro' | 'flash' | 'flash-lite';
const STABLE_NAME = /^gemini-(\d+(?:\.\d+)?)-(pro|flash|flash-lite)$/;
const familyOf = (id: AiModel) => id.replace(/^gemini-|-latest$/g, '') as Family;

/** Modele dostępne dla klucza; lista zmienia się rzadko, więc wystarcza jedno pobranie. */
let modelList: Promise<string[]> | null = null;

async function loadModels(key: string): Promise<string[]> {
  const response = await callGemini('models?pageSize=1000', key);
  const { models = [] } = (await response.json()) as {
    models?: Array<{ name: string; supportedGenerationMethods?: string[] }>;
  };
  return models
    .filter((item) => item.supportedGenerationMethods?.includes('generateContent') ?? true)
    .map((item) => item.name.replace('models/', ''));
}

function getModels(): Promise<string[]> {
  modelList ??= loadModels(apiKey).catch(() => {
    modelList = null;
    return [];
  });
  return modelList;
}

const MAX_MODELS = 6;

/** Wybrany model, a po nim stałe wersje i lżejsze modele, gdy ten akurat nie odpowiada. */
async function modelsToTry(): Promise<string[]> {
  const stable = (await getModels())
    .flatMap((name) => {
      const found = STABLE_NAME.exec(name);
      return found ? [{ name, version: Number(found[1]), family: found[2] as Family }] : [];
    })
    .sort((a, b) => b.version - a.version);
  const newest = (family: Family) =>
    stable.filter((item) => item.family === family).slice(0, 2).map((item) => item.name);
  return [
    ...new Set([
      model,
      ...newest(familyOf(model)),
      'gemini-flash-latest',
      ...newest('flash'),
      'gemini-flash-lite-latest',
      ...newest('flash-lite'),
    ]),
  ].slice(0, MAX_MODELS);
}

/** Model zapasowy, który ostatnio odpowiedział, idzie przez jakiś czas pierwszy. */
let lastWorking: { name: string; until: number } | null = null;
const KEEP_WORKING_MS = 10 * 60_000;

/** Usuwa odstępy i niewidoczne znaki doklejone przy kopiowaniu; nagłówek by ich nie przyjął. */
const cleanKey = (key: string) => key.replace(/[^\w.-]/g, '');

/** Sprawdza klucz bezpłatnym zapytaniem i zapamiętuje go na urządzeniu. */
export async function connectKey(input: string) {
  const key = cleanKey(input);
  const models = await loadModels(key);
  apiKey = key;
  modelList = Promise.resolve(models);
  lastWorking = null;
  try {
    localStorage.setItem(KEY, key);
  } catch {
    // Klucz działa wtedy do zamknięcia strony.
  }
  setStatus('key');
}

export function forgetKey() {
  apiKey = '';
  modelList = null;
  lastWorking = null;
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
  /** Wybrany model nie odpowiada i zapytanie idzie do następnego. */
  onSwitch?: () => void;
  signal: AbortSignal;
}

class AiRefusal extends Error {}
/** Serwer przyjął zapytanie, ale odpowiedź nie dotarła w całości. */
class BrokenAnswer extends Error {}

interface GeminiChunk {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string; thought?: boolean }> };
    finishReason?: string;
  }>;
  promptFeedback?: { blockReason?: string };
  error?: ErrorBody;
}

/** Najdłuższa cisza ze strony serwera; dłuższa oznacza, że odpowiedź już nie przyjdzie. */
const SILENCE_MS = 90_000;

/** Przerywa zapytanie po zbyt długiej ciszy; `touch` liczy ją od nowa. */
function withSilenceLimit(signal: AbortSignal) {
  const controller = new AbortController();
  const stop = () => controller.abort(signal.reason);
  let timer = 0;
  const touch = () => {
    clearTimeout(timer);
    timer = window.setTimeout(
      () => controller.abort(new GeminiError(504, 'TIMEOUT')),
      SILENCE_MS
    );
  };
  if (signal.aborted) stop();
  signal.addEventListener('abort', stop);
  touch();
  return {
    signal: controller.signal,
    touch,
    done: () => {
      clearTimeout(timer);
      signal.removeEventListener('abort', stop);
    },
  };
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

const REFUSALS = ['SAFETY', 'RECITATION', 'BLOCKLIST', 'PROHIBITED_CONTENT', 'SPII'];

/** Jedno zapytanie do jednego modelu: strumieniem albo w całości. */
async function askModel(
  name: string,
  body: string,
  stream: boolean,
  outerSignal: AbortSignal,
  onText: (text: string) => void
): Promise<SampleResult> {
  const { signal, touch, done } = withSilenceLimit(outerSignal);
  let text = '';
  let finish = '';
  function take({ candidates, promptFeedback, error }: GeminiChunk) {
    // Po rozpoczęciu strumienia błąd przychodzi jako zwykłe zdarzenie, z kodem 200.
    if (error) throw toGeminiError(error, 500);
    if (promptFeedback?.blockReason) throw new AiRefusal();
    const candidate = candidates?.[0];
    const added = (candidate?.content?.parts ?? [])
      .map((part) => (part.thought ? '' : (part.text ?? '')))
      .join('');
    finish = candidate?.finishReason ?? finish;
    if (!added) return;
    text += added;
    onText(text);
  }
  try {
    const method = stream ? 'streamGenerateContent?alt=sse' : 'generateContent';
    const response = await callGemini(`models/${name}:${method}`, apiKey, {
      method: 'POST',
      signal,
      body,
    });
    if (stream) {
      for await (const chunk of readEvents(response.body!)) {
        touch();
        take(chunk);
      }
    } else {
      take((await response.json()) as GeminiChunk);
    }
  } catch (reason) {
    if (reason instanceof SyntaxError) throw new BrokenAnswer('INVALID_RESPONSE');
    // Po upływie czasu `reason` jest błędem przekazanym do abort().
    throw reason;
  } finally {
    done();
  }
  if (REFUSALS.includes(finish)) throw new AiRefusal();
  if (!finish) throw new BrokenAnswer('STREAM_ENDED_EARLY');
  if (!text.trim()) throw new BrokenAnswer(`EMPTY_ANSWER ${finish}`);
  return { text, truncated: finish !== 'STOP' };
}

/** Kolejne modele zawiodły; pierwszy błąd dotyczy modelu wybranego przez osobę. */
class GeminiFailure extends Error {
  readonly attempts: Array<{ name: string; error: unknown }>;

  constructor(attempts: GeminiFailure['attempts']) {
    super('Gemini');
    this.attempts = attempts;
  }
}

const isKeyProblem = (error: unknown) =>
  error instanceof GeminiError &&
  (error.status === 401 ||
    ['API_KEY_INVALID', 'API_KEY_EXPIRED', 'FAILED_PRECONDITION'].includes(error.reason));

async function askGemini({ system, messages, onText, onSwitch, signal }: AskOptions): Promise<SampleResult> {
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: messages.map(({ role, content }) => ({
      role: role === 'assistant' ? 'model' : 'user',
      parts: [{ text: content }],
    })),
    // Limit obejmuje też namysł modelu, dlatego jest dużo większy niż sama odpowiedź.
    generationConfig: { maxOutputTokens: 16384 },
  });
  const attempts: GeminiFailure['attempts'] = [];
  const recent = lastWorking && lastWorking.until > Date.now() ? lastWorking.name : null;
  // Lista zapasowa powstaje dopiero po pierwszym błędzie, żeby nie opóźniać zwykłej odpowiedzi.
  let queue: string[] | null = null;
  let name: string | undefined = recent ?? model;

  while (name) {
    const current: string = name;
    for (const stream of [true, false]) {
      try {
        const result = await askModel(current, body, stream, signal, onText);
        lastWorking =
          current === model ? null : { name: current, until: Date.now() + KEEP_WORKING_MS };
        return { ...result, ...(current !== model && { model: current }) };
      } catch (error) {
        if (signal.aborted || error instanceof AiRefusal) throw error;
        attempts.push({ name: current, error });
        if (isKeyProblem(error)) throw new GeminiFailure(attempts);
        // Zerwany strumień może być winą sieci lub programu ochronnego, więc druga próba idzie bez niego.
        if (error instanceof GeminiError) break;
        if (!stream && error instanceof TypeError) throw new GeminiFailure(attempts);
      }
    }
    onText('');
    onSwitch?.();
    queue ??= (await modelsToTry()).filter((item) => item !== current);
    if (signal.aborted) throw signal.reason;
    name = queue.shift();
  }
  throw new GeminiFailure(attempts);
}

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

/* ---------- Test połączenia ---------- */

export interface ConnectionStep {
  label: string;
  ok: boolean;
  text: string;
}

/** Sprawdza po kolei klucz i modele, aż któryś odpowie. */
export async function testConnection(onStep: (step: ConnectionStep) => void) {
  modelList = null;
  try {
    const models = await loadModels(apiKey);
    modelList = Promise.resolve(models);
    onStep({ label: 'Internet i klucz', ok: true, text: `działają, dostępne modele: ${models.length}` });
  } catch (error) {
    onStep({ label: 'Internet i klucz', ok: false, text: errorCode(error) });
    return;
  }
  const body = JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'Odpowiedz słowem: tak' }] }] });
  for (const name of await modelsToTry()) {
    const started = performance.now();
    try {
      await askModel(name, body, true, new AbortController().signal, () => {});
      const seconds = ((performance.now() - started) / 1000).toFixed(1).replace('.', ',');
      onStep({ label: name, ok: true, text: `odpowiada, ${seconds} s` });
      lastWorking = name === model ? null : { name, until: Date.now() + KEEP_WORKING_MS };
      return;
    } catch (error) {
      onStep({ label: name, ok: false, text: errorCode(error) });
      if (isKeyProblem(error)) return;
    }
  }
}

/* ---------- Opisy błędów ---------- */

function errorCode(error: unknown): string {
  if (error instanceof GeminiError) return error.message;
  if (error instanceof TypeError) return `brak odpowiedzi z sieci (${error.message})`;
  return error instanceof Error ? error.message : String(error);
}

/** Kody kolejnych prób, do pokazania pod komunikatem. */
export function aiErrorDetails(error: unknown): string[] {
  if (error instanceof GeminiFailure) {
    return error.attempts.map((attempt) => `${attempt.name}: ${errorCode(attempt.error)}`);
  }
  return error instanceof GeminiError || error instanceof TypeError ? [errorCode(error)] : [];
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
  if (status >= 500) {
    return 'Serwery Gemini są teraz przeciążone. To kłopot po stronie Google, a nie Twojego internetu. Spróbuj ponownie za kilka minut.';
  }
  return 'Gemini odrzucił zapytanie. Spróbuj ująć je inaczej lub zmień model w ustawieniach AI.';
}

export function describeAiError(error: unknown): string {
  if (error instanceof AiRefusal) {
    return 'AI nie odpowie na to pytanie. Spróbuj ująć je inaczej.';
  }
  if (error instanceof GeminiFailure) {
    const errors = error.attempts.map((attempt) => attempt.error);
    // Kłopot z kluczem lub siecią kończy próby, więc jest ostatni. Poza tym liczy się wybrany model.
    const last = errors[errors.length - 1];
    return describeAiError(isKeyProblem(last) || last instanceof TypeError ? last : errors[0]);
  }
  if (error instanceof GeminiError) return describeGeminiError(error);
  if (error instanceof BrokenAnswer) {
    return 'Odpowiedź Gemini urwała się w połowie. Spróbuj ponownie.';
  }
  // Przeglądarka zgłasza tak brak sieci i zablokowane połączenie.
  if (error instanceof TypeError) {
    return navigator.onLine
      ? 'Nie udało się połączyć z serwerem Google. Coś blokuje adres generativelanguage.googleapis.com, na przykład program antywirusowy, blokada reklam, VPN albo sieć w pracy.'
      : 'Brak internetu. Sprawdź połączenie i spróbuj ponownie.';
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
