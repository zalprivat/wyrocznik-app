/** Wycinanka w tle: `inset` mówi, ile pikseli wchodzi z marginesu w kolumnę treści. */
export interface Cutout {
  art: string;
  width: number;
  /** Odległość od dołu nagłówka. */
  y: number;
  side: 'left' | 'right';
  inset: number;
  turn?: number;
  /** Na wąskim ekranie zostają tylko oznaczone wycinanki: obok tytułu albo w tle spirali kart. */
  compact?: 'badge' | 'spiral';
}

export interface Collage {
  /** Wolne miejsce obok tytułu zakładki. */
  head: Cutout[];
  /** Marginesy; zestaw powtarza się w dół strony. */
  margins: Cutout[];
}

export const COLLAGES: Record<string, Collage> = {
  szukaj: {
    head: [
      { art: 'list', width: 330, y: -46, side: 'left', inset: 60, turn: -9 },
      { art: 'gwiazda', width: 150, y: 74, side: 'left', inset: -20, turn: 6 },
      { art: 'girlanda', width: 560, y: 70, side: 'left', inset: 520, turn: 4 },
      { art: 'slonce', width: 560, y: 440, side: 'left', inset: 150, compact: 'spiral' },
      { art: 'iskra', width: 110, y: 560, side: 'left', inset: 380 },
      { art: 'ksiezyc-twarz', width: 400, y: 40, side: 'right', inset: 60, turn: 8, compact: 'spiral' },
      { art: 'gwiazda-zlota', width: 74, y: 500, side: 'right', inset: -40 },
      { art: 'gwiazda', width: 170, y: 590, side: 'right', inset: 10, turn: 10 },
    ],
    margins: [
      { art: 'gwiazda', width: 170, y: 420, side: 'right', inset: 10, turn: 8 },
      { art: 'slonce', width: 420, y: 760, side: 'left', inset: 40 },
      { art: 'gwiazda-zlota', width: 90, y: 1240, side: 'right', inset: -10 },
      { art: 'ksiezyc-twarz', width: 330, y: 1560, side: 'right', inset: 40, turn: 8 },
      { art: 'iskra', width: 130, y: 1900, side: 'left', inset: 10 },
    ],
  },
  tarot: {
    head: [
      { art: 'sierp', width: 230, y: -10, side: 'right', inset: 60, turn: -10, compact: 'badge' },
      { art: 'karty', width: 210, y: 40, side: 'right', inset: 270, turn: -8 },
      { art: 'gwiazda-zlota', width: 58, y: 20, side: 'right', inset: 300 },
    ],
    margins: [
      { art: 'dlon', width: 210, y: 440, side: 'left', inset: 20, turn: -8 },
      { art: 'gwiazda', width: 140, y: 720, side: 'right', inset: 0, turn: 10 },
      { art: 'kula', width: 240, y: 1060, side: 'right', inset: 30 },
      { art: 'iskra', width: 120, y: 1400, side: 'left', inset: 0 },
      { art: 'wachlarz', width: 320, y: 1720, side: 'left', inset: 40, turn: -14 },
      { art: 'gwiazda-zlota', width: 80, y: 2120, side: 'right', inset: 0 },
    ],
  },
  karty: {
    head: [
      { art: 'karty', width: 380, y: -34, side: 'right', inset: 190, turn: 5, compact: 'badge' },
      { art: 'gwiazda-zlota', width: 62, y: 96, side: 'right', inset: 262 },
    ],
    margins: [
      { art: 'slonce-senne', width: 400, y: 330, side: 'left', inset: 40 },
      { art: 'gwiazda-zlota', width: 84, y: 560, side: 'right', inset: 0 },
      { art: 'gwiazda', width: 150, y: 900, side: 'right', inset: 10, turn: 12 },
      { art: 'girlanda', width: 440, y: 1240, side: 'left', inset: 30, turn: -24 },
      { art: 'karty', width: 340, y: 1640, side: 'right', inset: 40, turn: 12 },
      { art: 'gwiazda-zlota', width: 70, y: 2020, side: 'left', inset: 0, turn: 20 },
    ],
  },
  rozklady: {
    head: [
      { art: 'wachlarz', width: 330, y: 26, side: 'right', inset: 40, turn: 12 },
      { art: 'kula', width: 150, y: 2, side: 'right', inset: 250, compact: 'badge' },
    ],
    margins: [
      { art: 'swieca', width: 170, y: 420, side: 'left', inset: 10 },
      { art: 'iskra', width: 120, y: 760, side: 'right', inset: 10 },
      { art: 'sierp', width: 250, y: 1080, side: 'right', inset: 30, turn: -8 },
      { art: 'gwiazda', width: 130, y: 1420, side: 'left', inset: 0 },
      { art: 'kula', width: 230, y: 1760, side: 'left', inset: 30 },
      { art: 'swieca', width: 160, y: 2060, side: 'right', inset: 10 },
    ],
  },
  horoskopy: {
    head: [
      { art: 'slonce', width: 300, y: -110, side: 'right', inset: 60, turn: -10 },
      { art: 'sierp', width: 124, y: 10, side: 'right', inset: 300, turn: 14, compact: 'badge' },
    ],
    margins: [
      { art: 'ksiezyc-kula', width: 210, y: 620, side: 'left', inset: 10, turn: -8 },
      { art: 'gwiazda', width: 140, y: 880, side: 'right', inset: 0, turn: 9 },
      { art: 'ksiezyc-twarz', width: 330, y: 1240, side: 'right', inset: 30, turn: 6 },
      { art: 'iskra', width: 120, y: 1580, side: 'left', inset: 0 },
      { art: 'saturn', width: 230, y: 1880, side: 'left', inset: 20, turn: -12 },
      { art: 'gwiazda-zlota', width: 84, y: 2200, side: 'right', inset: 0 },
    ],
  },
  symbole: {
    head: [
      { art: 'ornament', width: 270, y: 0, side: 'right', inset: 40, turn: 90 },
      { art: 'kot', width: 168, y: 14, side: 'right', inset: 200, compact: 'badge' },
    ],
    margins: [
      { art: 'klucz', width: 120, y: 460, side: 'left', inset: 0, turn: 18 },
      { art: 'dlon', width: 220, y: 760, side: 'right', inset: 30, turn: 9 },
      { art: 'gwiazda-zlota', width: 80, y: 1120, side: 'left', inset: 0 },
      { art: 'kot', width: 260, y: 1460, side: 'left', inset: 30 },
      { art: 'klucz', width: 116, y: 1860, side: 'right', inset: 0, turn: -24 },
      { art: 'gwiazda', width: 130, y: 2180, side: 'left', inset: 0 },
    ],
  },
  numerologia: {
    head: [
      { art: 'rachunek', width: 210, y: 20, side: 'right', inset: 236, turn: -7 },
      { art: 'tarcza', width: 350, y: -72, side: 'right', inset: 90, turn: -10, compact: 'badge' },
    ],
    margins: [
      { art: 'iskra', width: 130, y: 420, side: 'left', inset: 10 },
      { art: 'rachunek', width: 270, y: 760, side: 'right', inset: 30, turn: 8 },
      { art: 'tarcza', width: 380, y: 1120, side: 'left', inset: 30, turn: 24 },
      { art: 'gwiazda-zlota', width: 80, y: 1500, side: 'right', inset: 0 },
      { art: 'iskra', width: 110, y: 1820, side: 'right', inset: 0 },
    ],
  },
  astrologia: {
    head: [
      { art: 'ksiezyc-kula', width: 360, y: -110, side: 'right', inset: 90, turn: 6, compact: 'badge' },
      { art: 'saturn', width: 160, y: 104, side: 'right', inset: 250, turn: -6 },
      { art: 'lancuch', width: 70, y: 240, side: 'right', inset: -50 },
    ],
    margins: [
      { art: 'slonce', width: 420, y: 480, side: 'left', inset: 30 },
      { art: 'iskra', width: 120, y: 1000, side: 'left', inset: 0 },
      { art: 'saturn', width: 220, y: 1200, side: 'right', inset: 20, turn: 10 },
      { art: 'lancuch', width: 72, y: 1420, side: 'left', inset: -40 },
      { art: 'ksiezyc-kula', width: 310, y: 1700, side: 'right', inset: 30 },
      { art: 'iskra', width: 100, y: 2140, side: 'left', inset: 0 },
    ],
  },
  wiedza: {
    head: [
      { art: 'ksiega', width: 340, y: 14, side: 'right', inset: 230, turn: -5, compact: 'badge' },
      { art: 'swieca', width: 122, y: -34, side: 'right', inset: -40 },
    ],
    margins: [
      { art: 'ornament', width: 260, y: 430, side: 'left', inset: 20, turn: 0 },
      { art: 'list', width: 290, y: 800, side: 'right', inset: 30, turn: 10 },
      { art: 'swieca', width: 160, y: 1160, side: 'left', inset: 10 },
      { art: 'gwiazda', width: 140, y: 1500, side: 'right', inset: 0, turn: 8 },
      { art: 'ksiezyc-twarz', width: 330, y: 1840, side: 'left', inset: 30, turn: -8 },
    ],
  },
};
