import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SymbolMap } from '../components/diagrams/SymbolMap';
import { SymbolList } from '../components/SymbolList';
import { Tabs } from '../components/Tabs';
import { getCardBySlug } from '../data';
import { SYMBOL_CATEGORIES, TAROT_SYMBOLS } from '../data/symbols';
import { searchSymbols } from '../utils/symbolLinks';
import { IconField } from '../components/IconField';

const SYMBOL_TABS = [
  { id: 'wszystkie' as const, label: 'Wszystkie' },
  { id: 'mapa' as const, label: 'Mapa powiązań' },
  ...SYMBOL_CATEGORIES.map(({ id, label }) => ({ id, label })),
];
type SymbolTab = (typeof SYMBOL_TABS)[number]['id'];

export function SymbolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('kategoria');
  const activeTab: SymbolTab = SYMBOL_TABS.find((tab) => tab.id === requested)?.id ?? 'wszystkie';
  const requestedQuery = searchParams.get('szukaj') ?? '';
  const [query, setQuery] = useState(requestedQuery);

  // Odnośnik z menu zmienia adres bez udziału pola, więc pole musi za nim nadążyć.
  useEffect(() => setQuery(requestedQuery), [requestedQuery]);

  useEffect(() => {
    document.title = 'Symbole | Wyrocznik';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const params = searchParams.toString();
    try {
      sessionStorage.setItem('arkana_last_search', params ? `/symbole?${params}` : '/symbole');
    } catch {
      // ignore storage errors
    }
  }, [searchParams]);

  const mapCard = getCardBySlug(searchParams.get('karta') ?? '') ?? getCardBySlug('13-smierc')!;
  const found = useMemo(
    () => (query.trim() ? searchSymbols(query, true) : TAROT_SYMBOLS),
    [query]
  );
  const sections = SYMBOL_CATEGORIES.filter(
    (category) => activeTab === 'wszystkie' || category.id === activeTab
  )
    .map((category) => ({
      ...category,
      symbols: found.filter((symbol) => symbol.category === category.id),
    }))
    .filter((category) => category.symbols.length > 0);

  function setParam(name: string, value: string) {
    const next = new URLSearchParams(searchParams);
    // Szukanie dotyczy słownika, więc z mapy wraca do listy haseł.
    if (name === 'szukaj' && activeTab === 'mapa') next.delete('kategoria');
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next, { replace: true });
  }

  return (
    <main className="page">
      <div className="container">
        <div className="page-head">
          <h1>Symbole</h1>
          <p className="lead">
            {TAROT_SYMBOLS.length} symboli z obrazów i korespondencji talii: co znaczą, skąd
            pochodzą i na których kartach je znajdziesz.
          </p>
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
              onChange={(e) => {
                setQuery(e.target.value);
                setParam('szukaj', e.target.value);
              }}
            />
          </IconField>
        </div>

        <Tabs
          items={SYMBOL_TABS}
          value={activeTab}
          onChange={(id) => setParam('kategoria', id === 'wszystkie' ? '' : id)}
          label="Kategorie symboli"
          idPrefix="symbole"
        />

        <div
          className="card-sections"
          id="symbole-panel"
          role="tabpanel"
          aria-labelledby={`symbole-tab-${activeTab}`}
        >
          {activeTab === 'mapa' && (
            <SymbolMap
              center={mapCard}
              onCenter={(slug) => setParam('karta', slug)}
              back={{
                fromSearch: `/symbole?kategoria=mapa&karta=${mapCard.slug}`,
                fromLabel: 'Wróć do mapy powiązań',
              }}
            />
          )}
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
          {sections.length === 0 && activeTab !== 'mapa' && (
            <div className="empty-state">
              <h2>Nie znaleziono symbolu</h2>
              <p>
                Brak haseł dla „{query}”
                {activeTab === 'wszystkie' ? '.' : ' w tej kategorii.'} Spróbuj krótszego słowa.
              </p>
              <button type="button" className="btn" onClick={() => {
                  setQuery('');
                  setSearchParams({});
                }}>
                Pokaż wszystkie symbole
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
