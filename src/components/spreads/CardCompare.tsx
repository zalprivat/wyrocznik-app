import { useState } from 'react';
import type { AiQuestion } from '../../ai/chat';
import { evaluateElementalDignity, type FilledSlotAnalysis } from '../../utils/spreadAnalysis';
import { compareCards } from '../../utils/spreadInsights';

interface CardCompareProps {
  readings: FilledSlotAnalysis[];
  onAskAi?: (question: AiQuestion) => void;
}

/** Porównanie dowolnych dwóch kart ze stołu. */
export function CardCompare({ readings, onAskAi }: CardCompareProps) {
  const [chosen, setChosen] = useState<[number, number]>([
    readings[0].slot.position,
    readings[1].slot.position,
  ]);
  // Po usunięciu karty ze stołu wybór wraca do pierwszych dwóch dostępnych miejsc.
  const first = readings.find((r) => r.slot.position === chosen[0]) ?? readings[0];
  const second =
    readings.find((r) => r.slot.position === chosen[1] && r !== first) ??
    readings.find((r) => r !== first)!;
  const dignity = evaluateElementalDignity(first.card, second.card);

  function choose(side: 0 | 1, position: number) {
    const next: [number, number] = [first.slot.position, second.slot.position];
    // Wskazanie karty z drugiej strony zamienia obie miejscami.
    if (next[1 - side] === position) next[1 - side] = next[side];
    next[side] = position;
    setChosen(next);
  }

  return (
    <section aria-labelledby="compare-heading">
      <div className="symbol-section-head">
        <h3 id="compare-heading" className="serif-title">
          Porównaj dwie karty
        </h3>
        <p>Wybierz dowolne dwa miejsca, także takie, których układ sam nie łączy.</p>
      </div>
      <div className="compare-grid">
        <div className="compare-cards">
          {([first, second] as const).map((item, side) => (
            <div key={side} className="compare-choice">
              <label htmlFor={`compare-${side}`}>{side === 0 ? 'Pierwsza karta' : 'Druga karta'}</label>
              <select
                id={`compare-${side}`}
                className="field"
                value={item.slot.position}
                onChange={(e) => choose(side as 0 | 1, Number(e.target.value))}
              >
                {readings.map((r) => (
                  <option key={r.slot.position} value={r.slot.position}>
                    {r.slot.position}. {r.card.name}
                  </option>
                ))}
              </select>
            </div>
          ))}
          {[first, second].map((item) => (
            <div key={item.slot.position}>
              <img
                src={item.card.image}
                alt=""
                className={`card-img${item.isReversed ? ' is-reversed' : ''}`}
              />
              <p className="note">{item.slot.label}</p>
            </div>
          ))}
        </div>
        <dl className="definitions" aria-live="polite">
          <div>
            <dt>Żywioły</dt>
            <dd>
              <strong>{dignity.title}</strong>
              <p>{dignity.explanation}</p>
            </dd>
          </div>
          {compareCards(first, second).map((row) => (
            <div key={row.term}>
              <dt>{row.term}</dt>
              <dd>{row.text}</dd>
            </div>
          ))}
          {onAskAi && (
            <div>
              <dt>Głębiej</dt>
              <dd>
                <button
                  type="button"
                  className="btn"
                  onClick={() =>
                    onAskAi({
                      label: `Co łączy karty: ${first.card.name} i ${second.card.name}?`,
                      prompt: `Zbadaj związek dwóch kart: ${first.card.name} (miejsce ${first.slot.position}, ${first.slot.label}) i ${second.card.name} (miejsce ${second.slot.position}, ${second.slot.label}). Uwzględnij obrazy, żywioły, liczby i miejsca. Powiedz, w czym się wspierają, gdzie się ścierają i co ta para mówi o pytaniu.`,
                    })
                  }
                >
                  Zbadaj tę parę z AI
                </button>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}
