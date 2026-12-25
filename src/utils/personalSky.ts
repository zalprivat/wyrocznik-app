import { SIGN_RULERS, type PlanetId } from '../data/astrology/basics';
import {
  getCrossAspects,
  getLongitude,
  getPositions,
  houseOf,
  norm360,
  signOf,
  type Aspect,
  type AstroPoint,
  type Horoscope,
} from './astrology';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Krok szukania w dniach: na tyle mały, by planeta nie przeskoczyła wąskiego domu. */
const STEP_DAYS: Record<PlanetId, number> = {
  ksiezyc: 0.2,
  slonce: 2,
  merkury: 1,
  wenus: 1,
  mars: 2,
  jowisz: 6,
  saturn: 10,
  uran: 20,
  neptun: 30,
  pluton: 30,
};
/** Po tylu krokach szukanie się kończy; Pluton bywa w szerokim domu ponad trzydzieści lat. */
const MAX_STEPS = 900;

export interface Passage {
  id: PlanetId;
  house: number;
  from: Date | null;
  to: Date | null;
}

/** Bieżący pobyt planety w domu: kiedy weszła i kiedy wyjdzie, także gdy się cofa. */
export function getPassage(id: PlanetId, date: Date, cusps: number[]): Passage {
  const at = (time: number) => houseOf(getLongitude(id, new Date(time)), cusps);
  const house = at(date.getTime());
  function border(direction: 1 | -1): Date | null {
    const step = STEP_DAYS[id] * DAY_MS * direction;
    let inside = date.getTime();
    for (let i = 0; i < MAX_STEPS; i += 1) {
      let outside = inside + step;
      if (at(outside) === house) {
        inside = outside;
        continue;
      }
      while (Math.abs(outside - inside) > 60_000) {
        const middle = (inside + outside) / 2;
        if (at(middle) === house) inside = middle;
        else outside = middle;
      }
      return new Date(outside);
    }
    return null;
  }
  return { id, house, from: border(-1), to: border(1) };
}

/** Punkty horoskopu, do których można odnieść inne planety; bez godziny Księżyc jest niepewny. */
export function natalPoints({ planets, angles }: Horoscope): AstroPoint[] {
  return [
    ...planets.filter((p) => angles || p.id !== 'ksiezyc'),
    ...(angles
      ? [
          { id: 'ascendent' as const, longitude: angles.ascendant },
          { id: 'medium-coeli' as const, longitude: angles.midheaven },
        ]
      : []),
  ];
}

const FAST: string[] = ['slonce', 'ksiezyc', 'merkury', 'wenus', 'mars'];

/** Aspekty szybkich planet na jeden dzień. Księżyc biegnie najszybciej, dlatego ma szerszą tolerancję. */
export function getDayAspects(date: Date, horoscope: Horoscope): Aspect[] {
  const fast = getPositions(date).filter((p) => FAST.includes(p.id));
  const natal = natalPoints(horoscope);
  return [
    ...getCrossAspects(fast.filter((p) => p.id !== 'ksiezyc'), natal, 1),
    ...getCrossAspects(fast.filter((p) => p.id === 'ksiezyc'), natal, 3),
  ];
}

export interface PersonalPoint {
  id: 'vertex' | 'antyvertex' | 'szczescie' | 'wezel' | 'lilith';
  longitude: number;
  house: number;
}

/** Słońce nad horyzontem oznacza urodzenie w dzień. */
const isDayBirth = ({ planets, angles }: Horoscope): boolean =>
  norm360(planets[0].longitude - angles!.ascendant) >= 180;

export function getPersonalPoints(horoscope: Horoscope): PersonalPoint[] {
  const { planets, angles, cusps, northNode, lilith, vertex } = horoscope;
  if (!angles || !cusps) return [];
  const [sun, moon] = planets;
  const arc = moon.longitude - sun.longitude;
  const fortune = norm360(angles.ascendant + (isDayBirth(horoscope) ? arc : -arc));
  const point = (id: PersonalPoint['id'], longitude: number) => ({
    id,
    longitude,
    house: houseOf(longitude, cusps),
  });
  return [
    ...(vertex === null
      ? []
      : [point('vertex', vertex), point('antyvertex', norm360(vertex + 180))]),
    point('szczescie', fortune),
    point('wezel', northNode),
    point('lilith', lilith),
  ];
}

const DAY_PLANETS: string[] = ['slonce', 'jowisz', 'saturn'];
const NIGHT_PLANETS: string[] = ['ksiezyc', 'wenus', 'mars'];

/** Planety dzienne nad horyzontem i nocne pod nim. */
export function getSettledPlanets({ planets, angles }: Horoscope) {
  return planets.filter((p) => {
    const isAbove = norm360(p.longitude - angles!.ascendant) >= 180;
    return (isAbove ? DAY_PLANETS : NIGHT_PLANETS).includes(p.id);
  });
}

/** Ile planet stoi nad i pod horyzontem oraz po obu stronach południka. */
export function getHemispheres({ planets, angles }: Horoscope) {
  const above = planets.filter((p) => norm360(p.longitude - angles!.ascendant) >= 180).length;
  // Wschodnia połowa ciągnie się od Medium Coeli przez ascendent do dołu nieba.
  const east = planets.filter((p) => norm360(p.longitude - angles!.midheaven) < 180).length;
  return { above, below: planets.length - above, east, west: planets.length - east };
}

const PERSONAL: string[] = ['slonce', 'ksiezyc', 'merkury', 'wenus', 'mars', 'ascendent'];
const personalPoints = (horoscope: Horoscope) =>
  natalPoints(horoscope).filter((point) => PERSONAL.includes(point.id));

/** Porównanie dwóch horoskopów: `a` należy do pierwszej osoby, `b` do drugiej. */
export function comparePair(first: Horoscope, second: Horoscope) {
  const partnerRuler = (horoscope: Horoscope) => {
    if (!horoscope.angles) return null;
    const id = SIGN_RULERS[signOf(horoscope.angles.ascendant + 180)][0];
    return { id, longitude: horoscope.planets.find((p) => p.id === id)!.longitude };
  };
  const rulers = [partnerRuler(first), partnerRuler(second)] as const;
  const guests = (host: Horoscope, guest: Horoscope) =>
    host.cusps
      ? guest.planets
          .filter((p) => ['slonce', 'wenus', ...(guest.angles ? ['ksiezyc'] : [])].includes(p.id))
          .map((p) => ({ id: p.id, house: houseOf(p.longitude, host.cusps!) }))
      : [];
  const atVertex = (host: Horoscope, guest: Horoscope) =>
    host.vertex === null
      ? []
      : personalPoints(guest).filter((point) => {
          const arc = norm360(point.longitude - host.vertex!);
          return Math.min(arc, 360 - arc) <= 3;
        });
  return {
    aspects: getCrossAspects(personalPoints(first), personalPoints(second), 3),
    rulers: rulers[0] && rulers[1] ? { first: rulers[0], second: rulers[1] } : null,
    rulerAspect:
      rulers[0] && rulers[1] ? (getCrossAspects([rulers[0]], [rulers[1]], 6)[0] ?? null) : null,
    guestsOfFirst: guests(first, second),
    guestsOfSecond: guests(second, first),
    atVertexOfFirst: atVertex(first, second),
    atVertexOfSecond: atVertex(second, first),
  };
}
