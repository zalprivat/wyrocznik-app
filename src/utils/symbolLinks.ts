import { ALL_CARDS } from '../data';
import { SYMBOL_CATEGORIES, TAROT_SYMBOLS } from '../data/symbols';
import type { TarotCard } from '../types/tarot';
import type { TarotSymbol } from '../types/symbols';
import { ASTROLOGY_FORMS, normalizePolish, stemPolish } from './search';

export interface SymbolOccurrence {
  card: TarotCard;
  /** Co dokładnie łączy kartę z symbolem, np. nazwa detalu obrazu. */
  heading: string;
  text: string;
}

function occurrencesOnCard(symbol: TarotSymbol, card: TarotCard): SymbolOccurrence[] {
  const rule = symbol.cards;
  const { astrology, numerology, elementDetail, primaryElement } = card.esotericCorrespondences;
  switch (rule.by) {
    case 'detail':
      return card.visualSymbolism.elements
        .filter((el) => rule.pattern.test(normalizePolish(el.name)))
        .map((el) => ({ card, heading: el.name, text: el.meaning }));
    case 'number':
      // Diabeł (15) należy do szóstki, a Dziesiątka zarazem do dziesięciu i do jedynki.
      return card.number === rule.value || card.numerologyBase === rule.value
        ? [{ card, heading: numerology.numberLabel, text: numerology.explanation }]
        : [];
    case 'element':
      return primaryElement === rule.value
        ? [{ card, heading: elementDetail.name, text: elementDetail.explanation }]
        : [];
    case 'arcana':
      return card.arcana === rule.value
        ? [{ card, heading: card.suitLabel, text: card.keywords.coreEssence }]
        : [];
    case 'astrology': {
      const words = normalizePolish(astrology.correspondence).split(' ');
      return ASTROLOGY_FORMS[rule.value].some((form) => words.includes(form))
        ? [{ card, heading: astrology.correspondence, text: astrology.explanation }]
        : [];
    }
  }
}

/** Karty, na których symbol występuje, z opisem jego roli na każdej z nich. */
export function getSymbolOccurrences(symbol: TarotSymbol): SymbolOccurrence[] {
  return ALL_CARDS.flatMap((card) => occurrencesOnCard(symbol, card));
}

/** Żywioł, planety i znaki albo liczba karty jako hasła słownika. */
export function getCorrespondenceSymbols(
  card: TarotCard,
  by: 'element' | 'astrology' | 'number'
): TarotSymbol[] {
  return TAROT_SYMBOLS.filter(
    (symbol) => symbol.cards.by === by && occurrencesOnCard(symbol, card).length > 0
  );
}

/** Hasła słownika pasujące do konkretnego detalu obrazu karty. */
export function getSymbolsForDetail(detailName: string): TarotSymbol[] {
  const norm = normalizePolish(detailName);
  return TAROT_SYMBOLS.filter(
    (symbol) => symbol.cards.by === 'detail' && symbol.cards.pattern.test(norm)
  );
}

export function getSymbolCategory(symbol: TarotSymbol) {
  return SYMBOL_CATEGORIES.find((category) => category.id === symbol.category)!;
}

/** Wyszukuje hasła po nazwie; przy `inText` także po treści omówienia. */
export function searchSymbols(query: string, inText = false): TarotSymbol[] {
  const tokens = normalizePolish(query).split(' ').filter((token) => token.length > 1 || /\d/.test(token));
  if (tokens.length === 0) return [];
  const matches = (text: string) => {
    const words = normalizePolish(text).split(' ');
    return tokens.every((token) => {
      const stem = stemPolish(token);
      return words.some((word) => word === token || (stem.length >= 3 && word.startsWith(stem)));
    });
  };
  const byName = TAROT_SYMBOLS.filter((symbol) =>
    // Identyfikator zawiera nazwę w innej odmianie, np. „kolor-czerwony” obok „Czerwień”.
    matches(`${symbol.name} ${symbol.id.replace(/-/g, ' ')}`)
  );
  if (!inText) return byName;
  const byText = TAROT_SYMBOLS.filter(
    (symbol) =>
      !byName.includes(symbol) &&
      matches([symbol.lead, symbol.meaning, symbol.roots, symbol.light, symbol.shadow].join(' '))
  );
  return [...byName, ...byText];
}
