import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DomainStart } from '../components/start/DomainStart';
import { Tabs } from '../components/Tabs';
import { CardsPanel } from '../components/tarot/CardsPanel';
import { JournalPanel } from '../components/tarot/JournalPanel';
import { SpreadsPanel } from '../components/tarot/SpreadsPanel';
import { SymbolsPanel } from '../components/tarot/SymbolsPanel';
import { TAROT_SYMBOLS } from '../data/symbols';
import type { TarotTab } from '../utils/tarotUrl';

const TABS: Array<{ id: TarotTab; label: string }> = [
  { id: 'przeglad', label: 'Przegląd' },
  { id: 'rozklady', label: 'Rozkłady' },
  { id: 'karty', label: 'Karty' },
  { id: 'symbole', label: 'Symbole' },
  { id: 'dziennik', label: 'Dziennik' },
];

const LEADS: Record<TarotTab, string> = {
  przeglad: 'Zapytaj karty, poznaj je z bliska i zapisz, co mówią.',
  rozklady:
    'Wybierz rozkład do swojego pytania. Karty wylosujesz na ekranie albo wskażesz te, które leżą przed tobą.',
  karty: 'Wszystkie 78 kart: podróż przez Wielkie Arkana i cztery dwory Małych Arkanów.',
  symbole: `${TAROT_SYMBOLS.length} symboli z obrazów i korespondencji talii: co znaczą, skąd pochodzą i na których kartach je znajdziesz.`,
  dziennik: 'Wróć po czasie i dopisz, co się sprawdziło. Zapisy zostają tylko na tym urządzeniu.',
};

export function TarotPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('dzial');
  const { id: tab, label } = TABS.find(({ id }) => id === requested) ?? TABS[0];
  const search = searchParams.toString();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    document.title = tab === 'przeglad' ? 'Tarot | Wyrocznik' : `${label} | Tarot | Wyrocznik`;
  }, [tab, label]);

  useEffect(() => {
    try {
      sessionStorage.setItem('arkana_last_search', search ? `/tarot?${search}` : '/tarot');
    } catch {
      // ignore storage errors
    }
  }, [search]);

  return (
    <main className="page">
      <div className="container">
        <div className="page-head">
          <h1>Tarot</h1>
          <p className="lead">{LEADS[tab]}</p>
        </div>
        <Tabs
          items={TABS}
          value={tab}
          onChange={(id) => setSearchParams(id === 'przeglad' ? {} : { dzial: id }, { replace: true })}
          label="Części tarota"
          idPrefix="tarot"
        />
      </div>
      <div id="tarot-panel" role="tabpanel" aria-labelledby={`tarot-tab-${tab}`}>
        {tab === 'przeglad' && <DomainStart id="tarot" />}
        {tab === 'rozklady' && <SpreadsPanel />}
        {tab === 'karty' && <CardsPanel />}
        {tab === 'symbole' && <SymbolsPanel />}
        {tab === 'dziennik' && <JournalPanel />}
      </div>
    </main>
  );
}
