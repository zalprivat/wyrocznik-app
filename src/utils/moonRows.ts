import { ROMAN, SIGN_NAMES } from '../data/astrology/basics';
import { HOUSES } from '../data/astrology/houses';
import { MOON_PHASES } from '../data/astrology/moon';
import { PLANETS_IN_SIGNS } from '../data/astrology/planetsInSigns';
import { MOON_IN_HOUSES } from '../data/daily';
import { HOUSE_LORE } from '../data/astrology/houseLore';
import { houseOf } from './astrology';
import { getDignity } from './chartReading';
import type { PersonalRow } from './personalRows';
import { getPassage } from './personalSky';
import type { Profile } from './profile';
import { findMoonAt, getMoonEvents, getPhaseIndex } from './sky';

const DAY_HOUR = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
});
const DAY = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long' });

/** Co dom mówi o Księżycu szczególnego: radość, władztwo, wywyższenie, wygnanie, upadek. */
const HOUSE_NOTES: Record<number, string> = {
  2: 'Księżyc jest w tym domu wywyższony.',
  3: 'To dom radości Księżyca, więc czuje się tu najlepiej.',
  4: 'Księżyc jest tu u siebie.',
  8: 'Księżyc jest tu w upadku, więc prosi o więcej uwagi.',
  10: 'To najdalsze miejsce od jego własnego domu.',
};

/** Księżyc wybranego dnia i Księżyc urodzeniowy. */
export function moonRows(
  { date: birth, horoscope, uncertain }: Profile,
  date: Date
): PersonalRow[] {
  const { cusps, planets } = horoscope;
  const natal = planets[1];
  const isSure = !uncertain.has('ksiezyc');
  const birthPhase =
    MOON_PHASES[getPhaseIndex(new Date(birth.year, birth.month - 1, birth.day, 12))];
  const passage = cusps && getPassage('ksiezyc', date, cusps);
  const day = passage && MOON_IN_HOUSES[passage.house - 1];
  const dignity = isSure ? getDignity('ksiezyc', natal.sign) : null;
  const next = cusps
    ? getMoonEvents(date).filter(({ quarter }) => quarter === 0 || quarter === 2)
    : [];
  return [
    ...(passage && day
      ? [
          {
            term: `Tego dnia w domu ${ROMAN[passage.house - 1]}`,
            note: passage.to ? `do: ${DAY_HOUR.format(passage.to)}` : undefined,
            text: `${day.title}. ${day.text}`,
            to: '/astrologia?dzial=horoskopy',
          },
        ]
      : []),
    {
      term: isSure ? `Twój Księżyc ${SIGN_NAMES[natal.sign].inSign}` : 'Znak Księżyca niepewny',
      text: isSure
        ? `${PLANETS_IN_SIGNS.ksiezyc[natal.sign]}${dignity ? ` Położenie: ${dignity}.` : ''}`
        : 'W dniu twoich urodzin Księżyc zmieniał znak; rozstrzygnie to godzina.',
      to: isSure ? `/astrologia/znak/${SIGN_NAMES[natal.sign].id}` : undefined,
    },
    ...(natal.house
      ? [
          {
            term: `Twój Księżyc w domu ${ROMAN[natal.house - 1]}`,
            text: `${HOUSES[natal.house - 1].planets.ksiezyc}${
              HOUSE_NOTES[natal.house] ? ` ${HOUSE_NOTES[natal.house]}` : ''
            }`,
            to: `/astrologia/dom/${natal.house}`,
          },
        ]
      : []),
    { term: 'Faza w dniu urodzin', note: birthPhase.name, text: birthPhase.birth },
    ...next.map((event) => {
      const house = houseOf(event.longitude, cusps!);
      const { arena } = HOUSE_LORE[house - 1];
      return {
        term: event.quarter === 0 ? 'Najbliższy nów' : 'Najbliższa pełnia',
        note: `${DAY.format(event.date)}, dom ${ROMAN[house - 1]}`,
        text:
          event.quarter === 0
            ? `Coś nowego najłatwiej zacząć ${arena}.`
            : `Najwyraźniej zobaczysz to, co dojrzało ${arena}.`,
        to: `/astrologia/dom/${house}`,
      };
    }),
    ...(horoscope.angles
      ? [
          {
            term: 'Powrót Księżyca',
            note: DAY_HOUR.format(findMoonAt(natal.longitude, date)),
            text: 'Raz w miesiącu Księżyc wraca tam, gdzie był przy twoich urodzinach. To dobra chwila, by sprawdzić, jak się czujesz i czego potrzebujesz.',
          },
        ]
      : []),
  ];
}
