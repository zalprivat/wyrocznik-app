import {
  Body,
  EclipticGeoMoon,
  GeoVector,
  MakeTime,
  RotateVector,
  Rotation_EQJ_ECT,
  SiderealTime,
  SphereFromVector,
  SunPosition,
  e_tilt,
} from 'astronomy-engine';
import { ALL_CARDS } from '../data';
import {
  ELEMENTS,
  PLANET_IDS,
  SIGN_NAMES,
  elementOfSign,
  modalityOfSign,
  type PlanetId,
} from '../data/astrology/basics';
import type { SuitType, TarotCard } from '../types/tarot';

const RAD = Math.PI / 180;
const DAY_MS = 86_400_000;

export const norm360 = (deg: number): number => ((deg % 360) + 360) % 360;
/** Różnica kątów ze znakiem, od -180 do 180 stopni. */
const signedArc = (from: number, to: number): number => norm360(to - from + 180) - 180;

export const signOf = (longitude: number): number => Math.floor(norm360(longitude) / 30);

/** Położenie w znaku, np. „12°05′”. Minuty są ucinane, żeby zapis nie przeskoczył do następnego znaku. */
function formatDegree(longitude: number): string {
  const inSign = norm360(longitude) % 30;
  const degrees = Math.floor(inSign);
  const minutes = Math.floor((inSign - degrees) * 60);
  return `${degrees}°${String(minutes).padStart(2, '0')}′`;
}

export const formatPosition = (longitude: number): string =>
  `${formatDegree(longitude)} ${SIGN_NAMES[signOf(longitude)].name}`;

// ---------- Położenia ----------

const BODIES: Record<Exclude<PlanetId, 'slonce' | 'ksiezyc'>, Body> = {
  merkury: Body.Mercury,
  wenus: Body.Venus,
  mars: Body.Mars,
  jowisz: Body.Jupiter,
  saturn: Body.Saturn,
  uran: Body.Uranus,
  neptun: Body.Neptune,
  pluton: Body.Pluto,
};

/** Długość ekliptyczna widziana z Ziemi, w zodiaku zwrotnikowym (równonoc daty). */
export function getLongitude(id: PlanetId, date: Date): number {
  if (id === 'slonce') return norm360(SunPosition(date).elon);
  if (id === 'ksiezyc') return norm360(EclipticGeoMoon(date).lon);
  const time = MakeTime(date);
  const vector = RotateVector(Rotation_EQJ_ECT(time), GeoVector(BODIES[id], time, true));
  return norm360(SphereFromVector(vector).lon);
}

export interface PlanetPosition {
  id: PlanetId;
  longitude: number;
  sign: number;
  retrograde: boolean;
}

export function getPositions(date: Date): PlanetPosition[] {
  const before = new Date(date.getTime() - DAY_MS / 4);
  const after = new Date(date.getTime() + DAY_MS / 4);
  return PLANET_IDS.map((id) => {
    const longitude = getLongitude(id, date);
    return {
      id,
      longitude,
      sign: signOf(longitude),
      retrograde: signedArc(getLongitude(id, before), getLongitude(id, after)) < 0,
    };
  });
}

/** Średni węzeł północny Księżyca (wzór Meeusa). */
function getNorthNode(date: Date): number {
  const t = MakeTime(date).tt / 36525;
  return norm360(125.0445479 - 1934.1362891 * t + 0.0020754 * t * t);
}

/** Średni Czarny Księżyc, czyli apogeum: punkt naprzeciw średniego perygeum (wzór Meeusa). */
function getLilith(date: Date): number {
  const t = MakeTime(date).tt / 36525;
  return norm360(83.3532465 + 4069.0137287 * t - 0.01032 * t * t + 180);
}

// ---------- Osie i domy ----------

export type HouseSystem = 'placidus' | 'znaki';

export interface Angles {
  ascendant: number;
  midheaven: number;
}

interface Frame {
  /** Rektascensja południka w stopniach. */
  ramc: number;
  obliquity: number;
}

function getFrame(date: Date, longitude: number): Frame {
  const time = MakeTime(date);
  return { ramc: norm360(SiderealTime(time) * 15 + longitude), obliquity: e_tilt(time).tobl * RAD };
}

/** Punkt ekliptyki o podanej rektascensji. */
function eclipticFromRa(ra: number, obliquity: number): number {
  return norm360(Math.atan2(Math.sin(ra * RAD), Math.cos(ra * RAD) * Math.cos(obliquity)) / RAD);
}

/** Ascendent dla danego południka i szerokości. */
function ascendantOf(ramc: number, obliquity: number, latitude: number): number {
  return norm360(
    Math.atan2(
      Math.cos(ramc * RAD),
      -(
        Math.sin(ramc * RAD) * Math.cos(obliquity) +
        Math.tan(latitude * RAD) * Math.sin(obliquity)
      )
    ) / RAD
  );
}

function getAngles(date: Date, latitude: number, longitude: number): Angles {
  const { ramc, obliquity } = getFrame(date, longitude);
  const ascendant = ascendantOf(ramc, obliquity, latitude);
  return { ascendant, midheaven: eclipticFromRa(ramc, obliquity) };
}

/** Vertex: zachodni punkt przecięcia ekliptyki z pierwszym wertykałem, także między zwrotnikami. Na równiku nie istnieje. */
export function getVertex(date: Date, latitude: number, longitude: number): number | null {
  if (Math.abs(latitude) < 1) return null;
  const { ramc, obliquity } = getFrame(date, longitude);
  const colatitude = latitude > 0 ? 90 - latitude : -90 - latitude;
  const crossing = ascendantOf(norm360(ramc + 180), obliquity, colatitude);
  const isEast = norm360(crossing - eclipticFromRa(ramc, obliquity)) < 180;
  return isEast ? norm360(crossing + 180) : crossing;
}

/**
 * Wierzchołki domów Placidusa: punkty, które przebyły 1/3 lub 2/3 swojego łuku
 * dziennego albo nocnego. Zwraca null blisko biegunów, gdzie łuk nie istnieje.
 */
function placidusCusps(frame: Frame, latitude: number, angles: Angles): number[] | null {
  const { ramc, obliquity } = frame;
  const cusp = (fraction: number, diurnal: boolean): number | null => {
    let ra = diurnal ? ramc + fraction * 90 : ramc + 180 - fraction * 90;
    for (let i = 0; i < 100; i += 1) {
      const lon = eclipticFromRa(ra, obliquity);
      const declination = Math.asin(Math.sin(obliquity) * Math.sin(lon * RAD));
      const x = Math.tan(latitude * RAD) * Math.tan(declination);
      if (Math.abs(x) >= 1) return null;
      const ascensional = Math.asin(x) / RAD;
      const next = diurnal
        ? ramc + fraction * (90 + ascensional)
        : ramc + 180 - fraction * (90 - ascensional);
      if (Math.abs(next - ra) < 1e-9) return lon;
      ra = next;
    }
    return null;
  };
  const eleventh = cusp(1 / 3, true);
  const twelfth = cusp(2 / 3, true);
  const second = cusp(2 / 3, false);
  const third = cusp(1 / 3, false);
  if (eleventh === null || twelfth === null || second === null || third === null) return null;
  const half = [angles.ascendant, second, third, norm360(angles.midheaven + 180)];
  const opposite = (lon: number) => norm360(lon + 180);
  return [
    ...half,
    opposite(eleventh),
    opposite(twelfth),
    opposite(angles.ascendant),
    opposite(second),
    opposite(third),
    angles.midheaven,
    eleventh,
    twelfth,
  ];
}

/** Numer domu 1–12, w którym leży podana długość. */
export function houseOf(longitude: number, cusps: number[]): number {
  for (let i = 0; i < 12; i += 1) {
    const width = norm360(cusps[(i + 1) % 12] - cusps[i]);
    if (norm360(longitude - cusps[i]) < width) return i + 1;
  }
  return 12;
}

// ---------- Aspekty ----------

export type AspectId = 'koniunkcja' | 'sekstyl' | 'kwadratura' | 'trygon' | 'opozycja';

const ASPECT_ANGLES: Array<{ id: AspectId; angle: number; orb: number }> = [
  { id: 'koniunkcja', angle: 0, orb: 8 },
  { id: 'sekstyl', angle: 60, orb: 4 },
  { id: 'kwadratura', angle: 90, orb: 6 },
  { id: 'trygon', angle: 120, orb: 6 },
  { id: 'opozycja', angle: 180, orb: 8 },
];

export interface AstroPoint {
  id: PlanetId | 'ascendent' | 'medium-coeli';
  longitude: number;
}

export interface Aspect {
  a: AstroPoint['id'];
  b: AstroPoint['id'];
  type: AspectId;
  /** Odchylenie od dokładnego kąta w stopniach. */
  orb: number;
}

function aspectBetween(a: AstroPoint, b: AstroPoint, maxOrb?: number, scale = 1): Aspect | null {
  const separation = Math.abs(signedArc(a.longitude, b.longitude));
  for (const { id, angle, orb: allowed } of ASPECT_ANGLES) {
    const orb = Math.abs(separation - angle);
    if (orb <= (maxOrb ?? allowed * scale)) return { a: a.id, b: b.id, type: id, orb };
  }
  return null;
}

/** Aspekty między punktami dwóch różnych układów, od najdokładniejszego. */
export function getCrossAspects(first: AstroPoint[], second: AstroPoint[], maxOrb: number): Aspect[] {
  return first
    .flatMap((a) => second.flatMap((b) => aspectBetween(a, b, maxOrb) ?? []))
    .sort((x, y) => x.orb - y.orb);
}

/** Tolerancja koniunkcji i opozycji; pozostałe aspekty mają odpowiednio mniejszą. */
export const DEFAULT_ORB = 8;

export function getAspects(points: AstroPoint[], tolerance = DEFAULT_ORB): Aspect[] {
  return points
    .flatMap((a, i) =>
      points.slice(i + 1).flatMap((b) => aspectBetween(a, b, undefined, tolerance / DEFAULT_ORB) ?? [])
    )
    .sort((x, y) => x.orb - y.orb);
}

/** Tranzyty: dzisiejsze wolniejsze planety wobec punktów horoskopu, z ciasną tolerancją. */
export function getTransits(now: PlanetPosition[], natal: AstroPoint[]): Aspect[] {
  const slow = now.filter((p) => !['slonce', 'ksiezyc', 'merkury', 'wenus'].includes(p.id));
  return slow
    .flatMap((a) => natal.flatMap((b) => aspectBetween(a, b, 1.5) ?? []))
    .sort((x, y) => x.orb - y.orb);
}

// ---------- Horoskop ----------

export interface BirthMoment {
  date: Date;
  /** Bez godziny nie da się wyznaczyć osi ani domów. */
  place: { latitude: number; longitude: number } | null;
}

export interface Horoscope {
  planets: Array<PlanetPosition & { house: number | null }>;
  northNode: number;
  /** Czarny Księżyc: średni punkt orbity najdalszy od Ziemi. */
  lilith: number;
  /** Wymaga godziny i miejsca, tak jak osie. */
  vertex: number | null;
  angles: Angles | null;
  cusps: number[] | null;
  /** System użyty naprawdę; Placidus zawodzi blisko biegunów. */
  houseSystem: HouseSystem;
  aspects: Aspect[];
  elements: Record<string, number>;
  modalities: Record<string, number>;
}

export function getHoroscope(
  { date, place }: BirthMoment,
  requested: HouseSystem,
  tolerance = DEFAULT_ORB
): Horoscope {
  const positions = getPositions(date);
  let angles: Angles | null = null;
  let cusps: number[] | null = null;
  let houseSystem = requested;
  if (place) {
    angles = getAngles(date, place.latitude, place.longitude);
    if (requested === 'placidus') {
      cusps = placidusCusps(getFrame(date, place.longitude), place.latitude, angles);
    }
    if (!cusps) {
      houseSystem = 'znaki';
      const first = signOf(angles.ascendant) * 30;
      cusps = SIGN_NAMES.map((_, i) => (first + i * 30) % 360);
    }
  }
  const tally = (labels: string[]) => {
    const counts: Record<string, number> = {};
    for (const label of labels) counts[label] = (counts[label] ?? 0) + 1;
    return counts;
  };
  const points: AstroPoint[] = [
    ...positions,
    ...(angles
      ? [
          { id: 'ascendent' as const, longitude: angles.ascendant },
          { id: 'medium-coeli' as const, longitude: angles.midheaven },
        ]
      : []),
  ];
  return {
    planets: positions.map((p) => ({ ...p, house: cusps ? houseOf(p.longitude, cusps) : null })),
    northNode: getNorthNode(date),
    lilith: getLilith(date),
    vertex: place && getVertex(date, place.latitude, place.longitude),
    angles,
    cusps,
    houseSystem,
    // Ascendent i Medium Coeli tworzą oś, a nie aspekt między planetami.
    aspects: getAspects(points, tolerance).filter((x) => !(x.a === 'ascendent' && x.b === 'medium-coeli')),
    elements: tally(positions.map((p) => elementOfSign(p.sign))),
    modalities: tally(positions.map((p) => modalityOfSign(p.sign))),
  };
}

// ---------- Czas ----------

export interface LocalDateTime {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}

/** Przesunięcie strefy względem UTC w milisekundach, z historycznymi zmianami czasu. */
function zoneOffset(utc: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(new Date(utc));
  const get = (type: string) => Number(parts.find((part) => part.type === type)!.value);
  return (
    Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second')) -
    utc
  );
}

/** Zamienia czas zegarowy na UTC. Godzina powtórzona jesienią oznacza jej pierwsze wystąpienie. */
export function localToUtc(local: LocalDateTime, timeZone: string): Date {
  const wall = Date.UTC(local.year, local.month - 1, local.day, local.hour, local.minute);
  const candidates = [wall - DAY_MS, wall + DAY_MS]
    .map((probe) => wall - zoneOffset(probe, timeZone))
    .filter((utc) => utc + zoneOffset(utc, timeZone) === wall);
  // Wiosną jedna godzina nie istnieje; wtedy liczymy ją według czasu sprzed zmiany.
  const utc = candidates.length > 0 ? Math.min(...candidates) : wall - zoneOffset(wall - DAY_MS, timeZone);
  return new Date(utc);
}

export function isKnownTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone });
    return true;
  } catch {
    return false;
  }
}

// ---------- Karty ----------

const ELEMENT_SUITS: SuitType[] = ['wands', 'pentacles', 'swords', 'cups'];
const SIGN_MAJORS = [4, 5, 6, 7, 8, 9, 11, 13, 14, 15, 17, 18];
const DECAN_RULERS: PlanetId[] = ['mars', 'slonce', 'wenus', 'merkury', 'ksiezyc', 'saturn', 'jowisz'];

export function getSignCard(sign: number): TarotCard {
  return ALL_CARDS.find((card) => card.arcana === 'major' && card.number === SIGN_MAJORS[sign])!;
}

export interface Decan {
  sign: number;
  /** 1–3 */
  part: number;
  ruler: PlanetId;
  card: TarotCard;
}

/** Dekada znaku i odpowiadająca jej karta Małych Arkanów (tradycja Złotego Brzasku). */
export function getDecan(longitude: number): Decan {
  const index = Math.floor(norm360(longitude) / 10);
  const sign = Math.floor(index / 3);
  const suit = ELEMENT_SUITS[ELEMENTS.indexOf(elementOfSign(sign))];
  const number = 2 + (sign % 3) * 3 + (index % 3);
  return {
    sign,
    part: (index % 3) + 1,
    ruler: DECAN_RULERS[index % 7],
    card: ALL_CARDS.find((card) => card.suit === suit && card.number === number)!,
  };
}
