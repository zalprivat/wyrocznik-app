import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { NUMBER_DAYS } from '../../data/daily';
import { getNumberEntry } from '../../data/numerology';
import { getNameSums, LETTER_ROWS, lettersOf } from '../../utils/nameNumbers';
import { formatReduction, getBirthNumbers, reduceToDigit } from '../../utils/numerology';
import { parseBirthDate } from '../../utils/birthDate';
import { myBirth } from '../../utils/birthMemory';
import { saveName, useSavedName } from '../../utils/savedName';
import { IconField } from '../IconField';

const PARTS = [
  { id: 'all' as const, label: 'Wszystkie litery', role: 'Liczba wyrazu: jak działasz i co wnosisz.' },
  { id: 'vowels' as const, label: 'Samogłoski', role: 'Liczba pragnienia: czego szukasz w środku.' },
  { id: 'consonants' as const, label: 'Spółgłoski', role: 'Liczba wrażenia: co widzą inni na początku.' },
];

/** Trzy liczby imienia lub nazwiska, liczone na urządzeniu. */
export function NameNumbers() {
  const saved = useSavedName();
  const [typed, setTyped] = useState<string | null>(null);
  const name = typed ?? saved;
  const fields = myBirth.useCurrent();
  const birth = useMemo(() => parseBirthDate(fields), [fields]);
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
            onChange={(e) => setTyped(e.target.value)}
          />
        </IconField>
        <p className="note" role="status">
          {name && name === saved
            ? 'To imię zapisane w ustawieniach. Nie jest nigdzie wysyłane.'
            : 'Imię zostaje na tym urządzeniu i nie jest nigdzie wysyłane.'}
        </p>
        {name.trim() && name !== saved && (
          <button type="button" className="btn" onClick={() => saveName(name.trim())}>
            {saved ? 'Zastąp zapisane imię' : 'Zapisz na stałe'}
          </button>
        )}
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
      {birth && sums.all > 0 && (
        <NameAndPath name={reduceToDigit(sums.all).at(-1)!} path={getBirthNumbers(birth).root} />
      )}
    </div>
  );
}

/** Liczba imienia obok drogi życia, czyli sposób działania obok zadania. */
function NameAndPath({ name, path }: { name: number; path: number }) {
  return (
    <div className="text-block">
      <h3 className="serif-title">Imię i droga życia</h3>
      {name === path ? (
        <p>
          Obie liczby to {path}. Sposób działania i zadanie mówią jednym głosem:{' '}
          {NUMBER_DAYS[path].keywords}.
        </p>
      ) : (
        <p>
          Imię działa jak {name} ({NUMBER_DAYS[name].keywords}), a droga życia uczy tego, co niesie{' '}
          {path} ({NUMBER_DAYS[path].keywords}). Pomyśl, kiedy pierwsza pomaga drugiej.
        </p>
      )}
    </div>
  );
}
