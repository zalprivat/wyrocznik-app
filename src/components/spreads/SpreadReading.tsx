import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAiChat, type AiChat, type AiQuestion, type SavedChat } from '../../ai/chat';
import { spreadContext } from '../../ai/contexts';
import { SPREAD_SUMMARY } from '../../ai/summaries';
import { CARDS_BY_SLUG } from '../../data';
import { getJourneyStation } from '../../data/journey';
import { getNumberEntry } from '../../data/numerology';
import { SPREAD_GUIDES } from '../../data/spreadGuides';
import { TAROK_VIEWS } from '../../data/tarok';
import type { TarotSpread } from '../../types/spreads';
import { numberedCardName } from '../../utils/cardLabels';
import { formatReduction } from '../../utils/numerology';
import type { TableState } from '../../utils/readings';
import { getMoment } from '../../utils/sky';
import {
  resolvePrimaryElement,
  type FilledSlotAnalysis,
  type SpreadAnalysisResult,
} from '../../utils/spreadAnalysis';
import {
  getArcanaFamilies,
  getAreaReading,
  getSharedAstrology,
  getSharedSymbols,
  getTempo,
  READING_AREAS,
  summarizeGroups,
  type SharedSymbol,
} from '../../utils/spreadInsights';
import type { ElementName } from '../../data/elementPairs';
import { AiPanel } from '../AiPanel';
import { AiSummary } from '../AiSummary';
import { ElementWheel } from '../diagrams/ElementWheel';
import { Eyebrow } from '../Eyebrow';
import { Keywords } from '../Keywords';
import { Tabs } from '../Tabs';
import { CardCompare } from './CardCompare';
import { IconField } from '../IconField';

const READING_TABS = [
  { id: 'karty' as const, label: 'Karta po karcie' },
  { id: 'ai' as const, label: 'Rozmowa z AI' },
  { id: 'calosc' as const, label: 'Całość' },
  { id: 'powiazania' as const, label: 'Powiązania' },
  { id: 'symbole' as const, label: 'Symbole i niebo' },
  { id: 'rada' as const, label: 'Podsumowanie i notatki' },
];
export type ReadingTab = (typeof READING_TABS)[number]['id'];

interface SpreadReadingProps {
  spread: TarotSpread;
  analysis: SpreadAnalysisResult;
  table: TableState;
  tab: ReadingTab;
  onTabChange: (tab: ReadingTab) => void;
  onNoteChange: (note: string) => void;
  onChatChange: (chat: SavedChat | undefined) => void;
  onSummaryChange: (summary: SavedChat | undefined) => void;
  /** Brak funkcji oznacza odczyt już zapisany. */
  onSave?: () => void;
  spreadUrl: string;
}

/** Zadaje pytanie i pokazuje rozmowę; brak funkcji oznacza, że AI jest tu niedostępne. */
interface WithAi {
  onAskAi?: (question: AiQuestion) => void;
}

export function SpreadReading(props: SpreadReadingProps) {
  const { spread, analysis, table, tab, onTabChange, onChatChange } = props;
  const context = useMemo(
    () => spreadContext(spread, analysis, table),
    [spread, analysis, table]
  );
  const ai = useAiChat({ context, saved: { chat: table.chat, onChange: onChatChange } });
  const summary = useAiChat({
    context,
    saved: { chat: table.summary, onChange: props.onSummaryChange },
  });

  function openChat() {
    onTabChange('ai');
    requestAnimationFrame(() =>
      document.getElementById('odczyt-panel')?.scrollIntoView({ block: 'start' })
    );
  }
  function askAi(question: AiQuestion) {
    openChat();
    void ai.ask(question);
  }
  const addToNote = (text: string) =>
    props.onNoteChange(`${table.note.trimEnd()}${table.note.trim() ? '\n\n' : ''}${text}\n`);
  const onAskAi = ai.status === 'unavailable' ? undefined : askAi;

  return (
    <div id="spread-reading-analysis">
      <AiSummary
        ai={summary}
        question={SPREAD_SUMMARY}
        title="Odpowiedź w skrócie"
        invitation={
          analysis.isComplete
            ? 'Cały rozkład w jednym obrazie: odpowiedź na pytanie, główny wątek, najważniejsze karty i następny krok.'
            : 'Możesz podsumować odkryte karty już teraz albo poczekać, aż odkryjesz wszystkie.'
        }
        sends="Do AI trafiają pytanie i odkryte karty, bez notatek."
        backUrl={props.spreadUrl}
        reversedSlugs={analysis.slotAnalyses
          .filter((item) => item.isReversed)
          .map((item) => item.card.slug)}
        canStartItself={analysis.isComplete}
        onFollowUp={() => {
          ai.continueFrom(summary.turns);
          openChat();
        }}
        onAddToNote={addToNote}
      />
      <div className="wash-strip reading-head">
        <div className="container">
          <div className="page-head">
            <Eyebrow
              parts={
                analysis.isComplete
                  ? ['Pełne odczytanie rozkładu']
                  : ['Podgląd cząstkowy', `Odkryto ${analysis.filledCount} z ${analysis.totalCount}`]
              }
            />
            <h2 id="reading-heading" className="section-title">
              Omówienie rozkładu
            </h2>
            {table.intention.trim() && <p className="lead">„{table.intention.trim()}”</p>}
          </div>
          <Tabs
            items={READING_TABS}
            value={tab}
            onChange={onTabChange}
            label="Części omówienia"
            idPrefix="odczyt"
          />
        </div>
      </div>
      <div
        id="odczyt-panel"
        className="container section"
        role="tabpanel"
        aria-labelledby={`odczyt-tab-${tab}`}
      >
        {tab === 'karty' && <CardByCard {...props} onAskAi={onAskAi} />}
        {tab === 'ai' && <Conversation {...props} ai={ai} onAddToNote={addToNote} />}
        {tab === 'calosc' && <Overview {...props} />}
        {tab === 'powiazania' && <Connections {...props} onAskAi={onAskAi} />}
        {tab === 'symbole' && <SymbolsAndSky {...props} />}
        {tab === 'rada' && <Summary {...props} />}
      </div>
    </div>
  );
}

/* ---------- Karta po karcie ---------- */

/** W większych rozkładach opis ogólny i cień są zwinięte, żeby dało się objąć całość. */
const MAX_FULL_READINGS = 5;

function CardByCard({ analysis, table, spreadUrl, onAskAi }: SpreadReadingProps & WithAi) {
  return (
    <div className="slot-readings">
      {analysis.slotAnalyses.map((item) => (
        <SlotReading
          key={item.slot.position}
          item={item}
          table={table}
          spreadUrl={spreadUrl}
          compact={analysis.totalCount > MAX_FULL_READINGS}
          onAskAi={onAskAi}
        />
      ))}
    </div>
  );
}

function SlotReading({
  item,
  table,
  spreadUrl,
  compact,
  onAskAi,
}: {
  item: FilledSlotAnalysis;
  table: TableState;
  spreadUrl: string;
  compact: boolean;
} & WithAi) {
  const { card, slot, isReversed } = item;
  const areaText = getAreaReading(card, isReversed, table.area);
  const areaLabel = READING_AREAS.find((a) => a.id === table.area)!.label;
  const station = getJourneyStation(card.slug);
  const clarifierEntry = table.placed[slot.position]?.clarifier;
  const clarifier = clarifierEntry && CARDS_BY_SLUG[clarifierEntry.slug];
  const { astrology, elementDetail, kabbalah, numerology, polarityAndTiming } =
    card.esotericCorrespondences;

  const blocks = [
    ...(areaText ? [[areaLabel, areaText]] : []),
    // Miejsce i wybrany obszar mogą wskazywać ten sam fragment opisu.
    ...(item.focusReading !== areaText ? [[item.focusLabel, item.focusReading]] : []),
    ...(item.adviceText !== item.focusReading ? [['Wskazówka praktyczna', item.adviceText]] : []),
  ];
  const background = [
    ['Znaczenie ogólne', item.generalSummary],
    [item.nuanceLabel, item.nuanceText],
  ].filter(([, text]) => text !== item.focusReading);

  return (
    <article id={`odczyt-${slot.position}`} className="slot-reading">
      <div className="slot-reading-media">
        <img
          src={card.image}
          alt=""
          loading="lazy"
          className={`card-img${isReversed ? ' is-reversed' : ''}`}
        />
        <Link
          to={`/karta/${card.slug}${isReversed ? '?orientacja=odwrocona' : ''}`}
          state={{ fromSearch: spreadUrl, fromLabel: 'Wróć do rozkładu' }}
          className="text-link"
        >
          Pełny opis karty
        </Link>
        {onAskAi && (
          <button
            type="button"
            className="text-btn"
            aria-label={`Zapytaj AI o kartę ${card.name}`}
            onClick={() =>
              onAskAi({
                label: `Co mówi ${card.name} w miejscu „${slot.label}”?`,
                prompt: `Rozwiń znaczenie karty ${card.name} w miejscu ${slot.position} („${slot.label}”) wobec pytania osoby. Pokaż, jak sąsiednie i powiązane karty zmieniają jej sens, i zakończ jednym pytaniem do namysłu.`,
              })
            }
          >
            Zapytaj AI
          </button>
        )}
      </div>

      <div>
        <Eyebrow
          parts={[`Miejsce ${slot.position}`, isReversed ? 'Pozycja odwrócona' : 'Pozycja prosta']}
        />
        <h3 className="serif-title">{numberedCardName(card)}</h3>
        <p>
          <strong>{slot.label}.</strong> {slot.meaning}
        </p>
        <Keywords items={item.activeKeywords} label="Słowa kluczowe" />

        <div className="reading-blocks">
          {[...blocks, ...(compact ? [] : background)].map(([title, text]) => (
            <div key={title} className="text-block">
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>

        {clarifier && clarifierEntry && (
          <div className="person-card">
            <img
              src={clarifier.image}
              alt=""
              className={`card-img${clarifierEntry.isReversed ? ' is-reversed' : ''}`}
            />
            <div className="text-block">
              <p className="note">Karta wyjaśniająca</p>
              <h4>
                {clarifier.name}
                {clarifierEntry.isReversed && ' (odwrócona)'}
              </h4>
              <p>
                {clarifierEntry.isReversed
                  ? clarifier.generalMeaning.reversed.summary
                  : clarifier.generalMeaning.upright.summary}
              </p>
            </div>
          </div>
        )}

        <details className="table-settings">
          <summary>Więcej o tej karcie w rozkładzie</summary>
          <dl className="definitions">
            {(
              [
                ...(compact ? background : []),
                ['Rada do rozkładów', card.practicalGuidance.readingInSpreadTip],
                ['Inne spojrzenie', TAROK_VIEWS[card.slug]],
                ['Droga Głupca', station && `${station.theme}. ${station.lesson}`],
                ['Tempo', polarityAndTiming.divinatoryTiming],
                ['Żywioł', elementDetail.name],
                ['Astrologia', astrology.correspondence],
                ['Numerologia', numerology.numberLabel],
                ['Kabała', kabbalah.pathOrSephira],
              ] as Array<[string, string | undefined]>
            ).map(
              ([term, text]) =>
                text && (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{text}</dd>
                  </div>
                )
            )}
            <div>
              <dt>Archetyp</dt>
              <dd>
                {item.archetypeHeadline}
                {item.mythNote && <p>{item.mythNote}</p>}
              </dd>
            </div>
            {item.keySymbols.map((sym) => (
              <div key={sym.name}>
                <dt>
                  {sym.name}
                  <span className="meta-label">Symbol na karcie</span>
                </dt>
                <dd>{sym.meaning}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </article>
  );
}

/* ---------- Rozmowa z AI ---------- */

const READING: AiQuestion = {
  label: 'Odczytaj cały rozkład',
  prompt:
    'Odczytaj cały rozkład jako jedną opowieść, która odpowiada na pytanie osoby. Zacznij od odpowiedzi w dwóch lub trzech zdaniach. Potem w 2–4 częściach z nagłówkami poprowadź przez karty tak, jak się łączą, a nie po kolei. Zakończ częścią „Co możesz zrobić” z jednym lub dwoma konkretnymi krokami.',
};
const LINKED: AiQuestion[] = [
  {
    label: 'Zbadaj powiązania',
    prompt:
      'Przeanalizuj powiązania w tym rozkładzie. Wybierz trzy lub cztery najważniejsze: pary, żywioły, liczby, wspólne symbole, brakujące elementy albo karty, które sobie przeczą. Przy każdym powiedz, na czym polega i co zmienia w odpowiedzi na pytanie. Na końcu wskaż kartę, od której zależy reszta, i uzasadnij wybór.',
  },
  {
    label: 'Pokaż drugą stronę',
    prompt:
      'Zaproponuj inne, równie uprawnione odczytanie tego rozkładu: co widać, jeśli za główną uzna się inną kartę albo spojrzy z perspektywy, którą łatwo pominąć? Powiedz, po czym osoba może poznać, które odczytanie jest jej bliższe.',
  },
];
const ASK_ME: AiQuestion = {
  label: 'Zadaj mi pytania',
  prompt:
    'Zamiast interpretować, pomóż osobie odczytać karty samodzielnie. Zadaj trzy pytania, każde oparte na konkretnym szczególe obrazu lub miejscu karty. Poproś o odpowiedź na jedno wybrane, a po odpowiedzi nawiąż do niej i prowadź dalej.',
};

function Conversation({
  analysis,
  spreadUrl,
  ai,
  onAddToNote,
}: SpreadReadingProps & { ai: AiChat; onAddToNote: (text: string) => void }) {
  return (
    <AiPanel
      ai={ai}
      questions={[READING, ...(analysis.filledCount > 1 ? LINKED : []), ASK_ME]}
      placeholder="Na przykład: co tu najbardziej mnie blokuje?"
      sends="Do AI trafiają pytanie, odkryte karty i rozmowa. Notatki zostają na urządzeniu."
      backUrl={spreadUrl}
      onAddToNote={onAddToNote}
    />
  );
}

/* ---------- Całość ---------- */

function Overview({ analysis, table }: SpreadReadingProps) {
  const cards = analysis.slotAnalyses.map((item) => item.card);
  const tempo = getTempo(cards);
  const person = CARDS_BY_SLUG[table.significator];
  const personElement = person && resolvePrimaryElement(person);
  const alike = cards.filter((card) => resolvePrimaryElement(card) === personElement).length;

  return (
    <div className="two-columns">
      <div>
        <h3>Rytm Arkanów i orientacji</h3>
        <dl className="metadata is-four">
          {[
            ['Wielkie', analysis.majorCount],
            ['Małe', analysis.minorCount],
            ['Proste', analysis.uprightCount],
            ['Odwrócone', analysis.reversedCount],
          ].map(([label, count]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{count}</dd>
            </div>
          ))}
        </dl>
        <p>{analysis.arcanaNarrative}</p>
        <p>{analysis.orientationNarrative}</p>
      </div>

      <div>
        <h3>Żywioły i dwory</h3>
        <ElementWheel
          counts={
            Object.fromEntries(
              analysis.elementTallies.map(({ element, count }) => [element, count])
            ) as Record<ElementName, number>
          }
        />
        <p>{analysis.elementNarrative}</p>
        {analysis.suitCounts.length > 0 && (
          <Keywords
            items={analysis.suitCounts.map((s) => `${s.label}: ${s.count}`)}
            label="Liczba kart z poszczególnych dworów"
          />
        )}
      </div>

      <div>
        <h3>Działanie i czekanie</h3>
        <dl className="metadata">
          {[
            ['Czynne', tempo.active],
            ['Przyjmujące', tempo.receptive],
            ['Równe', tempo.balanced],
          ].map(([label, count]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{count}</dd>
            </div>
          ))}
        </dl>
        <p>{tempo.text}</p>
      </div>

      {analysis.spreadSum && (
        <div>
          <h3>Suma rozkładu: {analysis.spreadSum.card.name}</h3>
          <p className="note">
            Numery kart razem: {analysis.spreadSum.steps[0]}
            {analysis.spreadSum.steps.length > 1 &&
              `, a po redukcji ${formatReduction(analysis.spreadSum.steps)}`}
          </p>
          <p>
            Czytaj ją jak tytuł całej opowieści.{' '}
            {getJourneyStation(analysis.spreadSum.card.slug)!.lesson}
          </p>
          <Link to="/numerologia?dzial=rozklad" className="text-link">
            Jak czytać liczby w rozkładzie
          </Link>
        </div>
      )}

      {person && (
        <div>
          <h3>Karta osoby: {person.name}</h3>
          <p>
            {alike > 0
              ? `Żywioł tej karty (${personElement}) pojawia się na stole tyle razy: ${alike}. Te karty mówią językiem bliskim osobie, której dotyczy pytanie.`
              : `Żaden Arkan na stole nie ma żywiołu tej karty (${personElement}). Sprawa wymaga od tej osoby wyjścia poza własny styl.`}
          </p>
          <p>{person.contextualInterpretations.personAndPlaces.personProfile}</p>
        </div>
      )}

      {analysis.courtCards.length > 0 && (
        <div>
          <h3>Karty dworskie: osoby i postawy</h3>
          {analysis.courtCards.map((cc) => (
            <div key={`${cc.position}-${cc.card.id}`} className="text-block">
              <h4>
                {cc.card.name}
                {cc.isReversed ? ' (odwrócona)' : ''}
              </h4>
              <p className="note">
                Miejsce {cc.position}: {cc.slotLabel}
              </p>
              <p>{cc.card.contextualInterpretations.personAndPlaces.personProfile}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Powiązania ---------- */

function Connections({ spread, analysis, onAskAi }: SpreadReadingProps & WithAi) {
  const readings = analysis.slotAnalyses;
  const groups = summarizeGroups(SPREAD_GUIDES[spread.id].groups ?? [], readings);
  const families = getArcanaFamilies(readings.map((item) => item.card));

  // Rodzina samych Wielkich Arkanów ma już własne, pełniejsze omówienie.
  const repeats = analysis.numerologyRepeats.filter(
    (rep) =>
      !families.some(
        ({ family, cards }) =>
          rep.id === `rodzina-${family.root}` && rep.cards.length === cards.length
      )
  );

  if (readings.length < 2) {
    return <p>Powiązania pojawią się, gdy na stole będą leżały co najmniej dwie odkryte karty.</p>;
  }
  return (
    <div className="reading-sections">
      <CardCompare readings={readings} onAskAi={onAskAi} />

      {groups.length > 0 && (
        <section aria-labelledby="groups-heading">
          <h3 id="groups-heading" className="serif-title">
            Części rozkładu
          </h3>
          <div className="two-columns">
            {groups.map(({ group, items, notes }) => (
              <article key={group.title}>
                <h4>{group.title}</h4>
                <Keywords items={items.map((item) => item.card.name)} label="Karty" />
                <p>{group.text}</p>
                {notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </article>
            ))}
          </div>
        </section>
      )}

      {analysis.pairAnalyses.length > 0 && (
        <section aria-labelledby="pairs-heading">
          <h3 id="pairs-heading" className="serif-title">
            Dialog między kartami
          </h3>
          <div className="two-columns">
            {analysis.pairAnalyses.map((pair) => (
              <article key={`${pair.rule.a}-${pair.rule.b}-${pair.rule.title}`}>
                <Eyebrow parts={[`Miejsca ${pair.rule.a} i ${pair.rule.b}`, pair.dignityTitle]} />
                <h4>{pair.rule.title}</h4>
                <p className="note">
                  {pair.cardA.name}
                  {pair.revA ? ' (odwrócona)' : ''} i {pair.cardB.name}
                  {pair.revB ? ' (odwrócona)' : ''}
                </p>
                <p>{pair.dignityExplanation}</p>
                <p>{pair.synthesis}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {(analysis.numerologyRepeats.length > 0 ||
        analysis.numberRuns.length > 0 ||
        families.length > 0) && (
        <section aria-labelledby="numbers-heading">
          <h3 id="numbers-heading" className="serif-title">
            Liczby i rodziny
          </h3>
          <div className="two-columns">
            {families.map(({ family, cards }) => (
              <article key={`arkana-${family.root}`}>
                <h4>{family.title}</h4>
                <Keywords items={cards.map(numberedCardName)} label="Karty" />
                <p>{family.text[0]}</p>
                <p>{family.question}</p>
              </article>
            ))}
            {repeats.map((rep) => (
              <article key={rep.id}>
                <h4>{rep.label}</h4>
                <Keywords items={rep.cards} label="Karty" />
                <p>{rep.meaning}</p>
              </article>
            ))}
            {analysis.numberRuns.map((run) => (
              <article key={run[0]}>
                <h4>
                  Ciąg od {run[0]} do {run[run.length - 1]}
                </h4>
                <p>
                  Kolejne liczby układają się w proces:{' '}
                  {run.map((n) => getNumberEntry(n)!.theme.toLowerCase()).join(', ')}. Sprawdź, czy
                  leżą w kolejności czasu, czy na przekór niej.
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* ---------- Symbole i niebo ---------- */

/** W dużych rozkładach powtórzeń jest wiele; najczęstsze wystarczą. */
const MAX_SHARED = 8;

function SymbolsAndSky({ analysis, table, spreadUrl }: SpreadReadingProps) {
  const cards = useMemo(() => analysis.slotAnalyses.map((item) => item.card), [analysis]);
  const symbols = useMemo(() => getSharedSymbols(cards).slice(0, MAX_SHARED), [cards]);
  const astrology = useMemo(() => getSharedAstrology(cards).slice(0, MAX_SHARED), [cards]);
  const moment = useMemo(
    () => (table.startedAt ? getMoment(new Date(table.startedAt)) : null),
    [table.startedAt]
  );
  const decanPlace = analysis.slotAnalyses.find(
    (item) => item.card.slug === moment?.decan.card.slug
  );

  return (
    <div className="reading-sections">
      <section aria-labelledby="shared-symbols">
        <h3 id="shared-symbols" className="serif-title">
          Symbole, które się powtarzają
        </h3>
        {symbols.length > 0 ? (
          <SharedList items={symbols} spreadUrl={spreadUrl} />
        ) : (
          <p>Żaden symbol nie występuje na dwóch odkrytych kartach. Każdy obraz mówi osobno.</p>
        )}
      </section>

      {astrology.length > 0 && (
        <section aria-labelledby="shared-astrology">
          <h3 id="shared-astrology" className="serif-title">
            Wspólne planety i znaki
          </h3>
          <SharedList items={astrology} spreadUrl={spreadUrl} />
        </section>
      )}

      {moment && (
        <section aria-labelledby="moment-heading">
          <h3 id="moment-heading" className="serif-title">
            Niebo w chwili odczytu
          </h3>
          <dl className="definitions">
            <div>
              <dt>{moment.phase.name}</dt>
              <dd>{moment.phase.text}</dd>
            </div>
            <div>
              <dt>Słońce i Księżyc</dt>
              <dd>
                Słońce {moment.sunSign.inSign}, Księżyc {moment.moonSign.inSign}.
              </dd>
            </div>
            <div>
              <dt>Karta dekady</dt>
              <dd>
                <strong>{moment.decan.card.name}</strong>
                <p>
                  {decanPlace
                    ? `Leży na stole, w miejscu „${decanPlace.slot.label}”. To miejsce mówi o tym, co dzieje się właśnie teraz.`
                    : 'Nie leży na stole. Możesz potraktować ją jako tło tych dziesięciu dni.'}
                </p>
              </dd>
            </div>
          </dl>
          <Link to="/astrologia?dzial=niebo" className="text-link">
            Zobacz dzisiejsze niebo
          </Link>
        </section>
      )}
    </div>
  );
}

function SharedList({ items, spreadUrl }: { items: SharedSymbol[]; spreadUrl: string }) {
  return (
    <div className="two-columns">
      {items.map(({ symbol, cards }) => (
        <article key={symbol.id}>
          <h4>
            <Link
              to={`/symbole/${symbol.id}`}
              state={{ backTo: spreadUrl, backLabel: 'Wróć do rozkładu' }}
              className="text-link index-link"
            >
              {symbol.name}
            </Link>
          </h4>
          <Keywords items={cards.map((card) => card.name)} label="Karty" />
          <p>{symbol.lead}</p>
          <p className="note">{symbol.question}</p>
        </article>
      ))}
    </div>
  );
}

/* ---------- Podsumowanie ---------- */

function Summary({ analysis, table, onNoteChange, onSave }: SpreadReadingProps) {
  function addToNote(question: string) {
    onNoteChange(`${table.note.trimEnd()}${table.note.trim() ? '\n\n' : ''}${question}\n`);
    document.getElementById('reading-note')?.focus();
  }

  return (
    <div className="reading-sections">
      <section aria-labelledby="closing-heading">
        <h3 id="closing-heading" className="serif-title">
          Przesłanie rozkładu
        </h3>
        <p className="lead">{analysis.closingMessage}</p>
      </section>
      <div className="two-columns">
        <div>
          <h3>Pytania do refleksji</h3>
          <p className="note">Wybierz pytanie, aby dopisać je do notatki.</p>
          <ol className="numbered-list">
            {analysis.synthesisQuestions.map((q) => (
              <li key={q}>
                <button type="button" className="question-btn" onClick={() => addToNote(q)}>
                  {q}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3>
            <label htmlFor="reading-note">Notatka</label>
          </h3>
          <IconField kind="write">
            <textarea
              id="reading-note"
              className="field"
              rows={9}
              placeholder="Pierwsze skojarzenia, decyzja, a po czasie: co się sprawdziło"
              value={table.note}
              onChange={(e) => onNoteChange(e.target.value)}
            />
          </IconField>
          <p className="note">Notatki zostają tylko na tym urządzeniu.</p>
          {onSave && (
            <button type="button" className="btn" onClick={onSave}>
              Zapisz odczyt
            </button>
          )}
        </div>
      </div>
      <section aria-labelledby="affirmations-heading">
        <h3 id="affirmations-heading" className="serif-title">
          Afirmacje kart z rozkładu
        </h3>
        <dl className="affirmations">
          {analysis.affirmations.map((a) => (
            <div key={a.cardName}>
              <dt>{a.cardName}</dt>
              <dd>„{a.text}”</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
