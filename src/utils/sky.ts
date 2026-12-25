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
import { MOON_PHASES } from '../data/astrology/articles';
import { SIGN_NAMES } from '../data/astrology/basics';
import { getAspects, getDecan, getPositions, norm360 } from './astrology';

const QUARTER_NAMES = ['Nów', 'Pierwsza kwadra', 'Pełnia', 'Ostatnia kwadra'];

/** Faza dla kąta Słońce–Księżyc; dokładne fazy obejmują około pół doby w obie strony. */
function moonPhaseIndex(angle: number): number {
  const a = norm360(angle);
  const quarter = Math.round(a / 90) % 4;
  const distance = Math.abs(a - Math.round(a / 90) * 90);
  return distance <= 6 ? quarter * 2 : Math.floor(a / 90) * 2 + 1;
}

/** Faza Księżyca, znaki świateł i karta dekady dla jednej chwili. */
export function getMoment(date: Date) {
  const [sun, moon] = getPositions(date);
  return {
    phase: MOON_PHASES[moonPhaseIndex(MoonPhase(date))],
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
    phase: MOON_PHASES[moonPhaseIndex(MoonPhase(date))],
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
