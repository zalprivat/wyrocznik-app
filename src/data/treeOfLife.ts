import type { TarotCard } from '../types/tarot';

/** Drzewo Życia w układzie Złotego Brzasku, zgodnym z zakładką Korespondencje. Opracowanie własne. */

export interface Sefira {
  id: string;
  number: number;
  name: string;
  meaning: string;
  text: string;
  x: number;
  y: number;
}

export const SEFIROT: Sefira[] = [
  { name: 'Keter', meaning: 'Korona', x: 180, y: 42, text: 'Zamiar, zanim przyjmie jakikolwiek kształt. Asy leżą właśnie tutaj: dają kolor w całości, ale jeszcze bez historii.' },
  { name: 'Chochma', meaning: 'Mądrość', x: 290, y: 115, text: 'Pierwszy ruch i pierwszy błysk. Dwójki pokazują, że energia ma już kierunek i natychmiast spotyka drugą stronę.' },
  { name: 'Bina', meaning: 'Zrozumienie', x: 70, y: 115, text: 'Naczynie, które nadaje błyskowi formę. W trójkach pomysł staje się czymś, co można zobaczyć i podtrzymać.' },
  { name: 'Chesed', meaning: 'Miłosierdzie', x: 290, y: 235, text: 'Hojność i porządek, który pozwala rosnąć. Czwórki dają stabilność, a przy nadmiarze także zastój.' },
  { name: 'Gewura', meaning: 'Surowość', x: 70, y: 235, text: 'Siła, która odcina i stawia granice. Piątki sprawdzają, co z porządku czwórek naprawdę się trzyma.' },
  { name: 'Tiferet', meaning: 'Piękno', x: 180, y: 300, text: 'Środek drzewa, w którym surowość i łagodność znajdują miarę. Szóstki przynoszą równowagę po wstrząsie.' },
  { name: 'Necach', meaning: 'Zwycięstwo', x: 290, y: 400, text: 'Pragnienie, uczucie i wytrwałość. Siódemki pytają, czy chcesz czegoś dość mocno, by iść dalej bez gwarancji.' },
  { name: 'Hod', meaning: 'Chwała', x: 70, y: 400, text: 'Umysł, słowo i metoda. Ósemki porządkują, przyspieszają albo pokazują, że myśl sama buduje sobie klatkę.' },
  { name: 'Jesod', meaning: 'Fundament', x: 180, y: 470, text: 'Wyobraźnia, sen i pamięć, przez które wszystko przechodzi przed urzeczywistnieniem. Dziewiątki pokazują sprawę prawie gotową.' },
  { name: 'Malchut', meaning: 'Królestwo', x: 180, y: 558, text: 'Świat, którego można dotknąć. Dziesiątki są skutkiem całej drogi i ziarnem następnej.' },
].map((sefira, i) => ({ ...sefira, id: `sefira-${i + 1}`, number: i + 1 }));

/** Końce ścieżek kolejnych Wielkich Arkanów, od Głupca do Świata. */
const PATH_ENDS: Array<[number, number]> = [
  [1, 2], [1, 3], [1, 6], [2, 3], [2, 6], [2, 4], [3, 6], [3, 5], [4, 5], [4, 6], [4, 7],
  [5, 6], [5, 8], [6, 7], [6, 9], [6, 8], [7, 8], [7, 9], [7, 10], [8, 9], [8, 10], [9, 10],
];

export interface TreePath {
  id: string;
  /** Numer Arkanu; ścieżki liczy się od 11, bo pierwsze dziesięć miejsc zajmują sefiry. */
  arcanum: number;
  number: number;
  from: Sefira;
  to: Sefira;
}

export const TREE_PATHS: TreePath[] = PATH_ENDS.map(([a, b], arcanum) => ({
  id: `sciezka-${arcanum + 11}`,
  arcanum,
  number: arcanum + 11,
  from: SEFIROT[a - 1],
  to: SEFIROT[b - 1],
}));

/** Sefiry dworu: Paź, Rycerz, Królowa, Król. */
const COURT_SEFIROT: Record<number, number> = { 11: 10, 12: 6, 13: 3, 14: 2 };

const sefiraNumber = (card: TarotCard) => COURT_SEFIROT[card.number] ?? card.number;

/** Miejsce karty na drzewie: ścieżka dla Wielkich Arkanów, sefira dla Małych. */
export function getTreeId(card: TarotCard): string {
  return card.arcana === 'major' ? `sciezka-${card.number + 11}` : `sefira-${sefiraNumber(card)}`;
}
