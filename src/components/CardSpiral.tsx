import { useLayoutEffect, useRef, type PointerEvent } from 'react';
import type { TarotCard } from '../types/tarot';
import { CardLink } from './CardLink';

const CARD_WIDTH = 120;
const CARD_HEIGHT = 200;
const RADIUS = 190;
const SPACING = 54;
const CARDS_PER_TURN = 6;
const PERSPECTIVE = 1000;
const CENTER_SCALE = 1.15;
const EDGE_FADE = 0.5;
const EDGE_BLUR = 3;
/** Liczba kart na sekundę. */
const SPEED = 0.35;
/** Przesunięcie w pikselach, od którego gest jest przeciąganiem, a nie kliknięciem. */
const DRAG_THRESHOLD = 4;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const smoothstep = (min: number, max: number, value: number) => {
  const x = clamp((value - min) / (max - min), 0, 1);
  return x * x * (3 - 2 * x);
};
/** Najkrótsza droga do karty w zapętlonej talii. */
const wrap = (offset: number, count: number) =>
  ((((offset + count / 2) % count) + count) % count) - count / 2;

interface CardSpiralProps {
  cards: TarotCard[];
  fromSearch: string;
  fromLabel: string;
}

/** Karty krążące po spirali. Można je przeciągać myszą, a kliknięcie otwiera opis. */
export function CardSpiral({ cards, fromSearch, fromLabel }: CardSpiralProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const dragRef = useRef({ active: false, moved: false, startY: 0, lastY: 0 });

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;
    let previousTime = 0;
    let autoSpeed = 0;
    let lastScrollY = window.scrollY;
    let placedProgress = Number.NaN;

    function place() {
      const { clientWidth: width, clientHeight: height } = root!;
      const count = cards.length;
      const progress = progressRef.current;
      placedProgress = progress;

      // W dużym oknie karty rosną razem z pismem.
      const largest = Math.max(1, window.innerWidth / 1440);
      const fit = Math.min(largest, width / (CARD_WIDTH * 3.2), height / (CARD_HEIGHT * 2.35));
      // Skrajne karty mieszczą się w całości w szerokości sceny.
      const radius = Math.min(RADIUS * fit, width / 2 - CARD_WIDTH * 0.62 * fit);
      const limit = height / 2 - CARD_HEIGHT * 0.2 * fit;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const offset = wrap(index - progress, count);
        const y = offset * SPACING * fit;
        const edge = Math.abs(y) / limit;
        if (edge >= 1) {
          card.style.visibility = 'hidden';
          return;
        }
        const angle = (offset * 2 * Math.PI) / CARDS_PER_TURN;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;
        const scale = (1 + (CENTER_SCALE - 1) * (1 - edge)) * fit;
        const depthScale = PERSPECTIVE / (PERSPECTIVE - z);
        const opacity = 1 - smoothstep(1 - EDGE_FADE, 1, edge);
        const blur = EDGE_BLUR * smoothstep(1 - EDGE_FADE, 1, edge);

        card.style.visibility = 'visible';
        card.style.transform = `translate(-50%, -50%) translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${(scale * depthScale).toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
        // Znikająca karta schodzi pod pozostałe, żeby przez nią nie prześwitywały.
        card.style.zIndex = String(Math.round((z / radius + 1.2) * opacity ** 3 * 1000));
        card.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';
      });
    }

    function render(time: number) {
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      const paused =
        reducedMotion.matches ||
        hoveredRef.current ||
        focusedRef.current ||
        dragRef.current.active;

      autoSpeed += ((paused ? 0 : SPEED) - autoSpeed) * (1 - Math.exp(-delta * 7));
      targetRef.current += autoSpeed * delta;
      const follow = reducedMotion.matches
        ? 1
        : 1 - Math.exp(-delta * (dragRef.current.active ? 22 : 11));
      progressRef.current += (targetRef.current - progressRef.current) * follow;

      if (Math.abs(progressRef.current - placedProgress) > 0.0005) place();
      frameId = requestAnimationFrame(render);
    }

    function handleScroll() {
      const scrolled = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (reducedMotion.matches || focusedRef.current) return;
      targetRef.current += clamp(scrolled / (SPACING * 3), -1.5, 1.5);
    }

    place();
    const resizeObserver = new ResizeObserver(place);
    resizeObserver.observe(root);

    // Poza ekranem animacja nie zużywa zasobów.
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frameId);
      if (!entry.isIntersecting) return;
      previousTime = performance.now();
      frameId = requestAnimationFrame(render);
    });
    intersectionObserver.observe(root);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [cards]);

  function handlePointerDown(e: PointerEvent) {
    dragRef.current.moved = false;
    // Dotyk zostaje przy przewijaniu strony.
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragRef.current = { active: true, moved: false, startY: e.clientY, lastY: e.clientY };
    targetRef.current = progressRef.current;
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag.active) return;
    if (!drag.moved) {
      if (Math.abs(e.clientY - drag.startY) < DRAG_THRESHOLD) return;
      // Przechwycenie dopiero teraz, bo wcześniejsze odebrałoby karcie kliknięcie.
      drag.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.classList.add('is-dragging');
    }
    targetRef.current -= (e.clientY - drag.lastY) / SPACING;
    drag.lastY = e.clientY;
  }

  function stopDragging(e: PointerEvent<HTMLDivElement>) {
    dragRef.current.active = false;
    e.currentTarget.classList.remove('is-dragging');
  }

  return (
    <div
      ref={rootRef}
      className="card-spiral"
      role="group"
      aria-label="Wielkie Arkana"
      onPointerEnter={(e) => {
        hoveredRef.current = e.pointerType === 'mouse';
      }}
      onPointerLeave={(e) => {
        hoveredRef.current = false;
        if (!dragRef.current.moved) stopDragging(e);
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      onClickCapture={(e) => {
        if (!dragRef.current.moved) return;
        dragRef.current.moved = false;
        e.preventDefault();
        e.stopPropagation();
      }}
      onBlur={() => {
        focusedRef.current = false;
      }}
    >
      {cards.map((card, index) => (
        <CardLink
          key={card.id}
          ref={(node) => {
            cardRefs.current[index] = node;
          }}
          to={`/karta/${card.slug}`}
          state={{ fromSearch, fromLabel }}
          className="card-spiral-item"
          draggable={false}
          onFocus={(e) => {
            if (!e.currentTarget.matches(':focus-visible')) return;
            focusedRef.current = true;
            targetRef.current =
              progressRef.current + wrap(index - progressRef.current, cards.length);
          }}
        >
          <img
            src={card.image}
            alt={card.name}
            width={CARD_WIDTH}
            height={CARD_HEIGHT}
            decoding="async"
            draggable={false}
            className="card-img"
          />
        </CardLink>
      ))}
    </div>
  );
}
