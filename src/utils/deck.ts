import { ALL_CARDS } from '../data';

export const DECKS = [
  { id: 'cala', label: 'Cała talia, 78 kart' },
  { id: 'wielkie', label: 'Wielkie Arkana, 22 karty' },
  { id: 'male', label: 'Małe Arkana, 56 kart' },
] as const;
export type DeckId = (typeof DECKS)[number]['id'];

function randomBelow(limit: number): number {
  // Odrzucanie nadmiaru daje każdej karcie dokładnie tę samą szansę.
  const range = Math.floor(2 ** 32 / limit) * limit;
  const buffer = new Uint32Array(1);
  do crypto.getRandomValues(buffer);
  while (buffer[0] >= range);
  return buffer[0] % limit;
}

/** Losuje bez zwracania do `count` kart spoza zbioru `excluded`. */
export function drawCards(
  count: number,
  deck: DeckId,
  excluded: Set<string>,
  withReversed: boolean
): Array<{ slug: string; isReversed: boolean }> {
  const pool = ALL_CARDS.filter(
    (card) =>
      !excluded.has(card.slug) &&
      (deck === 'cala' || card.arcana === (deck === 'wielkie' ? 'major' : 'minor'))
  );
  const drawn: Array<{ slug: string; isReversed: boolean }> = [];
  while (drawn.length < count && pool.length > 0) {
    const [card] = pool.splice(randomBelow(pool.length), 1);
    drawn.push({ slug: card.slug, isReversed: withReversed && randomBelow(2) === 1 });
  }
  return drawn;
}
