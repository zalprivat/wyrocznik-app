import type { SymbolCategoryId, TarotSymbol } from '../../types/symbols';
import { ANIMAL_SYMBOLS, FIGURE_SYMBOLS } from './figures';
import { NATURE_SYMBOLS, PLACE_SYMBOLS } from './nature';
import { OBJECT_SYMBOLS, SIGN_SYMBOLS } from './objects';
import { COLOR_SYMBOLS, ELEMENT_SYMBOLS, NUMBER_SYMBOLS } from './qualities';
import { PLANET_SYMBOLS, ZODIAC_SYMBOLS } from './sky';

export interface SymbolCategory {
  id: SymbolCategoryId;
  label: string;
  intro: string;
  /** Odpowiedniki karty spoza obrazu; pokazują się razem w jednym dziale. */
  isMatch?: boolean;
}

export const SYMBOL_CATEGORIES: SymbolCategory[] = [
  {
    id: 'postacie',
    label: 'Postacie i gesty',
    intro: 'Ułożenie ciała mówi o karcie więcej niż strój. Zacznij od pytania, co postać robi i na co patrzy.',
  },
  {
    id: 'zwierzeta',
    label: 'Zwierzęta',
    intro: 'Zwierzę na karcie pokazuje instynkt: to, co reaguje w nas szybciej niż myśl.',
  },
  {
    id: 'przyroda',
    label: 'Przyroda',
    intro: 'Pogoda i krajobraz opisują nastrój sytuacji oraz warunki, w jakich się rozwija.',
  },
  {
    id: 'przedmioty',
    label: 'Przedmioty',
    intro: 'Rekwizyt jest narzędziem postaci. Ważne, kto go trzyma, w której dłoni i czy z niego korzysta.',
  },
  {
    id: 'budowle',
    label: 'Budowle i drogi',
    intro: 'Architektura mówi o tym, co człowiek wzniósł, a droga o tym, ile mu jeszcze zostało.',
  },
  {
    id: 'znaki',
    label: 'Znaki i kształty',
    intro: 'Figury geometryczne i święte znaki porządkują obraz i łączą odległe karty.',
  },
  {
    id: 'kolory',
    label: 'Kolory',
    intro: 'Barwa nadaje ton całej karcie. Porównaj kolory kart w rozkładzie, zanim zaczniesz je czytać.',
  },
  {
    id: 'liczby',
    isMatch: true,
    label: 'Liczby',
    intro: 'Ta sama liczba w różnych kolorach talii opowiada o tym samym etapie na różnych polach życia.',
  },
  {
    id: 'zywioly',
    isMatch: true,
    label: 'Żywioły',
    intro: 'Cztery żywioły odpowiadają czterem dworom, a piąty spina je w całość.',
  },
  {
    id: 'planety',
    isMatch: true,
    label: 'Planety',
    intro: 'Planeta przypisana karcie mówi, jaka siła w niej działa. Karty połączono według systemu Złotego Brzasku.',
  },
  {
    id: 'zodiak',
    isMatch: true,
    label: 'Znaki zodiaku',
    intro: 'Znak podpowiada styl działania karty, a czasem porę roku lub osobę.',
  },
];

export const TAROT_SYMBOLS: TarotSymbol[] = [
  ...FIGURE_SYMBOLS,
  ...ANIMAL_SYMBOLS,
  ...NATURE_SYMBOLS,
  ...OBJECT_SYMBOLS,
  ...PLACE_SYMBOLS,
  ...SIGN_SYMBOLS,
  ...COLOR_SYMBOLS,
  ...NUMBER_SYMBOLS,
  ...ELEMENT_SYMBOLS,
  ...PLANET_SYMBOLS,
  ...ZODIAC_SYMBOLS,
];

const SYMBOLS_BY_ID = new Map(TAROT_SYMBOLS.map((symbol) => [symbol.id, symbol]));

export function getSymbolById(id: string): TarotSymbol | undefined {
  return SYMBOLS_BY_ID.get(id);
}
