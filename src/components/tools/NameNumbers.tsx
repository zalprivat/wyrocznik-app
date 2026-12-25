import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getNumberEntry } from '../../data/numerology';
import { getNameSums, LETTER_ROWS, lettersOf } from '../../utils/nameNumbers';
import { formatReduction, reduceToDigit } from '../../utils/numerology';
import { IconField } from '../IconField';

const PARTS = [
  { id: 'all' as const, label: 'Wszystkie litery', role: 'Liczba wyrazu: jak działasz i co wnosisz.' },
  { id: 'vowels' as const, label: 'Samogłoski', role: 'Liczba pragnienia: czego szukasz w środku.' },
  { id: 'consonants' as const, label: 'Spółgłoski', role: 'Liczba wrażenia: co widzą inni na początku.' },
];

/** Trzy liczby imienia lub nazwiska, liczone na urządzeniu. */
export function NameNumbers() {
  const [name, setName] = useState('');
  const used = new Set(lettersOf(name).map((letter) => letter.toUpperCase()));
  const sums = getNameSums(name);

  return (
    <div className="tool">
      <div className="question-field">
        <label htmlFor="name-input">Imię albo imię i nazwisko</label>
        <IconField kind="write">
          <input
            id="name-input"
            type="text"
            className="field"
            autoComplete="off"
            placeholder="Na przykład: Zofia"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </IconField>
        <p className="note">Imię nie jest zapisywane ani nigdzie wysyłane.</p>
      </div>
      <table className="letter-table">
        <caption className="sr-only">Wartości liter od 1 do 9</caption>
        <thead>
          <tr>
            {LETTER_ROWS.map(({ value }) => (
              <th key={value} scope="col">
                {value}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[0, 1, 2].map((row) => (
            <tr key={row}>
              {LETTER_ROWS.map(({ value, letters }) => (
                <td key={value} className={used.has(letters[row]) ? 'is-used' : undefined}>
                  {letters[row]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {used.size > 0 && (
        <dl className="definitions is-stacked" aria-live="polite">
          {PARTS.filter(({ id }) => sums[id] > 0).map(({ id, label, role }) => {
            const steps = reduceToDigit(sums[id]);
            const entry = getNumberEntry(steps[steps.length - 1])!;
            return (
              <div key={id}>
                <dt>
                  {label}: {entry.value}, {entry.theme}
                </dt>
                <dd>
                  <p>
                    {role} {steps.length > 1 && formatReduction(steps)}
                  </p>
                  <p>{entry.life}</p>
                  <Link
                    to={`/numerologia/${entry.value}`}
                    state={{
                      backTo: '/numerologia?dzial=podstawy&rozdzial=imie',
                      backLabel: 'Wróć do liczb imienia',
                    }}
                    className="text-link"
                  >
                    Poznaj tę liczbę
                  </Link>
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </div>
  );
}
