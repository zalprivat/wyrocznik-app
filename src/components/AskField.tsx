import type { FormEvent, RefObject } from 'react';
import type { AiChat, AiQuestion } from '../ai/chat';
import { IconField } from './IconField';
import { SendIcon, StopIcon } from './icons';

interface AskFieldProps {
  ai: AiChat;
  id: string;
  /** Nazwa pola dla czytników ekranu. */
  label: string;
  placeholder: string;
  onAsk?: (question: AiQuestion) => void;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
}

/** Jedno pole pytania dla wszystkich rozmów z AI; rośnie razem z tekstem. */
export function AskField({ ai, id, label, placeholder, onAsk, inputRef }: AskFieldProps) {
  const { pending, draft } = ai;

  function submit(e: FormEvent) {
    e.preventDefault();
    const question = { label: draft.trim() };
    if (!question.label || pending) return;
    ai.setDraft('');
    if (onAsk) onAsk(question);
    else void ai.ask(question);
  }

  return (
    <form className="ask-field" onSubmit={submit}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <IconField kind="write">
        <textarea
          ref={inputRef}
          id={id}
          className="field"
          rows={1}
          placeholder={placeholder}
          value={draft}
          onChange={(e) => ai.setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
          }}
        />
      </IconField>
      {pending ? (
        <button type="button" className="icon-btn ask-send" aria-label="Zatrzymaj odpowiedź" onClick={ai.stop}>
          <StopIcon />
        </button>
      ) : (
        <button type="submit" className="icon-btn ask-send" aria-label="Zapytaj" disabled={!draft.trim()}>
          <SendIcon />
        </button>
      )}
    </form>
  );
}
