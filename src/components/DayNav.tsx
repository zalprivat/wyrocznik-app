const DATE = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

/** Data z przejściem o dzień wstecz i naprzód. */
export function DayNav({ id, date, onChange }: { id: string; date: Date; onChange: (date: Date) => void }) {
  function shift(days: number) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    onChange(next);
  }
  return (
    <div className="birth-year-head">
      <h2 id={id} className="section-title" aria-live="polite">
        {DATE.format(date)}
      </h2>
      <div className="birth-year-nav">
        <button type="button" className="text-btn" onClick={() => shift(-1)}>
          Poprzedni dzień
        </button>
        <button type="button" className="text-btn" onClick={() => onChange(new Date())}>
          Dziś
        </button>
        <button type="button" className="text-btn" onClick={() => shift(1)}>
          Następny dzień
        </button>
      </div>
    </div>
  );
}
