import type { WheelLayers } from '../components/AstroWheel';
import { DEFAULT_ORB } from './astrology';

/** Rodzaje horoskopów i to, co każdy pokazuje na kole. */
export const KINDS = [
  { id: 'kosmogram', label: 'Kosmogram', text: 'Koło urodzenia, planety, domy i aspekty.' },
  { id: 'dzien', label: 'Dzień', text: 'Niebo wybranego dnia na tle horoskopu.' },
  { id: 'okresy', label: 'Okresy', text: 'Przez które domy idą planety i jak długo tam zostaną.' },
  { id: 'dwoje', label: 'Dwie osoby', text: 'Dwa horoskopy, wspólna karta i liczba relacji.' },
  { id: 'punkty', label: 'Punkty', text: 'Vertex, Punkt Szczęścia, węzeł i półkule.' },
  { id: 'liczby', label: 'Liczby i imię', text: 'Karty i liczby z daty urodzenia oraz z imienia.' },
] as const;
export type Kind = (typeof KINDS)[number]['id'];

export const NUMBER_VIEWS = [
  { id: 'twoje', label: 'Karty i liczby' },
  { id: 'rytm', label: 'Rytm dni' },
  { id: 'imie', label: 'Imię' },
] as const;
export type NumberView = (typeof NUMBER_VIEWS)[number]['id'];

export interface StudioLayers extends WheelLayers {
  /** Zewnętrzny pierścień: niebo wybranego dnia albo druga osoba. */
  outside: boolean;
}

export const LAYER_LABELS: Array<{ id: keyof StudioLayers; label: string }> = [
  { id: 'houses', label: 'Domy' },
  { id: 'harmonious', label: 'Aspekty zgodne' },
  { id: 'tense', label: 'Aspekty napięte' },
  { id: 'points', label: 'Węzeł, Lilith i Vertex' },
  { id: 'outside', label: 'Niebo wybranego dnia' },
];

const BASE: StudioLayers = { houses: true, harmonious: true, tense: true, points: false, outside: false };
const START: Record<Kind, StudioLayers> = {
  kosmogram: BASE,
  dzien: { ...BASE, outside: true },
  okresy: { ...BASE, harmonious: false, tense: false, outside: true },
  dwoje: { ...BASE, outside: true },
  punkty: { ...BASE, points: true },
  liczby: BASE,
};

export const ORB = { min: 1, max: 10 };

/** Układ koła zapamiętany na urządzeniu; każdy rodzaj horoskopu ma własne warstwy. */
export interface StudioMemory {
  orb: number;
  layers: Partial<Record<Kind, Partial<StudioLayers>>>;
}

export function parseStudio(raw: unknown): StudioMemory {
  const saved = (raw ?? {}) as Partial<StudioMemory>;
  const { orb, layers } = saved;
  return {
    orb: typeof orb === 'number' && orb >= ORB.min && orb <= ORB.max ? orb : DEFAULT_ORB,
    layers: layers && typeof layers === 'object' ? layers : {},
  };
}

export const layersOf = (memory: StudioMemory, kind: Kind): StudioLayers => ({
  ...START[kind],
  ...memory.layers[kind],
});

export const studioUrl = (kind: Kind, view?: NumberView) =>
  kind === 'kosmogram'
    ? '/horoskopy'
    : `/horoskopy?rodzaj=${kind}${view && view !== 'twoje' ? `&widok=${view}` : ''}`;
