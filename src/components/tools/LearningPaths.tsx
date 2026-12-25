import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LEARNING_PATHS } from '../../data/learning';
import { useDeviceMemory } from '../../utils/deviceMemory';

const STEP_IDS = LEARNING_PATHS.flatMap((path) => path.steps.map((step) => `${path.id}/${step.id}`));
const parse = (raw: unknown): string[] =>
  Array.isArray(raw) ? raw.filter((id) => STEP_IDS.includes(id)) : [];

/** Uporządkowane przejścia przez wiedzę; kroki odhacza się samodzielnie. */
export function LearningPaths() {
  const [done, setDone] = useDeviceMemory('arkana_paths', parse);
  const doneIn = (pathId: string) => done.filter((id) => id.startsWith(`${pathId}/`)).length;
  // Na początek otwiera się pierwsza ścieżka, która jest w toku.
  const [pathId, setPathId] = useState(
    () =>
      LEARNING_PATHS.find((path) => doneIn(path.id) > 0 && doneIn(path.id) < path.steps.length)
        ?.id ?? LEARNING_PATHS[0].id
  );
  const path = LEARNING_PATHS.find(({ id }) => id === pathId)!;

  function toggle(id: string) {
    setDone(done.includes(id) ? done.filter((item) => item !== id) : [...done, id]);
  }

  return (
    <div className="tool">
      <ul className="choice-list" aria-label="Ścieżki nauki">
        {LEARNING_PATHS.map(({ id, title }) => (
          <li key={id}>
            <button type="button" aria-pressed={id === pathId} onClick={() => setPathId(id)}>
              {title}
            </button>
          </li>
        ))}
      </ul>
      <div className="text-block">
        <p>{path.text}</p>
        <p className="note" role="status">
          Za tobą {doneIn(pathId)} z {path.steps.length}
        </p>
      </div>
      <ol className="path-steps">
        {path.steps.map((step) => {
          const id = `${path.id}/${step.id}`;
          const isDone = done.includes(id);
          return (
            <li key={id} className={isDone ? 'is-done' : undefined}>
              <input
                type="checkbox"
                checked={isDone}
                aria-label={`Zrobione: ${step.title}`}
                onChange={() => toggle(id)}
              />
              <div className="text-block">
                <Link to={step.to} className="text-link index-link">
                  {step.title}
                </Link>
                <p>{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
