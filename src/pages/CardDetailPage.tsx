import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { useAiChat } from '../ai/chat';
import { cardContext } from '../ai/contexts';
import { CARD_SUMMARY } from '../ai/summaries';
import { NUMBER_GENITIVE } from '../data/numerology';
import { ALL_CARDS, getAdjacentCards, getCardBySlug, getRelatedNumerologyCards } from '../data';
import { getCardTone } from '../data/cardTones';
import { getJourneyStation, JOURNEY_CIRCLES } from '../data/journey';
import { getTreeId } from '../data/treeOfLife';
import { TAROK_SOURCE, TAROK_VIEWS } from '../data/tarok';
import { getPersonalCards, useProfile } from '../utils/profile';
import { listPl } from '../utils/text';
import { cardMetadata, cardNumeral, numberedCardName, SUIT_TABS } from '../utils/cardLabels';
import { getCorrespondenceSymbols, getSymbolsForDetail } from '../utils/symbolLinks';
import type { TarotCard } from '../types/tarot';
import { AiPanel } from '../components/AiPanel';
import { AiSummary } from '../components/AiSummary';
import { CollageBackground } from '../components/CollageBackground';
import { CardLink } from '../components/CardLink';
import { ResonanceShape } from '../components/diagrams/ResonanceShape';
import { CardMap } from '../components/diagrams/SymbolMap';
import { TreePlace } from '../components/diagrams/TreeOfLife';
import { Eyebrow } from '../components/Eyebrow';
import { Keywords } from '../components/Keywords';
import { RotateIcon } from '../components/RotateIcon';
import { SymbolLinks } from '../components/SymbolLinks';
import { Tabs } from '../components/Tabs';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useDialogFocus } from '../hooks/useDialogFocus';
import { IconField } from '../components/IconField';

type DetailTab = 'znaczenie' | 'symbolika' | 'droga' | 'korespondencje' | 'archetypy' | 'praktyka';

const DETAIL_TABS: Array<{ id: DetailTab; label: string }> = [
  { id: 'znaczenie', label: 'Znaczenie' },
  { id: 'symbolika', label: 'Symbolika' },
  { id: 'droga', label: 'Droga Głupca' },
  { id: 'korespondencje', label: 'Korespondencje' },
  { id: 'archetypy', label: 'Archetypy' },
  { id: 'praktyka', label: 'Praktyka' },
];

/** Podtytuł z akapitem — podstawowa cegiełka wszystkich opisów na stronie karty. */
function TextBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="text-block">
      <h4>{title}</h4>
      <p>{children}</p>
    </div>
  );
}

function backLabel(url: string): string {
  if (url.startsWith('/spis')) return 'Wróć do talii';
  if (url.startsWith('/rozklady')) return 'Wróć do rozkładów';
  if (url.startsWith('/symbole')) return 'Wróć do symboli';
  if (url.startsWith('/numerologia')) return 'Wróć do numerologii';
  if (url.startsWith('/astrologia')) return 'Wróć do astrologii';
  if (url.startsWith('/wiedza')) return 'Wróć do wiedzy';
  if (url.startsWith('/?')) return 'Wróć do wyników wyszukiwania';
  return 'Wróć do wyszukiwarki';
}

function CardAi({ card, isReversed }: { card: TarotCard; isReversed: boolean }) {
  const context = cardContext(card, isReversed);
  const ai = useAiChat({ context });
  const summary = useAiChat({ context, thread: 'podsumowanie' });
  const backUrl = `/karta/${card.slug}${isReversed ? '?orientacja=odwrocona' : ''}`;
  return (
    <AiSummary
      ai={summary}
      question={CARD_SUMMARY}
      title="Karta w skrócie"
      invitation="Sedno karty w oglądanej pozycji, przykład ze zwykłego dnia, jeden szczegół obrazu i mała rzecz do zrobienia."
      sends="Do AI trafiają opis karty i Twoje pytania. Dziennik karty zostaje na urządzeniu."
      backUrl={backUrl}
      onFollowUp={() => ai.continueFrom(summary.turns)}
      conversation={
        <AiPanel
          ai={ai}
          questions={[
            {
              label: 'Pokaż ją na przykładach',
              prompt:
                'Podaj trzy krótkie scenki z codzienności, w których widać tę kartę w oglądanej pozycji: w relacji, w pracy i w pracy nad sobą. Przy każdej wskaż symbol z obrazu, który to pokazuje.',
            },
            {
              label: 'Pomóż mi ją zapamiętać',
              prompt:
                'Pomóż nauczyć się tej karty. Wskaż na obrazie trzy zaczepienia dla pamięci i jedno zdanie, które łączy je ze znaczeniem prostym i odwróconym. Potem zadaj jedno pytanie sprawdzające i poczekaj na odpowiedź.',
            },
          ]}
          placeholder="Na przykład: czym różni się od podobnej karty?"
          sends="Do AI trafiają opis karty i Twoje pytania. Dziennik karty zostaje na urządzeniu."
          backUrl={backUrl}
        />
      }
    />
  );
}

/** Mówi, dlaczego ta karta należy do osoby, której dane są zapisane. */
function OwnCard({ card }: { card: TarotCard }) {
  const profile = useProfile();
  const [today] = useState(() => new Date());
  if (!profile) return null;
  const roles = getPersonalCards(profile, today)
    .filter((item) => item.card.id === card.id)
    .map((item) => item.role);
  if (roles.length === 0) return null;
  return <p className="own-note">To {listPl(roles)}.</p>;
}

export function CardDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const card = slug ? getCardBySlug(slug) : undefined;

  const isReversed = searchParams.get('orientacja') === 'odwrocona';
  const [activeTab, setActiveTab] = useState<DetailTab>('znaczenie');
  const [zoomOpen, setZoomOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteSavedAt, setNoteSavedAt] = useState<string | null>(null);
  const zoomDialogRef = useDialogFocus<HTMLDivElement>(zoomOpen, () => setZoomOpen(false));
  useBodyScrollLock(zoomOpen);

  const backSearchUrl = useMemo(() => {
    const stateFrom = (location.state as { fromSearch?: string } | null)?.fromSearch;
    if (stateFrom && stateFrom.startsWith('/')) return stateFrom;
    try {
      const saved = sessionStorage.getItem('arkana_last_search');
      if (saved && saved.startsWith('/')) return saved;
    } catch {
      // ignore storage errors
    }
    return '/';
  }, [location.state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveTab('znaczenie');
    setZoomOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!card) return;
    try {
      const raw = localStorage.getItem('arkana_recent_cards');
      const prev: string[] = raw ? JSON.parse(raw) : [];
      const next = [card.slug, ...prev.filter((s) => s !== card.slug)].slice(0, 6);
      localStorage.setItem('arkana_recent_cards', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, [card]);

  useEffect(() => {
    if (!card) {
      document.title = 'Nie znaleziono karty | Wyrocznik';
      return;
    }
    const aliasPart = card.alternateNames[0] ? ` (${card.alternateNames[0]})` : '';
    document.title = `${card.name}${aliasPart} — Znaczenie, Symbolika i Interpretacja | Wyrocznik`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `Kompleksowe omówienie karty ${card.name} (${card.englishName}): słowa kluczowe, symbolika Rider-Waite-Smith, znaczenie proste i odwrócone, miłość, praca, finanse, kabała i archetypy Junga.`
      );
    }
  }, [card]);

  useEffect(() => {
    if (!card) return;
    try {
      const saved = localStorage.getItem(`arkana_note_${card.slug}`);
      setNoteText(saved ?? '');
      setNoteSavedAt(saved ? 'Wczytano zapisaną notatkę' : null);
    } catch {
      setNoteText('');
    }
  }, [card]);

  const previousCard = useMemo(() => (card ? getAdjacentCards(card).prev : null), [card]);
  const nextCards = useMemo(() => {
    if (!card) return [];
    const index = ALL_CARDS.findIndex((c) => c.id === card.id);
    return [1, 2, 3].map((step) => ALL_CARDS[(index + step) % ALL_CARDS.length]);
  }, [card]);
  const relatedNumerology = useMemo(
    () => (card ? getRelatedNumerologyCards(card) : []),
    [card]
  );

  function toggleOrientation() {
    const next = new URLSearchParams(searchParams);
    if (isReversed) {
      next.delete('orientacja');
    } else {
      next.set('orientacja', 'odwrocona');
    }
    // Zachowuje stan nawigacji, inaczej obrót karty gubi adres powrotu.
    setSearchParams(next, { replace: true, state: location.state });
  }

  function handleNoteChange(value: string) {
    setNoteText(value);
    if (!card) return;
    try {
      if (value.trim()) {
        localStorage.setItem(`arkana_note_${card.slug}`, value);
        const now = new Date();
        setNoteSavedAt(
          `Zapisano lokalnie o ${now.toLocaleTimeString('pl-PL', {
            hour: '2-digit',
            minute: '2-digit',
          })}`
        );
      } else {
        localStorage.removeItem(`arkana_note_${card.slug}`);
        setNoteSavedAt('Usunięto pustą notatkę');
      }
    } catch {
      setNoteSavedAt('Nie udało się zapisać w pamięci przeglądarki');
    }
  }

  if (!card) {
    return (
      <main className="page">
        <div className="container empty-state">
          <h1>Nie znaleziono karty</h1>
          <p>Wróć do wyszukiwarki, aby wybrać jedną z 78 kart Wielkich i Małych Arkanów.</p>
          <Link to="/" className="btn">
            Wróć do wyszukiwarki
          </Link>
        </div>
      </main>
    );
  }

  const station = getJourneyStation(card.slug);
  const detailTabs = DETAIL_TABS.filter((tab) => tab.id !== 'droga' || station);
  const suitTab = SUIT_TABS.find((tab) => tab.id === card.suit);
  const rank =
    card.cardGroup === 'court'
      ? 'Karta dworska'
      : card.cardGroup === 'ace'
        ? 'As'
        : `Karta ${card.romanNumeral}`;
  const fromLabel = (location.state as { fromLabel?: string } | null)?.fromLabel;
  const { upright, reversed, adviceAndCardOfTheDay: advice } = card.generalMeaning;
  const context = card.contextualInterpretations;
  const esoteric = card.esotericCorrespondences;
  const imageAlt = `${card.name}, ilustracja karty w pozycji ${isReversed ? 'odwróconej' : 'prostej'}`;

  const correspondences = [
    {
      term: 'Żywioł',
      value: esoteric.elementDetail.name,
      sub: `Jakość: ${esoteric.elementDetail.quality}`,
      text: esoteric.elementDetail.explanation,
      symbols: getCorrespondenceSymbols(card, 'element'),
    },
    {
      term: 'Astrologia',
      value: esoteric.astrology.correspondence,
      sub: esoteric.astrology.modalityOrSeason,
      text: esoteric.astrology.explanation,
      symbols: getCorrespondenceSymbols(card, 'astrology'),
    },
    {
      term: 'Numerologia',
      value: esoteric.numerology.numberLabel,
      text: esoteric.numerology.explanation,
      symbols: getCorrespondenceSymbols(card, 'number'),
    },
    {
      term: 'Kabała i Drzewo Życia',
      value: esoteric.kabbalah.pathOrSephira,
      sub: esoteric.kabbalah.hebrewLetterOrWorld,
      text: esoteric.kabbalah.explanation,
    },
    {
      term: 'Biegunowość i czas',
      value: esoteric.polarityAndTiming.polarity,
      text: esoteric.polarityAndTiming.divinatoryTiming,
    },
  ];

  return (
    <main
      className={`page detail-page card-page${isReversed ? ' is-reversed-view' : ''}`}
      style={{ '--card-tone': getCardTone(card) } as CSSProperties}
    >
      <CollageBackground onCardPage />
      <div className="container">
        <div className="page-topbar">
          <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
            <ol>
              <li>
                <Link to="/spis">Talia</Link>
              </li>
              <li>
                <Link to={`/spis?grupa=${card.suit}`}>{suitTab?.label ?? card.suitLabel}</Link>
              </li>
              <li aria-current="page">{numberedCardName(card)}</li>
            </ol>
          </nav>
          <Link to={backSearchUrl} className="text-link" id="back-to-search-link">
            {fromLabel ?? backLabel(backSearchUrl)}
          </Link>
        </div>

        <section className="card-hero" aria-labelledby="monograph-card-title">
          <div className="hero-intro">
            <Eyebrow parts={[card.suitLabel, rank]} />
            <h1 id="monograph-card-title">{card.name}</h1>
            <p className="lead">{card.motto}</p>
            <OwnCard card={card} />
          </div>

          <div className="hero-card">
            <button
              type="button"
              id="zoom-card-image"
              className="hero-card-button"
              onClick={() => setZoomOpen(true)}
              aria-label="Powiększ ilustrację"
            >
              <img
                id="card-plate-image"
                src={card.image}
                alt={imageAlt}
                width={600}
                height={1000}
                className={`card-img is-rotatable${isReversed ? ' is-reversed' : ''}`}
              />
            </button>

            <dl className="metadata">
              {cardMetadata(card).map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              id="toggle-card-orientation"
              className="text-btn rotate-btn"
              aria-pressed={isReversed}
              onClick={toggleOrientation}
            >
              <RotateIcon />
              Obróć kartę
            </button>
          </div>

          <div className="hero-details">
            <Keywords
              items={isReversed ? card.keywords.reversed : card.keywords.upright}
              label={
                isReversed ? 'Słowa kluczowe, pozycja odwrócona' : 'Słowa kluczowe, pozycja prosta'
              }
            />

            <Tabs
              items={detailTabs}
              value={activeTab}
              onChange={setActiveTab}
              label="Opis karty"
              idPrefix="karta"
            />

            <div
              className="tab-panel"
              id="karta-panel"
              role="tabpanel"
              aria-labelledby={`karta-tab-${activeTab}`}
            >
              {activeTab === 'znaczenie' && (
                <div className="contrast-grid">
                  <div className="contrast-upright">
                    <h2>Pozycja prosta</h2>
                    <p>{upright.summary}</p>
                  </div>
                  <div className="contrast-reversed">
                    <h2>Pozycja odwrócona</h2>
                    <p>{reversed.summary}</p>
                  </div>
                  <div className="other-view">
                    <h2>Inne spojrzenie</h2>
                    <p>{TAROK_VIEWS[card.slug]}</p>
                    <p className="note">Streszczenie na podstawie: {TAROK_SOURCE}.</p>
                  </div>
                </div>
              )}

              {activeTab === 'symbolika' && (
                <div className="stack">
                  <p>{card.visualSymbolism.sceneOverview}</p>
                  <p className="note">Opis podaje barwy dawnego wydania. Ilustracje w aplikacji mają własną paletę.</p>
                  <dl className="definitions">
                    {card.visualSymbolism.elements.map((el) => (
                      <div key={el.name}>
                        <dt>
                          {el.name}
                          <span className="meta-label">{el.category}</span>
                        </dt>
                        <dd>
                          <p>{el.meaning}</p>
                          <SymbolLinks symbols={getSymbolsForDetail(el.name)} card={card} />
                        </dd>
                      </div>
                    ))}
                    <div>
                      <dt>Kolory i światło na karcie</dt>
                      <dd>{card.visualSymbolism.colorPaletteMeaning}</dd>
                    </div>
                  </dl>
                  <div>
                    <h2>Karty o podobnych symbolach</h2>
                    <p>
                      Liczba na linii mówi, ile symboli łączy obie karty. Dotknij karty, aby
                      przenieść ją do środka.
                    </p>
                    <CardMap key={card.slug} card={card} />
                  </div>
                </div>
              )}

              {activeTab === 'droga' && station && (
                <div className="stack">
                  <div>
                    <h2>{station.theme}</h2>
                    <p>{station.story}</p>
                    <p className="note">
                      {JOURNEY_CIRCLES.find((circle) => circle.id === station.circle)?.title}
                    </p>
                  </div>
                  <dl className="definitions">
                    {[
                      ['Lekcja', station.lesson],
                      ['Pułapka', station.trap],
                      ['Przesłanie', station.message],
                      ['Pytanie', station.question],
                    ].map(([term, text]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd>{text}</dd>
                      </div>
                    ))}
                  </dl>
                  <div>
                    <h2>W „Misterium Tarota”</h2>
                    <p className="note">
                      Przypisania według Alli Alicji Chrzanowskiej. Różnią się od systemu Złotego
                      Brzasku z zakładki Korespondencje, ponieważ pochodzą z innej szkoły.
                    </p>
                    <dl className="definitions">
                      {[
                        ['Nazwa i numer', station.bookName],
                        ['Dawne nazwy', station.otherNames],
                        ['Astrologia', station.astrology],
                        ['Hasło kabalistyczne', station.kabbalah],
                        ['Postać historyczna', station.figure],
                        ['Miejsca', station.places],
                        ['Osoba, karta prosta', station.personUpright],
                        ['Osoba, karta odwrócona', station.personReversed],
                      ]
                        .filter(([, text]) => text)
                        .map(([term, text]) => (
                          <div key={term}>
                            <dt>{term}</dt>
                            <dd>{text}</dd>
                          </div>
                        ))}
                    </dl>
                  </div>
                  <Link to="/wiedza?dzial=droga" className="text-link">
                    Zobacz całą drogę Głupca
                  </Link>
                </div>
              )}

              {activeTab === 'korespondencje' && (
                <div className="stack">
                  <dl className="definitions">
                    {correspondences.map((row) => (
                      <div key={row.term}>
                        <dt>{row.term}</dt>
                        <dd>
                          <strong>{row.value}</strong>
                          {row.sub && <span className="definition-sub">{row.sub}</span>}
                          <p>{row.text}</p>
                          {row.symbols && <SymbolLinks symbols={row.symbols} card={card} />}
                          {row.symbols?.some((s) => s.cards.by === 'astrology') && (
                            <Link to="/astrologia?dzial=tarot" className="text-link">
                              Jak astrologia łączy się z kartami
                            </Link>
                          )}
                        </dd>
                      </div>
                    ))}
                    <div>
                      <dt>Inne nazwy</dt>
                      <dd>
                        <p>{[card.englishName, ...card.alternateNames].join(', ')}</p>
                        {card.marseilleNote && <p>{card.marseilleNote}</p>}
                      </dd>
                    </div>
                  </dl>

                  <div>
                    <h2>Miejsce na Drzewie Życia</h2>
                    <div className="tree-place">
                      <TreePlace
                        treeId={getTreeId(card)}
                        label={`Drzewo Życia, zaznaczono: ${esoteric.kabbalah.pathOrSephira}`}
                      />
                      <div className="text-block">
                        <p>{esoteric.kabbalah.pathOrSephira}</p>
                        <Link
                          to={`/wiedza?dzial=drzewo&miejsce=${getTreeId(card)}`}
                          className="text-link"
                        >
                          Zobacz całe drzewo
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2>Rezonans karty</h2>
                    <p className="note">
                      {isReversed
                        ? 'W pozycji odwróconej energia kieruje się do wewnątrz.'
                        : 'W pozycji prostej energia płynie pełnym nurtem.'}
                    </p>
                    <ResonanceShape key={card.slug} card={card} isReversed={isReversed} />
                  </div>

                  {relatedNumerology.length > 0 && (
                    <div>
                      <h2>Rodzina {NUMBER_GENITIVE[card.numerologyBase]}</h2>
                      <p>
                        Numery tych kart po redukcji dają {card.numerologyBase}.{' '}
                        <Link
                          to={`/numerologia/${card.numerologyBase}`}
                          state={{ backTo: location.pathname + location.search, backLabel: `Wróć do karty ${card.name}` }}
                          className="text-link"
                        >
                          Poznaj tę liczbę
                        </Link>
                      </p>
                      <div className="deck-links is-start">
                        {relatedNumerology.map((rel) => (
                          <CardLink key={rel.id} to={`/karta/${rel.slug}`} className="deck-link">
                            <img src={rel.image} alt="" loading="lazy" className="card-img" />
                            <span className="caption">
                              <span className="caption-numeral">{cardNumeral(rel)}</span>
                              <span className="caption-name">{rel.name}</span>
                            </span>
                          </CardLink>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'archetypy' && (
                <div className="stack">
                  <div>
                    <h2>Archetypy jungowskie i psychologiczne</h2>
                    <dl className="definitions">
                      {card.archetypesAndMythology.jungianArchetypes.map((arch) => (
                        <div key={arch.name}>
                          <dt>{arch.name}</dt>
                          <dd>{arch.description}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div>
                    <h2>Paralele mitologiczne i legendarne</h2>
                    <dl className="definitions">
                      {card.archetypesAndMythology.mythologicalParallels.map((myth) => (
                        <div key={myth.figureOrMyth}>
                          <dt>
                            {myth.figureOrMyth}
                            <span className="meta-label">{myth.tradition}</span>
                          </dt>
                          <dd>{myth.connection}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div>
                    <h2>Miejsce w podróży talii</h2>
                    <p>{card.archetypesAndMythology.culturalAndPsychologicalContext}</p>
                  </div>
                </div>
              )}

              {activeTab === 'praktyka' && (
                <div className="stack">
                  <blockquote className="quote">{card.practicalGuidance.affirmation}</blockquote>
                  <div>
                    <h2>Jak pracować z energią karty na co dzień</h2>
                    <ul className="plain-list">
                      {card.practicalGuidance.dailyEnergyWork.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2>Czytanie w rozkładzie</h2>
                    <p>{card.practicalGuidance.readingInSpreadTip}</p>
                  </div>
                  <div>
                    <h2>Pytania do refleksji i dziennika</h2>
                    <ol className="numbered-list">
                      {card.practicalGuidance.reflectionQuestions.map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h2>
                      <label htmlFor="personal-card-notes">Twój dziennik karty</label>
                    </h2>
                    <p className="note">Notatki zapisują się tylko na tym urządzeniu.</p>
                    <IconField kind="write">
                      <textarea
                        id="personal-card-notes"
                        className="field"
                        rows={6}
                        placeholder="Jak przejawia się u Ciebie energia tej karty?"
                        value={noteText}
                        onChange={(e) => handleNoteChange(e.target.value)}
                      />
                    </IconField>
                    <p className="note" role="status">
                      {noteSavedAt}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      <CardAi key={card.slug} card={card} isReversed={isReversed} />

      <section className="wash-strip" aria-labelledby="spheres-heading">
        <h2 id="spheres-heading" className="sr-only">
          Sfery życia
        </h2>
        <div className="container three-columns">
          <div>
            <h3>Miłość i relacje</h3>
            <TextBlock title="W stałym związku">{context.loveAndRelationships.inRelationship}</TextBlock>
            <TextBlock title="Dla singli">{context.loveAndRelationships.single}</TextBlock>
            <TextBlock title="Uczucia i intencje">
              {context.loveAndRelationships.feelingsAndIntentions}
            </TextBlock>
            <TextBlock title="W pozycji odwróconej">{context.loveAndRelationships.reversed}</TextBlock>
          </div>
          <div>
            <h3>Praca i rozwój</h3>
            <TextBlock title="Ścieżka zawodowa">{context.workAndCareer.currentPath}</TextBlock>
            <TextBlock title="Zawody i role">{context.workAndCareer.professionsAndRoles}</TextBlock>
            <TextBlock title="W pozycji odwróconej">{context.workAndCareer.reversed}</TextBlock>
          </div>
          <div>
            <h3>Rada karty</h3>
            <TextBlock title="Przesłanie dnia">{advice.uprightAdvice}</TextBlock>
            <TextBlock title="Przestroga w pozycji odwróconej">{advice.reversedAdvice}</TextBlock>
            <TextBlock title="Do zapamiętania">{card.keywords.coreEssence}</TextBlock>
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="deeper-meaning-heading">
        <h2 id="deeper-meaning-heading" className="section-title">
          Pogłębione znaczenie
        </h2>
        <div className="contrast-grid">
          <div className="contrast-upright">
            <h3>Pozycja prosta</h3>
            <Keywords items={card.keywords.upright} label="Słowa kluczowe, pozycja prosta" />
            <TextBlock title="Sytuacja życiowa">{upright.lifeSituation}</TextBlock>
            <TextBlock title="Postawy i dynamika energii">{upright.attitudesAndEnergy}</TextBlock>
            <TextBlock title="Cień i przestroga">{upright.shadowOrWarning}</TextBlock>
          </div>
          <div className="contrast-reversed">
            <h3>Pozycja odwrócona</h3>
            <Keywords items={card.keywords.reversed} label="Słowa kluczowe, pozycja odwrócona" />
            <TextBlock title="Blokady, nadmiar i opóźnienia">{reversed.blockagesAndDelays}</TextBlock>
            <TextBlock title="Wymiar wewnętrzny i zewnętrzny">{reversed.internalVsExternal}</TextBlock>
            <TextBlock title="Droga do równowagi">{reversed.pathToBalance}</TextBlock>
          </div>
        </div>
      </section>

      <section className="wash-strip" aria-labelledby="more-spheres-heading">
        <h2 id="more-spheres-heading" className="sr-only">
          Pozostałe sfery
        </h2>
        <div className="container two-columns">
          <div>
            <h3>Finanse</h3>
            <TextBlock title="Pozycja prosta">{context.finances.upright}</TextBlock>
            <TextBlock title="Pozycja odwrócona">{context.finances.reversed}</TextBlock>
          </div>
          <div>
            <h3>Rozwój duchowy</h3>
            <TextBlock title="Lekcja i intuicja">{context.spiritualDevelopment.upright}</TextBlock>
            <TextBlock title="Opór i pułapki w pozycji odwróconej">
              {context.spiritualDevelopment.reversed}
            </TextBlock>
          </div>
          <div>
            <h3>Osoba, miejsca i sytuacje</h3>
            <TextBlock title="Charakterystyka osoby">{context.personAndPlaces.personProfile}</TextBlock>
            <TextBlock title="Miejsca i okoliczności">
              {context.personAndPlaces.placesAndSituations}
            </TextBlock>
          </div>
          <div>
            <h3>Energia i dobrostan</h3>
            <TextBlock title="Witalność">{context.healthAndVitality.vitalityAndSomatics}</TextBlock>
            <p className="note">
              Tarot nie stawia diagnoz medycznych ani psychologicznych i nie zastępuje konsultacji z
              lekarzem lub specjalistą.
            </p>
          </div>
        </div>
      </section>

      <nav className="container deck-nav" aria-labelledby="deck-nav-heading">
        <h2 id="deck-nav-heading">Następne karty w talii</h2>
        <div className="deck-links">
          {nextCards.map((next) => (
            <CardLink key={next.id} to={`/karta/${next.slug}`} className="deck-link">
              <img src={next.image} alt="" loading="lazy" className="card-img" />
              <span className="caption">
                <span className="caption-numeral">{cardNumeral(next)}</span>
                <span className="caption-name">{next.name}</span>
              </span>
            </CardLink>
          ))}
        </div>
        {previousCard && (
          <Link to={`/karta/${previousCard.slug}`} className="text-link">
            Poprzednia karta: {previousCard.name}
          </Link>
        )}
      </nav>

      {zoomOpen && (
        <div
          ref={zoomDialogRef}
          className="full-panel zoom-panel"
          role="dialog"
          aria-modal="true"
          aria-label={`Powiększona ilustracja karty ${card.name}`}
        >
          <img
            src={card.image}
            alt={imageAlt}
            className={`card-img is-rotatable${isReversed ? ' is-reversed' : ''}`}
          />
          <div className="zoom-controls">
            <button type="button" className="text-btn rotate-btn" onClick={toggleOrientation}>
              <RotateIcon />
              Obróć kartę
            </button>
            <button type="button" className="text-btn" onClick={() => setZoomOpen(false)}>
              Zamknij
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
