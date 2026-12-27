import { ALL_CARDS, CARDS_BY_SLUG } from '../data';
import type { TarotCard } from '../types/tarot';
import type { SavedReading } from './readings';
import { resolvePrimaryElement } from './spreadAnalysis';

/** Od tylu odczytów wykres zaczyna coś mówić. */
export const MIN_READINGS_FOR_STATS = 5;

/** Odkryte karty odczytu, bez zakrytych i wyjaśniających. */
export const cardsOf = (reading: SavedReading): TarotCard[] =>
  Object.values(reading.placed).flatMap((entry) =>
    entry && !entry.hidden ? [CARDS_BY_SLUG[entry.slug]] : []
  );

export const monthOf = (reading: SavedReading) => {
  const date = new Date(reading.savedAt);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
};

const percent = (part: number, whole: number) => Math.round((part / whole) * 100);

const SHARES: Array<{ label: string; test: (card: TarotCard) => boolean }> = [
  { label: 'Wielkie Arkana', test: (card) => card.arcana === 'major' },
  ...(['Ogień', 'Woda', 'Powietrze', 'Ziemia'] as const).map((element) => ({
    label: element,
    test: (card: TarotCard) => resolvePrimaryElement(card) === element,
  })),
];

/** Kolejne miesiące od pierwszego do ostatniego odczytu, najwyżej rok wstecz. */
function monthSpan(months: string[]): string[] {
  if (months.length === 0) return [];
  const last = months.reduce((a, b) => (a > b ? a : b));
  const first = months.reduce((a, b) => (a < b ? a : b));
  const [year, month] = last.split('-').map(Number);
  const span: string[] = [];
  for (let back = 0; back < 12; back += 1) {
    const date = new Date(year, month - 1 - back, 1);
    const id = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    if (id < first) break;
    span.unshift(id);
  }
  return span;
}

export function getReadingStats(readings: SavedReading[]) {
  const drawn = readings.flatMap(cardsOf);
  const months = readings.map(monthOf);
  // Karta liczy się raz na odczyt, żeby liczba zgadzała się z listą po wybraniu słupka.
  const tally = new Map<TarotCard, number>();
  for (const reading of readings) {
    for (const card of new Set(cardsOf(reading))) tally.set(card, (tally.get(card) ?? 0) + 1);
  }
  return {
    cardCount: drawn.length,
    returning: [...tally]
      .filter(([, count]) => count > 1)
      .sort((a, b) => b[1] - a[1] || a[0].deckOrder - b[0].deckOrder)
      .slice(0, 8)
      .map(([card, count]) => ({ card, count })),
    shares: SHARES.map(({ label, test }) => ({
      label,
      share: percent(drawn.filter(test).length, Math.max(drawn.length, 1)),
      inDeck: percent(ALL_CARDS.filter(test).length, ALL_CARDS.length),
    })),
    months: monthSpan(months).map((id) => ({ id, count: months.filter((m) => m === id).length })),
  };
}
