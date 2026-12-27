import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ALL_CARDS } from '../data';
import { CardGridItem } from '../components/CardGridItem';
import { Tabs } from '../components/Tabs';
import { DomainStart } from '../components/start/DomainStart';
import { SUIT_TABS } from '../utils/cardLabels';
import { searchCards } from '../utils/search';
import { loadNotedCards, loadRecentCards } from '../utils/visited';

const DECK_TABS = [
  { id: 'przeglad' as const, label: 'Przegląd' },
  { id: 'all' as const, label: 'Cała talia' },
  ...SUIT_TABS,
  { id: 'ostatnie' as const, label: 'Ostatnio oglądane' },
  { id: 'notatki' as const, label: 'Z notatkami' },
];

const OWN = {
  ostatnie: {
    load: loadRecentCards,
    empty: 'Tu pojawią się karty, które otworzysz.',
  },
  notatki: {
    load: loadNotedCards,
    empty: 'Na stronie każdej karty jest miejsce na notatkę. Karty z notatkami znajdziesz tutaj.',
  },
};
type DeckTab = (typeof DECK_TABS)[number]['id'];

export function DeckIndexPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('grupa');
  const activeTab: DeckTab = DECK_TABS.find((tab) => tab.id === requested)?.id ?? 'przeglad';
  const currentUrl = activeTab === 'przeglad' ? '/spis' : `/spis?grupa=${activeTab}`;

  useEffect(() => {
    document.title = 'Talia | Wyrocznik';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem('arkana_last_search', currentUrl);
    } catch {
      // ignore storage errors
    }
  }, [currentUrl]);

  const allWrapped = useMemo(() => searchCards(ALL_CARDS, ''), []);
  const own = activeTab === 'ostatnie' || activeTab === 'notatki' ? OWN[activeTab] : null;
  const ownCards = useMemo(() => own?.load() ?? [], [own]);
  const sections = SUIT_TABS.filter((suit) => activeTab === 'all' || suit.id === activeTab);

  return (
    <main className="page">
      <div className="container">
        <div className="page-head">
          <h1>Talia</h1>
          <p className="lead">
            Wszystkie 78 kart: podróż przez Wielkie Arkana i cztery dwory Małych Arkanów.
          </p>
        </div>

        <Tabs
          items={DECK_TABS}
          value={activeTab}
          onChange={(id) => setSearchParams(id === 'przeglad' ? {} : { grupa: id }, { replace: true })}
          label="Grupy kart"
          idPrefix="talia"
        />

      </div>

      <div id="talia-panel" role="tabpanel" aria-labelledby={`talia-tab-${activeTab}`}>
        {activeTab === 'przeglad' && <DomainStart id="index" />}
        <div className="container card-sections">
          {own &&
            (ownCards.length > 0 ? (
              <div className="card-grid">
                {allWrapped
                  .filter((r) => ownCards.includes(r.card))
                  .sort((a, b) => ownCards.indexOf(a.card) - ownCards.indexOf(b.card))
                  .map((result) => (
                    <CardGridItem key={result.card.id} result={result} fromSearch={currentUrl} captionKeyword />
                  ))}
              </div>
            ) : (
              <p>{own.empty}</p>
            ))}
          {sections.map((section) => (
            <section
              key={section.id}
              id={`spis-${section.id}`}
              aria-labelledby={`heading-spis-${section.id}`}
            >
              <h2
                id={`heading-spis-${section.id}`}
                className={activeTab === 'all' ? undefined : 'sr-only'}
              >
                {section.label}
              </h2>
              <div className="card-grid">
                {allWrapped
                  .filter((r) => r.card.suit === section.id)
                  .map((result) => (
                    <CardGridItem
                      key={result.card.id}
                      result={result}
                      fromSearch={currentUrl}
                      captionKeyword
                    />
                  ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
