import { useEffect, useId, useRef, useState } from 'react';

const STILL = '(prefers-reduced-motion: reduce)';

/** Trzy ułożenia tej samej szaty; animacja przechodzi między nimi. */
const SHAPES = [
  'M22 68C20 34 38 13 61 13C84 13 101 34 99 68C98 84 104 94 100 108C97 118 88 117 83 109C78 101 72 103 68 111C64 119 56 119 52 111C48 103 42 101 37 109C32 117 23 118 20 108C17 95 23 84 22 68Z',
  'M20 70C16 36 36 14 58 12C82 10 102 32 101 66C100 83 100 95 102 104C104 114 93 120 86 113C80 106 75 107 70 114C65 121 58 117 54 109C50 101 44 104 39 112C33 120 21 114 20 104C19 92 22 85 20 70Z',
  'M21 66C22 32 41 11 64 13C87 15 100 37 98 70C97 86 106 92 101 106C97 116 90 113 85 105C79 98 73 100 69 108C65 116 57 121 51 113C46 106 41 99 35 106C29 113 19 121 18 110C17 97 21 82 21 66Z',
];
const loop = (from: number) =>
  [0, 1, 2, 0].map((step) => SHAPES[(step + from) % SHAPES.length]).join(';');

const EYE = 'M-8 11C-8.5-2-4.5-11 0-11C4.5-11 8.5-2 8 11C8 13 6.5 13.5 5 12C2 9-2 9-5 12C-6.5 13.5-8 13-8 11Z';

interface GhostProps {
  /** Układa odpowiedź: łuna przyspiesza, a oczy patrzą w górę. */
  isThinking?: boolean;
}

/** Duch z warstw światła; oczy wodzą za kursorem. */
export function Ghost({ isThinking = false }: GhostProps) {
  const id = useId();
  const box = useRef<HTMLSpanElement>(null);
  const [isStill, setIsStill] = useState(() => window.matchMedia(STILL).matches);

  useEffect(() => {
    const query = window.matchMedia(STILL);
    const update = () => setIsStill(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (isStill || !window.matchMedia('(pointer: fine)').matches) return;
    let frame = 0;
    function follow(e: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const element = box.current;
        if (!element) return;
        const { left, top, width, height } = element.getBoundingClientRect();
        const x = e.clientX - left - width / 2;
        const y = e.clientY - top - height / 2;
        const distance = Math.hypot(x, y) || 1;
        const reach = Math.min(distance / 60, 1) * 6;
        element.style.setProperty('--look-x', `${((x / distance) * reach).toFixed(1)}px`);
        element.style.setProperty('--look-y', `${((y / distance) * reach).toFixed(1)}px`);
      });
    }
    window.addEventListener('pointermove', follow, { passive: true });
    return () => {
      window.removeEventListener('pointermove', follow);
      cancelAnimationFrame(frame);
    };
  }, [isStill]);

  const veil = (from: number, seconds: number, fill: string, className: string) => (
    <path d={SHAPES[from]} fill={fill} className={className}>
      {!isStill && (
        <animate
          attributeName="d"
          values={loop(from)}
          dur={`${seconds}s`}
          repeatCount="indefinite"
          calcMode="spline"
          keyTimes="0;.33;.66;1"
          keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1"
        />
      )}
    </path>
  );

  return (
    <span ref={box} className={isThinking ? 'ghost is-thinking' : 'ghost'} aria-hidden="true">
      <span className="ghost-halo" />
      <span className="ghost-halo is-second" />
      <svg viewBox="0 0 120 130" className="ghost-orbits" fill="none">
        <ellipse cx="60" cy="64" rx="57" ry="52" />
        <ellipse cx="60" cy="64" rx="50" ry="60" />
      </svg>
      <svg viewBox="0 0 120 130" className="ghost-body">
        <defs>
          <linearGradient id={`${id}core`} x1="0.1" y1="0.15" x2="0.95" y2="0.8">
            <stop offset="0" stopColor="#c3a6ea" />
            <stop offset="0.4" stopColor="#8c6cbd" />
            <stop offset="1" stopColor="#523a7c" />
          </linearGradient>
          <linearGradient id={`${id}coral`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f08a80" />
            <stop offset="1" stopColor="#c9628c" />
          </linearGradient>
          <linearGradient id={`${id}peach`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#f7c9a4" />
            <stop offset="1" stopColor="#d98aa8" />
          </linearGradient>
          <linearGradient id={`${id}rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#ffeada" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {veil(1, 7, `url(#${id}coral)`, 'ghost-veil is-coral')}
        {veil(2, 9, `url(#${id}peach)`, 'ghost-veil is-peach')}
        {veil(0, 8, `url(#${id}core)`, 'ghost-core')}
        <g fill="none" stroke={`url(#${id}rim)`} strokeLinecap="round">
          <path d="M66 21C84 24 94 41 93 66" strokeWidth="2.5" />
          <path d="M29 78C27 56 32 38 42 29" strokeWidth="5" />
        </g>
        <g className="ghost-gaze">
          <g className="ghost-eyes" fill="#fff">
            <path d={EYE} transform="translate(46 60)" />
            <path d={EYE} transform="translate(76 60)" />
          </g>
        </g>
      </svg>
    </span>
  );
}
