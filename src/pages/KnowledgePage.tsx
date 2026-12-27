import { useEffect, useRef, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CardLink } from '../components/CardLink';
import { CourtTable } from '../components/diagrams/CourtTable';
import { ElementWheel } from '../components/diagrams/ElementWheel';
import { ReversedMethods } from '../components/diagrams/ReversedMethods';
import { TarotTimeline } from '../components/diagrams/TarotTimeline';
import { TreeOfLife } from '../components/diagrams/TreeOfLife';
import { KnowledgeArticle } from '../components/KnowledgeArticle';
import { MonthPlan } from '../components/MonthPlan';
import { QuestionHelper } from '../components/QuestionHelper';
import { Tabs } from '../components/Tabs';
import { CardQuiz } from '../components/tools/CardQuiz';
import { ChanceTool } from '../components/tools/ChanceTool';
import { ChapterList } from '../components/tools/ChapterList';
import { FactOrLegend } from '../components/tools/FactOrLegend';
import { Glossary } from '../components/tools/Glossary';
import { KnowledgeSearch } from '../components/tools/KnowledgeSearch';
import { LearningPaths } from '../components/tools/LearningPaths';
import { PairExplorer } from '../components/tools/PairExplorer';
import { PracticeReading } from '../components/tools/PracticeReading';
import { ReplyPractice } from '../components/tools/ReplyPractice';
import { SignificatorFinder } from '../components/tools/SignificatorFinder';
import { SimilarCards } from '../components/tools/SimilarCards';
import { getCardBySlug } from '../data';
import { JOURNEY, JOURNEY_CIRCLES, type JourneyStation } from '../data/journey';
import { KNOWLEDGE } from '../data/knowledge';
import { DomainStart } from '../components/start/DomainStart';
import { cardNumeral } from '../utils/cardLabels';
import { rememberChapter } from '../utils/visited';

const KNOWLEDGE_TABS = [
  { id: 'przeglad' as const, label: 'Przegląd' },
  { id: 'start' as const, label: 'Start' },
  { id: 'cwiczenia' as const, label: 'Ćwiczenia' },
  { id: 'droga' as const, label: 'Droga Głupca' },
  { id: 'drzewo' as const, label: 'Drzewo Życia' },
  { id: 'intuicja' as const, label: 'Intuicja' },
  { id: 'praktyka' as const, label: 'Praktyka' },
  { id: 'czytanie' as const, label: 'Czytanie kart' },
  { id: 'etyka' as const, label: 'Etyka' },
  { id: 'historia' as const, label: 'Historia' },
  { id: 'slownik' as const, label: 'Słownik' },
];
type KnowledgeTab = (typeof KNOWLEDGE_TABS)[number]['id'];

const OWN_LEADS = {
  przeglad: 'Nauka tarota od pierwszej karty po własny sposób czytania.',
  droga:
    'Wielkie Arkana jako jedna opowieść: wędrówka Głupca przez trzy kręgi, od lęku do miłości bez wyjątków.',
  drzewo:
    'Dziesięć sefir i dwadzieścia dwie ścieżki, na których leżą wszystkie karty talii. Wybierz miejsce na drzewie.',
  slownik: 'Najważniejsze pojęcia w jednym miejscu, z odnośnikiem do rozdziału, który je rozwija.',
};

/** Rozdziały, których treść pokazuje diagram. */
const DIAGRAMS: Record<string, ReactNode> = {
  'zywioly-w-parach': <ElementWheel />,
  'os-czasu': <TarotTimeline />,
  sygnifikator: <SignificatorFinder />,
};

/** Narzędzia, pod którymi zostaje cała treść rozdziału. */
const TOOLS: Record<string, ReactNode> = {
  miesiac: <MonthPlan />,
  pytania: <QuestionHelper />,
  dworskie: <CourtTable />,
  odwrocone: <ReversedMethods />,
  laczenie: <PairExplorer />,
  przypadek: <ChanceTool />,
  'szukaj-w-wiedzy': <KnowledgeSearch />,
  sciezki: <LearningPaths />,
  fiszki: <CardQuiz />,
  'podobne-karty': <SimilarCards />,
  'odczyt-na-probe': <PracticeReading />,
  'co-odpowiesz': <ReplyPractice />,
  'fakt-czy-legenda': <FactOrLegend />,
};

export function KnowledgePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('dzial');
  const activeTab: KnowledgeTab =
    KNOWLEDGE_TABS.find((tab) => tab.id === requested)?.id ??
    (searchParams.has('szukaj') || searchParams.has('rozdzial') ? 'start' : 'przeglad');
  const currentUrl = activeTab === 'przeglad' ? '/wiedza' : `/wiedza?dzial=${activeTab}`;

  useEffect(() => {
    document.title = 'Wiedza | Wyrocznik';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    if (activeTab !== 'przeglad') rememberChapter(activeTab);
    try {
      sessionStorage.setItem('arkana_last_search', currentUrl);
    } catch {
      // ignore storage errors
    }
  }, [activeTab, currentUrl]);

  return (
    <main className="page detail-page">
      <div className="container">
        <div className="page-head">
          <h1>Wiedza</h1>
          <p className="lead">
            {activeTab === 'przeglad' ||
            activeTab === 'droga' ||
            activeTab === 'drzewo' ||
            activeTab === 'slownik'
              ? OWN_LEADS[activeTab]
              : KNOWLEDGE[activeTab].lead}
          </p>
        </div>
        <Tabs
          items={KNOWLEDGE_TABS}
          value={activeTab}
          onChange={(id) => setSearchParams(id === 'przeglad' ? {} : { dzial: id }, { replace: true })}
          label="Działy wiedzy"
          idPrefix="wiedza"
        />
      </div>

      <div id="wiedza-panel" role="tabpanel" aria-labelledby={`wiedza-tab-${activeTab}`}>
        {activeTab === 'przeglad' ? (
          <DomainStart id="knowledge" />
        ) : activeTab === 'droga' ? (
          <Journey />
        ) : activeTab === 'drzewo' ? (
          <TreeOfLife />
        ) : activeTab === 'slownik' ? (
          <Glossary />
        ) : (
          <>
            {KNOWLEDGE[activeTab].groups && (
              <ChapterList part={KNOWLEDGE[activeTab]} base={`/wiedza?dzial=${activeTab}`} />
            )}
            <div className="container knowledge">
              {KNOWLEDGE[activeTab].sections.map((section) => (
                <KnowledgeArticle
                  key={section.id}
                  section={section}
                  diagram={DIAGRAMS[section.id]}
                  tool={TOOLS[section.id]}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

/** Wypełnia ścieżkę do miejsca, do którego doszło czytanie. */
function useJourneyPath() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stations = [...ref.current!.querySelectorAll<HTMLElement>('.journey-station')];
    let frame = 0;
    function update() {
      frame = 0;
      const readingLine = window.innerHeight * 0.55;
      const boxes = stations.map((station) => station.getBoundingClientRect());
      stations.forEach((station, i) => {
        const walked = (readingLine - boxes[i].top) / boxes[i].height;
        station.style.setProperty('--walked', Math.min(Math.max(walked, 0), 1).toFixed(3));
        station.classList.toggle('is-reached', walked > 0);
      });
    }
    function schedule() {
      frame ||= requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return ref;
}

function Journey() {
  const pathRef = useJourneyPath();
  return (
    <div ref={pathRef}>
      {JOURNEY_CIRCLES.map((circle) => (
        <section
          key={circle.id}
          className={circle.id === 'drugi' ? 'journey-circle is-washed' : 'journey-circle'}
          aria-labelledby={`krag-${circle.id}`}
        >
          <div className="container">
            <h2 id={`krag-${circle.id}`} className="section-title">
              {circle.title}
            </h2>
            <p>{circle.intro}</p>
            <ol className="journey-stations">
              {JOURNEY.filter((station) => station.circle === circle.id).map((station) => (
                <Station key={station.slug} station={station} />
              ))}
            </ol>
            {circle.id === 'trzeci' && (
              <p className="note">
                Synteza na podstawie: Alla Alicja Chrzanowska, „Misterium Tarota. Arkana Wielkie”.
                Kolejność stacji jest zgodna z książką, dlatego Sprawiedliwość poprzedza Pustelnika,
                a Moc otwiera drugi krąg. Numery przy kartach odpowiadają talii w aplikacji.
              </p>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

function Station({ station }: { station: JourneyStation }) {
  const card = getCardBySlug(station.slug)!;
  return (
    <li className="journey-station">
      <span className="journey-dot" aria-hidden="true" />
      <CardLink
        to={`/karta/${card.slug}`}
        state={{ fromSearch: '/wiedza?dzial=droga', fromLabel: 'Wróć do drogi Głupca' }}
        className="card-tile"
      >
        <img
          src={card.image}
          alt=""
          width={300}
          height={500}
          loading="lazy"
          className="card-img"
        />
        <span className="caption">
          <span className="caption-numeral">{cardNumeral(card)}</span>
          <span className="caption-name">{card.name}</span>
        </span>
      </CardLink>
      <div>
        <h3 id={`stacja-${station.slug}`} className="serif-title">
          {station.theme}
        </h3>
        <p>{station.story}</p>
        <dl className="definitions">
          <div>
            <dt>Lekcja</dt>
            <dd>{station.lesson}</dd>
          </div>
          <div>
            <dt>Pułapka</dt>
            <dd>{station.trap}</dd>
          </div>
          <div>
            <dt>Pytanie</dt>
            <dd>{station.question}</dd>
          </div>
        </dl>
      </div>
    </li>
  );
}
