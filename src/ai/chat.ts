import { useEffect, useRef, useState } from 'react';
import { askAi, describeAiError, useAiStatus, type AiMessage } from './client';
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

interface AiChatOptions {
  /** Wiedza z aplikacji, na której opiera się odpowiedź. */
  context: string;
  /** Rozmowa przechowywana poza panelem; bez niej znika po wyjściu ze strony. */
  saved?: { chat: SavedChat | undefined; onChange: (chat: SavedChat | undefined) => void };
}

export function useAiChat({ context, saved }: AiChatOptions) {
  const status = useAiStatus();
  const [ownChat, setOwnChat] = useState<SavedChat>();
  const chat = saved ? saved.chat : ownChat;
  const setChat = saved ? saved.onChange : setOwnChat;

  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState<{ question: ChatTurn; answer: string } | null>(null);
  const [error, setError] = useState<{ text: string; question: AiQuestion } | null>(null);
  const [truncated, setTruncated] = useState(false);
  const running = useRef<AbortController | null>(null);

  useEffect(() => () => running.current?.abort(), []);

  const key = hash(context);
  const turns = chat?.turns ?? [];
  const isOutdated = chat !== undefined && chat.key !== key;
  const isReady = status === 'account' || status === 'key';

  async function ask({ label, prompt }: AiQuestion) {
    if (running.current) return;
    if (!isReady) {
      setDraft(label);
      return;
    }
    const controller = new AbortController();
    running.current = controller;
    const question: ChatTurn = { role: 'user', text: label, ...(prompt && { prompt }) };
    const earlier = isOutdated ? [] : turns;
    let answer = '';
    setPending({ question, answer });
    setError(null);
    setTruncated(false);

    const messages: AiMessage[] = [...earlier, question].map((turn, i) => {
      const text = turn.prompt ?? turn.text;
      return {
        role: turn.role,
        content: i === 0 ? `<wiedza>\n${context}\n</wiedza>\n\n<polecenie>\n${text}\n</polecenie>` : text,
      };
    });
    const keep = () =>
      setChat({ key, turns: [...earlier, question, { role: 'assistant', text: answer }] });

    try {
      const result = await askAi({
        system: AI_RULES,
        messages,
        signal: controller.signal,
        onText: (text) => {
          if (controller.signal.aborted) return;
          answer = text;
          setPending({ question, answer });
        },
      });
      answer = result.text.trim();
      if (controller.signal.aborted) return;
      if (!answer) throw new Error('empty answer');
      keep();
      setTruncated(result.truncated === true);
    } catch (reason) {
      // Zatrzymana odpowiedź zostaje w takiej postaci, w jakiej zdążyła przyjść.
      if (controller.signal.aborted) {
        if (controller.signal.reason === 'stop' && answer.trim()) keep();
      } else {
        setError({ text: describeAiError(reason), question: { label, prompt } });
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
    error,
    truncated,
    isOutdated,
    draft,
    setDraft,
    ask,
    stop: () => running.current?.abort('stop'),
    clear: () => {
      setChat(undefined);
      setError(null);
      setTruncated(false);
    },
  };
}

export type AiChat = ReturnType<typeof useAiChat>;
