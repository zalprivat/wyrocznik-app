import { POLISH_CITIES, WORLD_CITIES } from '../data/astrology/cities';
import {
  getHoroscope,
  getPositions,
  isKnownTimeZone,
  localToUtc,
  type Horoscope,
} from './astrology';
import type { BirthMemory } from './birthMemory';
import { isValidBirthDate } from './numerology';

export const OTHER_PLACE = 'inne';
const CITIES = [...POLISH_CITIES, ...WORLD_CITIES];
const MIN_YEAR = 1800;

export const TIME_ZONES: string[] = (() => {
  const own = CITIES.map((city) => city.timeZone);
  let all: string[] = [];
  try {
    all = Intl.supportedValuesOf('timeZone');
  } catch {
    // Starsze przeglądarki nie znają pełnej listy; zostają strefy miast.
  }
  return [...new Set([...own, ...all])].filter(isKnownTimeZone).sort();
})();

/** Liczba z przecinkiem lub kropką; null, gdy pole jest puste, błędne albo poza zakresem. */
function parseCoordinate(text: string, limit: number): number | null {
  const normalized = text.trim().replace(',', '.').replace('−', '-');
  if (!/^-?\d{1,3}(\.\d+)?$/.test(normalized)) return null;
  const value = Number(normalized);
  return Math.abs(value) <= limit ? value : null;
}

export interface Calculation {
  horoscope: Horoscope;
  /** Planety, które tego dnia zmieniły znak, gdy godzina jest nieznana. */
  uncertain: Array<{ id: string; signs: [number, number] }>;
}

/** Horoskop z danych formularza, komunikat o błędzie albo nic, gdy czegoś jeszcze brakuje. */
export function calculateHoroscope(
  form: BirthMemory,
  tolerance?: number
): { error: string | null; result: Calculation | null } {
  const { day, month, year, hour, minute, unknownTime, city } = form;
  if (!day || !month || year.length < 4) return { error: null, result: null };
  const date = { day: Number(day), month: Number(month), year: Number(year) };
  if (!isValidBirthDate(date)) {
    return {
      error: 'Takiej daty nie ma w kalendarzu albo jeszcze nie nadeszła. Sprawdź dzień, miesiąc i rok.',
      result: null,
    };
  }
  if (date.year < MIN_YEAR) {
    return { error: `Kalkulator obejmuje lata od ${MIN_YEAR}.`, result: null };
  }

  const known = CITIES.find((item) => item.name === city);
  const timeZone = known?.timeZone ?? form.timeZone;
  if (!isKnownTimeZone(timeZone)) {
    return { error: 'Nie znam tej strefy czasowej. Wybierz ją z listy.', result: null };
  }
  if (unknownTime) {
    const [start, noon, end] = [
      [0, 0],
      [12, 0],
      [23, 59],
    ].map(([h, m]) => localToUtc({ ...date, hour: h, minute: m }, timeZone));
    const last = getPositions(end);
    const horoscope = getHoroscope({ date: noon, place: null }, form.houseSystem, tolerance);
    return {
      error: null,
      result: {
        // Księżyc pokonuje w ciągu doby kilkanaście stopni, więc jego aspekty byłyby zgadywaniem.
        horoscope: {
          ...horoscope,
          aspects: horoscope.aspects.filter((x) => x.a !== 'ksiezyc' && x.b !== 'ksiezyc'),
        },
        uncertain: getPositions(start).flatMap((p, i) =>
          p.sign === last[i].sign ? [] : [{ id: p.id, signs: [p.sign, last[i].sign] }]
        ),
      },
    };
  }

  if (!hour || !minute) return { error: null, result: null };
  if (Number(hour) > 23 || Number(minute) > 59) {
    return { error: 'Godzina mieści się między 0 a 23, a minuta między 0 a 59.', result: null };
  }
  const latitude = known?.latitude ?? parseCoordinate(form.latitude, 90);
  const longitude = known?.longitude ?? parseCoordinate(form.longitude, 180);
  if (latitude === null || longitude === null) {
    const isFilled = Boolean(form.latitude.trim() && form.longitude.trim());
    return {
      error: isFilled
        ? 'Szerokość podaj od -90 do 90, a długość od -180 do 180, na przykład 52,23 i 21,01.'
        : null,
      result: null,
    };
  }
  const moment = localToUtc({ ...date, hour: Number(hour), minute: Number(minute) }, timeZone);
  return {
    error: null,
    result: {
      horoscope: getHoroscope({ date: moment, place: { latitude, longitude } }, form.houseSystem, tolerance),
      uncertain: [],
    },
  };
}
