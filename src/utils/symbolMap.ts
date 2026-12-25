import { ALL_CARDS } from '../data';
import type { TarotCard } from '../types/tarot';
import type { TarotSymbol } from '../types/symbols';
import { getSymbolsForDetail } from './symbolLinks';

export interface SharedMotif {
  symbol: TarotSymbol;
  /** Nazwa detalu na każdej z dwóch kart. */
  details: [string, string];
}

export interface RelatedCard {
  card: TarotCard;
  shared: SharedMotif[];
}

let motifsByCard: Map<string, Map<TarotSymbol, string>> | undefined;

/** Symbole widoczne na każdej karcie; liczone raz, przy pierwszym otwarciu mapy. */
function getMotifs() {
  motifsByCard ??= new Map(
    ALL_CARDS.map((card) => {
      const motifs = new Map<TarotSymbol, string>();
      for (const { name } of card.visualSymbolism.elements) {
        for (const symbol of getSymbolsForDetail(name)) {
          if (!motifs.has(symbol)) motifs.set(symbol, name);
        }
      }
      return [card.slug, motifs];
    })
  );
  return motifsByCard;
}

/** Karty z największą liczbą wspólnych symboli; przy remisie wygrywają symbole rzadsze. */
export function getRelatedCards(center: TarotCard, limit = 6): RelatedCard[] {
  const motifs = getMotifs();
  const own = motifs.get(center.slug)!;
  const frequency = new Map<TarotSymbol, number>();
  for (const cardMotifs of motifs.values()) {
    for (const symbol of cardMotifs.keys()) frequency.set(symbol, (frequency.get(symbol) ?? 0) + 1);
  }
  return ALL_CARDS.filter((card) => card !== center)
    .map((card) => {
      const other = motifs.get(card.slug)!;
      const shared = [...own]
        .filter(([symbol]) => other.has(symbol))
        .map(([symbol, detail]): SharedMotif => ({ symbol, details: [detail, other.get(symbol)!] }));
      const rarity = shared.reduce((sum, { symbol }) => sum + 1 / frequency.get(symbol)!, 0);
      return { card, shared, rarity };
    })
    .filter(({ shared }) => shared.length > 0)
    .sort((a, b) => b.shared.length - a.shared.length || b.rarity - a.rarity)
    .slice(0, limit);
}
