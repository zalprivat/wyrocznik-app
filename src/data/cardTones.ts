import type { TarotCard } from '../types/tarot';

/** Dominujący odcień ilustracji, zgodny z paletami w scripts/generate-card-art.mjs. */
const SUIT_TONES = {
  wands: '#c95a7c',
  cups: '#5c58a8',
  swords: '#8f6fd0',
  pentacles: '#8a4f8c',
};

const [DAWN, DUSK, VIOLET, ROSE, SUN, NIGHT, ASH, DARK] = [
  '#e8846f',
  '#b0507f',
  '#7a56a6',
  '#c0558a',
  '#ec7a7c',
  '#4a529c',
  '#6b6a93',
  '#5a2f80',
];

/** Kolejno od Głupca do Świata. */
const MAJOR_TONES = [
  DAWN, DUSK, VIOLET, ROSE, DUSK, VIOLET, DAWN, DUSK, SUN, NIGHT, NIGHT,
  DUSK, VIOLET, ASH, NIGHT, DARK, DARK, NIGHT, NIGHT, SUN, NIGHT, VIOLET,
];

export function getCardTone(card: TarotCard): string {
  return card.suit === 'major' ? MAJOR_TONES[card.number] : SUIT_TONES[card.suit];
}
