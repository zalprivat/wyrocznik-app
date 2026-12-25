import { useState } from 'react';
import { ASPECT_INFO } from '../../data/astrology/articles';
import { SIGN_NAMES, elementOfSign, modalityOfSign } from '../../data/astrology/basics';

const RELATIONS: Array<{ name: string; angle: number; text: string }> = [
  { name: 'Ten sam znak', angle: 0, text: 'Planety w jednym znaku działają tym samym językiem. Łatwo się rozumieją, trudniej im spojrzeć na sprawę z boku.' },
  { name: 'Półsekstyl', angle: 30, text: 'Sąsiednie znaki nie mają wspólnego żywiołu ani jakości. Następny uczy się tego, czego poprzedniemu zabrakło.' },
  { name: 'Sekstyl', angle: 60, text: ASPECT_INFO.sekstyl.text[0] },
  { name: 'Kwadratura', angle: 90, text: ASPECT_INFO.kwadratura.text[0] },
  { name: 'Trygon', angle: 120, text: ASPECT_INFO.trygon.text[0] },
  { name: 'Kwinkunks', angle: 150, text: 'Znaki, które nie mają ze sobą nic wspólnego. Współpraca wymaga ciągłego dopasowywania, ale daje nieoczekiwane rozwiązania.' },
  { name: 'Opozycja', angle: 180, text: ASPECT_INFO.opozycja.text[0] },
];

const R = 150;
/** Baran leży po lewej stronie, a znaki biegną przeciwnie do ruchu wskazówek zegara, jak w horoskopie. */
const point = (sign: number, radius = R) => {
  const angle = Math.PI + (sign * Math.PI) / 6;
  return { x: radius * Math.cos(angle), y: -radius * Math.sin(angle) };
};

/** Dwa znaki na kole i aspekt, który je łączy. */
export function SignPair() {
  const [signs, setSigns] = useState<[number, number]>([0, 6]);
  const [first, second] = signs;
  const distance = Math.min((second - first + 12) % 12, (first - second + 12) % 12);
  const relation = RELATIONS[distance];
  const a = point(first);
  const b = point(second);

  return (
    <div className="diagram">
      <svg viewBox="-240 -205 480 410" className="diagram-figure sign-pair" aria-hidden="true">
        <circle r={R} className="sign-ring" />
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="sign-line" />
        {SIGN_NAMES.map((sign, i) => {
          const dot = point(i);
          const label = point(i, R + 24);
          const isLit = signs.includes(i);
          return (
            <g
              key={sign.id}
              className={isLit ? 'is-lit' : undefined}
              onClick={() => setSigns([second, i])}
            >
              <circle cx={dot.x} cy={dot.y} r={isLit ? 11 : 7} className="sign-dot" />
              <circle cx={dot.x} cy={dot.y} r={26} fill="transparent" />
              <text
                x={label.x}
                y={label.y}
                textAnchor={Math.abs(label.x) < 60 ? 'middle' : label.x > 0 ? 'start' : 'end'}
              >
                {sign.name}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="diagram-panel">
        <div className="diagram-controls">
          {(['Pierwszy znak', 'Drugi znak'] as const).map((label, side) => (
            <div key={label} className="diagram-control is-narrow">
              <label htmlFor={`sign-${side}`}>{label}</label>
              <select
                id={`sign-${side}`}
                className="field"
                value={signs[side]}
                onChange={(e) => {
                  const next: [number, number] = [first, second];
                  next[side] = Number(e.target.value);
                  setSigns(next);
                }}
              >
                {SIGN_NAMES.map((sign, i) => (
                  <option key={sign.id} value={i}>
                    {sign.name}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <div className="text-block" aria-live="polite">
          <h3 className="serif-title">
            {relation.name}, {relation.angle}°
          </h3>
          <p>{relation.text}</p>
        </div>
        <dl className="definitions is-stacked">
          {[...new Set(signs)].map((sign) => (
            <div key={sign}>
              <dt>{SIGN_NAMES[sign].name}</dt>
              <dd>
                {elementOfSign(sign)}, znak {modalityOfSign(sign)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
