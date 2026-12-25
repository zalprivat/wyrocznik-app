import { ALL_CARDS } from '../data';
import type { TarotCard } from '../types/tarot';

const MAJORS = ALL_CARDS.filter((card) => card.arcana === 'major');

function sumDigits(n: number): number {
  return [...String(n)].reduce((sum, digit) => sum + Number(digit), 0);
}

/** Kolejne sumy cyfr, aż wynik nie przekroczy `limit`; pierwszy element to liczba wyjściowa. */
function reduceTo(n: number, limit: number): number[] {
  const steps = [n];
  while (steps[steps.length - 1] > limit) steps.push(sumDigits(steps[steps.length - 1]));
  return steps;
}

/** Redukcja do jednej cyfry, np. 19 → [19, 10, 1]. */
export function reduceToDigit(n: number): number[] {
  return reduceTo(n, 9);
}

/** Redukcja do numeru Wielkiego Arkanu; 22 oznacza Głupca. */
export function reduceToArcanum(n: number): number[] {
  return reduceTo(n, 22);
}

export function getArcanumByNumber(n: number): TarotCard {
  return MAJORS.find((card) => card.number === n % 22)!;
}

export interface NumberFamily {
  majors: TarotCard[];
  minors: TarotCard[];
  courts: TarotCard[];
}

/** Karty, których numer po redukcji daje `root`; dziesiątka zbiera tylko karty z numerem 10. */
export function getNumberFamily(root: number): NumberFamily {
  const cards = ALL_CARDS.filter((card) =>
    root === 10 ? card.number === 10 : card.numerologyBase === root
  );
  return {
    majors: cards.filter((card) => card.arcana === 'major'),
    // Dziesiątki mają własną stronę, więc przy jedynce zostają same asy.
    minors: cards.filter((card) => card.arcana === 'minor' && card.number === root),
    courts: cards.filter((card) => card.cardGroup === 'court'),
  };
}

export interface BirthDate {
  day: number;
  month: number;
  year: number;
}

/** Sprawdza dzień miesiąca (także lata przestępne) i odrzuca daty z przyszłości. */
export function isValidBirthDate({ day, month, year }: BirthDate, today = new Date()): boolean {
  if (year < 1000 || year > 9999) return false;
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day &&
    date <= today
  );
}

export interface BirthNumbers {
  /** Od sumy dnia, miesiąca i roku do jednej cyfry. */
  steps: number[];
  personality: TarotCard;
  /** Pośrednia karta; istnieje tylko dla ciągu 19 → 10 → 1. */
  bridge: TarotCard | null;
  soul: TarotCard;
  /** Cyfra drogi życia, 1–9. */
  root: number;
}

export function getBirthNumbers({ day, month, year }: BirthDate): BirthNumbers {
  const steps = reduceToDigit(day + month + year);
  const arcana = steps.filter((n) => n <= 22);
  return {
    steps,
    personality: getArcanumByNumber(arcana[0]),
    bridge: arcana.length === 3 ? getArcanumByNumber(arcana[1]) : null,
    soul: getArcanumByNumber(arcana[arcana.length - 1]),
    root: steps[steps.length - 1],
  };
}

/** Karta i cyfra roku osobistego: dzień i miesiąc urodzenia z wybranym rokiem. */
export function getYearNumbers({ day, month }: BirthDate, year: number) {
  const steps = reduceToDigit(day + month + year);
  return {
    steps,
    card: getArcanumByNumber(steps.find((n) => n <= 22)!),
    root: steps[steps.length - 1],
  };
}

/** Rok, miesiąc i dzień osobisty: do cyfry roku dochodzi miesiąc, a potem dzień. */
export function getRhythm(birth: Pick<BirthDate, 'day' | 'month'>, date: Date) {
  const last = (steps: number[]) => steps[steps.length - 1];
  const year = last(reduceToDigit(birth.day + birth.month + date.getFullYear()));
  const month = last(reduceToDigit(year + date.getMonth() + 1));
  return { year, month, day: last(reduceToDigit(month + date.getDate())) };
}

/** Zapis redukcji, np. [1985, 23, 5] → „1 + 9 + 8 + 5 = 23, 2 + 3 = 5”. */
export function formatReduction(steps: number[]): string {
  if (steps.length === 1) return String(steps[0]);
  return steps
    .slice(1)
    .map((result, i) => `${[...String(steps[i])].join(' + ')} = ${result}`)
    .join(', ');
}
