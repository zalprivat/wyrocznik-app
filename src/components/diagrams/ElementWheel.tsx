import { useState } from 'react';
import { ELEMENT_PAIRS, type ElementName, type ElementPair } from '../../data/elementPairs';

const PLACES: Record<ElementName, { x: number; y: number }> = {
  Ogień: { x: 180, y: 60 },
  Powietrze: { x: 300, y: 180 },
  Woda: { x: 180, y: 300 },
  Ziemia: { x: 60, y: 180 },
};
const ELEMENT_NAMES = Object.keys(PLACES) as ElementName[];
const LINE_CLASS = {
  'wzmacniają się': 'is-strong',
  neutralne: 'is-neutral',
  'osłabiają się': 'is-weak',
};

const isPair = ({ pair }: ElementPair, a: ElementName, b: ElementName) =>
  pair.includes(a) && pair.includes(b);

interface ElementWheelProps {
  /** Liczba kart każdego żywiołu na stole; bez niej diagram pokazuje całą teorię. */
  counts?: Record<ElementName, number>;
}

/** Cztery żywioły i ich relacje. Wybiera się dwa, a linia między nimi mówi, jak na siebie działają. */
export function ElementWheel({ counts }: ElementWheelProps) {
  const present = counts
    ? ELEMENT_NAMES.filter((name) => counts[name] > 0).sort((a, b) => counts[b] - counts[a])
    : ELEMENT_NAMES;
  const [picked, setPicked] = useState<ElementName[]>([]);
  const kept = picked.filter((name) => present.includes(name));
  // Bez wyboru omawiana jest para najliczniejszych żywiołów.
  const chosen = kept.length === 2 ? kept : present.slice(0, 2);
  const current = ELEMENT_PAIRS.find((item) => isPair(item, chosen[0], chosen[1]));

  function pick(name: ElementName) {
    setPicked(chosen.includes(name) ? chosen : [chosen[1], name]);
  }

  return (
    <div className="element-wheel">
      <svg viewBox="0 0 360 360" role="group" aria-label="Relacje żywiołów">
        {ELEMENT_PAIRS.filter(({ pair }) => pair.every((name) => present.includes(name))).map(
          (item) => {
            const [a, b] = item.pair.map((name) => PLACES[name]);
            const ends = { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
            return (
              // Linie są skrótem dla wskaźnika; z klawiatury parę wybiera się żywiołami.
              <g key={item.pair.join()} className="mark" onClick={() => setPicked(item.pair)}>
                <line {...ends} className="mark-target" />
                <line
                  {...ends}
                  className={`element-line ${LINE_CLASS[item.relation]}${item === current ? ' is-lit' : ''}`}
                />
              </g>
            );
          }
        )}
        {ELEMENT_NAMES.map((name) => {
          const { x, y } = PLACES[name];
          const isPresent = present.includes(name);
          return (
            <g
              key={name}
              className={`mark${isPresent ? '' : ' is-absent'}${chosen.includes(name) && isPresent ? ' is-selected' : ''}`}
              {...(isPresent && {
                role: 'button',
                tabIndex: 0,
                'aria-pressed': chosen.includes(name),
                'aria-label': counts ? `${name}, liczba kart: ${counts[name]}` : name,
                onClick: () => pick(name),
                onKeyDown: (e) => {
                  if (e.key !== 'Enter' && e.key !== ' ') return;
                  e.preventDefault();
                  pick(name);
                },
              })}
            >
              <circle cx={x} cy={y} r={52} className="element-node" />
              <text x={x} y={counts ? y - 11 : y} className="element-name">
                {name}
              </text>
              {counts && (
                <text x={x} y={y + 13} className="element-count">
                  {counts[name]}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="text-block" aria-live="polite">
        {current ? (
          <>
            <h4>{current.pair.join(' i ')}</h4>
            <p className="note">
              {current.relation === 'neutralne'
                ? 'Są wobec siebie neutralne'
                : current.relation[0].toUpperCase() + current.relation.slice(1)}
            </p>
            <p>{current.text}</p>
          </>
        ) : (
          <p>
            {present.length === 1
              ? `Na stole jest tylko ${present[0]}, więc jego cechy nie mają przeciwwagi.`
              : 'Żadna z kart nie ma przypisanego żywiołu.'}
          </p>
        )}
        <p className="note">
          Linia gruba łączy żywioły, które się wzmacniają, cienka neutralne, a przerywana te, które
          się osłabiają.
        </p>
      </div>
    </div>
  );
}
