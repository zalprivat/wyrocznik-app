import { isSameDay, useToday } from '../utils/today';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

const DATE = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

/** Zwarty wybór dnia pod kołem. */
export function DayPicker({ date, onChange }: { date: Date; onChange: (date: Date) => void }) {
  const today = useToday();
  function shift(days: number) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    onChange(next);
  }
  return (
    <div className="day-picker" role="group" aria-label="Dzień">
      <button type="button" className="icon-btn" aria-label="Poprzedni dzień" onClick={() => shift(-1)}>
        <ChevronLeftIcon />
      </button>
      <span className="day-picker-date" aria-live="polite">
        {DATE.format(date)}
      </span>
      <button type="button" className="icon-btn" aria-label="Następny dzień" onClick={() => shift(1)}>
        <ChevronRightIcon />
      </button>
      <button
        type="button"
        className="text-btn"
        disabled={isSameDay(date, today)}
        onClick={() => onChange(new Date())}
      >
        Dziś
      </button>
    </div>
  );
}
