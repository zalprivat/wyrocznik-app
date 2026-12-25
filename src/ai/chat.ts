import { useEffect, useMemo, useRef, useState } from 'react';
import { aiErrorDetails, askAi, describeAiError, useAiStatus, type AiMessage } from './client';
import { AI_RULES } from './rules';

export interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
  /** Pełne polecenie, gdy na ekranie widać tylko jego krótką nazwę. */
  prompt?: string;
}

export interface SavedChat {
  /** Skrót treści, której dotyczy rozmowa; po zmianie kart nie pasuje i zaczyna się nowa. */
  key: string;
  turns: ChatTurn[];
}

export interface AiQuestion {
  label: string;
  prompt?: string;
}

function hash(text: string): string {
  let value = 5381;
  for (let i = 0; i < text.length; i += 1) value = ((value * 33) ^ text.charCodeAt(i)) >>> 0;
  return value.toString(36);
}

export function parseChat(raw: unknown): SavedChat | undefined {
  const chat = raw as SavedChat | undefined;
  if (typeof chat?.key !== 'string' || !Array.isArray(chat.turns)) return undefined;
  const turns = chat.turns.filter(
    (turn) => (turn?.role === 'user' || turn?.role === 'assistant') && typeof turn.text === 'string'
  );
  return turns.length > 0 ? { key: chat.key, turns } : undefined;
}

/** Rozmowy bez własnego miejsca zapisu; zostają do zamknięcia aplikacji. */
const sessionChats = new Map<string, SavedChat>();

/** Tyle wcześniejszych wypowiedzi pamięta rozmowa, która przy każdym pytaniu dostaje nową wiedzę. */
const LIVE_MEMORY = 12;

interface AiChatOptions {
  /** Wiedza z aplikacji, na której opiera się odpowiedź. */
  context: string;
  /** Wiedza zbierana dopiero w chwili pytania; zastępuje `context`, a rozmowa trwa mimo zmiany stron. */
  live?: (question: string, earlier: ChatTurn[]) => string;
  system?: string;
  /** Osobny wątek o tej samej treści, na przykład podsumowanie obok rozmowy. */
  thread?: string;
  /** Rozmowa przechowywana poza panelem; bez niej znika po zamknięciu aplikacji. */
  saved?: { chat: SavedChat | undefined; onChange: (chat: SavedChat | undefined) => void };
}

export function useAiChat({
  context,
  live,
  system = AI_RULES,
  thread = 'rozmowa',
  saved,
}: AiChatOptions) {
  const status = useAiStatus();
  const key = useMemo(() => hash(context), [context]);
  const sessionKey = `${thread}-${key}`;
  const [ownChat, setOwnChat] = useState(() => sessionChats.get(sessionKey));
  const chat = saved ? saved.chat : ownChat;
  const setChat = saved
    ? saved.onChange
    : (next: SavedChat | undefined) => {
        if (next) sessionChats.set(sessionKey, next);
        else sessionChats.delete(sessionKey);
        setOwnChat(next);
      };

  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState<{
    question: ChatTurn;
    answer: string;
    /** Wybrany model zawiódł i odpowiada inny. */
    switched?: boolean;
  } | null>(null);
  const [error, setError] = useState<{
    text: string;
    details: string[];
    question: AiQuestion;
  } | null>(null);
  /** Model zapasowy, który odpowiedział zamiast wybranego. */
  const [substitute, setSubstitute] = useState('');
  const [truncated, setTruncated] = useState(false);
  const running = useRef<AbortController | null>(null);

  useEffect(() => () => running.current?.abort(), []);

  const turns = chat?.turns ?? [];
  const isOutdated = chat !== undefined && chat.key !== key;
  const isReady = status === 'account' || status === 'key';

  /** `fresh` zaczyna od nowa, bez wcześniejszych pytań. */
  async function ask({ label, prompt }: AiQuestion, fresh = false) {
    if (running.current) return;
    if (!isReady) {
      setDraft(label);
      return;
    }
    const controller = new AbortController();
    running.current = controller;
    const question: ChatTurn = { role: 'user', text: label, ...(prompt && { prompt }) };
    const earlier = isOutdated || fresh ? [] : turns;
    let answer = '';
    let switched = false;
    setPending({ question, answer });
    setError(null);
    setTruncated(false);
    setSubstitute('');

    const remembered = live ? earlier.slice(-LIVE_MEMORY) : earlier;
    const withKnowledge = live ? remembered.length : 0;
    const knowledge = live ? live(label, earlier) : context;
    const messages: AiMessage[] = [...remembered, question].map((turn, i) => {
      const text = turn.prompt ?? turn.text;
      return {
        role: turn.role,
        content: i === withKnowledge ? `<wiedza>\n${knowledge}\n</wiedza>\n\n<polecenie>\n${text}\n</polecenie>` : text,
      };
    });
    const keep = () =>
      setChat({ key, turns: [...earlier, question, { role: 'assistant', text: answer }] });

    try {
      const result = await askAi({
        system,
        messages,
        signal: controller.signal,
        onText: (text) => {
          if (controller.signal.aborted) return;
          answer = text;
          setPending({ question, answer, switched });
        },
        onSwitch: () => {
          switched = true;
          setPending({ question, answer: '', switched });
        },
      });
      answer = result.text.trim();
      if (controller.signal.aborted) return;
      if (!answer) throw new Error('empty answer');
      keep();
      setTruncated(result.truncated === true);
      setSubstitute(result.model ?? '');
    } catch (reason) {
      // Zatrzymana odpowiedź zostaje w takiej postaci, w jakiej zdążyła przyjść.
      if (controller.signal.aborted) {
        if (controller.signal.reason === 'stop' && answer.trim()) keep();
      } else {
        setError({
          text: describeAiError(reason),
          details: aiErrorDetails(reason),
          question: { label, prompt },
        });
      }
    } finally {
      running.current = null;
      setPending(null);
    }
  }

  return {
    status,
    turns,
    pending,
    isReady,
    error,
    truncated,
    substitute,
    isOutdated,
    draft,
    setDraft,
    ask,
    stop: () => running.current?.abort('stop'),
    /** Zaczyna rozmowę od treści innego wątku, na przykład podsumowania. */
    continueFrom: (other: ChatTurn[]) => {
      if (other.length > 0 && (turns.length === 0 || isOutdated)) setChat({ key, turns: other });
    },
    /** Dopisuje na końcu odpowiedź, która powstała poza rozmową. */
    add: (more: ChatTurn[]) => setChat({ key, turns: [...(isOutdated ? [] : turns), ...more] }),
    clear: () => {
      setChat(undefined);
      setError(null);
      setTruncated(false);
    },
  };
}

export type AiChat = ReturnType<typeof useAiChat>;
