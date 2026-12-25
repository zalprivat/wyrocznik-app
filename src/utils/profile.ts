import type { TarotCard } from '../types/tarot';
import { getDecan, getSignCard, signOf, type Decan, type Horoscope } from './astrology';
import { calculateHoroscope } from './birthHoroscope';
import { parseBirthDate } from './birthDate';
import { myBirth, type BirthMemory } from './birthMemory';
import { getNameSums } from './nameNumbers';
import {
  getBirthNumbers,
  getRhythm,
  getYearNumbers,
  reduceToDigit,
  type BirthDate,
} from './numerology';
import { useSavedName } from './savedName';

/** Wszystko, co wynika z danych zapisanych w ustawieniach. */
export interface Profile {
  date: BirthDate;
  horoscope: Horoscope;
  /** Ciała, które w dniu urodzenia zmieniały znak, a godzina nie jest znana. */
  uncertain: Set<string>;
  /** Znana godzina i miejsce, więc są też domy i ascendent. */
  hasHouses: boolean;
  decan: Decan;
  numbers: ReturnType<typeof getBirthNumbers>;
}

/** Zapis się nie zmienia, więc jedno wyliczenie służy wszystkim stronom. */
const profiles = new WeakMap<BirthMemory, Profile | null>();

function buildProfile(saved: BirthMemory): Profile | null {
  const date = parseBirthDate(saved);
  if (!date) return null;
  // Bez godziny lub miejsca nadal da się określić znaki planet.
  const result =
    calculateHoroscope(saved).result ?? calculateHoroscope({ ...saved, unknownTime: true }).result;
  if (!result) return null;
  const { horoscope, uncertain } = result;
  return {
    date,
    horoscope,
    uncertain: new Set(uncertain.map(({ id }) => id)),
    hasHouses: horoscope.angles !== null,
    decan: getDecan(horoscope.planets[0].longitude),
    numbers: getBirthNumbers(date),
  };
}

export function getProfile(saved: BirthMemory | null): Profile | null {
  if (!saved) return null;
  if (!profiles.has(saved)) profiles.set(saved, buildProfile(saved));
  return profiles.get(saved)!;
}

export const useProfile = (): Profile | null => getProfile(myBirth.useSaved());

/** Pierwsze słowo zapisanego imienia, żeby nazwisko nie trafiało do nagłówków. */
export const useFirstName = (): string => useSavedName().trim().split(/\s+/)[0] ?? '';

/** Czego jeszcze brakuje, żeby aplikacja mogła powiedzieć więcej. */
export function nextStep(profile: Profile): string | null {
  if (profile.hasHouses) return null;
  return 'Dodaj godzinę i miejsce urodzenia, a zobaczysz też swoje domy i ascendent.';
}

export interface PersonalNumber {
  value: number;
  role: string;
}

const last = (steps: number[]) => steps[steps.length - 1];

/** Liczby osoby; imię dochodzi dopiero po zapisaniu. */
export function getPersonalNumbers(profile: Profile, name: string, today: Date): PersonalNumber[] {
  const rhythm = getRhythm(profile.date, today);
  const sums = getNameSums(name);
  return [
    { value: profile.numbers.root, role: 'droga życia' },
    ...(sums.all > 0 ? [{ value: last(reduceToDigit(sums.all)), role: 'liczba imienia' }] : []),
    { value: rhythm.year, role: `rok ${today.getFullYear()}` },
    { value: rhythm.month, role: 'ten miesiąc' },
    { value: rhythm.day, role: 'dzisiejszy dzień' },
  ];
}

export interface PersonalCard {
  card: TarotCard;
  role: string;
}

/** Karty, które wynikają z daty i godziny urodzenia; jedna karta może mieć kilka ról. */
export function getPersonalCards(profile: Profile, today: Date): PersonalCard[] {
  const { horoscope, uncertain, decan, numbers, date } = profile;
  const [sun, moon] = horoscope.planets;
  const { angles } = horoscope;
  return [
    ...(uncertain.has('slonce')
      ? []
      : [{ card: getSignCard(sun.sign), role: 'karta twojego znaku Słońca' }]),
    { card: decan.card, role: 'karta dekady, w której przypadają twoje urodziny' },
    ...(uncertain.has('ksiezyc')
      ? []
      : [{ card: getSignCard(moon.sign), role: 'karta twojego znaku Księżyca' }]),
    ...(angles
      ? [{ card: getSignCard(signOf(angles.ascendant)), role: 'karta twojego ascendentu' }]
      : []),
    { card: numbers.personality, role: 'karta twojej osobowości' },
    ...(numbers.soul.id === numbers.personality.id
      ? []
      : [{ card: numbers.soul, role: 'karta twojej duszy' }]),
    {
      card: getYearNumbers(date, today.getFullYear()).card,
      role: `twoja karta roku ${today.getFullYear()}`,
    },
  ];
}
