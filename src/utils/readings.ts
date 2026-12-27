import { parseChat, type SavedChat } from '../ai/chat';
import { CARDS_BY_SLUG } from '../data';
import type { PlacedCard, PlacedCardsMap, TarotSpread } from '../types/spreads';
import { DECKS, type DeckId } from './deck';
import { isReadingArea, type ReadingArea } from './spreadInsights';

/** Stan stołu: roboczy (po jednym na rozkład) albo zapisany w historii. Tylko pamięć urządzenia. */
export interface TableState {
  placed: PlacedCardsMap;
  intention: string;
  note: string;
  area: ReadingArea;
  /** Karta osoby poza numerowanymi miejscami. */
  significator: string;
  deck: DeckId;
  withReversed: boolean;
  faceDown: boolean;
  /** Zestaw miejsc, jeśli rozkład ma ich kilka. */
  variant: string;
  /** Chwila położenia pierwszej karty (ISO). */
  startedAt: string;
  /** Rozmowa z AI o tym układzie. */
  chat?: SavedChat;
  /** Podsumowanie AI tego układu. */
  summary?: SavedChat;
}

export interface SavedReading extends TableState {
  id: string;
  spreadId: string;
  savedAt: string;
}

const DRAFT_PREFIX = 'arkana_spread_';
const HISTORY_KEY = 'arkana_readings';

export function emptyTable(uprightOnly = false): TableState {
  return {
    placed: {},
    intention: '',
    note: '',
    area: 'ogolnie',
    significator: '',
    deck: 'cala',
    withReversed: !uprightOnly,
    faceDown: false,
    variant: '',
    startedAt: '',
  };
}

const text = (value: unknown) => (typeof value === 'string' ? value : '');
const known = (slug: unknown): slug is string =>
  typeof slug === 'string' && Object.hasOwn(CARDS_BY_SLUG, slug);

function parsePlaced(value: unknown): PlacedCardsMap {
  if (!value || typeof value !== 'object') return {};
  const placed: PlacedCardsMap = {};
  for (const [position, entry] of Object.entries(value as Record<string, PlacedCard | null>)) {
    if (!entry || !known(entry.slug)) continue;
    placed[Number(position)] = {
      slug: entry.slug,
      isReversed: Boolean(entry.isReversed),
      ...(entry.hidden && { hidden: true }),
      ...(known(entry.clarifier?.slug) && {
        clarifier: {
          slug: entry.clarifier.slug,
          isReversed: Boolean(entry.clarifier.isReversed),
        },
      }),
    };
  }
  return placed;
}

/** Uzupełnia brakujące pola, bo starsze zapisy miały tylko karty i pytanie. */
function parseTable(raw: Partial<TableState>, uprightOnly = false): TableState {
  const base = emptyTable(uprightOnly);
  return {
    placed: parsePlaced(raw.placed),
    intention: text(raw.intention),
    note: text(raw.note),
    area: isReadingArea(raw.area) ? raw.area : base.area,
    significator: known(raw.significator) ? raw.significator : '',
    deck: DECKS.find((deck) => deck.id === raw.deck)?.id ?? base.deck,
    withReversed: typeof raw.withReversed === 'boolean' ? raw.withReversed : base.withReversed,
    faceDown: raw.faceDown === true,
    variant: text(raw.variant),
    startedAt: Number.isNaN(Date.parse(text(raw.startedAt))) ? '' : text(raw.startedAt),
    chat: parseChat(raw.chat),
    summary: parseChat(raw.summary),
  };
}

function readJson(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadDraft(spread: TarotSpread, uprightOnly = false): TableState {
  const raw = readJson(DRAFT_PREFIX + spread.id);
  return parseTable(raw && typeof raw === 'object' ? raw : {}, uprightOnly);
}

export const saveDraft = (spreadId: string, table: TableState) =>
  writeJson(DRAFT_PREFIX + spreadId, table);

export function loadReadings(): SavedReading[] {
  const raw = readJson(HISTORY_KEY);
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((item) =>
    item && typeof item.id === 'string' && typeof item.spreadId === 'string'
      ? [
          {
            ...parseTable(item),
            id: item.id,
            spreadId: item.spreadId,
            savedAt: Number.isNaN(Date.parse(text(item.savedAt)))
              ? new Date(0).toISOString()
              : item.savedAt,
          },
        ]
      : []
  );
}

/** Dodaje odczyt na początek listy i zwraca jego identyfikator, a null, gdy pamięć jest pełna. */
export function addReading(spreadId: string, table: TableState): string | null {
  const now = new Date();
  const id = `${now.getTime().toString(36)}${crypto.getRandomValues(new Uint16Array(1))[0].toString(36)}`;
  const reading: SavedReading = { ...table, id, spreadId, savedAt: now.toISOString() };
  return writeJson(HISTORY_KEY, [reading, ...loadReadings()]) ? id : null;
}

/** Zwraca `false`, gdy zmian nie udało się zapisać. */
export function updateReading(id: string, table: TableState): boolean {
  const readings = loadReadings();
  if (!readings.some((item) => item.id === id)) return false;
  return writeJson(
    HISTORY_KEY,
    readings.map((item) => (item.id === id ? { ...item, ...table } : item))
  );
}

/** Woła, gdy ten sam stół zmieniło drugie okno aplikacji. */
export function watchTable(spreadId: string, readingId: string | undefined, onChange: () => void) {
  const watched = readingId ? HISTORY_KEY : DRAFT_PREFIX + spreadId;
  function onStorage({ key }: StorageEvent) {
    if (key === watched) onChange();
  }
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}

export interface OpenDraft {
  spreadId: string;
  placed: number;
}

/** Rozkłady zaczęte i niezapisane, od najnowszego. */
export function loadOpenDrafts(spreads: TarotSpread[]): OpenDraft[] {
  return spreads
    .map((spread) => ({ spread, draft: loadDraft(spread) }))
    .filter(({ draft }) => Object.keys(draft.placed).length > 0)
    .sort((a, b) => b.draft.startedAt.localeCompare(a.draft.startedAt))
    .map(({ spread, draft }) => ({ spreadId: spread.id, placed: Object.keys(draft.placed).length }));
}

export const deleteReading = (id: string) =>
  writeJson(
    HISTORY_KEY,
    loadReadings().filter((item) => item.id !== id)
  );
