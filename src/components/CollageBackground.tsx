import type { CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';
import { COLLAGES, type Cutout } from '../data/collages';
import { collageArt } from '../utils/collageArt';
import { placeOf } from '../utils/tarotUrl';

const REPEAT_EVERY = 2400;
const REPEATS = 5;

const COLLAGE_OF: Record<string, string> = {
  '/tarot/karty': 'karty',
  '/tarot/rozklady': 'rozklady',
  '/tarot/symbole': 'symbole',
};

function CutoutImage({ cutout, shift }: { cutout: Cutout; shift?: number }) {
  return (
    <img
      src={collageArt(cutout.art)}
      alt=""
      loading={shift === undefined ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      className={`cutout is-${cutout.side}${cutout.compact ? ` is-${cutout.compact}` : ''}`}
      style={
        {
          '--w': `${cutout.width}px`,
          '--in': `${cutout.inset}px`,
          '--y': `${cutout.y + (shift ?? 0)}px`,
          rotate: `${cutout.turn ?? 0}deg`,
        } as CSSProperties
      }
    />
  );
}

/** Kolaż wycinanek pod treścią; każda zakładka ma własny zestaw. */
export function CollageBackground({ onCardPage = false }: { onCardPage?: boolean }) {
  const { pathname, search } = useLocation();
  const [, section = '', detail] = pathname.split('/');
  // Karty, rozkłady i symbole mają własne tła także jako części zakładki Tarot.
  const place = placeOf(pathname, search);
  const id = COLLAGE_OF[place] ?? (section === 'karta' ? 'karty' : section || 'szukaj');
  const collage = COLLAGES[id];
  // Strona karty ma własne tło, więc rysuje kolaż u siebie.
  if (!collage || (section === 'karta') !== onCardPage) return null;

  const params = new URLSearchParams(search);
  // Na podstronach i przy wynikach wyszukiwania miejsce obok tytułu zajmuje treść.
  const hasHead = !detail && !params.has('q') && !params.has('rozklad');
  const isStart = id === 'szukaj' && hasHead;

  return (
    <div key={id} className={`collage is-${id}`} aria-hidden="true">
      {hasHead && (
        <div className="collage-head">
          {collage.head.map((cutout) => (
            <CutoutImage key={`${cutout.art}-${cutout.y}`} cutout={cutout} />
          ))}
        </div>
      )}
      {!isStart && (
        <div className="collage-margins">
          {Array.from({ length: REPEATS }, (_, i) =>
            collage.margins.map((cutout) => (
              <CutoutImage
                key={`${cutout.art}-${cutout.y}-${i}`}
                cutout={cutout}
                shift={i * REPEAT_EVERY}
              />
            )),
          )}
        </div>
      )}
    </div>
  );
}
