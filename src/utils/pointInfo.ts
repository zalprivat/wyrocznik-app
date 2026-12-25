import { PLANET_NAMES, type PlanetId } from '../data/astrology/basics';
import { getPlanetEntry } from '../data/astrology/planets';
import type { AstroPoint } from './astrology';

const POINT_NAMES: Record<string, { name: string; domain: string }> = {
  ascendent: { name: 'Ascendent', domain: 'sposób bycia' },
  'medium-coeli': { name: 'Medium Coeli', domain: 'kierunek w życiu' },
};
/** Nazwa punktu horoskopu i sfera, o której mówi. */
export const pointInfo = (id: AstroPoint['id']) =>
  POINT_NAMES[id] ?? {
    name: PLANET_NAMES[id as PlanetId].name,
    domain: getPlanetEntry(id)!.domain,
  };

export const formatOrb = (orb: number): string => `${orb.toFixed(1).replace('.', ',')}°`;
