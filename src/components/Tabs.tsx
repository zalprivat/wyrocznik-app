import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

interface TabsProps<T extends string> {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (id: T) => void;
  label: string;
  /** Prefiks identyfikatorów; panel musi mieć id `${idPrefix}-panel`. */
  idPrefix: string;
}

/** Identyfikator HTML zakładki (bez spacji, bo aria-labelledby dzieli po nich listę). */
function tabId(idPrefix: string, id: string): string {
  return `${idPrefix}-tab-${id.replace(/\s+/g, '-')}`;
}

/** Płaskie zakładki ze wspólną linią bazową, sterowane też strzałkami. */
export function Tabs<T extends string>({ items, value, onChange, label, idPrefix }: TabsProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);

  const [hiddenTabs, setHiddenTabs] = useState({ before: false, after: false });

  // Strzałka pojawia się po tej stronie, po której są jeszcze zakładki poza kadrem.
  useEffect(() => {
    const scroller = listRef.current?.parentElement;
    if (!scroller) return;
    const update = () => {
      const before = scroller.scrollLeft > 4;
      const after = scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 4;
      setHiddenTabs((prev) =>
        prev.before === before && prev.after === after ? prev : { before, after }
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    if (listRef.current) observer.observe(listRef.current);
    scroller.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener('scroll', update);
    };
  }, []);

  function scrollTabs(direction: 1 | -1) {
    const scroller = listRef.current?.parentElement;
    if (!scroller) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollBy({
      left: direction * scroller.clientWidth * 0.7,
      behavior: calm ? 'auto' : 'smooth',
    });
  }

  // Na wąskim ekranie wybrana zakładka bywa poza kadrem paska.
  useEffect(() => {
    const list = listRef.current;
    const scroller = list?.parentElement;
    const tab = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!scroller || !tab) return;
    const start = tab.offsetLeft;
    const end = start + tab.offsetWidth;
    // Tyle zajmuje strzałka na brzegu paska.
    const arrow = 48;
    if (
      (scroller.scrollLeft > 0 && start < scroller.scrollLeft + arrow) ||
      end > scroller.scrollLeft + scroller.clientWidth - arrow
    ) {
      scroller.scrollLeft = start - arrow;
    }
  }, [value]);

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const current = items.findIndex((item) => item.id === value);
    let next: number;
    if (e.key === 'ArrowRight') next = (current + 1) % items.length;
    else if (e.key === 'ArrowLeft') next = (current - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else return;
    e.preventDefault();
    onChange(items[next].id);
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <div className="tabs-bar">
      <div className="tabs-scroller">
        <div
          ref={listRef}
          className="tabs"
          role="tablist"
          aria-label={label}
          onKeyDown={handleKeyDown}
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={tabId(idPrefix, item.id)}
              aria-selected={item.id === value}
              aria-controls={`${idPrefix}-panel`}
              tabIndex={item.id === value ? 0 : -1}
              className="tab"
              onClick={() => onChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {/* Klawiatura i czytniki ekranu mają strzałki na samych zakładkach. */}
      {([-1, 1] as const).map(
        (direction) =>
          (direction === 1 ? hiddenTabs.after : hiddenTabs.before) && (
            <button
              key={direction}
              type="button"
              className={`tabs-more ${direction === 1 ? 'is-after' : 'is-before'}`}
              aria-hidden="true"
              tabIndex={-1}
              onClick={() => scrollTabs(direction)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d={direction === 1 ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} />
              </svg>
            </button>
          )
      )}
    </div>
  );
}
