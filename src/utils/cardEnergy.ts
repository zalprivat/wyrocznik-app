import type { TarotCard } from '../types/tarot';

export type ResonanceElement = 'water' | 'fire' | 'air' | 'earth';

export interface ResonanceAxis {
  id: 'emotions' | 'agency' | 'intuition' | 'transformation';
  element: ResonanceElement;
  label: string;
  subtitle: string;
  /** Normalized strength (0.24 – 0.96) for the astrolabe harmonic polygon */
  strength: number;
  /** Symbolic 1–5 star intensity (replaces corporate percentages) */
  level: 1 | 2 | 3 | 4 | 5;
  /** Poetic phase descriptor */
  phase: string;
}

function clamp(n: number, min = 24, max = 96): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function toLevel(score: number): 1 | 2 | 3 | 4 | 5 {
  if (score >= 82) return 5;
  if (score >= 68) return 4;
  if (score >= 52) return 3;
  if (score >= 38) return 2;
  return 1;
}

function toPhase(level: 1 | 2 | 3 | 4 | 5, isReversed: boolean): string {
  if (isReversed) {
    const revMap: Record<1 | 2 | 3 | 4 | 5, string> = {
      1: 'Utajenie',
      2: 'Cień',
      3: 'Refleksja',
      4: 'Napięcie',
      5: 'Przesilenie',
    };
    return revMap[level];
  }
  const upMap: Record<1 | 2 | 3 | 4 | 5, string> = {
    1: 'Szept',
    2: 'Ziarno',
    3: 'Równowaga',
    4: 'Nurt',
    5: 'Pełnia',
  };
  return upMap[level];
}

/**
 * Deterministically computes 4 mystical alchemical resonance axes for the
 * card's astrolabe harmonic compass (no corporate percentages).
 */
export function computeCardResonance(
  card: TarotCard,
  isReversed = false
): ResonanceAxis[] {
  const el = card.esotericCorrespondences.primaryElement;
  const pol = card.esotericCorrespondences.polarityAndTiming.polarity;
  const isMajor = card.arcana === 'major';
  const baseNum = isMajor ? card.numerologyBase : card.number;

  let emotions = 50;
  let agency = 50;
  let intuition = 50;
  let transformation = 50;

  if (el === 'Woda') {
    emotions += 34;
    intuition += 26;
    agency -= 10;
    transformation += 12;
  } else if (el === 'Ogień') {
    agency += 32;
    transformation += 26;
    emotions += 10;
    intuition += 4;
  } else if (el === 'Ziemia') {
    agency += 28;
    emotions += 6;
    intuition -= 6;
    transformation -= 8;
  } else if (el === 'Powietrze') {
    intuition += 20;
    transformation += 22;
    agency += 14;
    emotions -= 8;
  } else {
    intuition += 30;
    transformation += 28;
    emotions += 14;
    agency += 10;
  }

  if (card.suit === 'cups') emotions += 10;
  if (card.suit === 'wands') agency += 8;
  if (card.suit === 'pentacles') agency += 10;
  if (card.suit === 'swords') intuition += 8;

  if (isMajor) {
    intuition += 14;
    transformation += 16;
  }

  if (pol.includes('Yang')) {
    agency += 8;
    transformation += 6;
  } else if (pol.includes('Yin')) {
    intuition += 10;
    emotions += 8;
  }

  const wave = ((card.deckOrder * 7 + baseNum * 11) % 15) - 7;
  emotions += wave;
  agency -= Math.floor(wave * 0.6);
  intuition += ((card.number * 5) % 11) - 5;
  transformation += ((card.number * 3 + card.deckOrder) % 13) - 6;

  if (['major-10', 'major-13', 'major-16', 'major-20', 'major-21'].includes(card.id)) {
    transformation = Math.max(transformation, 90);
  }
  if (['major-02', 'major-09', 'major-17', 'major-18'].includes(card.id)) {
    intuition = Math.max(intuition, 88);
  }
  if (['major-01', 'major-04', 'major-07', 'wands-01'].includes(card.id)) {
    agency = Math.max(agency, 88);
  }
  if (['major-03', 'major-06', 'cups-01', 'cups-02', 'cups-10'].includes(card.id)) {
    emotions = Math.max(emotions, 89);
  }

  if (isReversed) {
    emotions = Math.round(emotions * 0.78 + 10);
    agency = Math.round(agency * 0.72 + 8);
    intuition = Math.round(intuition * 0.88 + 6);
    transformation = Math.min(96, transformation + 10);
  }

  const raw: Array<{
    id: ResonanceAxis['id'];
    element: ResonanceElement;
    label: string;
    subtitle: string;
    score: number;
  }> = [
    { id: 'emotions', element: 'water', label: 'Serce i Więź', subtitle: 'Woda', score: clamp(emotions) },
    { id: 'agency', element: 'fire', label: 'Wola i Czyn', subtitle: 'Ogień', score: clamp(agency) },
    { id: 'intuition', element: 'air', label: 'Umysł i Wgląd', subtitle: 'Powietrze', score: clamp(intuition) },
    { id: 'transformation', element: 'earth', label: 'Forma i Cykl', subtitle: 'Ziemia', score: clamp(transformation) },
  ];

  return raw.map((item) => {
    const level = toLevel(item.score);
    return {
      id: item.id,
      element: item.element,
      label: item.label,
      subtitle: item.subtitle,
      strength: item.score / 100,
      level,
      phase: toPhase(level, isReversed),
    };
  });
}
