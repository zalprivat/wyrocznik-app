import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { searchKnowledge } from '../../utils/knowledgeSearch';
import { useUrlQuery } from '../../utils/urlQuery';
import { IconField } from '../IconField';

const PAGE = 8;
const EXAMPLES = ['cień', 'odwrócone', 'żywioły', 'retrogradacja', 'jedenaście'];

/** Jedno pole dla rozdziałów, liczb, astrologii, symboli i słownika. */
export function KnowledgeSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, search] = useUrlQuery(searchParams.get('szukaj') ?? '', write);
  const [limit, setLimit] = useState(PAGE);
  const hits = useMemo(() => searchKnowledge(query), [query]);

  function write(value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set('szukaj', value);
    else next.delete('szukaj');
    next.delete('rozdzial');
    setLimit(PAGE);
    setSearchParams(next, { replace: true });
  }

  return (
    <div className="tool">
      <div className="question-field">
        <label htmlFor="knowledge-search">Czego szukasz</label>
        <IconField kind="search">
          <input
            id="knowledge-search"
            type="search"
            className="field"
            autoComplete="off"
            placeholder="Na przykład: karty dworskie"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </IconField>
      </div>
      {query.trim() ? (
        <>
          <p className="note" role="status">
            {hits.length > 0
              ? `Znalezione hasła: ${hits.length}`
              : `Brak haseł dla „${query.trim()}”. Spróbuj krótszego słowa.`}
          </p>
          <ul className="knowledge-hits">
            {hits.slice(0, limit).map((hit) => (
              <li key={hit.to}>
                <Link
                  to={hit.to}
                  state={{
                    backTo: `/wiedza?dzial=start&szukaj=${encodeURIComponent(query)}`,
                    backLabel: 'Wróć do wyników',
                  }}
                  className="symbol-entry"
                >
                  <span className="symbol-entry-name">{hit.title}</span>
                  <span className="note">{hit.place}</span>
                  <span>{hit.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
          {hits.length > limit && (
            <button type="button" className="btn" onClick={() => setLimit(limit + PAGE * 2)}>
              Pokaż więcej
            </button>
          )}
        </>
      ) : (
        <ul className="tool-row" aria-label="Przykłady">
          {EXAMPLES.map((item) => (
            <li key={item}>
              <button type="button" className="text-btn" onClick={() => search(item)}>
                {item}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
