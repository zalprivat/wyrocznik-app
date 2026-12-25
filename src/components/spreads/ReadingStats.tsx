import type { SavedReading } from '../../utils/readings';
import { getReadingStats } from '../../utils/readingStats';

/** Warunek listy odczytów wybrany na wykresie. */
export type ReadingFilter = { by: 'card' | 'month'; id: string } | null;

const MONTH = new Intl.DateTimeFormat('pl-PL', { month: 'short' });
const MONTH_LONG = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric' });
const dateOfMonth = (id: string) => new Date(`${id}-15T12:00:00`);
export const monthName = (id: string) => MONTH_LONG.format(dateOfMonth(id));

interface ReadingStatsProps {
  readings: SavedReading[];
  filter: ReadingFilter;
  onFilter: (filter: ReadingFilter) => void;
}

export function ReadingStats({ readings, filter, onFilter }: ReadingStatsProps) {
  const { cardCount, returning, shares, months } = getReadingStats(readings);
  const topCount = returning[0]?.count ?? 1;
  const topMonth = Math.max(...months.map((month) => month.count));
  const toggle = (by: 'card' | 'month', id: string) =>
    onFilter(filter?.by === by && filter.id === id ? null : { by, id });
  const isOn = (by: 'card' | 'month', id: string) => filter?.by === by && filter.id === id;

  return (
    <section className="wash-strip reading-stats" aria-labelledby="stats-heading">
      <div className="container">
        <h2 id="stats-heading" className="section-title">
          Twoje odczyty w czasie
        </h2>
        <div className="two-columns">
          <div>
            <h3>Karty, które wracają</h3>
            {returning.length > 0 ? (
              <ul className="bar-list">
                {returning.map(({ card, count }) => (
                  <li key={card.id}>
                    <button
                      type="button"
                      className="bar-row"
                      aria-pressed={isOn('card', card.slug)}
                      aria-label={`${card.name}, liczba odczytów: ${count}. Pokaż te odczyty`}
                      onClick={() => toggle('card', card.slug)}
                    >
                      <span>{card.name}</span>
                      <span className="bar-track">
                        <span className="bar" style={{ width: `${(count / topCount) * 100}%` }} />
                      </span>
                      <span className="bar-value">{count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Żadna karta nie pojawiła się jeszcze w dwóch odczytach.</p>
            )}
            <p className="note">
              Liczba odczytów z daną kartą. Wybierz słupek, aby zobaczyć je na liście.
            </p>
          </div>

          <div>
            <h3>Żywioły i Wielkie Arkana</h3>
            <ul className="bar-list">
              {shares.map(({ label, share, inDeck }) => (
                <li key={label} className="bar-row">
                  <span>{label}</span>
                  <span className="bar-track">
                    <span className="bar" style={{ width: `${share}%` }} />
                    <span className="bar-reference" style={{ left: `${inDeck}%` }} />
                  </span>
                  <span className="bar-value">
                    {share}%<span className="sr-only">, w całej talii {inDeck}%</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="note">
              Udział wśród {cardCount} odkrytych kart. Pionowa kreska pokazuje, ile takich kart jest w
              całej talii, więc małe różnice to zwykły przypadek.
            </p>
          </div>

          {months.length > 1 && (
            <div className="is-wide">
              <h3>Odczyty w kolejnych miesiącach</h3>
              <ul className="month-bars">
                {months.map(({ id, count }) => (
                  <li key={id}>
                    <button
                      type="button"
                      disabled={count === 0}
                      aria-pressed={isOn('month', id)}
                      aria-label={`${monthName(id)}, liczba odczytów: ${count}`}
                      onClick={() => toggle('month', id)}
                    >
                      <span className="bar-value">{count || ''}</span>
                      <span className="bar" style={{ height: `${(count / topMonth) * 96}px` }} />
                      <span className="month-name">{MONTH.format(dateOfMonth(id))}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
