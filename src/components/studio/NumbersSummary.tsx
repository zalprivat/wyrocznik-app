import { Link } from 'react-router-dom';
import { NUMBER_DAYS } from '../../data/daily';
import { getNameSums } from '../../utils/nameNumbers';
import { getBirthNumbers, getRhythm, reduceToDigit, type BirthDate } from '../../utils/numerology';
import { useSavedName } from '../../utils/savedName';
import { NUMBER_VIEWS, studioUrl, type NumberView } from '../../utils/studio';

const BACK = { backTo: studioUrl('liczby'), backLabel: 'Wróć do swoich liczb' };

interface NumbersSummaryProps {
  born: BirthDate | null;
  view: NumberView;
  date: Date;
  /** Imię jest zapisane tylko dla właściciela danych. */
  isMine: boolean;
}

/** Najważniejsze liczby w jednym rzędzie i wybór szczegółów pod spodem. */
export function NumbersSummary({ born, view, date, isMine }: NumbersSummaryProps) {
  const name = useSavedName();
  const nameSum = isMine ? getNameSums(name).all : 0;
  const rhythm = born && getRhythm(born, date);
  const numbers = born
    ? [
        { label: 'Droga życia', value: getBirthNumbers(born).root },
        ...(nameSum > 0 ? [{ label: 'Imię', value: reduceToDigit(nameSum).at(-1)! }] : []),
        { label: 'Rok', value: rhythm!.year },
        { label: 'Miesiąc', value: rhythm!.month },
        { label: 'Dzień', value: rhythm!.day },
      ]
    : [];
  return (
    <div className="numbers-summary">
      {numbers.length > 0 ? (
        <ul className="big-numbers">
          {numbers.map(({ label, value }) => (
            <li key={label}>
              <Link to={`/numerologia/${value}`} state={BACK}>
                <span className="big-number">{value}</span>
                <span className="big-number-label">{label}</span>
                <span className="note">{NUMBER_DAYS[value].keywords}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>Liczby pojawią się tutaj po wpisaniu daty urodzenia.</p>
      )}
      <nav className="choice-nav" aria-label="Liczby">
        <ul className="choice-list">
          {NUMBER_VIEWS.map(({ id, label }) => (
            <li key={id}>
              <Link to={studioUrl('liczby', id)} replace aria-current={id === view ? 'page' : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
