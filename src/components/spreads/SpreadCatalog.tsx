import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAiChat, type SavedChat } from '../../ai/chat';
import { CATALOG_CONTEXT, historyContext } from '../../ai/contexts';
import { HISTORY_SUMMARY } from '../../ai/summaries';
import { CARDS_BY_SLUG } from '../../data';
import { SPREAD_GUIDES } from '../../data/spreadGuides';
import { getSpreadById, TAROT_SPREADS } from '../../data/spreads';
import type { SpreadCategory } from '../../types/spreads';
import { formatCardsPl } from '../../utils/cardLabels';
import { loadReadings, type SavedReading } from '../../utils/readings';
import { cardsOf, MIN_READINGS_FOR_STATS, monthOf } from '../../utils/readingStats';
import { monthName, ReadingStats, type ReadingFilter } from './ReadingStats';
import { AiPanel, plainText } from '../AiPanel';
import { AiSummary } from '../AiSummary';
import { Eyebrow } from '../Eyebrow';
import { DomainStart } from '../start/DomainStart';
import { Tabs } from '../Tabs';
import { SpreadMiniDiagram } from './SpreadMiniDiagram';

type CatalogTab = 'Przegląd' | 'Wszystkie' | SpreadCategory;

const CATALOG_TABS: Array<{ id: CatalogTab; label: string }> = (
  [
    'Przegląd',
    'Wszystkie',
    'Codzienny wgląd',
    'Decyzja i odpowiedź',
    'Oś czasu',
    'Diagnoza i rada',
    'Relacje i harmonia',
    'Duchowość i rozwój',
    'Cykl i przestrzeń',
  ] as const
).map((category) => ({ id: category, label: category }));

const SIZES = [
  { id: 'dowolna', label: 'Dowolna', min: 1, max: 99 },
  { id: 'mala', label: 'Do 4 kart', min: 1, max: 4 },
  { id: 'srednia', label: 'Od 5 do 7 kart', min: 5, max: 7 },
  { id: 'duza', label: 'Od 8 do 10 kart', min: 8, max: 10 },
  { id: 'pelna', label: 'Ponad 10 kart', min: 11, max: 99 },
];

const DATE = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

export function SpreadCatalog() {
  const [searchParams] = useSearchParams();
  return searchParams.get('dzial') === 'zapisane' ? <SavedReadings /> : <Catalog />;
}

function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [savedCount] = useState(() => loadReadings().length);
  const [sizeId, setSizeId] = useState('dowolna');
  const requested = searchParams.get('dzial');
  const tab: CatalogTab = CATALOG_TABS.find((t) => t.id === requested)?.id ?? 'Przegląd';
  const size = SIZES.find((s) => s.id === sizeId)!;
  const spreads = TAROT_SPREADS.filter(
    (s) =>
      (tab === 'Wszystkie' || s.category === tab) &&
      s.slots.length >= size.min &&
      s.slots.length <= size.max
  );

  return (
    <main className="page">
      <div className="container">
        <div className="page-head">
          <h1>Rozkłady kart</h1>
          <p className="lead">
            Wybierz rozkład odpowiadający Twojemu pytaniu. Karty możesz wylosować na ekranie albo
            wskazać te, które leżą przed Tobą na stole.
          </p>
          <p className="note">
            Na podstawie książek Skye Alexander, Alli Alicji Chrzanowskiej, Wojciecha Jóźwiaka i Brigit
            Esselmont
          </p>
        </div>

        <Tabs
          items={CATALOG_TABS}
          value={tab}
          onChange={(id) => setSearchParams(id === 'Przegląd' ? {} : { dzial: id }, { replace: true })}
          label="Przeznaczenie rozkładu"
          idPrefix="rozklady"
        />

      </div>

      <div id="rozklady-panel" role="tabpanel" aria-label={tab}>
        {tab === 'Przegląd' && <DomainStart id="spreads" />}
        <div className="container">
          {tab !== 'Przegląd' && (
          <div className="catalog-filter">
            <div>
              <label htmlFor="spread-size">Liczba kart</label>
              <select
                id="spread-size"
                className="field"
                value={sizeId}
                onChange={(e) => setSizeId(e.target.value)}
              >
                {SIZES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <Link to="/rozklady?dzial=zapisane" id="saved-readings-link" className="text-link">
              Zapisane odczyty{savedCount > 0 && ` (${savedCount})`}
            </Link>
          </div>
          )}
          <SpreadAdvisor />
          {tab === 'Przegląd' ? null : spreads.length === 0 ? (
            <p>W tym dziale nie ma rozkładu o takiej liczbie kart. Zmień jeden z wyborów.</p>
          ) : (
            <div className="spread-grid">
              {spreads.map((spread) => (
                <Link
                  key={spread.id}
                  to={`/rozklady?rozklad=${spread.id}`}
                  id={`spread-card-${spread.id}`}
                  className="spread-tile"
                >
                  <SpreadMiniDiagram spread={spread} />
                  <Eyebrow parts={[spread.category, formatCardsPl(spread.slots.length)]} />
                  <h2 className="serif-title">{spread.name}</h2>
                  <p>{spread.purpose}</p>
                  <p className="note">{SPREAD_GUIDES[spread.id].when}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function SpreadAdvisor() {
  const ai = useAiChat({ context: CATALOG_CONTEXT });
  if (ai.status === 'unavailable') return null;
  return (
    <details className="table-settings spread-advisor">
      <summary>Dobierz rozkład do pytania z AI</summary>
      <AiPanel
        ai={ai}
        questions={[
          {
            label: 'Pomóż mi ułożyć pytanie',
            prompt:
              'Pomóż osobie ułożyć dobre pytanie do kart. Zapytaj krótko, czego dotyczy sprawa i co chce z niej wynieść. Po odpowiedzi zaproponuj dwa otwarte pytania i pasujący rozkład.',
          },
        ]}
        placeholder="Opisz sprawę, na przykład: waham się, czy zmienić pracę"
        sends="Do AI trafiają tylko opis sprawy i lista rozkładów."
        backUrl="/rozklady"
      />
    </details>
  );
}

const MIN_READINGS_FOR_AI = 3;

function HistoryAnalysis({ readings }: { readings: SavedReading[] }) {
  const context = useMemo(() => historyContext(readings), [readings]);
  const ai = useAiChat({ context });
  const summary = useAiChat({ context, thread: 'podsumowanie' });
  return (
    <AiSummary
      ai={summary}
      question={HISTORY_SUMMARY}
      title="Wzorce w Twoich odczytach"
      invitation="Tematy i karty, które wracają, oraz jedno pytanie, które warto teraz zadać."
      sends="Do AI trafiają pytania, daty i karty z 30 ostatnich odczytów. Notatki zostają na urządzeniu."
      backUrl="/rozklady?dzial=zapisane"
      onFollowUp={() => ai.continueFrom(summary.turns)}
      conversation={
        <AiPanel
          ai={ai}
          questions={[
            {
              label: 'Co powtarza się w moich odczytach?',
              prompt:
                'Znajdź dwa lub trzy wzorce, które wracają w tych odczytach: w kartach, żywiołach i w samych pytaniach. Podawaj daty i karty, na których się opierasz, i zaznacz, co może być zwykłym przypadkiem. Zakończ jednym pytaniem, które warto teraz zadać kartom.',
            },
            {
              label: 'Jak zmieniały się moje pytania?',
              prompt:
                'Prześledź pytania w kolejności czasu. Powiedz, co się w nich zmienia, co wraca bez odpowiedzi i jak można zapytać o to inaczej.',
            },
          ]}
          placeholder="Na przykład: kiedy pojawiały się Miecze?"
          sends="Do AI trafiają pytania, daty i karty z 30 ostatnich odczytów. Notatki zostają na urządzeniu."
          backUrl="/rozklady?dzial=zapisane"
        />
      }
    />
  );
}

function SavedReadings() {
  const [readings] = useState(loadReadings);
  const [filter, setFilter] = useState<ReadingFilter>(null);
  const shown = readings.filter(
    (reading) =>
      !filter ||
      (filter.by === 'card'
        ? cardsOf(reading).some((card) => card.slug === filter.id)
        : monthOf(reading) === filter.id)
  );
  return (
    <main className="page">
      <div className="container">
        <div className="page-topbar">
          <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
            <ol>
              <li>
                <Link to="/rozklady">Rozkłady</Link>
              </li>
              <li aria-current="page">Zapisane odczyty</li>
            </ol>
          </nav>
        </div>
        <div className="page-head">
          <h1>Zapisane odczyty</h1>
          <p className="lead">
            Wróć po czasie i dopisz, co się sprawdziło. Zapisy zostają tylko na tym urządzeniu.
          </p>
        </div>
      </div>
      {readings.length >= MIN_READINGS_FOR_AI && <HistoryAnalysis readings={readings} />}
      {readings.length >= MIN_READINGS_FOR_STATS && (
        <ReadingStats readings={readings} filter={filter} onFilter={setFilter} />
      )}
      <div className="container">
        {filter && (
          <p className="reading-filter" role="status">
            {filter.by === 'card'
              ? `Odczyty z kartą ${CARDS_BY_SLUG[filter.id].name}`
              : `Odczyty z miesiąca: ${monthName(filter.id)}`}
            {` (${shown.length})`}
            <button type="button" className="text-btn" onClick={() => setFilter(null)}>
              Pokaż wszystkie
            </button>
          </p>
        )}
        <ReadingList readings={shown} />
      </div>
    </main>
  );
}

/** Pierwszy akapit podsumowania AI, czyli odpowiedź na pytanie. */
const summaryLead = ({ turns }: SavedChat) =>
  plainText(turns.at(-1)!.text.split(/^#/m)[0]).trim();

function ReadingList({ readings }: { readings: SavedReading[] }) {
  if (readings.length === 0) {
    return (
      <p className="saved-readings">
        Nie masz jeszcze zapisanych odczytów. Ułóż karty w dowolnym rozkładzie i wybierz „Zapisz
        odczyt”.
      </p>
    );
  }
  return (
    <ul className="saved-readings">
      {readings.map((reading) => {
        const spread = getSpreadById(reading.spreadId);
        if (!spread) return null;
        const variant = spread.variants?.find(({ id }) => id === reading.variant);
        const name = variant ? `${spread.name}: ${variant.name}` : spread.name;
        const cards = [...spread.slots]
          .sort((a, b) => a.position - b.position)
          .flatMap((slot) => {
            const entry = reading.placed[slot.position];
            return entry && !entry.hidden ? [CARDS_BY_SLUG[entry.slug]] : [];
          });
        return (
          <li key={reading.id}>
            <div className="saved-cards" aria-hidden="true">
              {cards.slice(0, 3).map((card) => (
                <img key={card.id} src={card.image} alt="" className="card-img" loading="lazy" />
              ))}
            </div>
            <div className="text-block">
              <p className="note">{DATE.format(new Date(reading.savedAt))}</p>
              <h2>
                <Link
                  to={`/rozklady?rozklad=${spread.id}&odczyt=${reading.id}`}
                  className="text-link index-link"
                >
                  {reading.intention.trim() || name}
                </Link>
              </h2>
              {reading.intention.trim() && <p>{name}</p>}
              <p className="note">{cards.map((card) => card.name).join(', ')}</p>
              {reading.summary && <p>{summaryLead(reading.summary)}</p>}
              {reading.note.trim() && <p className="saved-note">{reading.note.trim()}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
