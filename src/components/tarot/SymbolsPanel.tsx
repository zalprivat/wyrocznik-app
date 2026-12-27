import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getCardBySlug } from '../../data';
import { SYMBOL_CATEGORIES, TAROT_SYMBOLS } from '../../data/symbols';
import { searchSymbols } from '../../utils/symbolLinks';
import { tarotUrl } from '../../utils/tarotUrl';
import { useUrlQuery } from '../../utils/urlQuery';
import { SymbolMap } from '../diagrams/SymbolMap';
import { IconField } from '../IconField';
import { SymbolList } from '../SymbolList';
import { FilterBar } from './FilterBar';

const FILTERS = [
  { id: 'wszystkie' as const, label: 'Wszystkie' },
  ...SYMBOL_CATEGORIES.filter(({ isMatch }) => !isMatch).map(({ id, label }) => ({ id, label })),
  { id: 'odpowiedniki' as const, label: 'Odpowiedniki' },
];
type SymbolFilter = (typeof FILTERS)[number]['id'];

export function SymbolsPanel() {
  const [searchParams] = useSearchParams();
  return searchParams.get('kategoria') === 'mapa' ? <MapView /> : <Dictionary />;
}

function MapView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const card = getCardBySlug(searchParams.get('karta') ?? '') ?? getCardBySlug('13-smierc')!;
  return (
    <div className="container card-sections">
      <Link to={tarotUrl('symbole')} replace className="text-link panel-back">
        Wróć do słownika symboli
      </Link>
      <SymbolMap
        center={card}
        onCenter={(slug) =>
          setSearchParams({ dzial: 'symbole', kategoria: 'mapa', karta: slug }, { replace: true })
        }
        back={{
          fromSearch: tarotUrl('symbole', { kategoria: 'mapa', karta: card.slug }),
          fromLabel: 'Wróć do mapy powiązań',
        }}
      />
    </div>
  );
}

function Dictionary() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('kategoria');
  const [query, setQuery] = useUrlQuery(searchParams.get('szukaj') ?? '', (value) =>
    setParam('szukaj', value)
  );
  const isMatch = SYMBOL_CATEGORIES.some((category) => category.isMatch && category.id === requested);
  const filter: SymbolFilter = isMatch
    ? 'odpowiedniki'
    : (FILTERS.find(({ id }) => id === requested)?.id ?? 'wszystkie');

  const found = useMemo(() => (query.trim() ? searchSymbols(query, true) : TAROT_SYMBOLS), [query]);
  const sections = SYMBOL_CATEGORIES.filter(
    (category) =>
      filter === 'wszystkie' ||
      category.id === filter ||
      (filter === 'odpowiedniki' && category.isMatch)
  )
    .map((category) => ({
      ...category,
      symbols: found.filter((symbol) => symbol.category === category.id),
    }))
    .filter((category) => category.symbols.length > 0);

  function setParam(name: string, value: string) {
    const next = new URLSearchParams(searchParams);
    next.delete('rozdzial');
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next, { replace: true });
  }

  return (
    <div className="container">
      <div className="panel-tools">
        <label htmlFor="symbol-search" className="sr-only">
          Szukaj w słowniku symboli
        </label>
        <IconField kind="search" className="symbol-search">
          <input
            id="symbol-search"
            type="search"
            className="field"
            placeholder="Szukaj, np. wąż, Hermes, nadzieja"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </IconField>
        <Link to={tarotUrl('symbole', { kategoria: 'mapa' })} className="btn">
          Mapa powiązań
        </Link>
      </div>
      <FilterBar
        label="Rodzaj symboli"
        options={FILTERS}
        value={filter}
        onChange={(id) => setParam('kategoria', id === 'wszystkie' ? '' : id)}
      />
      <div className="card-sections">
        {sections.map((section) => (
          <section key={section.id} aria-labelledby={`heading-${section.id}`}>
            <div className="symbol-section-head">
              <h2 id={`heading-${section.id}`} className="serif-title">
                {section.label}
              </h2>
              <p>{section.intro}</p>
            </div>
            <SymbolList symbols={section.symbols} />
          </section>
        ))}
        {sections.length === 0 && (
          <div className="empty-state">
            <h2>Nie znaleziono symbolu</h2>
            <p>
              Brak haseł dla „{query}”
              {filter === 'wszystkie' ? '.' : ' w tej kategorii.'} Spróbuj krótszego słowa.
            </p>
            <button
              type="button"
              className="btn"
              onClick={() => setSearchParams({ dzial: 'symbole' }, { replace: true })}
            >
              Pokaż wszystkie symbole
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
