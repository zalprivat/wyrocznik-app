import { useId } from 'react';
import { PLANET_NAMES, ROMAN, SIGN_NAMES, type PlanetId } from '../data/astrology/basics';
import { ASPECT_INFO } from '../data/astrology/articles';
import { useGlide } from '../hooks/useGlide';
import { norm360, type Horoscope } from '../utils/astrology';

const CENTER = 260;
const R = { outer: 236, sign: 214, ring: 196, planet: 168, house: 124, inner: 108 };
/** Najmniejszy odstęp podpisów planet w stopniach. */
const LABEL_GAP = 9;

/** Rozsuwa podpisy planet stojących blisko siebie, zachowując ich kolejność. */
function spreadLabels(longitudes: number[]): number[] {
  const order = longitudes.map((_, i) => i).sort((a, b) => longitudes[a] - longitudes[b]);
  const placed = [...longitudes];
  for (let pass = 0; pass < 60; pass += 1) {
    let moved = false;
    order.forEach((current, i) => {
      const next = order[(i + 1) % order.length];
      // Różnica ze znakiem: podpisy, które się minęły, dają tu wartość bliską 360.
      const gap = norm360(placed[next] - placed[current]);
      const signed = gap > 350 ? gap - 360 : gap;
      if (signed < LABEL_GAP - 0.01) {
        const push = (LABEL_GAP - signed) / 2;
        placed[current] -= push;
        placed[next] += push;
        moved = true;
      }
    });
    if (!moved) break;
  }
  return placed;
}

interface AstroWheelProps {
  horoscope: Horoscope;
  /** Opis dla czytników ekranu; mówi też, gdzie są dokładne położenia. */
  label: string;
}

/** Rysunek horoskopu. Zmiana danych obraca koło i przesuwa planety. */
export function AstroWheel({ horoscope, label }: AstroWheelProps) {
  const id = useId();
  const { angles, cusps, aspects } = horoscope;
  const {
    values: [start, ...shown],
    isGliding: isTurning,
  } = useGlide([angles?.ascendant ?? 0, ...horoscope.planets.map((p) => p.longitude)], {
    ms: 700,
    circular: true,
  });
  const planets = horoscope.planets.map((planet, i) => ({ ...planet, longitude: shown[i] }));
  const point = (longitude: number, radius: number) => {
    const angle = ((180 + longitude - start) * Math.PI) / 180;
    return { x: CENTER + radius * Math.cos(angle), y: CENTER - radius * Math.sin(angle) };
  };
  const spoke = (longitude: number, from: number, to: number) => {
    const a = point(longitude, from);
    const b = point(longitude, to);
    return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
  };
  /** Wycinek pierścienia zajmowany przez znak. */
  const sector = (sign: number) => {
    const [a, b] = [point(sign * 30, R.outer), point(sign * 30 + 30, R.outer)];
    const [c, d] = [point(sign * 30 + 30, R.ring), point(sign * 30, R.ring)];
    return `M${a.x} ${a.y}A${R.outer} ${R.outer} 0 0 0 ${b.x} ${b.y}L${c.x} ${c.y}A${R.ring} ${R.ring} 0 0 1 ${d.x} ${d.y}Z`;
  };
  /** Łuk pod nazwą znaku, na dole koła odwrócony, żeby napis nie stał na głowie. */
  const nameArc = (sign: number) => {
    const isLower = point(sign * 30 + 15, 1).y > CENTER;
    const radius = isLower ? R.sign + 5 : R.sign - 5;
    const from = point(sign * 30 + (isLower ? 0 : 30), radius);
    const to = point(sign * 30 + (isLower ? 30 : 0), radius);
    return `M${from.x} ${from.y}A${radius} ${radius} 0 0 ${isLower ? 0 : 1} ${to.x} ${to.y}`;
  };

  const labels = spreadLabels(planets.map((p) => p.longitude));
  const longitudeOf = new Map<string, number>(planets.map((p) => [p.id, p.longitude]));
  const lines = aspects.filter(
    (aspect) => longitudeOf.has(aspect.a) && longitudeOf.has(aspect.b) && aspect.type !== 'koniunkcja'
  );

  return (
    <div className="astro-wheel">
      <svg
        viewBox="0 0 520 520"
        role="img"
        aria-label={label}
        className={isTurning ? 'is-turning' : undefined}
      >
        {SIGN_NAMES.map((sign, i) => (
          <g key={sign.id}>
            <path d={sector(i)} className={i % 2 === 0 ? 'wheel-sign' : 'wheel-sign is-alternate'} />
            <path id={`${id}-${i}`} d={nameArc(i)} fill="none" />
            <text className="wheel-sign-name" dy={0}>
              <textPath href={`#${id}-${i}`} startOffset="50%" textAnchor="middle">
                {sign.name}
              </textPath>
            </text>
          </g>
        ))}

        {cusps?.map((cusp, i) => {
          const width = norm360(cusps[(i + 1) % 12] - cusp);
          const label = point(cusp + width / 2, R.house);
          return (
            <g key={i}>
              <line {...spoke(cusp, R.inner, R.ring)} className="wheel-cusp" />
              <text x={label.x} y={label.y} className="wheel-house">
                {ROMAN[i]}
              </text>
            </g>
          );
        })}

        {lines.map((aspect) => {
          const a = point(longitudeOf.get(aspect.a)!, R.inner);
          const b = point(longitudeOf.get(aspect.b)!, R.inner);
          return (
            <line
              key={`${aspect.a}-${aspect.b}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={
                ASPECT_INFO[aspect.type].tone === 'napięty' ? 'wheel-aspect is-tense' : 'wheel-aspect'
              }
            />
          );
        })}

        {angles &&
          [
            { name: 'Asc', longitude: angles.ascendant },
            { name: 'MC', longitude: angles.midheaven },
          ].map((axis) => {
            const label = point(axis.longitude, 246);
            const side = (label.x - CENTER) / 246;
            return (
              <g key={axis.name}>
                <line {...spoke(axis.longitude, R.inner, R.ring)} className="wheel-axis" />
                <line {...spoke(axis.longitude + 180, R.inner, R.ring)} className="wheel-axis" />
                <text
                  x={label.x}
                  y={label.y}
                  textAnchor={side < -0.3 ? 'end' : side > 0.3 ? 'start' : 'middle'}
                  className="wheel-axis-name"
                >
                  {axis.name}
                </text>
              </g>
            );
          })}

        {planets.map((planet, i) => {
          const label = point(labels[i], R.planet);
          const tick = point(planet.longitude, R.ring);
          const end = point(labels[i], R.planet + 14);
          return (
            <g key={planet.id}>
              <line x1={tick.x} y1={tick.y} x2={end.x} y2={end.y} className="wheel-tick" />
              <text x={label.x} y={label.y} className="wheel-planet">
                {PLANET_NAMES[planet.id as PlanetId].short}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
