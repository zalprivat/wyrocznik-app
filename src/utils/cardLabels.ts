import type { SuitType, TarotCard } from '../types/tarot';

export const SUIT_TABS: Array<{ id: SuitType; label: string }> = [
  { id: 'major', label: 'Wielkie Arkana' },
  { id: 'wands', label: 'Buławy' },
  { id: 'cups', label: 'Kielichy' },
  { id: 'swords', label: 'Miecze' },
  { id: 'pentacles', label: 'Denary' },
];

const PLANETS = [
  'Słońce',
  'Księżyc',
  'Merkury',
  'Wenus',
  'Mars',
  'Jowisz',
  'Saturn',
  'Uran',
  'Neptun',
  'Pluton',
];

const ZODIAC = [
  'Baran',
  'Byk',
  'Bliźnięta',
  'Rak',
  'Lew',
  'Panna',
  'Waga',
  'Skorpion',
  'Strzelec',
  'Koziorożec',
  'Wodnik',
  'Ryby',
];

/** Numer nad nazwą karty: rzymski, a dla figur dworskich — opis rangi. */
export function cardNumeral(card: TarotCard): string {
  if (card.cardGroup === 'court') return 'Karta dworska';
  if (card.cardGroup === 'ace') return 'I';
  return card.romanNumeral;
}

/** „0 — Głupiec”, a dla asów i dworu sama nazwa (ranga już w niej jest). */
export function numberedCardName(card: TarotCard): string {
  if (card.cardGroup === 'court' || card.cardGroup === 'ace') return card.name;
  return `${card.romanNumeral} — ${card.name}`;
}

/** Trzy krótkie pary etykieta–wartość pod ilustracją. */
export function cardMetadata(card: TarotCard): Array<{ label: string; value: string }> {
  const { primaryElement, astrology, polarityAndTiming } = card.esotericCorrespondences;
  const firstWord = astrology.correspondence.split(/[\s(,]/)[0];

  let astro = { label: 'Biegun', value: polarityAndTiming.polarity.replace(/\s*\(.*\)$/, '') };
  if (PLANETS.includes(firstWord)) astro = { label: 'Planeta', value: firstWord };
  else if (ZODIAC.includes(astrology.correspondence)) astro = { label: 'Znak', value: firstWord };

  return [
    { label: 'Żywioł', value: primaryElement },
    astro,
    card.arcana === 'major'
      ? { label: 'Arkan', value: card.romanNumeral }
      : { label: 'Karta', value: card.romanNumeral },
  ];
}

export function formatCardsPl(n: number): string {
  const m10 = n % 10;
  const m100 = n % 100;
  if (n === 1) return '1 karta';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} karty`;
  return `${n} kart`;
}
