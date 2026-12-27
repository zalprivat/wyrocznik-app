import { useState, type ReactNode } from 'react';

const FULL = new Intl.DateTimeFormat('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' });
const WEEKDAYS = ['pn', 'wt', 'śr', 'cz', 'pt', 'so', 'nd'];

interface MonthGridProps {
  date: Date;
  onPick: (date: Date) => void;
  /** Co pokazać przy danym dniu; `label` dopowiada to czytnikom ekranu. */
  cell: (day: Date) => { label: string; content: ReactNode; isDimmed?: boolean };
}

/** Kalendarz miesiąca, w którym każdy dzień jest przyciskiem. */
export function MonthGrid({ date, onPick, cell }: MonthGridProps) {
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
        const { label, content, isDimmed } = cell(day);
        const isPicked = i + 1 === date.getDate();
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
            onClick={() => onPick(day)}
          >
            <span className="note">{i + 1}</span>
            {content}
            <span className="sr-only">
              {FULL.format(day)}, {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
