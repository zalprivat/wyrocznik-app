export type SpreadCategory =
  | 'Codzienny wgląd'
  | 'Decyzja i odpowiedź'
  | 'Oś czasu'
  | 'Diagnoza i rada'
  | 'Relacje i harmonia'
  | 'Duchowość i rozwój'
  | 'Cykl i przestrzeń';

export type SlotFocusDomain =
  | 'general'
  | 'advice'
  | 'warning'
  | 'love'
  | 'work'
  | 'finances'
  | 'spiritual'
  | 'health'
  | 'person'
  | 'past'
  | 'present'
  | 'future';

export interface SpreadSlot {
  /** 1-based position index shown on the tabletop */
  position: number;
  /** Short poetic/descriptive label for the slot */
  label: string;
  /** Detailed explanation of what this place represents and reveals */
  meaning: string;
  /** Question prompt to ask this specific card */
  question: string;
  /** Contextual layer of TarotCard data to prioritize in reading */
  focus: SlotFocusDomain;
  /** Normalized board center X coordinate (percentage 0–100) */
  x: number;
  /** Normalized board center Y coordinate (percentage 0–100) */
  y: number;
  /** Horizontal crossing card (e.g. Celtic Cross position #2) */
  rotated?: boolean;
}

export interface SpreadPairRule {
  a: number;
  b: number;
  title: string;
  meaning: string;
}

/** Zestaw znaczeń dla tych samych miejsc na stole. */
export interface SpreadVariant {
  id: string;
  group: string;
  name: string;
  slots: Array<Pick<SpreadSlot, 'label' | 'meaning' | 'question' | 'focus'>>;
}

export interface TarotSpread {
  id: string;
  name: string;
  category: SpreadCategory;
  /** Short purpose badge explaining what the spread is for */
  purpose: string;
  /** Full description of what the spread shows & answers */
  description: string;
  /** Suggested questions to ask this spread */
  sampleQuestions: string[];
  /** Aspect ratio width / height for the geometric board */
  aspectRatio?: string;
  /** Wysokość stołu jako wielokrotność szerokości; domyślnie zależy od liczby kart */
  boardHeight?: number;
  /** Książka, z której pochodzi układ */
  source: string;
  /** Optional subtle SVG guide lines connecting positions */
  guideLines?: Array<{ x1: number; y1: number; x2: number; y2: number; dashed?: boolean }>;
  /** Optional subtle guide circles for circular spreads (Kosmogram, Spirala) */
  guideCircle?: { cx: number; cy: number; r: number };
  slots: SpreadSlot[];
  pairs: SpreadPairRule[];
  /** Do wyboru na stole; pierwszy jest domyślny. */
  variants?: SpreadVariant[];
}

export interface PlacedCard {
  slug: string;
  isReversed: boolean;
  /** Karta leży zakryta i nie wchodzi jeszcze do odczytu. */
  hidden?: boolean;
  /** Karta wyjaśniająca, dołożona do tego miejsca. */
  clarifier?: { slug: string; isReversed: boolean };
}

export type PlacedCardsMap = Record<number, PlacedCard | undefined>;
