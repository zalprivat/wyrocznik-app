import type { TarotSpread } from '../../types/spreads';

/** Kadr obejmuje tylko zajęte miejsca, żeby małe rozkłady nie ginęły w pustym polu. */
function diagramViewBox(spread: TarotSpread): string {
  const xs = spread.slots.map((s) => s.x);
  const ys = spread.slots.map((s) => s.y);
  const left = Math.min(...xs) - 8;
  const top = Math.min(...ys) - 8;
  const width = Math.max(...xs) + 8 - left;
  const height = Math.max(Math.max(...ys) + 8 - top, 34);
  const middle = (Math.min(...ys) + Math.max(...ys)) / 2;
  return `${left} ${middle - height / 2} ${width} ${height}`;
}

export function SpreadMiniDiagram({ spread }: { spread: TarotSpread }) {
  return (
    <svg className="spread-mini-svg" viewBox={diagramViewBox(spread)} fill="none" aria-hidden="true">
      {spread.guideCircle && (
        <circle
          cx={spread.guideCircle.cx}
          cy={spread.guideCircle.cy}
          r={spread.guideCircle.r}
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="0.9"
          strokeDasharray="2 3"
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
          strokeOpacity="0.28"
          strokeWidth="0.9"
          strokeDasharray={l.dashed ? '2 2.5' : undefined}
        />
      ))}
      {spread.slots.map((s) => (
        <g
          key={s.position}
          transform={`translate(${s.x}, ${s.y}) rotate(${s.rotated ? 90 : 0})`}
        >
          <rect
            x="-4.4"
            y="-6.8"
            width="8.8"
            height="13.6"
            rx="1.6"
            fill={s.rotated ? 'var(--accent-primary)' : 'var(--accent-glyph)'}
          />
        </g>
      ))}
    </svg>
  );
}
