import { useState } from 'react';
import { ORIGIN_CLAIMS } from '../../data/learning';

/** Popularne zdania o tarocie do rozstrzygnięcia: fakt czy legenda. */
export function FactOrLegend() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const count = Object.keys(answers).length;
  const right = ORIGIN_CLAIMS.filter((item, i) => answers[i] === item.isFact).length;

  return (
    <div className="tool">
      <ol className="claims">
        {ORIGIN_CLAIMS.map((item, i) => {
          const answer = answers[i];
          return (
            <li key={item.claim}>
              <h3>{item.claim}</h3>
              <ul className="choice-list" aria-label="Twoja odpowiedź">
                {[true, false].map((value) => (
                  <li key={String(value)}>
                    <button
                      type="button"
                      aria-pressed={answer === value}
                      onClick={() => setAnswers({ ...answers, [i]: value })}
                    >
                      {value ? 'Fakt' : 'Legenda'}
                    </button>
                  </li>
                ))}
              </ul>
              <div aria-live="polite">
                {answer !== undefined && (
                  <p>
                    <strong>{answer === item.isFact ? 'Zgadza się.' : item.isFact ? 'To fakt.' : 'To legenda.'}</strong>{' '}
                    {item.text}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {count > 0 && (
        <p className="note" role="status">
          Trafne odpowiedzi: {right} z {count}
        </p>
      )}
    </div>
  );
}
