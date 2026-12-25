import { useState } from 'react';
import { CARDS_BY_SLUG } from '../../data';
import { useGlide } from '../../hooks/useGlide';
import type { TarotCard } from '../../types/tarot';
import { computeCardResonance } from '../../utils/cardEnergy';
import { CardSelect } from '../CardSelect';

const CENTER = { x: 210, y: 150 };
const RADIUS = 104;
const DIRECTIONS = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

const shape = (values: number[]) =>
  values
    .map((value, i) => {
      const [dx, dy] = DIRECTIONS[i];
      return `${CENTER.x + dx * RADIUS * value},${CENTER.y + dy * RADIUS * value}`;
    })
    .join(' ');

interface ResonanceShapeProps {
  card: TarotCard;
  isReversed: boolean;
}

/** Cztery żywioły karty jako jeden kształt; odwrócenie karty go zmienia, a drugą kartę można nałożyć. */
export function ResonanceShape({ card, isReversed }: ResonanceShapeProps) {
  const [otherSlug, setOtherSlug] = useState('');
  const other = CARDS_BY_SLUG[otherSlug];
  const axes = computeCardResonance(card, isReversed);
  const { values } = useGlide(
    axes.map((axis) => axis.strength),
    { ms: 420 }
  );
  const otherAxes = other && computeCardResonance(other);

  return (
    <div className="resonance">
      <svg
        viewBox="0 0 420 300"
        role="img"
        aria-label={`${card.name}: ${axes.map((axis) => `${axis.subtitle}, ${axis.phase.toLowerCase()}`).join('; ')}`}
      >
        {[1 / 3, 2 / 3, 1].map((level) => (
          <polygon key={level} points={shape([level, level, level, level])} className="radar-grid" />
        ))}
        <path
          d={`M${CENTER.x} ${CENTER.y - RADIUS}v${RADIUS * 2}M${CENTER.x - RADIUS} ${CENTER.y}h${RADIUS * 2}`}
          className="radar-grid"
        />
        <polygon points={shape(values)} className="radar-shape" />
        {otherAxes && (
          <polygon points={shape(otherAxes.map((axis) => axis.strength))} className="radar-other" />
        )}
        {values.map((value, i) => (
          <circle
            key={axes[i].id}
            cx={CENTER.x + DIRECTIONS[i][0] * RADIUS * value}
            cy={CENTER.y + DIRECTIONS[i][1] * RADIUS * value}
            r={4}
            className="radar-dot"
          />
        ))}
        {axes.map((axis, i) => {
          const [dx, dy] = DIRECTIONS[i];
          return (
            <text
              key={axis.id}
              x={CENTER.x + dx * (RADIUS + 14)}
              y={CENTER.y + dy * (RADIUS + 20)}
              textAnchor={dx === 0 ? 'middle' : dx > 0 ? 'start' : 'end'}
            >
              {axis.subtitle}
            </text>
          );
        })}
      </svg>
      <dl className="definitions is-tight">
        {axes.map((axis, i) => (
          <div key={axis.id}>
            <dt>{axis.label}</dt>
            <dd>
              {axis.phase}
              {otherAxes && (
                <span className="definition-sub">
                  {other.name}: {otherAxes[i].phase.toLowerCase()}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <CardSelect
        id="resonance-compare"
        label="Porównaj z kartą"
        value={otherSlug}
        onChange={setOtherSlug}
        emptyLabel="Bez porównania"
      />
      <p className="note">
        {other
          ? `Pole wypełnione to ${card.name}, a linia przerywana to ${other.name} w pozycji prostej. `
          : ''}
        To skala symboliczna, wyliczona z żywiołu, koloru i numeru karty. Pokazuje akcenty, a nie
        mierzy siły karty.
      </p>
    </div>
  );
}
