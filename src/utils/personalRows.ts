import { ASPECT_INFO } from '../data/astrology/articles';
import {
  PLANET_NAMES,
  ROMAN,
  SIGN_NAMES,
  SIGN_RULERS,
  type PlanetId,
} from '../data/astrology/basics';
import { HOUSE_LORE } from '../data/astrology/houseLore';
import { HOUSES } from '../data/astrology/houses';
import { PLANETS_IN_SIGNS } from '../data/astrology/planetsInSigns';
import { NUMBER_DAYS, PASSAGES } from '../data/daily';
import { getNumberEntry } from '../data/numerology';
import { getPositions, houseOf, signOf } from './astrology';
import { getDignity, getRuledHouses } from './chartReading';
import { getPersonalNumbers, type PersonalNumber, type Profile } from './profile';
import { pointInfo } from './pointInfo';
import { capitalize } from './text';

/** Wiersz „u ciebie”: co, treść i miejsce, w którym można przeczytać więcej. */
export interface PersonalRow {
  term: string;
  note?: string;
  text: string;
  to?: string;
}

const signText = (id: PlanetId | 'ascendent', sign: number): string =>
  PLANETS_IN_SIGNS[id as keyof typeof PLANETS_IN_SIGNS]?.[sign] ?? '';

const listNames = (ids: PlanetId[]) => ids.map((id) => PLANET_NAMES[id].name).join(', ');
const planetUrl = (id: PlanetId) => `/astrologia/planeta/${id}`;
const houseUrl = (house: number) => `/astrologia/dom/${house}`;
const signUrl = (sign: number) => `/astrologia/znak/${SIGN_NAMES[sign].id}`;
const UNSURE = 'W dniu twoich urodzin zmieniał się znak; rozstrzygnie to godzina.';

/** Słońce, Księżyc i ascendent: trzy pierwsze rzeczy do przeczytania. */
export function mainSigns({ horoscope, uncertain }: Profile): PersonalRow[] {
  const [sun, moon] = horoscope.planets;
  return [
    ...[sun, moon].map((planet) => ({
      term: `${PLANET_NAMES[planet.id].name} ${SIGN_NAMES[planet.sign].inSign}`,
      note: uncertain.has(planet.id) ? 'niepewne bez godziny' : undefined,
      text: uncertain.has(planet.id) ? UNSURE : signText(planet.id, planet.sign),
      to: signUrl(planet.sign),
    })),
    ...(horoscope.angles
      ? [
          {
            term: `Ascendent ${SIGN_NAMES[signOf(horoscope.angles.ascendant)].inSign}`,
            text: signText('ascendent', signOf(horoscope.angles.ascendant)),
            to: signUrl(signOf(horoscope.angles.ascendant)),
          },
        ]
      : []),
  ];
}

export function signRows(
  { horoscope, uncertain }: Profile,
  sign: number,
  today: Date
): PersonalRow[] {
  const { planets, angles, cusps } = horoscope;
  const guests = getPositions(today).filter((p) => p.sign === sign);
  return [
    ...(angles && signOf(angles.ascendant) === sign
      ? [{ term: 'Twój ascendent', text: signText('ascendent', sign) }]
      : []),
    ...planets
      .filter((p) => p.sign === sign)
      .map((p) => ({
        term: `Twoja planeta: ${PLANET_NAMES[p.id].name}`,
        note: p.house ? `dom ${ROMAN[p.house - 1]}` : undefined,
        text: uncertain.has(p.id)
          ? UNSURE
          : signText(p.id, sign) ||
            (p.house
              ? HOUSES[p.house - 1].planets[p.id]
              : 'Ten znak łączy cię z całym rocznikiem.'),
        to: planetUrl(p.id),
      })),
    ...(cusps ?? []).flatMap((cusp, i) =>
      signOf(cusp) === sign
        ? [
            {
              term: `Początek domu ${ROMAN[i]}`,
              text: `${HOUSE_LORE[i].theme}: do tych spraw podchodzisz w stylu tego znaku.`,
              to: houseUrl(i + 1),
            },
          ]
        : []
    ),
    ...(guests.length > 0
      ? [
          {
            term: 'Dziś w tym znaku',
            text: `${listNames(guests.map((p) => p.id))}.${
              cusps
                ? ` Na twojej mapie to dom ${ROMAN[houseOf(guests[0].longitude, cusps) - 1]}.`
                : ''
            }`,
          },
        ]
      : []),
  ];
}

export function planetRows(
  { horoscope, uncertain }: Profile,
  id: PlanetId,
  today: Date
): PersonalRow[] {
  const { planets, cusps, aspects } = horoscope;
  const planet = planets.find((p) => p.id === id)!;
  const isSure = !uncertain.has(id);
  const dignity = isSure ? getDignity(id, planet.sign) : null;
  const inSign =
    signText(id, planet.sign) || 'W tym znaku ma ją cały twój rocznik, więc więcej powie dom.';
  const ruled = getRuledHouses(horoscope).filter((item) => item.rulers[0].planet === id);
  const closest = aspects.find((aspect) => aspect.a === id || aspect.b === id);
  const other = closest && pointInfo(closest.a === id ? closest.b : closest.a);
  const now = getPositions(today).find((p) => p.id === id)!;
  const house = cusps && houseOf(now.longitude, cusps);
  return [
    {
      term: isSure ? capitalize(SIGN_NAMES[planet.sign].inSign) : 'Znak niepewny',
      note: planet.retrograde ? 'ruch wsteczny' : undefined,
      text: isSure ? `${inSign}${dignity ? ` Położenie: ${dignity}.` : ''}` : UNSURE,
      to: signUrl(planet.sign),
    },
    ...(planet.house
      ? [
          {
            term: `Dom ${ROMAN[planet.house - 1]}`,
            text: HOUSES[planet.house - 1].planets[id],
            to: houseUrl(planet.house),
          },
        ]
      : []),
    ...(ruled.length > 0
      ? [
          {
            term: ruled.length > 1 ? 'Rządzi domami' : 'Rządzi domem',
            text: `${ruled.map((item) => ROMAN[item.house - 1]).join(', ')}. Tam zanosi to, co przeżywa.`,
          },
        ]
      : []),
    ...(closest && other
      ? [
          {
            term: 'Najbliższa rozmowa',
            note: `${ASPECT_INFO[closest.type].name.toLowerCase()}: ${other.name}`,
            text: `${capitalize(pointInfo(id).domain)} oraz ${other.domain} ${ASPECT_INFO[closest.type].reading}`,
          },
        ]
      : []),
    ...(house
      ? [
          {
            term: `Dziś w twoim domu ${ROMAN[house - 1]}`,
            text: `${PASSAGES[id]} ${HOUSE_LORE[house - 1].arena}.`,
            to: '/astrologia?dzial=horoskopy&rodzaj=okresy',
          },
        ]
      : []),
  ];
}

export function houseRows({ horoscope }: Profile, house: number, today: Date): PersonalRow[] {
  const { cusps } = horoscope;
  if (!cusps) return [];
  const { sign, guests, rulers } = getRuledHouses(horoscope)[house - 1];
  const visitors = getPositions(today).filter((p) => houseOf(p.longitude, cusps) === house);
  return [
    {
      term: `Zaczyna się ${SIGN_NAMES[sign].inSign}`,
      text: `${rulers[0].reading} Mówi o tym władca domu, ${PLANET_NAMES[rulers[0].planet].name} ${SIGN_NAMES[rulers[0].sign].inSign}.`,
      to: signUrl(sign),
    },
    ...(guests.length === 0
      ? [{ term: 'Bez planet', text: HOUSES[house - 1].empty }]
      : guests.map((id) => ({
          term: `Mieszka tu ${PLANET_NAMES[id].name}`,
          text: HOUSES[house - 1].planets[id],
          to: planetUrl(id),
        }))),
    ...visitors.map((p) => ({
      term: `Dziś przechodzi ${PLANET_NAMES[p.id].name}`,
      text: `${PASSAGES[p.id]} ${HOUSE_LORE[house - 1].arena}.`,
      to: '/astrologia?dzial=horoskopy&rodzaj=okresy',
    })),
  ];
}

/** Planeta znaku Słońca i władca całego horoskopu, czyli znaku na ascendencie. */
export function leadingPlanets({ horoscope, uncertain }: Profile): PersonalRow[] {
  const { planets, angles } = horoscope;
  const describe = (id: PlanetId, term: string): PersonalRow => {
    const planet = planets.find((p) => p.id === id)!;
    return {
      term: `${term}: ${PLANET_NAMES[id].name}`,
      note: uncertain.has(id)
        ? undefined
        : `${SIGN_NAMES[planet.sign].inSign}${planet.house ? `, dom ${ROMAN[planet.house - 1]}` : ''}`,
      text:
        (!uncertain.has(id) && signText(id, planet.sign)) ||
        (planet.house
          ? HOUSES[planet.house - 1].planets[id]
          : `${capitalize(pointInfo(id).domain)}.`),
      to: planetUrl(id),
    };
  };
  const sunRuler = SIGN_RULERS[planets[0].sign][0];
  const chartRuler = angles && SIGN_RULERS[signOf(angles.ascendant)][0];
  return [
    ...(uncertain.has('slonce')
      ? []
      : [
          describe(
            sunRuler,
            sunRuler === chartRuler ? 'Planeta znaku i całego horoskopu' : 'Planeta twojego znaku'
          ),
        ]),
    ...(chartRuler && chartRuler !== sunRuler
      ? [describe(chartRuler, 'Władca twojego horoskopu')]
      : []),
  ];
}

/** Co znaczy liczba w danej roli i gdzie jest jej wyliczenie. */
function roleReading({ value, role }: PersonalNumber): Pick<PersonalRow, 'text' | 'to'> {
  const entry = getNumberEntry(value)!;
  if (role === 'droga życia') return { text: entry.life!, to: '/numerologia?dzial=twoje' };
  if (role === 'liczba imienia') {
    return {
      text: `Tak działasz i to wnosisz: ${NUMBER_DAYS[value].keywords}.`,
      to: '/numerologia?dzial=imie',
    };
  }
  return {
    text: role.startsWith('rok') ? entry.year! : NUMBER_DAYS[value].text,
    to: '/numerologia?dzial=rytm',
  };
}

/** Role jednej liczby na jej stronie. */
export const numberRows = (
  profile: Profile,
  name: string,
  value: number,
  today: Date
): PersonalRow[] =>
  getPersonalNumbers(profile, name, today)
    .filter((item) => item.value === value)
    .map((item) => ({ term: capitalize(item.role), ...roleReading(item) }));

/** Wszystkie liczby osoby, każda z odnośnikiem do swojej strony. */
export const numberIndexRows = (profile: Profile, name: string, today: Date): PersonalRow[] =>
  getPersonalNumbers(profile, name, today).map((item) => ({
    term: `${capitalize(item.role)}: ${item.value}`,
    text: roleReading(item).text,
    to: `/numerologia/${item.value}`,
  }));

/** Najdokładniejsze aspekty urodzeniowe. */
export const aspectRows = ({ horoscope }: Profile, count = 3): PersonalRow[] =>
  horoscope.aspects.slice(0, count).map((aspect) => {
    const [a, b] = [pointInfo(aspect.a), pointInfo(aspect.b)];
    return {
      term: `${a.name} i ${b.name}`,
      note: ASPECT_INFO[aspect.type].name.toLowerCase(),
      text: `${capitalize(a.domain)} oraz ${b.domain} ${ASPECT_INFO[aspect.type].reading}`,
    };
  });

/** Krótki dopisek przy pozycji na liście znaków. */
export function signNote({ horoscope, uncertain }: Profile, sign: number): string {
  const own = horoscope.planets
    .filter((p) => p.sign === sign && !uncertain.has(p.id))
    .map((p) => PLANET_NAMES[p.id].name);
  if (horoscope.angles && signOf(horoscope.angles.ascendant) === sign) own.unshift('ascendent');
  return own.join(', ');
}

export function planetNote({ horoscope, uncertain }: Profile, id: PlanetId): string {
  const planet = horoscope.planets.find((p) => p.id === id)!;
  if (uncertain.has(id)) return 'znak zależy od godziny';
  return `${SIGN_NAMES[planet.sign].inSign}${planet.house ? `, dom ${ROMAN[planet.house - 1]}` : ''}`;
}

export function houseNote({ horoscope }: Profile, house: number): string {
  if (!horoscope.cusps) return '';
  const guests = horoscope.planets.filter((p) => p.house === house).map((p) => p.id);
  const { name } = SIGN_NAMES[signOf(horoscope.cusps[house - 1])];
  return guests.length > 0 ? `${name}, ${listNames(guests)}` : name;
}

/** Domy, od których warto zacząć: Słońca, Księżyca i najliczniejszy. */
export function mainHouses({ horoscope }: Profile): PersonalRow[] {
  const { planets, cusps } = horoscope;
  if (!cusps) return [];
  const [sun, moon] = planets;
  const counts = cusps.map((_, i) => planets.filter((p) => p.house === i + 1).length);
  const most = Math.max(...counts);
  const crowded = counts.indexOf(most) + 1;
  return [
    ...[sun, moon].map((planet) => ({
      term: `${PLANET_NAMES[planet.id].name} w domu ${ROMAN[planet.house! - 1]}`,
      text: HOUSES[planet.house! - 1].planets[planet.id],
      to: houseUrl(planet.house!),
    })),
    ...(most >= 3
      ? [
          {
            term: `Najwięcej planet: dom ${ROMAN[crowded - 1]}`,
            note: listNames(planets.filter((p) => p.house === crowded).map((p) => p.id)),
            text: HOUSE_LORE[crowded - 1].emphasis,
            to: houseUrl(crowded),
          },
        ]
      : []),
  ];
}
