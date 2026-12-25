import { useEffect, useState } from 'react';

/** Stan zapisywany na urządzeniu; bez pamięci przeglądarki działa do zamknięcia strony. */
export function useDeviceMemory<T>(key: string, parse: (raw: unknown) => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return parse(JSON.parse(localStorage.getItem(key) ?? 'null'));
    } catch {
      return parse(null);
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage errors
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export const pickOne = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];

export function shuffled<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
