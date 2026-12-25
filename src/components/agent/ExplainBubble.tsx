import { useEffect } from 'react';
import type { Explanation } from '../../ai/explain';
import { AiText } from '../AiPanel';
import { CloseIcon } from '../icons';

interface ExplainBubbleProps {
  explanation: Explanation;
  title: string;
  onClose: () => void;
  /** Brak oznacza, że rozmowa jest w toku i nie można jej teraz uzupełnić. */
  onDiscuss?: () => void;
}

/** Dymek ducha z rozwinięciem zaznaczonego tekstu. */
export function ExplainBubble({ explanation, title, onClose, onDiscuss }: ExplainBubbleProps) {
  const { answer, isDone, error } = explanation;
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (document.querySelector('dialog[open], .full-panel, .settings-panel')) return;
      onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="agent-bubble is-explaining" role="group" aria-label="Rozwinięcie zaznaczonego tekstu">
      <div className="explain-body" aria-live="polite" aria-busy={!isDone}>
        <p className="note">„{title}”</p>
        {error && <p>{error}</p>}
        {!error && (answer ? <AiText text={answer} /> : <p>Rozwijam tę myśl.</p>)}
        {isDone && !error && onDiscuss && (
          <button type="button" className="text-link" onClick={onDiscuss}>
            Dopytaj w rozmowie
          </button>
        )}
      </div>
      <button type="button" className="icon-btn" aria-label="Zamknij dymek" onClick={onClose}>
        <CloseIcon />
      </button>
    </div>
  );
}
