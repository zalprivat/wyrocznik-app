import type { SlotGroup } from '../data/spreadGuides';
import { ARCANA_FAMILIES, NUMBER_GENITIVE } from '../data/numerology';
import type { TarotCard } from '../types/tarot';
import type { TarotSymbol } from '../types/symbols';
import { resolvePrimaryElement, type FilledSlotAnalysis } from './spreadAnalysis';
import { getCorrespondenceSymbols, getSymbolsForDetail } from './symbolLinks';

/* ---------- Obszar pytania ---------- */

export const READING_AREAS = [
  { id: 'ogolnie', label: 'Ogólnie' },
  { id: 'zwiazek', label: 'Miłość, gdy jesteś w związku' },
  { id: 'singiel', label: 'Miłość, gdy nie jesteś w związku' },
  { id: 'uczucia', label: 'Uczucia i zamiary' },
  { id: 'praca', label: 'Praca' },
  { id: 'finanse', label: 'Finanse' },
  { id: 'rozwoj', label: 'Rozwój wewnętrzny' },
] as const;
export type ReadingArea = (typeof READING_AREAS)[number]['id'];

export const isReadingArea = (value: unknown): value is ReadingArea =>
  READING_AREAS.some((area) => area.id === value);

/** Znaczenie karty w obszarze, o który pyta osoba czytająca. */
export function getAreaReading(
  card: TarotCard,
  isReversed: boolean,
  area: ReadingArea
): string | null {
  const { loveAndRelationships, workAndCareer, finances, spiritualDevelopment } =
    card.contextualInterpretations;
  switch (area) {
    case 'ogolnie':
      return null;
    case 'zwiazek':
      return isReversed ? loveAndRelationships.reversed : loveAndRelationships.inRelationship;
    case 'singiel':
      return isReversed ? loveAndRelationships.reversed : loveAndRelationships.single;
    case 'uczucia':
      return isReversed ? loveAndRelationships.reversed : loveAndRelationships.feelingsAndIntentions;
    case 'praca':
      return isReversed ? workAndCareer.reversed : workAndCareer.currentPath;
    case 'finanse':
      return isReversed ? finances.reversed : finances.upright;
    case 'rozwoj':
      return isReversed ? spiritualDevelopment.reversed : spiritualDevelopment.upright;
  }
}

/* ---------- Grupy miejsc ---------- */

export interface GroupSummary {
  group: SlotGroup;
  items: FilledSlotAnalysis[];
  notes: string[];
}

const ELEMENT_NOTES = {
  Ogień: 'Przeważa Ogień, więc ta część rozkładu chce działania.',
  Woda: 'Przeważa Woda, więc decydują tu uczucia i przeczucia.',
  Powietrze: 'Przeważa Powietrze, więc potrzebne są rozmowa i jasne myślenie.',
  Ziemia: 'Przeważa Ziemia, więc liczą się konkrety i cierpliwość.',
};

/** Opisuje wspólny ton kart w grupie; pomija grupy z mniej niż dwiema odkrytymi kartami. */
export function summarizeGroups(
  groups: SlotGroup[],
  readings: FilledSlotAnalysis[]
): GroupSummary[] {
  return groups.flatMap((group) => {
    const items = group.positions.flatMap(
      (position) => readings.find((reading) => reading.slot.position === position) ?? []
    );
    if (items.length < 2) return [];
    const notes: string[] = [];
    const cards = items.map((item) => item.card);

    const counts = new Map<keyof typeof ELEMENT_NOTES, number>();
    for (const card of cards) {
      const element = resolvePrimaryElement(card);
      if (element) counts.set(element, (counts.get(element) ?? 0) + 1);
    }
    const [strongest] = [...counts].sort((a, b) => b[1] - a[1]);
    if (strongest && strongest[1] >= 2 && strongest[1] > cards.length / 2) {
      notes.push(ELEMENT_NOTES[strongest[0]]);
    } else if (counts.size === cards.length && cards.length >= 3) {
      notes.push('Każda karta wnosi inny żywioł. Ta część jest różnorodna i łatwo ją rozproszyć.');
    }

    const majors = cards.filter((card) => card.arcana === 'major').length;
    if (majors === cards.length) {
      notes.push('Leżą tu same Wielkie Arkana, dlatego zacznij czytanie od tego miejsca.');
    }
    const reversed = items.filter((item) => item.isReversed).length;
    if (reversed === items.length) {
      notes.push('Wszystkie karty są odwrócone: ta sfera czeka na uwagę albo dzieje się po cichu.');
    }

    if (group.timeline && items.length === group.positions.length) {
      const numbers = cards.map((card) =>
        card.arcana === 'minor' && card.number <= 10 ? card.number : null
      );
      if (numbers.every((n) => n !== null)) {
        const pairs = numbers.slice(1).map((n, i) => n - numbers[i]);
        if (pairs.every((step) => step > 0)) {
          notes.push('Liczby rosną zgodnie z czasem, więc sprawa dojrzewa.');
        } else if (pairs.every((step) => step < 0)) {
          notes.push('Liczby maleją wraz z czasem. Coś wraca do początku i prosi o prostszy ruch.');
        }
      }
    }
    return [{ group, items, notes }];
  });
}

/* ---------- Wspólne symbole ---------- */

export interface SharedSymbol {
  symbol: TarotSymbol;
  cards: TarotCard[];
}

function symbolsOnCard(card: TarotCard): TarotSymbol[] {
  return [
    ...new Set(card.visualSymbolism.elements.flatMap((el) => getSymbolsForDetail(el.name))),
  ];
}

function groupBySymbol(cards: TarotCard[], pick: (card: TarotCard) => TarotSymbol[]) {
  const map = new Map<TarotSymbol, TarotCard[]>();
  for (const card of cards) {
    for (const symbol of pick(card)) map.set(symbol, [...(map.get(symbol) ?? []), card]);
  }
  return [...map]
    .filter(([, group]) => group.length >= 2)
    .map(([symbol, group]) => ({ symbol, cards: group }))
    .sort((a, b) => b.cards.length - a.cards.length);
}

export const getSharedSymbols = (cards: TarotCard[]): SharedSymbol[] =>
  groupBySymbol(cards, symbolsOnCard);

export const getSharedAstrology = (cards: TarotCard[]): SharedSymbol[] =>
  groupBySymbol(cards, (card) => getCorrespondenceSymbols(card, 'astrology'));

/* ---------- Rodziny Wielkich Arkanów i tempo ---------- */

/** Rodziny, z których w rozkładzie leżą co najmniej dwa Wielkie Arkana. */
export function getArcanaFamilies(cards: TarotCard[]) {
  const majors = cards.filter((card) => card.arcana === 'major');
  return ARCANA_FAMILIES.flatMap((family) => {
    const members = majors.filter((card) => card.numerologyBase === family.root);
    return members.length >= 2 ? [{ family, cards: members }] : [];
  });
}

export function getTempo(cards: TarotCard[]) {
  const count = (start: string) =>
    cards.filter((card) => card.esotericCorrespondences.polarityAndTiming.polarity.startsWith(start))
      .length;
  const active = count('Yang');
  const receptive = count('Yin');
  let text = 'Działanie i czekanie są w równowadze. Najpierw słuchaj, potem wykonaj ruch.';
  if (active > receptive) {
    text = 'Przeważają karty czynne. Sprawa rusza, gdy wykonasz krok, a czekanie ją osłabia.';
  } else if (receptive > active) {
    text = 'Przeważają karty przyjmujące. Sprawa dojrzewa we własnym tempie i nie lubi nacisku.';
  }
  return { active, receptive, balanced: cards.length - active - receptive, text };
}

/* ---------- Porównanie dwóch kart ---------- */

export interface Comparison {
  term: string;
  text: string;
}

const names = (symbols: TarotSymbol[]) => symbols.map((symbol) => symbol.name).join(', ');

/** Co łączy i co różni dwie karty, poza relacją ich żywiołów. */
export function compareCards(
  a: { card: TarotCard; isReversed: boolean },
  b: { card: TarotCard; isReversed: boolean }
): Comparison[] {
  const rows: Comparison[] = [];

  if (a.card.arcana !== b.card.arcana) {
    const major = a.card.arcana === 'major' ? a.card : b.card;
    const minor = major === a.card ? b.card : a.card;
    rows.push({
      term: 'Ranga',
      text: `${major.name} nadaje temat, a ${minor.name} pokazuje, w jakiej codziennej sytuacji go spotykasz.`,
    });
  } else if (a.card.suit === b.card.suit && a.card.arcana === 'minor') {
    rows.push({
      term: 'Dwór',
      text: `Obie karty należą do tego samego dworu (${a.card.suitLabel}), więc mówią o jednej dziedzinie na różnych etapach.`,
    });
  }

  if (a.card.number === b.card.number && a.card.arcana === 'minor' && b.card.arcana === 'minor') {
    rows.push({
      term: 'Liczba',
      text: `Ta sama ranga w dwóch dworach: ${a.card.esotericCorrespondences.numerology.numberLabel}. Etap jest wspólny, zmienia się dziedzina.`,
    });
  } else if (a.card.numerologyBase === b.card.numerologyBase) {
    const family =
      a.card.arcana === 'major' && b.card.arcana === 'major'
        ? ARCANA_FAMILIES.find((item) => item.root === a.card.numerologyBase)
        : undefined;
    rows.push({
      term: 'Liczba',
      text: `Karty należą do rodziny ${NUMBER_GENITIVE[a.card.numerologyBase]}, czyli pracują nad jednym zadaniem.${
        family ? ` ${family.question}` : ''
      }`,
    });
  } else if (
    a.card.arcana === 'minor' &&
    b.card.arcana === 'minor' &&
    a.card.number <= 10 &&
    b.card.number <= 10
  ) {
    rows.push({
      term: 'Liczba',
      text:
        a.card.number < b.card.number
          ? `Od ${a.card.number} do ${b.card.number}: pierwsza karta jest wcześniejszym etapem, druga dojrzalszym.`
          : `Od ${a.card.number} do ${b.card.number}: ruch prowadzi z powrotem, do prostszego początku.`,
    });
  }

  const onA = symbolsOnCard(a.card);
  const shared = symbolsOnCard(b.card).filter((symbol) => onA.includes(symbol));
  if (shared.length > 0) {
    rows.push({
      term: 'Wspólne symbole',
      text: `${names(shared)}. Zobacz, czym ten sam motyw różni się na obu obrazach.`,
    });
  }

  const skyA = getCorrespondenceSymbols(a.card, 'astrology');
  const sky = getCorrespondenceSymbols(b.card, 'astrology').filter((s) => skyA.includes(s));
  if (sky.length > 0) {
    rows.push({ term: 'Astrologia', text: `Łączy je ${names(sky)}. ${sky[0].lead}` });
  }

  let orientation = 'Obie karty leżą prosto, więc ich rozmowa jest otwarta.';
  if (a.isReversed && b.isReversed) {
    orientation = 'Obie karty są odwrócone. Ta rozmowa toczy się w środku albo została odłożona.';
  } else if (a.isReversed || b.isReversed) {
    const [open, held] = a.isReversed ? [b.card, a.card] : [a.card, b.card];
    orientation = `${open.name} działa otwarcie, a ${held.name} czeka lub stawia opór. Zacznij od karty prostej.`;
  }
  rows.push({ term: 'Pozycja', text: orientation });
  return rows;
}
