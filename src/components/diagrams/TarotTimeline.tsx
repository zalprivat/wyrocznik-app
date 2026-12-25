import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { TIMELINE } from '../../data/timeline';

const [FIRST, LAST] = [1400, 2030];
const position = (year: number) => ((year - FIRST) / (LAST - FIRST)) * 100;

/** Oś w prawdziwej skali czasu; wąski ekran przewija ją do wybranego wydarzenia. */
export function TarotTimeline() {
  const [index, setIndex] = useState(5);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const event = TIMELINE[index];

  useEffect(() => {
    const scroller = scrollerRef.current!;
    const button = scroller.querySelectorAll<HTMLElement>('[role="radio"]')[index];
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollTo({
      left: button.offsetLeft - scroller.clientWidth / 2,
      behavior: calm ? 'instant' : 'smooth',
    });
  }, [index]);

  function handleKeyDown(e: KeyboardEvent) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = Math.min(Math.max(index + step, 0), TIMELINE.length - 1);
    setIndex(next);
    // Przewijanie robi efekt powyżej, płynnie.
    scrollerRef.current!.querySelectorAll<HTMLElement>('[role="radio"]')[next].focus({ preventScroll: true });
  }

  return (
    <div className="timeline">
      <div className="timeline-scroller" ref={scrollerRef}>
        <div className="timeline-axis" role="radiogroup" aria-label="Wydarzenia w historii tarota" onKeyDown={handleKeyDown}>
          {TIMELINE.map((item, i) => (
            <button
              key={item.year}
              type="button"
              role="radio"
              aria-checked={i === index}
              aria-label={`${item.label}, ${item.title}`}
              tabIndex={i === index ? 0 : -1}
              className={i % 2 ? 'timeline-event is-below' : 'timeline-event'}
              style={{ left: `${position(item.year)}%` }}
              onClick={() => setIndex(i)}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="text-block timeline-text" aria-live="polite">
        <p className="note">{event.label}</p>
        <h3>{event.title}</h3>
        <p>{event.text}</p>
      </div>
      <div className="timeline-steps">
        <button type="button" className="text-link" disabled={index === 0} onClick={() => setIndex(index - 1)}>
          Wcześniej
        </button>
        <button
          type="button"
          className="text-link"
          disabled={index === TIMELINE.length - 1}
          onClick={() => setIndex(index + 1)}
        >
          Później
        </button>
      </div>
    </div>
  );
}
