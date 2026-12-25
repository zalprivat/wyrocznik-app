import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { POLISH_CITIES, WORLD_CITIES } from '../data/astrology/cities';
import {
  getHoroscope,
  getPositions,
  isKnownTimeZone,
  localToUtc,
  type Horoscope,
  type HouseSystem,
} from '../utils/astrology';
import { birthMemory, rememberBirth, type BirthMemory } from '../utils/birthMemory';
import { isValidBirthDate } from '../utils/numerology';
import { AstroWheel } from './AstroWheel';
import { BirthDateFields } from './BirthDateFields';
import { HoroscopeResult } from './HoroscopeResult';

const OTHER_PLACE = 'inne';
const CITIES = [...POLISH_CITIES, ...WORLD_CITIES];
const MIN_YEAR = 1800;

const TIME_ZONES: string[] = (() => {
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

interface Calculation {
  horoscope: Horoscope;
  /** Planety, które tego dnia zmieniły znak, gdy godzina jest nieznana. */
  uncertain: Array<{ id: string; signs: [number, number] }>;
}

function calculate(form: BirthMemory): { error: string | null; result: Calculation | null } {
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
  if (unknownTime) {
    const [start, noon, end] = [
      [0, 0],
      [12, 0],
      [23, 59],
    ].map(([h, m]) => localToUtc({ ...date, hour: h, minute: m }, timeZone));
    const last = getPositions(end);
    const horoscope = getHoroscope({ date: noon, place: null }, form.houseSystem);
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
      horoscope: getHoroscope({ date: moment, place: { latitude, longitude } }, form.houseSystem),
      uncertain: [],
    },
  };
}

/** Niebo z chwili wejścia na stronę, pokazywane przed wpisaniem danych. */
const todaySky = () => getHoroscope({ date: new Date(), place: null }, 'placidus');

export function HoroscopeCalculator() {
  const [today] = useState(todaySky);
  const [form, setForm] = useState<BirthMemory>(() => ({ ...birthMemory }));
  const { error, result } = useMemo(() => calculate(form), [form]);
  const isOther = form.city === OTHER_PLACE;

  function update(changes: Partial<BirthMemory>) {
    rememberBirth(changes);
    setForm((previous) => ({ ...previous, ...changes }));
  }
  const digits = (text: string) => text.replace(/\D/g, '');

  return (
    <>
      <section className="container birth-form horoscope-start" aria-labelledby="horoscope-form">
        <div>
          <h2 id="horoscope-form" className="section-title">
            Dane urodzenia
          </h2>
          <div className="horoscope-form">
            <BirthDateFields
              values={form}
              invalid={Boolean(error)}
              describedBy="horoscope-note"
              onChange={update}
              onLeave={() => undefined}
            />
            <div>
              <div className="birth-fields" role="group" aria-label="Godzina urodzenia">
                <div>
                  <label htmlFor="birth-hour">Godzina</label>
                  <input
                    id="birth-hour"
                    className="field"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={2}
                    placeholder="8"
                    value={form.unknownTime ? '' : form.hour}
                    disabled={form.unknownTime}
                    onChange={(e) => update({ hour: digits(e.target.value) })}
                  />
                </div>
                <div>
                  <label htmlFor="birth-minute">Minuta</label>
                  <input
                    id="birth-minute"
                    className="field"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={2}
                    placeholder="30"
                    value={form.unknownTime ? '' : form.minute}
                    disabled={form.unknownTime}
                    onChange={(e) => update({ minute: digits(e.target.value) })}
                  />
                </div>
              </div>
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={form.unknownTime}
                  onChange={(e) => update({ unknownTime: e.target.checked })}
                />
                Nie znam godziny
              </label>
            </div>
            <div>
              <label htmlFor="birth-city">Miejsce urodzenia</label>
              <select
                id="birth-city"
                className="field"
                value={form.city}
                onChange={(e) => update({ city: e.target.value })}
              >
                <option value={OTHER_PLACE}>Inne miejsce, podam współrzędne</option>
                <optgroup label="Polska">
                  {POLISH_CITIES.map((city) => (
                    <option key={city.name}>{city.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Świat">
                  {WORLD_CITIES.map((city) => (
                    <option key={city.name}>{city.name}</option>
                  ))}
                </optgroup>
              </select>
            </div>
            <div>
              <label htmlFor="house-system">Podział na domy</label>
              <select
                id="house-system"
                className="field"
                value={form.houseSystem}
                onChange={(e) => update({ houseSystem: e.target.value as HouseSystem })}
              >
                <option value="placidus">Placidus</option>
                <option value="znaki">Całe znaki</option>
              </select>
            </div>
            {isOther && (
              <>
                <div className="birth-fields is-pair">
                  <div>
                    <label htmlFor="birth-latitude">Szerokość</label>
                    <input
                      id="birth-latitude"
                      className="field"
                      autoComplete="off"
                      placeholder="52,23"
                      value={form.latitude}
                      onChange={(e) => update({ latitude: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="birth-longitude">Długość</label>
                    <input
                      id="birth-longitude"
                      className="field"
                      autoComplete="off"
                      placeholder="21,01"
                      value={form.longitude}
                      onChange={(e) => update({ longitude: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="birth-zone">Strefa czasowa</label>
                  <select
                    id="birth-zone"
                    className="field"
                    value={form.timeZone}
                    onChange={(e) => update({ timeZone: e.target.value })}
                  >
                    {TIME_ZONES.map((zone) => (
                      <option key={zone}>{zone}</option>
                    ))}
                  </select>
                </div>
              </>
            )}
          </div>
          <p className="note" id="horoscope-note" role="status">
            {error ??
              (isOther
                ? 'Półkula południowa i zachodnia mają znak minus. Mniejszą miejscowość możesz też zastąpić najbliższym miastem z listy.'
                : 'Obliczenia odbywają się na tym urządzeniu. Dane nie są zapisywane ani wysyłane, chyba że poprosisz o odczyt AI. Mniejszą miejscowość zastąp najbliższym miastem, różnica jest niewielka.')}
          </p>
        </div>
        <figure>
          <AstroWheel
            horoscope={result?.horoscope ?? today}
            label={
              result
                ? 'Koło horoskopu. Położenia planet podaje tabela poniżej.'
                : 'Koło z dzisiejszymi położeniami planet. Dokładne wartości podaje dział Niebo dziś.'
            }
          />
          <figcaption className="note">
            {result ? (
              'Twój horoskop. '
            ) : (
              <>
                <Link to="/astrologia?dzial=niebo" className="text-link">
                  Dzisiejsze niebo
                </Link>
                . Po wpisaniu danych planety przesuną się na miejsca z chwili urodzenia.{' '}
              </>
            )}
            Linia ciągła w środku to aspekt zgodny, przerywana to aspekt napięty.
          </figcaption>
        </figure>
      </section>
      {result && (
        <HoroscopeResult
          horoscope={result.horoscope}
          uncertain={result.uncertain}
          requestedSystem={form.houseSystem}
        />
      )}
    </>
  );
}
