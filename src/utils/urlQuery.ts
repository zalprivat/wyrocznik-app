import { useEffect, useRef, useState } from 'react';

/**
 * Tekst pola, który trafia też do adresu. Adres zmienia się z opóźnieniem, więc własne, wcześniejsze
 * wpisy nie mogą nadpisać pola; robi to tylko zmiana z zewnątrz, na przykład odnośnik lub „wstecz”.
 */
export function useUrlQuery(inUrl: string, write: (value: string) => void) {
  const [query, setQuery] = useState(inUrl);
  const written = useRef<string[]>([]);

  useEffect(() => {
    const position = written.current.indexOf(inUrl);
    if (position >= 0) written.current.splice(0, position + 1);
    else {
      written.current = [];
      setQuery(inUrl);
    }
  }, [inUrl]);

  function change(value: string) {
    // Wpis równy obecnemu adresowi nie wywoła zmiany, więc nie ma na co czekać.
    if (value !== inUrl || written.current.length > 0) written.current.push(value);
    setQuery(value);
    write(value);
  }
  return [query, change] as const;
}
