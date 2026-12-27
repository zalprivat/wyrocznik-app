import { CARDS_BY_SLUG } from '../data';
import { ROMAN, SIGN_NAMES } from '../data/astrology/basics';
import { MOON_PHASES } from '../data/astrology/moon';
import { PLANETS_IN_SIGNS } from '../data/astrology/planetsInSigns';
import { MOON_IN_HOUSES, NUMBER_DAYS } from '../data/daily';
import type { DomainId } from '../data/domains';
import { LEARNING_PATHS } from '../data/learning';
import { MENU, TAROT_URL } from '../data/menu';
import { getNumberEntry } from '../data/numerology';
import { getSpreadById, TAROT_SPREADS } from '../data/spreads';
import type { TarotSymbol } from '../types/symbols';
import type { TarotCard } from '../types/tarot';
import { getSignCard } from './astrology';
import { formatCardsPl } from './cardLabels';
import { getRhythm, getYearNumbers } from './numerology';
import { getPassage } from './personalSky';
import type { Profile } from './profile';
import { loadOpenDrafts, loadReadings } from './readings';
import { getPhaseIndex } from './sky';
import { getSymbolsForDetail } from './symbolLinks';
import { capitalize } from './text';
import { loadChapter, loadRecentCards } from './visited';

/** Jedna z trzech rzeczy, od których zaczyna się każda dziedzina. */
export interface OwnItem {
  label: string;
  title: string;
  text: string;
  to: string;
  card?: TarotCard;
  figure?: string;
}

export interface OwnStart {
  items: OwnItem[];
  action: { to: string; label: string };
  /** Co dojdzie po zapisaniu daty urodzenia. */
  missing?: string;
}

const DAY = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long' });

const readJson = (key: string): unknown => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
};

/** Pierwsze zdanie dłuższego opisu. */
const firstSentence = (text: string) => /^.+?[.?!](?=\s|$)/.exec(text)?.[0] ?? text;

const keywordsOf = (card: TarotCard) =>
  `${capitalize(card.keywords.upright.slice(0, 3).join(', '))}.`;

const cardItem = (card: TarotCard, label: string): OwnItem => ({
  label,
  title: card.name,
  text: keywordsOf(card),
  to: `/karta/${card.slug}`,
  card,
});

const numberItem = (label: string, value: number, text: string): OwnItem => ({
  label,
  title: getNumberEntry(value)!.theme,
  text,
  to: `/numerologia/${value}`,
  figure: String(value),
});

/** Pierwszy symbol z obrazu karty, który ma hasło w słowniku. */
const symbolOf = (card: TarotCard): TarotSymbol | undefined =>
  card.visualSymbolism.elements.flatMap((element) => getSymbolsForDetail(element.name))[0];

/** Rozpoczęty rozkład, a gdy go nie ma, ostatni odczyt albo rozkład na początek. */
function spreadItem(): OwnItem {
  const [draft] = loadOpenDrafts(TAROT_SPREADS);
  if (draft) {
    const spread = getSpreadById(draft.spreadId)!;
    return {
      label: 'Dokończ rozkład',
      title: spread.name,
      text: `Na stole: ${formatCardsPl(draft.placed)} z ${spread.slots.length}.`,
      to: `/rozklady?rozklad=${spread.id}`,
      figure: `${draft.placed}/${spread.slots.length}`,
    };
  }
  const last = loadReadings()[0];
  if (last) {
    return {
      label: `Ostatni odczyt, ${DAY.format(new Date(last.savedAt))}`,
      title: last.intention.trim() || getSpreadById(last.spreadId)!.name,
      text: 'Dopisz, co się sprawdziło.',
      to: `/rozklady?rozklad=${last.spreadId}&odczyt=${last.id}`,
    };
  }
  return {
    label: 'Na początek',
    title: 'Wróżba z jednej karty',
    text: 'Jedno pytanie i jedna karta. Tyle wystarczy na pierwszy raz.',
    to: '/rozklady?rozklad=wrozba-z-jednej-karty',
    card: CARDS_BY_SLUG['19-slonce'],
  };
}

function tarotStart(profile: Profile | null, today: Date): OwnStart {
  const year = today.getFullYear();
  const recent: TarotCard | undefined = loadRecentCards()[0];
  const own = profile
    ? cardItem(getYearNumbers(profile.date, year).card, `Karta roku ${year}`)
    : recent && cardItem(recent, 'Ostatnio oglądana');
  const source = profile
    ? profile.uncertain.has('slonce')
      ? { label: 'Symbol z karty twojej osobowości', card: profile.numbers.personality }
      : { label: 'Symbol z karty twojego Słońca', card: getSignCard(profile.horoscope.planets[0].sign) }
    : recent && { label: `Symbol z karty ${recent.name}`, card: recent };
  const symbol = source && symbolOf(source.card);
  return {
    items: [
      spreadItem(),
      ...(own ? [own] : []),
      ...(symbol
        ? [
            {
              label: source.label,
              title: symbol.name,
              text: symbol.lead,
              to: `/symbole/${symbol.id}`,
              card: source.card,
            },
          ]
        : []),
    ],
    action: { to: TAROT_URL, label: 'Postaw tarota' },
    missing: 'Podaj datę urodzenia, a zobaczysz tu swoją kartę roku i symbol ze swojej karty.',
  };
}

function numbersStart(profile: Profile | null, today: Date): OwnStart {
  const rhythm = profile && getRhythm(profile.date, today);
  return {
    items: profile
      ? [
          numberItem('Droga życia', profile.numbers.root, firstSentence(getNumberEntry(profile.numbers.root)!.life!)),
          numberItem(`Rok ${today.getFullYear()}`, rhythm!.year, firstSentence(getNumberEntry(rhythm!.year)!.year!)),
          numberItem('Dziś', rhythm!.day, NUMBER_DAYS[rhythm!.day].text),
        ]
      : [],
    action: { to: '/horoskopy?rodzaj=liczby', label: 'Wszystkie wyliczenia' },
    missing: 'Podaj datę urodzenia, a zobaczysz tu drogę życia oraz liczbę roku i dnia.',
  };
}

function astroStart(profile: Profile | null, today: Date): OwnStart {
  const phase = MOON_PHASES[getPhaseIndex(today)];
  const moonToday: OwnItem = {
    label: 'Księżyc dziś',
    title: phase.name,
    text: phase.text,
    to: '/astrologia?dzial=ksiezyc',
    card: CARDS_BY_SLUG['18-ksiezyc'],
  };
  if (!profile) {
    return {
      items: [moonToday],
      action: { to: '/horoskopy', label: 'Otwórz kosmogram' },
      missing: 'Podaj datę urodzenia, a zobaczysz tu swój znak Słońca i Księżyca.',
    };
  }
  const { planets, cusps } = profile.horoscope;
  const place = (id: 'slonce' | 'ksiezyc', name: string, sign: number): OwnItem[] =>
    profile.uncertain.has(id)
      ? []
      : [
          {
            label: id === 'slonce' ? 'Kim się stajesz' : 'Czego potrzebujesz',
            title: `${name} ${SIGN_NAMES[sign].inSign}`,
            text: firstSentence(PLANETS_IN_SIGNS[id][sign]),
            to: `/astrologia/znak/${SIGN_NAMES[sign].id}`,
            card: getSignCard(sign),
          },
        ];
  const house = cusps && getPassage('ksiezyc', today, cusps).house;
  return {
    items: [
      ...place('slonce', 'Słońce', planets[0].sign),
      ...place('ksiezyc', 'Księżyc', planets[1].sign),
      house
        ? {
            label: `Księżyc dziś, dom ${ROMAN[house - 1]}`,
            title: MOON_IN_HOUSES[house - 1].title,
            text: MOON_IN_HOUSES[house - 1].text,
            to: '/horoskopy?rodzaj=dzien',
            figure: ROMAN[house - 1],
          }
        : moonToday,
    ],
    action: { to: '/horoskopy', label: 'Otwórz kosmogram' },
  };
}

function knowledgeStart(): OwnStart {
  const sections = MENU.find(({ id }) => id === 'knowledge')!.sections;
  const chapter = loadChapter();
  const last = sections.find(({ to }) => to === `/wiedza?dzial=${chapter}`) ?? sections[0];
  const done = readJson('arkana_paths');
  const isDone = (id: string) => Array.isArray(done) && done.includes(id);
  const steps = LEARNING_PATHS.flatMap((path) =>
    path.steps.map((step) => ({ ...step, path: path.title, key: `${path.id}/${step.id}` }))
  );
  const step = steps.find(({ key }) => !isDone(key));
  const quiz = Object.entries((readJson('arkana_quiz') ?? {}) as Record<string, number>)
    .filter(([slug]) => Object.hasOwn(CARDS_BY_SLUG, slug))
    .sort((a, b) => a[1] - b[1])[0];
  const weak = CARDS_BY_SLUG[quiz && quiz[1] < 3 ? quiz[0] : '0-glupiec'];
  return {
    items: [
      {
        label: chapter ? 'Czytaj dalej' : 'Zacznij tutaj',
        title: last.label,
        text: `${last.text}.`,
        to: last.to,
        card: CARDS_BY_SLUG[last.card],
      },
      ...(step
        ? [{ label: `Następny krok: ${step.path}`, title: step.title, text: step.text, to: step.to }]
        : []),
      {
        label: quiz ? 'Do powtórki' : 'Pierwsza fiszka',
        title: weak.name,
        text: keywordsOf(weak),
        to: `/karta/${weak.slug}`,
        card: weak,
      },
    ],
    action: { to: '/wiedza?dzial=cwiczenia', label: 'Zacznij ćwiczenie' },
  };
}

export function getOwnStart(id: DomainId, profile: Profile | null, today: Date): OwnStart {
  switch (id) {
    case 'tarot':
      return tarotStart(profile, today);
    case 'numerology':
      return numbersStart(profile, today);
    case 'astrology':
      return astroStart(profile, today);
    case 'knowledge':
      return knowledgeStart();
  }
}
