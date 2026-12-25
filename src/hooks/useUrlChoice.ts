import { useSearchParams } from 'react-router-dom';

/** Wybór na diagramie trzymany w adresie, żeby powrót z karty go nie gubił. */
export function useUrlChoice(name: string): [string | null, (value: string) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  return [
    searchParams.get(name),
    (value) => {
      const next = new URLSearchParams(searchParams);
      next.set(name, value);
      setSearchParams(next, { replace: true });
    },
  ];
}
