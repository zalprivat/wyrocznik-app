import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAiChat, type SavedChat } from '../../ai/chat';
import { historyContext } from '../../ai/contexts';
import { HISTORY_SUMMARY } from '../../ai/summaries';
import { CARDS_BY_SLUG } from '../../data';
import { getSpreadById } from '../../data/spreads';
import { loadReadings, type SavedReading } from '../../utils/readings';
import { cardsOf, MIN_READINGS_FOR_STATS, monthOf } from '../../utils/readingStats';
import { tarotUrl } from '../../utils/tarotUrl';
import { loadNotedCards, loadRecentCards } from '../../utils/visited';
import { AiPanel, plainText } from '../AiPanel';
import { AiSummary } from '../AiSummary';
import { monthName, ReadingStats, type ReadingFilter } from '../spreads/ReadingStats';
import { CardGrid } from './CardsPanel';
import { FilterBar } from './FilterBar';

const DATE = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

const VIEWS = [
  { id: 'odczyty' as const, label: 'Odczyty' },
  { id: 'notatki' as const, label: 'Notatki' },
  { id: 'ostatnie' as const, label: 'Ostatnio oglądane' },
];

const OWN_CARDS = {
  notatki: {
    load: loadNotedCards,
    empty: 'Na stronie każdej karty jest miejsce na notatkę. Karty z notatkami znajdziesz tutaj.',
  },
  ostatnie: { load: loadRecentCards, empty: 'Tu pojawią się karty, które otworzysz.' },
};

export function JournalPanel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const view = VIEWS.find(({ id }) => id === searchParams.get('widok'))?.id ?? 'odczyty';
  return (
    <>
      <div className="container">
        <FilterBar
          label="Zapiski"
          options={VIEWS}
          value={view}
          onChange={(id) =>
            setSearchParams({ dzial: 'dziennik', ...(id !== 'odczyty' && { widok: id }) }, { replace: true })
          }
        />
      </div>
      {view === 'odczyty' ? <SavedReadings /> : <OwnCards key={view} view={view} />}
    </>
  );
}

function OwnCards({ view }: { view: keyof typeof OWN_CARDS }) {
  const { load, empty } = OWN_CARDS[view];
  const [cards] = useState(load);
  return (
    <div className="container panel-body">
      {cards.length > 0 ? (
        <CardGrid cards={cards} fromSearch={tarotUrl('dziennik', { widok: view })} />
      ) : (
        <p>{empty}</p>
      )}
    </div>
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
      backUrl={tarotUrl('dziennik')}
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
          backUrl={tarotUrl('dziennik')}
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
    <div className="panel-body">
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
    </div>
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
