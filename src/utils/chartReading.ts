import { ROMAN, SIGN_RULERS, PLANET_NAMES, type PlanetId } from '../data/astrology/basics';
import { HOUSE_LORE } from '../data/astrology/houseLore';
import { norm360, signOf, type Horoscope } from './astrology';

const EXALTATIONS: Partial<Record<PlanetId, number>> = {
  slonce: 0,
  ksiezyc: 1,
  merkury: 5,
  wenus: 11,
  mars: 9,
  jowisz: 3,
  saturn: 6,
};

/** Dom radości planety w tradycji hellenistycznej. */
const JOYS: Partial<Record<PlanetId, number>> = {
  merkury: 1,
  ksiezyc: 3,
  wenus: 5,
  mars: 6,
  slonce: 9,
  jowisz: 11,
  saturn: 12,
};

/** Czy planeta ma w tym znaku swobodę; null, gdy położenie jest neutralne. */
function getDignity(planet: PlanetId, sign: number): string | null {
  const opposite = (sign + 6) % 12;
  // Uran, Neptun i Pluton nie mają uzgodnionych wywyższeń ani upadków.
  if (SIGN_RULERS[sign].includes(planet)) return 'u siebie, we władztwie';
  if (EXALTATIONS[planet] === sign) return 'w wywyższeniu, działa swobodnie';
  if (SIGN_RULERS[opposite].includes(planet)) return 'na wygnaniu, potrzebuje więcej uwagi';
  if (EXALTATIONS[planet] === opposite) return 'w upadku, potrzebuje więcej uwagi';
  return null;
}

export interface HouseRuler {
  planet: PlanetId;
  sign: number;
  house: number;
  dignity: string | null;
  reading: string;
}

export interface RuledHouse {
  house: number;
  sign: number;
  guests: PlanetId[];
  rulers: HouseRuler[];
}

/** Gospodarze domów: gdzie i w jakich warunkach działa władca znaku na początku każdego domu. */
export function getRuledHouses({ cusps, planets }: Horoscope): RuledHouse[] {
  if (!cusps) return [];
  return cusps.map((cusp, i) => {
    const house = i + 1;
    const sign = signOf(cusp);
    return {
      house,
      sign,
      guests: planets.filter((p) => p.house === house).map((p) => p.id),
      rulers: SIGN_RULERS[sign].map((id) => {
        const planet = planets.find((p) => p.id === id)!;
        const { theme } = HOUSE_LORE[i];
        return {
          planet: id,
          sign: planet.sign,
          house: planet.house!,
          dignity: getDignity(id, planet.sign),
          reading:
            planet.house === house
              ? `${theme} są u siebie: ten dom sam zarządza swoimi sprawami.`
              : `${theme} rozgrywają się przede wszystkim ${HOUSE_LORE[planet.house! - 1].arena}.`,
        };
      }),
    };
  });
}

const joinNames = (ids: PlanetId[]): string => {
  const names = ids.map((id) => PLANET_NAMES[id].name);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} i ${names.at(-1)}` : names[0];
};

export interface Accent {
  term: string;
  text: string;
}

/** Najbardziej wyraziste cechy układu domów. */
export function getAccents(horoscope: Horoscope): Accent[] {
  const { planets, cusps, angles, houseSystem } = horoscope;
  if (!cusps || !angles) return [];
  const accents: Accent[] = [];

  HOUSE_LORE.forEach((lore, i) => {
    const inside = planets.filter((p) => p.house === i + 1).map((p) => p.id);
    if (inside.length >= 3) {
      accents.push({ term: `Mocny dom ${ROMAN[i]}`, text: `${joinNames(inside)}. ${lore.emphasis}` });
    }
  });

  const axes = [
    { name: 'ascendencie', longitude: angles.ascendant },
    { name: 'dole nieba', longitude: angles.midheaven + 180 },
    { name: 'descendencie', longitude: angles.ascendant + 180 },
    { name: 'Medium Coeli', longitude: angles.midheaven },
  ];
  for (const axis of axes) {
    const near = planets
      .filter((p) => {
        const arc = norm360(p.longitude - axis.longitude);
        return Math.min(arc, 360 - arc) <= 6;
      })
      .map((p) => p.id);
    if (near.length > 0) {
      accents.push({
        term: `Na ${axis.name}`,
        text: `${joinNames(near)}. Planety przy osiach są najlepiej widoczne i trudno przejść obok nich obojętnie.`,
      });
    }
  }

  const angular = planets.filter((p) => [1, 4, 7, 10].includes(p.house!)).length;
  if (angular === 0) {
    accents.push({
      term: 'Puste domy kątowe',
      text: 'Żadna planeta nie dominuje. To układ kogoś, kto patrzy z wielu stron i nie musi stać na scenie.',
    });
  } else if (angular >= 5) {
    accents.push({
      term: 'Pełne domy kątowe',
      text: `Planety w domach I, IV, VII i X: ${angular}. Działasz wprost i zwykle widać, co robisz.`,
    });
  }

  const joys = planets.filter((p) => JOYS[p.id] === p.house).map((p) => p.id);
  if (joys.length > 0) {
    accents.push({
      term: 'W domu radości',
      text: `${joinNames(joys)}. Według dawnej tradycji to miejsce, w którym planeta czuje się najlepiej.`,
    });
  }

  if (houseSystem === 'placidus') {
    const signs = cusps.map(signOf);
    const shared = signs.flatMap((sign, i) =>
      sign === signs[(i + 1) % 12] ? [`${ROMAN[i]} i ${ROMAN[(i + 1) % 12]}`] : []
    );
    if (shared.length > 0) {
      accents.push({
        term: 'Domy ze wspólnym władcą',
        text: `${shared.join(', ')}. Zaczynają się w tym samym znaku, więc ich sprawy łatwo się przenikają.`,
      });
    }

    const crossing = planets.flatMap((p) => {
      const next = cusps[p.house! % 12];
      return norm360(next - p.longitude) <= 3 && signOf(next) === p.sign
        ? [`${PLANET_NAMES[p.id].name} (${ROMAN[p.house! - 1]} i ${ROMAN[p.house! % 12]})`]
        : [];
    });
    if (crossing.length > 0) {
      accents.push({
        term: 'Na granicy domów',
        text: `${crossing.join(', ')}. Przeczytaj oba opisy, bo planeta działa już częściowo w następnym domu.`,
      });
    }
  }
  return accents;
}
