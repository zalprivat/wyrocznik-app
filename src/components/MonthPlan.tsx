import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MONTH_DAYS, MONTH_STAGES } from '../data/intuition';
import { DiagramPanel } from './diagrams/DiagramPanel';

const STORAGE_KEY = 'arkana_month';

function loadDone(): number[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(raw)
      ? raw.filter((day) => Number.isInteger(day) && day >= 1 && day <= MONTH_DAYS.length)
      : [];
  } catch {
    return [];
  }
}

const firstOpen = (done: number[]) =>
  MONTH_DAYS.findIndex((_, i) => !done.includes(i + 1)) + 1 || MONTH_DAYS.length;

/** Trzydzieści jeden zadań w pięciu etapach; postęp zostaje w pamięci urządzenia. */
export function MonthPlan() {
  const [done, setDone] = useState(loadDone);
  const [day, setDay] = useState(() => firstOpen(done));
  const current = MONTH_DAYS[day - 1];
  const isDone = done.includes(day);
  const stage = MONTH_STAGES.find(({ from, to }) => day >= from && day <= to)!;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      // bez pamięci przeglądarki plan działa do zamknięcia strony
    }
  }, [done]);

  function toggle() {
    setDone(isDone ? done.filter((item) => item !== day) : [...done, day]);
  }

  return (
    <div className="diagram month-plan">
      <div className="month-stages">
        {MONTH_STAGES.map(({ title, from, to }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ol className="month-days">
              {MONTH_DAYS.slice(from - 1, to).map((item, i) => {
                const number = from + i;
                return (
                  <li key={number}>
                    <button
                      type="button"
                      aria-pressed={number === day}
                      aria-label={`Dzień ${number}: ${item.title}${done.includes(number) ? ', zrobione' : ''}`}
                      className={done.includes(number) ? 'is-done' : undefined}
                      onClick={() => setDay(number)}
                    >
                      {number}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
      <DiagramPanel choice={String(day)}>
        <p className="note">
          Dzień {day}, {stage.title.toLowerCase()}
        </p>
        <h3 className="serif-title">{current.title}</h3>
        <p>{current.task}</p>
        {current.link && (
          <Link to={current.link.to} className="text-link">
            {current.link.label}
          </Link>
        )}
        <div className="diagram-controls">
          <button type="button" className="btn" onClick={toggle}>
            {isDone ? 'Oznacz jako niezrobione' : 'Zrobione'}
          </button>
          {day < MONTH_DAYS.length && (
            <button type="button" className="text-btn" onClick={() => setDay(day + 1)}>
              Następny dzień
            </button>
          )}
        </div>
        <p className="note" role="status">
          Za tobą {done.length} z {MONTH_DAYS.length}
        </p>
      </DiagramPanel>
    </div>
  );
}
