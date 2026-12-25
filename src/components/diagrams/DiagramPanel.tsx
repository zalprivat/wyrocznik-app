import { useEffect, useRef, type ReactNode } from 'react';

interface DiagramPanelProps {
  /** Zmiana klucza oznacza nowy wybór na diagramie. */
  choice: string;
  children: ReactNode;
}

/** Omówienie wyboru obok diagramu. Gdy na wąskim ekranie leży pod kadrem, przewija do niego. */
export function DiagramPanel({ choice, children }: DiagramPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const lastChoice = useRef(choice);

  useEffect(() => {
    if (lastChoice.current === choice) return;
    lastChoice.current = choice;
    const panel = ref.current!;
    if (panel.getBoundingClientRect().top < window.innerHeight - 160) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollBy({
      top: panel.getBoundingClientRect().top - window.innerHeight * 0.6,
      behavior: calm ? 'instant' : 'smooth',
    });
  }, [choice]);

  return (
    <div ref={ref} className="diagram-panel">
      {children}
    </div>
  );
}
