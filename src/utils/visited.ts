import { CARDS_BY_SLUG } from '../data';
import type { TarotCard } from '../types/tarot';

/** Ostatnio oglądane karty, karty z notatkami i miejsce, w którym przerwano czytanie. */

const RECENT = 'arkana_recent_cards';
const NOTE = 'arkana_note_';
const CHAPTER = 'arkana_last_chapter';
const MAX_RECENT = 12;

const cardOf = (slug: unknown): TarotCard[] =>
  typeof slug === 'string' && Object.hasOwn(CARDS_BY_SLUG, slug) ? [CARDS_BY_SLUG[slug]] : [];

export function loadRecentCards(): TarotCard[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(RECENT) ?? '[]');
    return Array.isArray(raw) ? raw.flatMap(cardOf) : [];
  } catch {
    return [];
  }
}

export function rememberCard(slug: string) {
  const slugs = [slug, ...loadRecentCards().map((card) => card.slug).filter((item) => item !== slug)];
  try {
    localStorage.setItem(RECENT, JSON.stringify(slugs.slice(0, MAX_RECENT)));
  } catch {
    // Bez pamięci przeglądarki lista po prostu się nie zbiera.
  }
}

export function loadNotedCards(): TarotCard[] {
  try {
    return Object.keys(localStorage)
      .filter((key) => key.startsWith(NOTE))
      .flatMap((key) => cardOf(key.slice(NOTE.length)))
      .sort((a, b) => a.deckOrder - b.deckOrder);
  } catch {
    return [];
  }
}

/** Dział wiedzy otwarty ostatnio. */
export function rememberChapter(id: string) {
  try {
    localStorage.setItem(CHAPTER, id);
  } catch {
    // ignore storage errors
  }
}
export function loadChapter(): string | null {
  try {
    return localStorage.getItem(CHAPTER);
  } catch {
    return null;
  }
}
