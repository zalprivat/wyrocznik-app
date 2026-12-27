import { useState } from 'react';
import type { HouseSystem } from '../../utils/astrology';
import { LAYER_LABELS, ORB, type Kind, type StudioLayers } from '../../utils/studio';
import { UpdateDataButton } from '../UpdateDataButton';

export type Person = 'ja' | 'druga';

interface StudioOptionsProps {
  kind: Kind;
  firstName: string;
  person: Person;
  hasOther: boolean;
  onPerson: (person: Person) => void;
  layers: StudioLayers;
  onLayer: (id: keyof StudioLayers, on: boolean) => void;
  orb: number;
  onOrb: (orb: number) => void;
  /** Domy i Vertex wymagają godziny urodzenia. */
  hasHouses: boolean;
  houseSystem: HouseSystem;
  onHouseSystem: (system: HouseSystem) => void;
}

/** Ustawienia koła; na telefonie zwinięte, żeby wynik był od razu pod kołem. */
export function StudioOptions(props: StudioOptionsProps) {
  const { kind, firstName, person, hasOther, onPerson, layers, onLayer, orb, onOrb } = props;
  const { hasHouses, houseSystem, onHouseSystem } = props;
  const [isOpen, setIsOpen] = useState(() => window.matchMedia('(min-width: 1100px)').matches);
  const isPair = kind === 'dwoje';
  const hasWheel = kind !== 'liczby';

  return (
    <aside className="studio-options" aria-label="Ustawienia horoskopu">
      {hasOther && !isPair && (
        <div className="settings-field">
          <label htmlFor="studio-person">Osoba</label>
          <select
            id="studio-person"
            className="field"
            value={person}
            onChange={(e) => onPerson(e.target.value as Person)}
          >
            <option value="ja">{firstName || 'Ty'}</option>
            <option value="druga">Druga osoba</option>
          </select>
        </div>
      )}
      {hasWheel && (
        <details open={isOpen} onToggle={(e) => setIsOpen(e.currentTarget.open)}>
          <summary>Ustawienia koła</summary>
          {hasHouses && (
            <div className="settings-field">
              <label htmlFor="studio-houses">Podział na domy</label>
              <select
                id="studio-houses"
                className="field"
                value={houseSystem}
                onChange={(e) => onHouseSystem(e.target.value as HouseSystem)}
              >
                <option value="placidus">Placidus</option>
                <option value="znaki">Całe znaki</option>
              </select>
            </div>
          )}
          <fieldset className="studio-layers">
            <legend>Pokaż na kole</legend>
            {LAYER_LABELS.filter(({ id }) => hasHouses || id !== 'houses').map(({ id, label }) => (
              <label key={id}>
                <input
                  type="checkbox"
                  checked={layers[id]}
                  onChange={(e) => onLayer(id, e.target.checked)}
                />
                {id === 'outside' && isPair
                  ? 'Druga osoba'
                  : id === 'points' && !hasHouses
                    ? 'Węzeł i Lilith'
                    : label}
              </label>
            ))}
          </fieldset>
          <div className="settings-field">
            <label htmlFor="studio-orb">
              Tolerancja aspektów: <output>{orb}°</output>
            </label>
            <input
              id="studio-orb"
              type="range"
              min={ORB.min}
              max={ORB.max}
              value={orb}
              aria-describedby="studio-orb-note"
              onChange={(e) => onOrb(Number(e.target.value))}
            />
            <p id="studio-orb-note" className="note">
              Tyle dla koniunkcji i opozycji. Kwadratura i trygon mają trzy czwarte tej wartości,
              sekstyl połowę.
            </p>
          </div>
        </details>
      )}
      <UpdateDataButton section={isPair || person === 'druga' ? 'other' : 'birth'} />
    </aside>
  );
}
