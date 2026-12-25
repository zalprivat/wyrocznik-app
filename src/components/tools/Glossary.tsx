import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GLOSSARY, GLOSSARY_GROUPS, type GlossaryGroup } from '../../data/glossary';
import { normalizePolish } from '../../utils/search';
import { IconField } from '../IconField';

const collator = new Intl.Collator('pl');
const SORTED = [...GLOSSARY].sort((a, b) => collator.compare(a.term, b.term));

/** Pojęcia alfabetycznie, z filtrem działu i nazwy. */
export function Glossary() {
  const [group, setGroup] = useState<GlossaryGroup | 'wszystkie'>('wszystkie');
  const [query, setQuery] = useState('');
  const wanted = normalizePolish(query);
  const shown = SORTED.filter(
    (entry) =>
      (group === 'wszystkie' || entry.group === group) &&
      normalizePolish(`${entry.term} ${entry.text}`).includes(wanted)
  );

  return (
    <div className="container glossary">
      <div className="glossary-filter">
        <div className="question-field">
          <label htmlFor="glossary-search">Szukaj pojęcia</label>
          <IconField kind="search">
            <input
              id="glossary-search"
              type="search"
              className="field"
              autoComplete="off"
              placeholder="Na przykład: dekada"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </IconField>
        </div>
        <ul className="choice-list" aria-label="Dział słownika">
          {[{ id: 'wszystkie' as const, label: 'Wszystkie' }, ...GLOSSARY_GROUPS].map(({ id, label }) => (
            <li key={id}>
              <button type="button" aria-pressed={id === group} onClick={() => setGroup(id)}>
                {label}
              </button>
            </li>
          ))}
        </ul>
        <p className="note" role="status">
          Pojęcia: {shown.length}
        </p>
      </div>
      <dl className="glossary-list">
        {shown.map((entry) => (
          <div key={entry.id}>
            <dt id={`pojecie-${entry.id}`} className="serif-title">
              {entry.term}
            </dt>
            <dd>
              <p>{entry.text}</p>
              {entry.link && (
                <Link to={entry.link.to} className="text-link">
                  {entry.link.label}
                </Link>
              )}
            </dd>
          </div>
        ))}
      </dl>
      {shown.length === 0 && <p>Nie ma takiego pojęcia. Spróbuj krótszego słowa albo innego działu.</p>}
    </div>
  );
}
