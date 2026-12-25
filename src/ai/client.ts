import Anthropic from '@anthropic-ai/sdk';
import { useSyncExternalStore } from 'react';

/** Rozmowa działa przez konto Claude (strona otwarta w claude.ai) albo przez własny klucz API. */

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

export const AI_MODELS = [
  { id: 'claude-opus-5-6', label: 'Claude Opus, dokładniejszy' },
  { id: 'claude-sonnet-5-6', label: 'Claude Sonnet, o połowę tańszy' },
] as const;
export type AiModel = (typeof AI_MODELS)[number]['id'];

const KEY = 'arkana_ai_key';
const MODEL = 'arkana_ai_model';

function read(name: string): string {
  try {
    return localStorage.getItem(name) ?? '';
  } catch {
    return '';
  }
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

export function chooseModel(next: AiModel) {
  model = next;
  try {
    localStorage.setItem(MODEL, next);
  } catch {
    // Bez pamięci przeglądarki wybór działa do zamknięcia strony.
  }
}

// Klucz należy do osoby, która używa aplikacji, i nie opuszcza jej urządzenia inaczej niż do Anthropic.
const createClient = (key: string) => new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });

/** Sprawdza klucz bezpłatnym zapytaniem i zapamiętuje go na urządzeniu. */
export async function connectKey(key: string) {
  await createClient(key).models.retrieve(model);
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

export class AiRefusal extends Error {}

export async function askAi({ system, messages, onText, signal }: AskOptions): Promise<SampleResult> {
  if (sample) {
    // Konto Claude nie ma osobnych instrukcji, więc otwierają pierwszą wiadomość.
    const [first, ...rest] = messages;
    const input = [{ ...first, content: `${system}\n\n${first.content}` }, ...rest];
    return sample(input, {
      // Przed pierwszym słowem strona dostaje napis „Thinking...”.
      onText: ({ text }) => text !== 'Thinking...' && onText(text),
      signal,
      cache: false,
    });
  }

  let text = '';
  const stream = createClient(apiKey).beta.messages.stream(
    {
      model,
      max_tokens: 16000,
      output_config: { effort: 'medium' },
      cache_control: { type: 'ephemeral' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system,
      messages,
    },
    { signal }
  );
  stream.on('text', (delta) => {
    text += delta;
    onText(text);
  });
  const message = await stream.finalMessage();
  if (message.stop_reason === 'refusal') throw new AiRefusal();
  return {
    text,
    truncated:
      message.stop_reason === 'max_tokens' ||
      message.stop_reason === 'model_context_window_exceeded',
  };
}

export function describeAiError(error: unknown): string {
  if (error instanceof AiRefusal) {
    return 'Claude nie odpowie na to pytanie. Spróbuj ująć je inaczej.';
  }
  if (error instanceof Anthropic.AuthenticationError) {
    return 'Klucz API jest nieprawidłowy lub wyłączony. Sprawdź go w ustawieniach AI.';
  }
  if (error instanceof Anthropic.PermissionDeniedError || error instanceof Anthropic.NotFoundError) {
    return 'Ten klucz nie ma dostępu do wybranego modelu. Zmień model albo klucz w ustawieniach AI.';
  }
  if (error instanceof Anthropic.RateLimitError) {
    return 'Za dużo zapytań naraz. Odczekaj minutę i spróbuj ponownie.';
  }
  if (error instanceof Anthropic.APIConnectionError) {
    return 'Brak połączenia z Claude. Sprawdź internet i spróbuj ponownie.';
  }
  if (error instanceof Anthropic.BadRequestError) {
    return 'Claude odrzucił zapytanie. Sprawdź, czy na koncie API są środki, i spróbuj ponownie.';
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
