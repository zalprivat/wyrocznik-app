import type { ComponentProps, MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const HERO_ID = 'card-plate-image';
const ART = 'card-art';

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Czeka na stronę karty z właściwą ilustracją, przewiniętą na początek. */
async function heroReady(src: string) {
  const deadline = performance.now() + 600;
  while (performance.now() < deadline) {
    const hero = document.getElementById(HERO_ID) as HTMLImageElement | null;
    if (hero?.getAttribute('src') === src && window.scrollY === 0) {
      hero.style.viewTransitionName = '';
      await Promise.race([hero.decode().catch(() => undefined), pause(200)]);
      return;
    }
    await pause(10);
  }
}

/** Odnośnik do karty: jej miniatura powiększa się i trafia na miejsce na stronie opisu. */
export function CardLink({ onClick, ...props }: ComponentProps<typeof Link>) {
  const navigate = useNavigate();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    const image = e.currentTarget.querySelector('img');
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      !image ||
      !('startViewTransition' in document) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    e.preventDefault();
    // Na stronie karty nazwę nosi już duża ilustracja, a w kadrze może być tylko jedna.
    const hero = document.getElementById(HERO_ID);
    if (hero) hero.style.viewTransitionName = 'none';
    image.style.viewTransitionName = ART;
    const transition = document.startViewTransition(async () => {
      image.style.viewTransitionName = '';
      navigate(props.to, { state: props.state });
      await heroReady(image.getAttribute('src')!);
    });
    // Przeglądarka może pominąć animację, np. w ukrytej karcie; przejście i tak się odbyło.
    transition.ready.catch(() => undefined);
  }

  return <Link {...props} onClick={handleClick} />;
}
