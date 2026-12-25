export type SymbolCategoryId =
  | 'postacie'
  | 'zwierzeta'
  | 'przyroda'
  | 'przedmioty'
  | 'budowle'
  | 'znaki'
  | 'kolory'
  | 'liczby'
  | 'zywioly'
  | 'planety'
  | 'zodiak';

/** Reguła łącząca hasło słownika z kartami, na których symbol występuje. */
export type SymbolCardRule =
  /** Wzorzec dla nazw detali obrazu, porównywany bez polskich znaków i wielkich liter. */
  | { by: 'detail'; pattern: RegExp }
  | { by: 'number'; value: number }
  | { by: 'element'; value: string }
  | { by: 'arcana'; value: 'major' }
  /** Nazwa planety lub znaku w mianowniku. */
  | { by: 'astrology'; value: string };

export interface TarotSymbol {
  id: string;
  name: string;
  category: SymbolCategoryId;
  /** Jedno zdanie: istota symbolu. */
  lead: string;
  /** Omówienie znaczenia. */
  meaning: string;
  /** Pochodzenie w mitach, religii i sztuce. */
  roots: string;
  /** Jak czytać symbol, gdy karta leży prosto. */
  light: string;
  /** Strona cienia i pozycja odwrócona. */
  shadow: string;
  question: string;
  related: string[];
  cards: SymbolCardRule;
}
