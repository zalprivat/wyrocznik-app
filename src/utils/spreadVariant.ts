import type { TarotSpread } from '../types/spreads';

/** Nadaje miejscom znaczenia z wybranego zestawu; pary biorą nazwy z nowych miejsc. */
export function withVariant(spread: TarotSpread, variantId: string): TarotSpread {
  if (!spread.variants) return spread;
  const variant = spread.variants.find(({ id }) => id === variantId) ?? spread.variants[0];
  const slots = spread.slots.map((slot, i) => ({ ...slot, ...variant.slots[i] }));
  const label = (position: number) => slots.find((slot) => slot.position === position)!.label;
  return {
    ...spread,
    slots,
    pairs: spread.pairs.map((pair) => ({
      ...pair,
      title: `${label(pair.a)} i ${label(pair.b).toLowerCase()}`,
    })),
  };
}
