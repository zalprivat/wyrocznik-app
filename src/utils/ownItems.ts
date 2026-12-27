import { CARDS_BY_SLUG } from '../data';
import { ROMAN, SIGN_NAMES } from '../data/astrology/basics';
import { MOON_PHASES } from '../data/astrology/moon';
import { PLANETS_IN_SIGNS } from '../data/astrology/planetsInSigns';
import { MOON_IN_HOUSES, NUMBER_DAYS } from '../data/daily';
import type { DomainId } from '../data/domains';
import { LEARNING_PATHS } from '../data/learning';
import { MENU } from '../data/menu';
import { getNumberEntry } from '../data/numerology';
import { getSpreadById, TAROT_SPREADS } from '../data/spreads';
import type { TarotSymbol } from '../types/symbols';
import type { TarotCard } from '../types/tarot';
import { getSignCard } from './astrology';
import { formatCardsPl } from './cardLabels';
import { getRhythm, getYearNumbers } from './numerology';
import { getPassage } from './personalSky';
import type { Profile } from './profile';
import { getReadingStats } from './readingStats';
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

function deckStart(profile: Profile | null, today: Date): OwnStart {
  const recent = loadRecentCards()[0];
  const year = today.getFullYear();
  return {
    items: [
      ...(profile
        ? [
            cardItem(profile.numbers.personality, 'Karta osobowości'),
            cardItem(getYearNumbers(profile.date, year).card, `Karta roku ${year}`),
            ...(profile.uncertain.has('slonce')
              ? []
              : [cardItem(getSignCard(profile.horoscope.planets[0].sign), 'Karta znaku Słońca')]),
          ]
        : recent
          ? [cardItem(recent, 'Ostatnio oglądana')]
          : []),
    ],
    action: profile
      ? { to: '/astrologia?dzial=tarot', label: 'Wszystkie twoje karty' }
      : { to: '/spis?grupa=all', label: 'Obejrzyj talię' },
    missing: 'Podaj datę urodzenia, a zobaczysz tu swoją kartę osobowości, roku i znaku.',
  };
}

function spreadsStart(today: Date): OwnStart {
  const [draft] = loadOpenDrafts(TAROT_SPREADS);
  const readings = loadReadings();
  const phase = MOON_PHASES[getPhaseIndex(today)];
  const back = readings.length > 1 ? getReadingStats(readings).returning[0] : undefined;
  const last = readings[0];
  const items: OwnItem[] = [];
  if (draft) {
    const spread = getSpreadById(draft.spreadId)!;
    items.push({
      label: 'Dokończ rozkład',
      title: spread.name,
      text: `Na stole: ${formatCardsPl(draft.placed)} z ${spread.slots.length}.`,
      to: `/rozklady?rozklad=${spread.id}`,
      figure: `${draft.placed}/${spread.slots.length}`,
    });
  } else if (last) {
    items.push({
      label: `Ostatni odczyt, ${DAY.format(new Date(last.savedAt))}`,
      title: last.intention.trim() || getSpreadById(last.spreadId)!.name,
      text: 'Dopisz, co się sprawdziło.',
      to: `/rozklady?rozklad=${last.spreadId}&odczyt=${last.id}`,
    });
  } else {
    items.push({
      label: 'Na początek',
      title: 'Wróżba z jednej karty',
      text: 'Jedno pytanie i jedna karta. Tyle wystarczy na pierwszy raz.',
      to: '/rozklady?rozklad=wrozba-z-jednej-karty',
      card: CARDS_BY_SLUG['19-slonce'],
    });
  }
  items.push({
    label: 'Na dzisiejszy Księżyc',
    title: phase.name,
    text: phase.practice,
    to: '/astrologia?dzial=ksiezyc',
    card: CARDS_BY_SLUG['18-ksiezyc'],
  });
  if (back) {
    items.push({
      label: 'Karta, która wraca',
      title: back.card.name,
      text: `Pojawiła się w ${back.count} odczytach.`,
      to: `/karta/${back.card.slug}`,
      card: back.card,
    });
  }
  return {
    items,
    action: readings.length
      ? { to: '/rozklady?dzial=zapisane', label: 'Zapisane odczyty' }
      : { to: '/rozklady?dzial=Wszystkie', label: 'Wszystkie rozkłady' },
  };
}

/** Pierwszy symbol z obrazu karty, który ma hasło w słowniku i nie padł wcześniej. */
function symbolOf(card: TarotCard, used: TarotSymbol[]): TarotSymbol | undefined {
  const symbol = card.visualSymbolism.elements
    .flatMap((element) => getSymbolsForDetail(element.name))
    .find((item) => !used.includes(item));
  if (symbol) used.push(symbol);
  return symbol;
}

function symbolsStart(profile: Profile | null): OwnStart {
  const used: TarotSymbol[] = [];
  const tally = new Map<TarotCard, number>();
  for (const { card, count } of getReadingStats(loadReadings().slice(0, 40)).returning) tally.set(card, count);
  const [often] = [...tally.keys()];
  const sources: Array<{ label: string; card: TarotCard }> = [
    ...(profile && !profile.uncertain.has('slonce')
      ? [{ label: 'W karcie twojego Słońca', card: getSignCard(profile.horoscope.planets[0].sign) }]
      : []),
    ...(profile && !profile.uncertain.has('ksiezyc')
      ? [{ label: 'W karcie twojego Księżyca', card: getSignCard(profile.horoscope.planets[1].sign) }]
      : []),
    ...(often
      ? [{ label: 'W karcie, która do ciebie wraca', card: often }]
      : profile
        ? [{ label: 'W karcie twojej osobowości', card: profile.numbers.personality }]
        : loadRecentCards()
            .slice(0, 3)
            .map((card) => ({ label: `Z karty ${card.name}`, card }))),
  ];
  return {
    items: sources.flatMap(({ label, card }) => {
      const symbol = symbolOf(card, used);
      return symbol
        ? [{ label, title: symbol.name, text: symbol.lead, to: `/symbole/${symbol.id}`, card }]
        : [];
    }),
    action: { to: '/symbole?kategoria=mapa', label: 'Mapa powiązań' },
    missing: 'Podaj datę urodzenia, a zobaczysz tu symbole ze swoich kart.',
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
    case 'index':
      return deckStart(profile, today);
    case 'spreads':
      return spreadsStart(today);
    case 'symbols':
      return symbolsStart(profile);
    case 'numerology':
      return numbersStart(profile, today);
    case 'astrology':
      return astroStart(profile, today);
    case 'knowledge':
      return knowledgeStart();
  }
}
