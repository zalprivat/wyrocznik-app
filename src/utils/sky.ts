import {
  Body,
  Illumination,
  MoonPhase,
  NextMoonQuarter,
  SearchGlobalSolarEclipse,
  SearchLunarEclipse,
  SearchMoonQuarter,
  SearchSunLongitude,
} from 'astronomy-engine';
import { MOON_PHASES } from '../data/astrology/moon';
import { SIGN_NAMES } from '../data/astrology/basics';
import { getAspects, getDecan, getLongitude, getPositions, norm360, signOf } from './astrology';

export const QUARTER_NAMES = ['Nów', 'Pierwsza kwadra', 'Pełnia', 'Ostatnia kwadra'];

/** Numer fazy dnia. Nów, kwadry i pełnia należą do dnia, w którym naprawdę wypadają. */
export function getPhaseIndex(date: Date): number {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const end = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  const { quarter, time } = SearchMoonQuarter(start);
  if (time.date < end) return quarter * 2;
  // Dzień bez dokładnej fazy leży w całości w jednej ćwiartce cyklu.
  return Math.floor(norm360(MoonPhase(start)) / 90) * 2 + 1;
}

/** Faza Księżyca, znaki świateł i karta dekady dla jednej chwili. */
export function getMoment(date: Date) {
  const [sun, moon] = getPositions(date);
  return {
    phase: MOON_PHASES[getPhaseIndex(date)],
    sunSign: SIGN_NAMES[sun.sign],
    moonSign: SIGN_NAMES[moon.sign],
    decan: getDecan(sun.longitude),
  };
}

export function getSky(date: Date) {
  const positions = getPositions(date);
  const events: Array<{ label: string; date: Date }> = [];

  let quarter = SearchMoonQuarter(date);
  for (let i = 0; i < 4; i += 1) {
    events.push({ label: QUARTER_NAMES[quarter.quarter], date: quarter.time.date });
    quarter = NextMoonQuarter(quarter);
  }
  const nextSign = (positions[0].sign + 1) % 12;
  const ingress = SearchSunLongitude(nextSign * 30, date, 40);
  if (ingress) events.push({ label: `Słońce ${SIGN_NAMES[nextSign].inSign}`, date: ingress.date });
  events.push({ label: 'Zaćmienie Słońca', date: SearchGlobalSolarEclipse(date).peak.date });
  events.push({ label: 'Zaćmienie Księżyca', date: SearchLunarEclipse(date).peak.date });

  return {
    positions,
    aspects: getAspects(positions).filter((aspect) => aspect.orb <= 3),
    phase: MOON_PHASES[getPhaseIndex(date)],
    illumination: Math.round(Illumination(Body.Moon, date).phase_fraction * 100),
    events: events.sort((a, b) => a.date.getTime() - b.date.getTime()),
  };
}

/** Pierwszy i ostatni dzień dekady w podanym roku; Słońce mija wtedy 10 stopni zodiaku. */
export function getDecanDates(index: number, year: number): { start: Date; end: Date } {
  const start = SearchSunLongitude(index * 10, new Date(year, 0, 1), 370)!.date;
  const next = SearchSunLongitude(((index + 1) % 36) * 10, start, 15)!.date;
  return { start, end: new Date(next.getTime() - 24 * 60 * 60 * 1000) };
}

export interface MoonDay {
  phase: number;
  /** Kąt od Słońca: 0 to nów, 180 pełnia. */
  angle: number;
  illumination: number;
  longitude: number;
  sign: number;
  /** Kiedy Księżyc przejdzie do następnego znaku. */
  leaves: Date;
}

export function getMoonDay(date: Date): MoonDay {
  const longitude = getLongitude('ksiezyc', date);
  const sign = signOf(longitude);
  return {
    phase: getPhaseIndex(date),
    angle: norm360(MoonPhase(date)),
    illumination: Math.round(Illumination(Body.Moon, date).phase_fraction * 100),
    longitude,
    sign,
    leaves: findMoonAt(((sign + 1) % 12) * 30, date),
  };
}

const HOUR_MS = 60 * 60 * 1000;

/** Najbliższa chwila, w której Księżyc dotrze do podanej długości ekliptycznej. */
export function findMoonAt(longitude: number, from: Date): Date {
  let time = from.getTime();
  // Księżyc biegnie 12–15 stopni na dobę; kolejne przybliżenia zbiegają się w kilku krokach.
  let left = norm360(longitude - getLongitude('ksiezyc', from));
  for (let i = 0; i < 8 && Math.abs(left) > 0.001; i += 1) {
    time += (left / 13.2) * 24 * HOUR_MS;
    left = norm360(longitude - getLongitude('ksiezyc', new Date(time)) + 180) - 180;
  }
  return new Date(time);
}

export interface MoonEvent {
  /** 0 nów, 1 pierwsza kwadra, 2 pełnia, 3 ostatnia kwadra. */
  quarter: number;
  date: Date;
  longitude: number;
}

/** Cztery najbliższe dokładne fazy. */
export function getMoonEvents(from: Date): MoonEvent[] {
  const events: MoonEvent[] = [];
  let next = SearchMoonQuarter(from);
  for (let i = 0; i < 4; i += 1) {
    const { date } = next.time;
    events.push({ quarter: next.quarter, date, longitude: getLongitude('ksiezyc', date) });
    next = NextMoonQuarter(next);
  }
  return events;
}
