import type { TarotCard } from '../types/tarot';
import { MAJOR_ARCANA_1 } from './cards/majorArcana1';
import { MAJOR_ARCANA_2 } from './cards/majorArcana2';
import { WANDS_CARDS } from './cards/wands';
import { CUPS_CARDS } from './cards/cups';
import { SWORDS_CARDS } from './cards/swords';
import { PENTACLES_CARDS } from './cards/pentacles';

export const ALL_CARDS: TarotCard[] = [
  ...MAJOR_ARCANA_1,
  ...MAJOR_ARCANA_2,
  ...WANDS_CARDS,
  ...CUPS_CARDS,
  ...SWORDS_CARDS,
  ...PENTACLES_CARDS,
].sort((a, b) => a.deckOrder - b.deckOrder);

export const CARDS_BY_SLUG: Record<string, TarotCard> = Object.fromEntries(
  ALL_CARDS.map((card) => [card.slug, card])
);

export function getCardBySlug(slug: string): TarotCard | undefined {
  // Adres w rodzaju /karta/constructor nie może trafić na wbudowaną właściwość obiektu.
  return Object.hasOwn(CARDS_BY_SLUG, slug) ? CARDS_BY_SLUG[slug] : undefined;
}

export function getAdjacentCards(card: TarotCard): {
  prev: TarotCard;
  next: TarotCard;
} {
  const total = ALL_CARDS.length;
  const idx = ALL_CARDS.findIndex((c) => c.id === card.id);
  const prev = ALL_CARDS[(idx - 1 + total) % total];
  const next = ALL_CARDS[(idx + 1) % total];
  return { prev, next };
}

export function getRelatedNumerologyCards(card: TarotCard): TarotCard[] {
  return ALL_CARDS.filter(
    (other) => other.id !== card.id && other.numerologyBase === card.numerologyBase
  );
}
