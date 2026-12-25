/** Wspólne nazwy i kolejność znaków oraz planet. Identyfikatory zgadzają się ze słownikiem symboli. */

export type AstroElement = 'Ogień' | 'Ziemia' | 'Powietrze' | 'Woda';
export type Modality = 'kardynalny' | 'stały' | 'zmienny';

export const SIGN_NAMES = [
  { id: 'baran', name: 'Baran', inSign: 'w Baranie' },
  { id: 'byk', name: 'Byk', inSign: 'w Byku' },
  { id: 'bliznieta', name: 'Bliźnięta', inSign: 'w Bliźniętach' },
  { id: 'rak', name: 'Rak', inSign: 'w Raku' },
  { id: 'lew', name: 'Lew', inSign: 'we Lwie' },
  { id: 'panna', name: 'Panna', inSign: 'w Pannie' },
  { id: 'waga', name: 'Waga', inSign: 'w Wadze' },
  { id: 'skorpion', name: 'Skorpion', inSign: 'w Skorpionie' },
  { id: 'strzelec', name: 'Strzelec', inSign: 'w Strzelcu' },
  { id: 'koziorozec', name: 'Koziorożec', inSign: 'w Koziorożcu' },
  { id: 'wodnik', name: 'Wodnik', inSign: 'w Wodniku' },
  { id: 'ryby', name: 'Ryby', inSign: 'w Rybach' },
] as const;

export const ELEMENTS: AstroElement[] = ['Ogień', 'Ziemia', 'Powietrze', 'Woda'];
export const MODALITIES: Modality[] = ['kardynalny', 'stały', 'zmienny'];

export const elementOfSign = (sign: number): AstroElement => ELEMENTS[sign % 4];
export const modalityOfSign = (sign: number): Modality => MODALITIES[sign % 3];

export const PLANET_IDS = [
  'slonce',
  'ksiezyc',
  'merkury',
  'wenus',
  'mars',
  'jowisz',
  'saturn',
  'uran',
  'neptun',
  'pluton',
] as const;
export type PlanetId = (typeof PLANET_IDS)[number];

export const PLANET_NAMES: Record<PlanetId, { name: string; short: string }> = {
  slonce: { name: 'Słońce', short: 'Sł' },
  ksiezyc: { name: 'Księżyc', short: 'Ks' },
  merkury: { name: 'Merkury', short: 'Me' },
  wenus: { name: 'Wenus', short: 'We' },
  mars: { name: 'Mars', short: 'Ma' },
  jowisz: { name: 'Jowisz', short: 'Jo' },
  saturn: { name: 'Saturn', short: 'Sa' },
  uran: { name: 'Uran', short: 'Ur' },
  neptun: { name: 'Neptun', short: 'Ne' },
  pluton: { name: 'Pluton', short: 'Pl' },
};

export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

/** Władca tradycyjny, a po nim współczesny, jeśli znak ma dwóch. */
export const SIGN_RULERS: PlanetId[][] = [
  ['mars'],
  ['wenus'],
  ['merkury'],
  ['ksiezyc'],
  ['slonce'],
  ['merkury'],
  ['wenus'],
  ['mars', 'pluton'],
  ['jowisz'],
  ['saturn'],
  ['saturn', 'uran'],
  ['jowisz', 'neptun'],
];

export const retrogradeLabel = (id: PlanetId): string => (id === 'wenus' ? 'wsteczna' : 'wsteczny');
