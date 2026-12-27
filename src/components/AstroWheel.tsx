import { useId } from 'react';
import { PLANET_NAMES, ROMAN, SIGN_NAMES } from '../data/astrology/basics';
import { ASPECT_INFO } from '../data/astrology/articles';
import { useGlide } from '../hooks/useGlide';
import { norm360, type Horoscope, type PlanetPosition } from '../utils/astrology';

const CENTER = 260;
const R = { sky: 252, outer: 236, sign: 214, ring: 196, planet: 168, house: 124, inner: 108 };
/** Najmniejszy odstęp podpisów planet w stopniach. */
const LABEL_GAP = { inside: 9, outside: 6.5 };

/** Rozsuwa podpisy planet stojących blisko siebie, zachowując ich kolejność. */
function spreadLabels(longitudes: number[], minGap: number): number[] {
  const order = longitudes.map((_, i) => i).sort((a, b) => longitudes[a] - longitudes[b]);
  const placed = [...longitudes];
  for (let pass = 0; pass < 60; pass += 1) {
    let moved = false;
    order.forEach((current, i) => {
      const next = order[(i + 1) % order.length];
      // Różnica ze znakiem: podpisy, które się minęły, dają tu wartość bliską 360.
      const gap = norm360(placed[next] - placed[current]);
      const signed = gap > 350 ? gap - 360 : gap;
      if (signed < minGap - 0.01) {
        const push = (minGap - signed) / 2;
        placed[current] -= push;
        placed[next] += push;
        moved = true;
      }
    });
    if (!moved) break;
  }
  return placed;
}

export interface WheelLayers {
  houses: boolean;
  harmonious: boolean;
  tense: boolean;
  /** Węzeł północny, Czarny Księżyc i Vertex. */
  points: boolean;
}
const ALL_LAYERS: WheelLayers = { houses: true, harmonious: true, tense: true, points: false };

interface AstroWheelProps {
  horoscope: Horoscope;
  /** Opis dla czytników ekranu; mówi też, gdzie są dokładne położenia. */
  label: string;
  layers?: WheelLayers;
  /** Planety na zewnętrznym pierścieniu: niebo wybranego dnia albo druga osoba. */
  outside?: PlanetPosition[] | null;
}

type PointOn = (longitude: number, radius: number) => { x: number; y: number };

/** Planety nad kołem; kropka stoi dokładnie, a podpis może się odsunąć od sąsiada. */
function OutsideRing({ planets, point }: { planets: PlanetPosition[]; point: PointOn }) {
  const { values } = useGlide(
    planets.map((p) => p.longitude),
    { ms: 500, circular: true }
  );
  const labels = spreadLabels(values, LABEL_GAP.outside);
  return (
    <g className="wheel-outside">
      {planets.map((planet, i) => {
        const dot = point(values[i], R.outer);
        const label = point(labels[i], R.sky);
        return (
          <g key={planet.id}>
            <circle cx={dot.x} cy={dot.y} r={2.6} />
            <text x={label.x} y={label.y}>
              {PLANET_NAMES[planet.id].short}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Rysunek horoskopu. Zmiana danych obraca koło i przesuwa planety. */
export function AstroWheel({ horoscope, label, layers = ALL_LAYERS, outside }: AstroWheelProps) {
  const id = useId();
  const { angles, cusps, aspects } = horoscope;
  const bodies = [
    ...horoscope.planets.map((p) => ({ short: PLANET_NAMES[p.id].short, longitude: p.longitude })),
    { short: 'Wę', longitude: horoscope.northNode },
    { short: 'Li', longitude: horoscope.lilith },
    { short: 'Vx', longitude: horoscope.vertex ?? 0 },
  ];
  const {
    values: [start, ...shown],
    isGliding: isTurning,
  } = useGlide([angles?.ascendant ?? 0, ...bodies.map((body) => body.longitude)], {
    ms: 700,
    circular: true,
  });
  const visible = bodies
    .map((body, i) => ({ ...body, longitude: shown[i], isPoint: i >= horoscope.planets.length }))
    .filter(({ isPoint, short }) => !isPoint || (layers.points && (short !== 'Vx' || horoscope.vertex !== null)));

  const point: PointOn = (longitude, radius) => {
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

  const labels = spreadLabels(
    visible.map((body) => body.longitude),
    LABEL_GAP.inside
  );
  const longitudeOf = new Map<string, number>(
    horoscope.planets.map((planet, i) => [planet.id, shown[i]])
  );
  const lines = aspects.filter((aspect) => {
    const { tone } = ASPECT_INFO[aspect.type];
    return (
      longitudeOf.has(aspect.a) &&
      longitudeOf.has(aspect.b) &&
      aspect.type !== 'koniunkcja' &&
      (tone === 'napięty' ? layers.tense : layers.harmonious)
    );
  });
  const axisRadius = outside ? 268 : 247;

  return (
    <div className="astro-wheel">
      <svg
        viewBox="-44 -30 608 580"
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

        {cusps && (
          <g className={layers.houses ? 'wheel-layer' : 'wheel-layer is-off'}>
            {cusps.map((cusp, i) => {
              const width = norm360(cusps[(i + 1) % 12] - cusp);
              const place = point(cusp + width / 2, R.house);
              return (
                <g key={i}>
                  <line {...spoke(cusp, R.inner, R.ring)} className="wheel-cusp" />
                  <text x={place.x} y={place.y} className="wheel-house">
                    {ROMAN[i]}
                  </text>
                </g>
              );
            })}
          </g>
        )}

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
            const place = point(axis.longitude, axisRadius);
            const side = (place.x - CENTER) / axisRadius;
            return (
              <g key={axis.name}>
                <line {...spoke(axis.longitude, R.inner, R.ring)} className="wheel-axis" />
                <line {...spoke(axis.longitude + 180, R.inner, R.ring)} className="wheel-axis" />
                <text
                  x={place.x}
                  y={place.y}
                  textAnchor={side < -0.3 ? 'end' : side > 0.3 ? 'start' : 'middle'}
                  className="wheel-axis-name"
                >
                  {axis.name}
                </text>
              </g>
            );
          })}

        {visible.map((body, i) => {
          const place = point(labels[i], R.planet);
          const tick = point(body.longitude, R.ring);
          const end = point(labels[i], R.planet + 14);
          return (
            <g key={body.short} className={body.isPoint ? 'wheel-point' : undefined}>
              <line x1={tick.x} y1={tick.y} x2={end.x} y2={end.y} className="wheel-tick" />
              <text x={place.x} y={place.y} className="wheel-planet">
                {body.short}
              </text>
            </g>
          );
        })}

        {outside && <OutsideRing planets={outside} point={point} />}
      </svg>
    </div>
  );
}
