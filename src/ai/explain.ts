import { useEffect, useRef, useState } from 'react';
import { AGENT_RULES, agentContext } from './agent';
import { askAi, describeAiError, useAiStatus } from './client';

const MIN_LETTERS = 3;
const MAX_TEXT = 1200;
/** Zaznaczanie bywa poprawiane, więc pytanie wychodzi dopiero po chwili spokoju. */
const SETTLE_MS = 800;
const OUTSIDE = 'input, textarea, select, [data-private], .saved-note';

const INSTRUCTION =
  'Osoba zaznaczyła kursorem fragment strony. Rozwiń tę jedną myśl w dwóch do czterech krótkich zdaniach: co znaczy i jak ją odnieść do codzienności. Nie powtarzaj fragmentu, nie witaj się, nie używaj nagłówków, list ani linków.';

export interface Explanation {
  quote: string;
  answer: string;
  isDone: boolean;
  error: string;
}

export const explainPrompt = (quote: string) => `${INSTRUCTION}\n\nFragment: „${quote}”`;

function readSelection(): string {
  const selection = document.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) return '';
  const node = selection.getRangeAt(0).commonAncestorContainer;
  const element = node instanceof Element ? node : node.parentElement;
  if (!element?.closest('main') || element.closest(OUTSIDE)) return '';
  // Zaznaczenie obejmujące kilka bloków też może zawierać prywatny wiersz.
  if (selection.getRangeAt(0).cloneContents().querySelector(OUTSIDE)) return '';
  const text = selection.toString().replace(/\s+/g, ' ').trim();
  const letters = text.replace(/[^\p{L}]/gu, '').length;
  return letters >= MIN_LETTERS && text.length <= MAX_TEXT ? text : '';
}

/** Rozwija zaznaczony na stronie tekst; działa tylko przy połączonym AI. */
export function useExplanation(isWanted: boolean, path: string, search: string) {
  const status = useAiStatus();
  const isActive = isWanted && (status === 'key' || status === 'account');
  const [explanation, setExplanation] = useState<Explanation | null>(null);
  const running = useRef<AbortController | null>(null);
  /** Gotowe odpowiedzi, żeby to samo zaznaczenie nie zużywało kolejnych zapytań. */
  const known = useRef(new Map<string, string>());

  useEffect(() => {
    if (!isActive) return;
    let timer = 0;
    let isPressed = false;
    let last = '';

    async function explain() {
      const quote = readSelection();
      if (!quote || quote === last) return;
      last = quote;
      running.current?.abort();
      const key = `${path}${search} ${quote}`;
      const ready = known.current.get(key);
      if (ready) {
        setExplanation({ quote, answer: ready, isDone: true, error: '' });
        return;
      }
      const controller = new AbortController();
      running.current = controller;
      setExplanation({ quote, answer: '', isDone: false, error: '' });
      try {
        const { text } = await askAi({
          system: AGENT_RULES,
          messages: [
            {
              role: 'user',
              content: `<wiedza>\n${agentContext(quote, path, search)}\n</wiedza>\n\n<polecenie>\n${explainPrompt(quote)}\n</polecenie>`,
            },
          ],
          signal: controller.signal,
          onText: (answer) => {
            if (!controller.signal.aborted) setExplanation({ quote, answer, isDone: false, error: '' });
          },
          onSwitch: () => {
            if (!controller.signal.aborted) setExplanation({ quote, answer: '', isDone: false, error: '' });
          },
        });
        if (controller.signal.aborted) return;
        const answer = text.trim();
        if (!answer) throw new Error('empty answer');
        known.current.set(key, answer);
        setExplanation({ quote, answer, isDone: true, error: '' });
      } catch (reason) {
        if (controller.signal.aborted) return;
        last = '';
        setExplanation({ quote, answer: '', isDone: true, error: describeAiError(reason) });
      }
    }

    const plan = () => {
      window.clearTimeout(timer);
      if (!isPressed) timer = window.setTimeout(() => void explain(), SETTLE_MS);
    };
    const press = () => {
      isPressed = true;
      window.clearTimeout(timer);
    };
    const release = () => {
      isPressed = false;
      plan();
    };
    const change = () => {
      // Po odznaczeniu ten sam fragment można zaznaczyć ponownie.
      if (document.getSelection()?.isCollapsed) last = '';
      plan();
    };
    document.addEventListener('selectionchange', change);
    document.addEventListener('pointerdown', press);
    document.addEventListener('pointerup', release);
    document.addEventListener('pointercancel', release);
    return () => {
      window.clearTimeout(timer);
      running.current?.abort();
      setExplanation(null);
      document.removeEventListener('selectionchange', change);
      document.removeEventListener('pointerdown', press);
      document.removeEventListener('pointerup', release);
      document.removeEventListener('pointercancel', release);
    };
  }, [isActive, path, search]);

  return {
    explanation: isActive ? explanation : null,
    dismiss: () => {
      running.current?.abort();
      setExplanation(null);
    },
  };
}
