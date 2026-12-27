import type { CSSProperties } from 'react';
import { CARDS_BY_SLUG } from '../../data';
import type { PlacedCardsMap, SpreadSlot, TarotSpread } from '../../types/spreads';

/** Przy większej liczbie kart opisy miejsc zostają na liście obok stołu. */
const MAX_CAPTIONED_SLOTS = 5;

/**
 * Dobiera wysokość stołu i największą szerokość karty (w % szerokości stołu),
 * przy której żadne dwie karty ani podpisy na siebie nie nachodzą.
 */
function boardLayout(spread: TarotSpread): { heightRatio: number; slotWidth: number } {
  const count = spread.slots.length;
  const heightRatio =
    spread.boardHeight ?? (count === 1 ? 0.8 : count === 3 ? 0.6 : count <= 5 ? 1.2 : 1.25);
  const captionSpace = count <= MAX_CAPTIONED_SLOTS ? 14 : 0;
  const gap = 2;
  let slotWidth = 40;

  const upright = spread.slots.filter((s) => !s.rotated);
  upright.forEach((a, i) => {
    slotWidth = Math.min(
      slotWidth,
      2 * Math.min(a.x, 100 - a.x),
      2 * Math.min(a.y, 100 - a.y) * heightRatio * 0.6
    );
    for (const b of upright.slice(i + 1)) {
      const sideBySide = Math.abs(a.x - b.x) - gap;
      const stacked = (Math.abs(a.y - b.y) * heightRatio - gap - captionSpace) * 0.6;
      slotWidth = Math.min(slotWidth, Math.max(sideBySide, stacked));
    }
  });
  return { heightRatio, slotWidth };
}

/** Kolejność kart w ostatnim rozdaniu; `id` odróżnia kolejne rozdania na tym samym miejscu. */
export type DealtCards = Partial<Record<number, { id: number; order: number }>>;

/** Najdłuższy odstęp między kartami i łączny czas wykładania całego rozkładu. */
const DEAL_STEP = 110;
const DEAL_TOTAL = 900;

interface SpreadBoardProps {
  spread: TarotSpread;
  placed: PlacedCardsMap;
  selected: number | null;
  dealt: DealtCards;
  /** Odkrywanie wszystkich kart: jedna po drugiej. */
  revealInTurn: boolean;
  onSelect: (slot: SpreadSlot) => void;
}

export function SpreadBoard({
  spread,
  placed,
  selected,
  dealt,
  revealInTurn,
  onSelect,
}: SpreadBoardProps) {
  const slotCount = spread.slots.length;
  const step = Math.min(DEAL_STEP, DEAL_TOTAL / slotCount);
  const { heightRatio, slotWidth } = boardLayout(spread);

  return (
    <div
      className="spread-board"
      style={
        {
          aspectRatio: `1 / ${heightRatio}`,
          '--board-ratio': heightRatio,
          '--slot-w': `min(${slotWidth.toFixed(2)}cqw, 200px)`,
          '--caption-scale': slotCount === 3 ? 1.05 : 1.4,
        } as CSSProperties
      }
    >
      <svg
        className="spread-guides"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {spread.guideCircle && (
          <circle
            cx={spread.guideCircle.cx}
            cy={spread.guideCircle.cy}
            r={spread.guideCircle.r}
            stroke="currentColor"
            strokeWidth="0.25"
          />
        )}
        {spread.guideLines?.map((l, i) => (
          <line
            key={i}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke="currentColor"
            strokeWidth="0.25"
          />
        ))}
      </svg>

      {spread.slots.map((slot) => {
        const entry = placed[slot.position];
        const card = entry ? CARDS_BY_SLUG[entry.slug] : undefined;
        const hidden = entry?.hidden === true;
        const deal = dealt[slot.position];
        // Karty nadlatują z góry, ze środka stołu. Miejsce w poprzek jest obrócone o 90°.
        const dx = 50 - slot.x;
        const dy = -(slot.y * heightRatio + 10);
        const [fromX, fromY] = slot.rotated ? [dy, -dx] : [dx, dy];
        const isSelected = slot.position === selected;
        const state = !card
          ? 'wybierz kartę'
          : hidden
            ? 'karta zakryta, odkryj ją'
            : `${card.name}${entry?.isReversed ? ', odwrócona' : ''}. Pokaż omówienie`;

        return (
          <div
            key={slot.position}
            className={`spread-slot${card ? ' is-filled' : ''}${
              slot.rotated ? ' is-crossing' : ''
            }${isSelected ? ' is-selected' : ''}${card && deal ? ' is-dealt' : ''}`}
            style={
              {
                left: `${slot.x}%`,
                top: `${slot.y}%`,
                '--deal-delay': `${Math.round((deal?.order ?? 0) * step)}ms`,
              } as CSSProperties
            }
          >
            <button
              type="button"
              id={`spread-slot-${slot.position}`}
              className="spread-slot-btn"
              onClick={() => onSelect(slot)}
              title={`${slot.position}. ${slot.label} — ${slot.meaning}`}
              aria-label={`Miejsce ${slot.position}, ${slot.label}: ${state}`}
            >
              {card && (
                <span
                  key={`${card.slug}-${deal?.id ?? 0}`}
                  className={`table-card${deal ? ' is-dealt' : ''}`}
                  style={
                    {
                      '--from-x': `${fromX.toFixed(1)}cqw`,
                      '--from-y': `${fromY.toFixed(1)}cqw`,
                      '--flip-delay': `${revealInTurn ? Math.round((slot.position - 1) * step) : 0}ms`,
                    } as CSSProperties
                  }
                >
                  <span className={`table-card-faces${hidden ? ' is-face-down' : ''}`}>
                    <img
                      src={card.image}
                      alt=""
                      className={`card-img is-rotatable${entry?.isReversed ? ' is-reversed' : ''}`}
                    />
                    <span className="table-card-back">
                      <img src="/cards/card-back.jpg" alt="" className="card-img" />
                    </span>
                  </span>
                </span>
              )}
              <span className="slot-number">{slot.position}</span>
            </button>

            {slotCount <= MAX_CAPTIONED_SLOTS && (
              <span className="slot-caption">{card && !hidden ? card.name : slot.label}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
