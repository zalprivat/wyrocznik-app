import { useState } from 'react';
import { ALL_CARDS, CARDS_BY_SLUG } from '../../data';
import type { SuitType, TarotCard } from '../../types/tarot';
import { SUIT_TABS } from '../../utils/cardLabels';
import { pickOne, shuffled, useDeviceMemory } from '../../utils/deviceMemory';
import { normalizePolish } from '../../utils/search';
import { CardLink } from '../CardLink';
import { Keywords } from '../Keywords';

type Mode = 'karta' | 'slowa' | 'odwrocona';
const MODES: Array<{ id: Mode; label: string }> = [
  { id: 'karta', label: 'Słowa i cztery karty' },
  { id: 'slowa', label: 'Karta i znaczenia' },
  { id: 'odwrocona', label: 'Karta odwrócona' },
];

/** Ile razy z rzędu karta została rozpoznana; od trzech uchodzi za znaną. */
type Progress = Record<string, number>;
const KNOWN = 3;
const parseProgress = (raw: unknown): Progress =>
  raw && typeof raw === 'object'
    ? Object.fromEntries(
        Object.entries(raw).filter(
          ([slug, level]) => Object.hasOwn(CARDS_BY_SLUG, slug) && Number.isInteger(level) && level >= 0
        )
      )
    : {};

const cardsIn = (suit: SuitType) => ALL_CARDS.filter((card) => card.suit === suit);

/** Trzy słowa kluczowe, bez takich, które zdradzają nazwę karty. */
function wordsOf(card: TarotCard, isReversed: boolean): string[] {
  const stems = normalizePolish(card.name)
    .split(' ')
    .filter((word) => word.length > 3)
    .map((word) => word.slice(0, 5));
  return card.keywords[isReversed ? 'reversed' : 'upright']
    .filter((word) => !stems.some((stem) => normalizePolish(word).includes(stem)))
    .slice(0, 3);
}

interface Task {
  card: TarotCard;
  options: TarotCard[];
}

function nextTask(suit: SuitType, progress: Progress, previous?: string): Task {
  const cards = cardsIn(suit).filter((card) => card.slug !== previous);
  // Karta nieznana trafia do puli cztery razy, a znana raz.
  const pool = cards.flatMap((card) =>
    Array.from({ length: KNOWN + 1 - Math.min(progress[card.slug] ?? 0, KNOWN) }, () => card)
  );
  const card = pickOne(pool);
  const others = shuffled(cardsIn(suit).filter((item) => item !== card)).slice(0, 3);
  return { card, options: shuffled([card, ...others]) };
}

/** Fiszki z czterema odpowiedziami; trudniejsze karty wracają częściej. */
export function CardQuiz() {
  const [suit, setSuit] = useState<SuitType>('major');
  const [mode, setMode] = useState<Mode>('karta');
  const [progress, setProgress] = useDeviceMemory('arkana_quiz', parseProgress);
  const [task, setTask] = useState(() => nextTask('major', progress));
  const [answer, setAnswer] = useState<string | null>(null);
  const { card, options } = task;
  const isReversed = mode === 'odwrocona';
  const isRight = answer === card.slug;
  const known = cardsIn(suit).filter((item) => (progress[item.slug] ?? 0) >= KNOWN).length;

  function next(changes: { suit?: SuitType; mode?: Mode } = {}) {
    if (changes.suit) setSuit(changes.suit);
    if (changes.mode) setMode(changes.mode);
    setTask(nextTask(changes.suit ?? suit, progress, card.slug));
    setAnswer(null);
  }

  function choose(slug: string) {
    if (answer) return;
    setAnswer(slug);
    setProgress({
      ...progress,
      [card.slug]: slug === card.slug ? Math.min((progress[card.slug] ?? 0) + 1, KNOWN) : 0,
    });
  }

  const optionClass = (slug: string) =>
    !answer ? undefined : slug === card.slug ? 'is-right' : slug === answer ? 'is-wrong' : 'is-other';

  return (
    <div className="tool">
      <div>
        <ul className="choice-list" aria-label="Część talii">
          {SUIT_TABS.map(({ id, label }) => (
            <li key={id}>
              <button type="button" aria-pressed={id === suit} onClick={() => next({ suit: id })}>
                {label}
              </button>
            </li>
          ))}
        </ul>
        <ul className="choice-list" aria-label="Sposób pytania">
          {MODES.map(({ id, label }) => (
            <li key={id}>
              <button type="button" aria-pressed={id === mode} onClick={() => next({ mode: id })}>
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {mode === 'karta' ? (
        <>
          <div className="text-block">
            <h3 className="serif-title">Która karta to mówi?</h3>
            <Keywords items={wordsOf(card, false)} label="Słowa kluczowe" />
          </div>
          <ul className="quiz-cards">
            {options.map((option) => (
              <li key={option.slug} className={optionClass(option.slug)}>
                <button type="button" aria-disabled={answer !== null} onClick={() => choose(option.slug)}>
                  <img src={option.image} alt={option.name} className="card-img" />
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="reversed-layout">
          <img
            src={card.image}
            alt={isReversed ? `${card.name}, karta odwrócona` : card.name}
            className={`card-img${isReversed ? ' is-reversed' : ''}`}
          />
          <div className="tool">
            <h3 className="serif-title">
              {isReversed ? 'Co mówi, gdy leży odwrócona?' : 'Które słowa do niej pasują?'}
            </h3>
            <ul className="quiz-words">
              {options.map((option) => (
                <li key={option.slug} className={optionClass(option.slug)}>
                  <button
                    type="button"
                    className="btn"
                    aria-disabled={answer !== null}
                    onClick={() => choose(option.slug)}
                  >
                    {wordsOf(option, isReversed).join(', ')}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="text-block" role="status">
        {answer && (
          <>
            <h3>{isRight ? 'Tak.' : `To ${card.name}.`}</h3>
            <p>{card.motto}</p>
          </>
        )}
      </div>
      {answer && (
        <div className="tool-row">
          <button type="button" className="btn" onClick={() => next()}>
            Następna karta
          </button>
          <CardLink
            to={`/karta/${card.slug}${isReversed ? '?orientacja=odwrocona' : ''}`}
            state={{
              fromSearch: '/wiedza?dzial=cwiczenia&rozdzial=fiszki',
              fromLabel: 'Wróć do fiszek',
            }}
            className="text-link"
          >
            Otwórz opis karty
          </CardLink>
        </div>
      )}
      <div className="quiz-progress">
        <div className="bar-track" aria-hidden="true">
          <span className="bar" style={{ width: `${(known / cardsIn(suit).length) * 100}%` }} />
        </div>
        <p className="note">
          Znane karty z tej części: {known} z {cardsIn(suit).length}. Karta jest znana po trzech dobrych
          odpowiedziach z rzędu.
        </p>
        {Object.keys(progress).length > 0 && (
          <button type="button" className="text-btn" onClick={() => setProgress({})}>
            Zacznij od nowa
          </button>
        )}
      </div>
    </div>
  );
}
