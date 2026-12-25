import { useEffect, useRef, useState } from 'react';
import { norm360 } from '../utils/astrology';

interface GlideOptions {
  ms: number;
  /** Kąty wędrują krótszą drogą dookoła koła, zwykłe liczby wprost do celu. */
  circular?: boolean;
}

/** Płynnie przesuwa liczby do nowych wartości; przy ograniczonym ruchu zmienia je od razu. */
export function useGlide(target: number[], { ms, circular = false }: GlideOptions) {
  const [values, setValues] = useState(target);
  const shownRef = useRef(target);
  const key = target.join(' ');

  useEffect(() => {
    const goal = key.split(' ').map(Number);
    const from = shownRef.current;
    const paths = goal.map((value, i) =>
      circular ? norm360(value - from[i] + 180) - 180 : value - from[i]
    );
    if (paths.every((path) => Math.abs(path) < 0.001)) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let start: number | undefined;
    let frame = requestAnimationFrame(function step(time) {
      start ??= time;
      const progress = calm ? 1 : Math.min((time - start) / ms, 1);
      const eased = 1 - (1 - progress) ** 3;
      shownRef.current = progress === 1 ? goal : from.map((value, i) => value + paths[i] * eased);
      setValues(shownRef.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [key, ms, circular]);

  return { values, isGliding: values.join(' ') !== key };
}
