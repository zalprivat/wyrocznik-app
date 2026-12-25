import { POLISH_CITIES, WORLD_CITIES } from '../data/astrology/cities';
import type { HouseSystem } from '../utils/astrology';
import { OTHER_PLACE, TIME_ZONES } from '../utils/birthHoroscope';
import type { BirthMemory } from '../utils/birthMemory';
import { BirthDateFields } from './BirthDateFields';

interface BirthFormProps {
  values: BirthMemory;
  invalid: boolean;
  describedBy: string;
  onChange: (changes: Partial<BirthMemory>) => void;
  /** Odróżnia pola w ustawieniach od pól kalkulatora, gdy są na ekranie jednocześnie. */
  prefix?: string;
}

const digits = (text: string) => text.replace(/\D/g, '');

/** Komplet danych do horoskopu: data, godzina, miejsce i podział na domy. */
export function BirthForm({ values, invalid, describedBy, onChange, prefix = '' }: BirthFormProps) {
  const isOther = values.city === OTHER_PLACE;
  return (
    <div className="horoscope-form">
      <BirthDateFields
        prefix={prefix}
        values={values}
        invalid={invalid}
        describedBy={describedBy}
        onChange={onChange}
        onLeave={() => undefined}
      />
      <div>
        <div className="birth-fields" role="group" aria-label="Godzina urodzenia">
          <div>
            <label htmlFor={`${prefix}birth-hour`}>Godzina</label>
            <input
              id={`${prefix}birth-hour`}
              className="field"
              inputMode="numeric"
              autoComplete="off"
              maxLength={2}
              placeholder="8"
              value={values.unknownTime ? '' : values.hour}
              disabled={values.unknownTime}
              onChange={(e) => onChange({ hour: digits(e.target.value) })}
            />
          </div>
          <div>
            <label htmlFor={`${prefix}birth-minute`}>Minuta</label>
            <input
              id={`${prefix}birth-minute`}
              className="field"
              inputMode="numeric"
              autoComplete="off"
              maxLength={2}
              placeholder="30"
              value={values.unknownTime ? '' : values.minute}
              disabled={values.unknownTime}
              onChange={(e) => onChange({ minute: digits(e.target.value) })}
            />
          </div>
        </div>
        <label className="check-label">
          <input
            type="checkbox"
            checked={values.unknownTime}
            onChange={(e) => onChange({ unknownTime: e.target.checked })}
          />
          Nie znam godziny
        </label>
      </div>
      <div>
        <label htmlFor={`${prefix}birth-city`}>Miejsce urodzenia</label>
        <select
          id={`${prefix}birth-city`}
          className="field"
          value={values.city}
          onChange={(e) => onChange({ city: e.target.value })}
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
        <label htmlFor={`${prefix}house-system`}>Podział na domy</label>
        <select
          id={`${prefix}house-system`}
          className="field"
          value={values.houseSystem}
          onChange={(e) => onChange({ houseSystem: e.target.value as HouseSystem })}
        >
          <option value="placidus">Placidus</option>
          <option value="znaki">Całe znaki</option>
        </select>
      </div>
      {isOther && (
        <>
          <div className="birth-fields is-pair">
            <div>
              <label htmlFor={`${prefix}birth-latitude`}>Szerokość</label>
              <input
                id={`${prefix}birth-latitude`}
                className="field"
                autoComplete="off"
                placeholder="52,23"
                value={values.latitude}
                onChange={(e) => onChange({ latitude: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor={`${prefix}birth-longitude`}>Długość</label>
              <input
                id={`${prefix}birth-longitude`}
                className="field"
                autoComplete="off"
                placeholder="21,01"
                value={values.longitude}
                onChange={(e) => onChange({ longitude: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label htmlFor={`${prefix}birth-zone`}>Strefa czasowa</label>
            <select
              id={`${prefix}birth-zone`}
              className="field"
              value={values.timeZone}
              onChange={(e) => onChange({ timeZone: e.target.value })}
            >
              {TIME_ZONES.map((zone) => (
                <option key={zone}>{zone}</option>
              ))}
            </select>
          </div>
        </>
      )}
    </div>
  );
}
