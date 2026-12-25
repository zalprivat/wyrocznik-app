/** Szanse układów w dobrze potasowanej, pełnej talii. */

const DECK = 78;
const MAJORS = 22;
const SUIT = 14;
const RANKS = 14;

function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let result = 1;
  for (let i = 1; i <= k; i += 1) result = (result * (n - k + i)) / i;
  return result;
}

const chanceOfMajors = (cards: number, majors: number) =>
  (choose(MAJORS, majors) * choose(DECK - MAJORS, cards - majors)) / choose(DECK, cards);

/** Co najmniej tyle Wielkich Arkanów. */
export function atLeastMajors(cards: number, majors: number): number {
  let sum = 0;
  for (let m = majors; m <= Math.min(cards, MAJORS); m += 1) sum += chanceOfMajors(cards, m);
  return sum;
}

/** Co najmniej dwie karty Małych Arkanów o tej samej liczbie lub figurze. */
export function sameRank(cards: number): number {
  let none = 0;
  for (let minors = 0; minors <= Math.min(cards, RANKS); minors += 1) {
    none += choose(MAJORS, cards - minors) * choose(RANKS, minors) * 4 ** minors;
  }
  return 1 - none / choose(DECK, cards);
}

/** Brak przynajmniej jednego z czterech kolorów. */
export function missingSuit(cards: number): number {
  let sum = 0;
  for (let suits = 1; suits <= 4; suits += 1) {
    sum += (suits % 2 ? 1 : -1) * choose(4, suits) * choose(DECK - SUIT * suits, cards);
  }
  return sum / choose(DECK, cards);
}

/** Co najmniej tyle kart jednego, dowolnego koloru, gdy stanowią one ponad połowę rozkładu. */
export function suitMajority(cards: number): number {
  let sum = 0;
  for (let n = Math.floor(cards / 2) + 1; n <= Math.min(cards, SUIT); n += 1) {
    sum += choose(SUIT, n) * choose(DECK - SUIT, cards - n);
  }
  return (4 * sum) / choose(DECK, cards);
}

export const oneGivenCard = (cards: number) => cards / DECK;
