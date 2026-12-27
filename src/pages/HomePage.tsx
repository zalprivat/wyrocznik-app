import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ALL_CARDS } from '../data';
import { isIos } from '../utils/platform';
import { searchKnowledge, type KnowledgeHit } from '../utils/knowledgeSearch';
import { normalizePolish, searchCards } from '../utils/search';
import { searchSymbols } from '../utils/symbolLinks';
import { CardGridItem } from '../components/CardGridItem';
import { CardSpiral } from '../components/CardSpiral';
import { DailyTip } from '../components/DailyTip';
import { Logo } from '../components/Logo';
import { SymbolList } from '../components/SymbolList';
import { SUIT_TABS } from '../utils/cardLabels';
import { FieldIcon } from '../components/IconField';

/** Tyle haseł mieści się nad kartami. */
const TOPICS = 6;
const SPIRAL_CARDS = ALL_CARDS.filter((card) => card.arcana === 'major');

export function HomePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = 'Wyrocznik — Wyszukiwarka Kart Tarota';
  }, []);

  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query);
    const serialized = next.toString();
    if (serialized !== searchParams.toString()) {
      setSearchParams(next, { replace: true });
    }
    try {
      sessionStorage.setItem('arkana_last_search', serialized ? `/?${serialized}` : '/');
    } catch {
      // ignore storage errors
    }
  }, [query, searchParams, setSearchParams]);

  // Focus search on '/' or Ctrl+K
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName.toLowerCase();
      const inField =
        tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === '/' && !inField && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const hasQuery = Boolean(query.trim());
  const currentSearchStr = hasQuery ? `/?q=${encodeURIComponent(query)}` : '/';

  const results = useMemo(() => {
    if (!hasQuery) return [];
    return searchCards(ALL_CARDS, query);
  }, [hasQuery, query]);

  const symbols = useMemo(() => (hasQuery ? searchSymbols(query) : []), [hasQuery, query]);

  // Symbole mają na tej stronie własną sekcję.
  const topics = useMemo(
    () => (hasQuery ? searchKnowledge(query).filter(({ place }) => place !== 'Symbole') : []),
    [hasQuery, query]
  );
  const named = topics.filter(({ inTitle }) => inTitle);

  const groupedSections = useMemo(() => {
    if (!hasQuery) return [];
    return SUIT_TABS.map((sec) => ({
      suit: sec.id,
      label: sec.label,
      items: results.filter((r) => r.card.suit === sec.id),
    })).filter((sec) => sec.items.length > 0);
  }, [hasQuery, results]);

  const isCardName =
    results[0] && normalizePolish(results[0].card.name).includes(normalizePolish(query).trim());
  const backState = {
    fromSearch: currentSearchStr,
    fromLabel: 'Wróć do wyszukiwarki',
    backTo: currentSearchStr,
    backLabel: 'Wróć do wyszukiwarki',
  };

  function clearQuery() {
    setQuery('');
    inputRef.current?.focus();
  }

  return (
    <main className={hasQuery ? 'page home-page' : 'page home-page is-start'}>
      <div className="container">
        <h1 className="sr-only">Wyszukiwarka kart tarota</h1>
        <div className="search-stage">
          <Logo className="search-logo" />

          <div className="search-field icon-field">
            <FieldIcon kind="search" />
            <label htmlFor="home-central-search" className="sr-only">
              Wyszukaj kartę tarota
            </label>
            <input
              ref={inputRef}
              id="home-central-search"
              type="search"
              placeholder="Karta, symbol, znak lub temat"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && named[0] && !isCardName) {
                  e.preventDefault();
                  navigate(named[0].to, { state: backState });
                } else if (e.key === 'Enter' && hasQuery && results[0]) {
                  e.preventDefault();
                  navigate(`/karta/${results[0].card.slug}`, {
                    state: { fromSearch: currentSearchStr, fromLabel: 'Wróć do wyszukiwarki' },
                  });
                } else if (e.key === 'Escape' && query) {
                  setQuery('');
                }
              }}
              autoComplete="off"
              // Na iPhonie fokus od razu wysuwa klawiaturę i zasłania pół strony.
              autoFocus={!isIos}
            />
            {query && (
              <button type="button" className="text-btn" onClick={clearQuery}>
                Wyczyść
              </button>
            )}
          </div>
          {!hasQuery && <DailyTip />}
        </div>

        {!hasQuery && (
          <CardSpiral cards={SPIRAL_CARDS} fromSearch="/" fromLabel="Wróć do wyszukiwarki" />
        )}

        {hasQuery && groupedSections.length === 0 && symbols.length === 0 && topics.length === 0 && (
          <div className="empty-state">
            <h2>Nic nie znaleziono</h2>
            <p>
              Brak wyników dla „{query}”. Spróbuj prostszego hasła lub polskiego synonimu (np. „2
              kijów”, „Giermek Monet”, „czarny kot”).
            </p>
            <button type="button" className="btn" onClick={clearQuery}>
              Wyczyść wyszukiwanie
            </button>
          </div>
        )}

        {named.length > 0 && <Topics hits={named} query={query} total={topics.length} state={backState} />}

        {symbols.length > 0 && (
          <section className="search-symbols" aria-labelledby="heading-symbols">
            <h2 id="heading-symbols">Słownik symboli</h2>
            <SymbolList symbols={symbols} />
          </section>
        )}

        {groupedSections.length > 0 && (
          <div className="card-sections">
            {groupedSections.map((section) => (
              <section
                key={section.suit}
                id={`sekcja-${section.suit}`}
                aria-labelledby={`heading-${section.suit}`}
              >
                <h2 id={`heading-${section.suit}`}>{section.label}</h2>
                <div className="card-grid">
                  {section.items.map((result) => (
                    <CardGridItem
                      key={result.card.id}
                      result={result}
                      fromSearch={currentSearchStr}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
        {hasQuery && named.length === 0 && topics.length > 0 && (
          <Topics hits={topics} query={query} total={topics.length} state={backState} />
        )}
      </div>
    </main>
  );
}

interface TopicsProps {
  hits: KnowledgeHit[];
  query: string;
  total: number;
  state: object;
}

/** Rozdziały, rozkłady, horoskopy i pojęcia pasujące do hasła. */
function Topics({ hits, query, total, state }: TopicsProps) {
  const shown = hits.slice(0, TOPICS);
  return (
    <section className="search-symbols" aria-labelledby="heading-topics">
      <h2 id="heading-topics">Wiedza, rozkłady i horoskopy</h2>
      <ul className="knowledge-hits">
        {shown.map((hit) => (
          <li key={hit.to}>
            <Link to={hit.to} state={state} className="symbol-entry">
              <span className="symbol-entry-name">{hit.title}</span>
              <span className="note">{hit.place}</span>
              <span>{hit.excerpt}</span>
            </Link>
          </li>
        ))}
      </ul>
      {total > shown.length && (
        <Link
          to={`/wiedza?dzial=start&szukaj=${encodeURIComponent(query)}`}
          className="text-link"
        >
          Pokaż wszystkie ({total})
        </Link>
      )}
    </section>
  );
}
