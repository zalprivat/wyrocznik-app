import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getNumberEntry } from '../../data/numerology';
import { formatReduction, getArcanumByNumber, reduceToArcanum, reduceToDigit } from '../../utils/numerology';

/** Redukuje dowolną liczbę albo datę i pokazuje jej karty. */
export function NumberReducer() {
  const [text, setText] = useState('1987');
  const digits = text.replace(/\D/g, '').slice(0, 12);
  const value = Number(digits);
  const steps = reduceToDigit(value);
  const root = steps[steps.length - 1];
  const entry = getNumberEntry(root)!;
  const arcanumSteps = reduceToArcanum(value);
  const arcanum = getArcanumByNumber(arcanumSteps[arcanumSteps.length - 1]);
  // Dla 0–9 oba wyniki to ta sama karta.
  const family = getArcanumByNumber(root);

  return (
    <div className="tool">
      <div className="diagram-control">
        <label htmlFor="reduce-input">Liczba lub data</label>
        <input
          id="reduce-input"
          type="text"
          inputMode="numeric"
          className="field"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      {digits ? (
        <div className="person-card" aria-live="polite">
          <img src={arcanum.image} alt="" className="card-img" />
          <div className="text-block">
            <p className="note">{steps.length > 1 ? formatReduction(steps) : 'Jedna cyfra, bez redukcji'}</p>
            <h3 className="serif-title">
              {root}: {entry.theme}
            </h3>
            <p>
              {family === arcanum
                ? `Karta tej liczby to ${arcanum.name}.`
                : `Pierwszy Wielki Arkan na tej drodze to ${arcanum.name} (${arcanum.number}), a rodzinę otwiera ${family.name}.`}
            </p>
            <Link
              to={`/numerologia/${root}`}
              state={{
                backTo: '/numerologia?dzial=podstawy&rozdzial=redukcja',
                backLabel: 'Wróć do redukcji',
              }}
              className="text-link"
            >
              Poznaj tę liczbę
            </Link>
          </div>
        </div>
      ) : (
        <p>Wpisz co najmniej jedną cyfrę.</p>
      )}
    </div>
  );
}
