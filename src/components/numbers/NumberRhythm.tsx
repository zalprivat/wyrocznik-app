import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BOOKS, NUMBER_DAYS } from '../../data/daily';
import { getNumberEntry } from '../../data/numerology';
import { parseBirthDate } from '../../utils/birthDate';
import { myBirth } from '../../utils/birthMemory';
import { getRhythm, type BirthDate } from '../../utils/numerology';
import { capitalize } from '../../utils/text';
import { DayNav } from '../DayNav';
import { NeedsBirth } from '../NeedsBirth';
import { OtherDataNote } from '../OtherDataNote';

const MONTH = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric' });
const FULL = new Intl.DateTimeFormat('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' });
const WEEKDAYS = ['pn', 'wt', 'śr', 'cz', 'pt', 'so', 'nd'];
const BACK = { backTo: '/numerologia?dzial=rytm', backLabel: 'Wróć do rytmu liczb' };

export function NumberRhythm() {
  const fields = myBirth.useCurrent();
  const birth = useMemo(() => parseBirthDate(fields), [fields]);
  if (!birth) return <NeedsBirth>Do rytmu liczb potrzebna jest data urodzenia.</NeedsBirth>;
  return <Rhythm birth={birth} />;
}

/** Liczby roku, miesiąca i dnia oraz kalendarz, w którym można szukać dni o wybranej liczbie. */
function Rhythm({ birth }: { birth: BirthDate }) {
  const [date, setDate] = useState(() => new Date());
  const [wanted, setWanted] = useState<number | null>(null);
  const rhythm = getRhythm(birth, date);

  return (
    <>
      <section className="container birth-section" aria-labelledby="rhythm-date">
        <OtherDataNote />
        <DayNav id="rhythm-date" date={date} onChange={setDate} />
        <div className="day-lead">
          <h3 className="serif-title">
            Dzień {rhythm.day}: {NUMBER_DAYS[rhythm.day].keywords}
          </h3>
          <p className="lead">{NUMBER_DAYS[rhythm.day].text}</p>
          <Link to={`/numerologia/${rhythm.day}`} state={BACK} className="text-link">
            Poznaj tę liczbę
          </Link>
        </div>
      </section>

      <section className="wash-strip" aria-label="Rok i miesiąc">
        <div className="container two-columns">
          <div>
            <h2>Miesiąc {rhythm.month}</h2>
            <p>{capitalize(NUMBER_DAYS[rhythm.month].keywords)}. To tło wszystkich dni miesiąca.</p>
          </div>
          <div>
            <h2>Rok {rhythm.year}</h2>
            <p>{getNumberEntry(rhythm.year)!.year}</p>
          </div>
        </div>
      </section>

      <section className="container birth-section" aria-labelledby="rhythm-month">
        <h2 id="rhythm-month" className="section-title">
          {capitalize(MONTH.format(date))}
        </h2>
        <div className="rhythm-search">
          <label htmlFor="rhythm-wanted">Szukam dnia na</label>
          <select
            id="rhythm-wanted"
            className="field"
            value={wanted ?? ''}
            onChange={(e) => setWanted(e.target.value ? Number(e.target.value) : null)}
          >
            <option value="">wszystko, pokaż cały miesiąc</option>
            {NUMBER_DAYS.slice(1).map(({ keywords }, i) => (
              <option key={keywords} value={i + 1}>
                {i + 1}: {keywords}
              </option>
            ))}
          </select>
        </div>
        <MonthGrid birth={birth} date={date} wanted={wanted} onPick={setDate} />
        <p className="note">
          Liczbę roku daje dzień i miesiąc urodzenia z bieżącym rokiem. Po dodaniu miesiąca
          powstaje liczba miesiąca, a po dodaniu dnia liczba dnia. Ten sposób liczenia to zwyczaj
          współczesnej numerologii. Znaczenia liczb na podstawie: {BOOKS.intuitive}
        </p>
      </section>
    </>
  );
}

interface MonthGridProps {
  birth: BirthDate;
  date: Date;
  wanted: number | null;
  onPick: (date: Date) => void;
}

function MonthGrid({ birth, date, wanted, onPick }: MonthGridProps) {
  const [year, month] = [date.getFullYear(), date.getMonth()];
  const count = new Date(year, month + 1, 0).getDate();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const [today] = useState(() => new Date().toDateString());
  return (
    <div className="month-grid">
      {WEEKDAYS.map((name) => (
        <span key={name} className="note" aria-hidden="true">
          {name}
        </span>
      ))}
      {Array.from({ length: count }, (_, i) => {
        const day = new Date(year, month, i + 1, 12);
        const number = getRhythm(birth, day).day;
        const isPicked = i + 1 === date.getDate();
        const isDimmed = wanted !== null && wanted !== number;
        return (
          <button
            key={i}
            type="button"
            className={['month-day', isPicked && 'is-picked', isDimmed && 'is-dimmed']
              .filter(Boolean)
              .join(' ')}
            style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
            aria-pressed={isPicked}
            aria-current={day.toDateString() === today ? 'date' : undefined}
            aria-label={`${FULL.format(day)}, liczba ${number}`}
            onClick={() => onPick(day)}
          >
            <span className="note">{i + 1}</span>
            <span className="number-figure">{number}</span>
          </button>
        );
      })}
    </div>
  );
}
