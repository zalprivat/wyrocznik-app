import { useId, useMemo, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { PLANET_NAMES, SIGN_NAMES } from '../../data/astrology/basics';
import { useGlide } from '../../hooks/useGlide';
import { useUrlChoice } from '../../hooks/useUrlChoice';
import { getDecan, getPositions, getSignCard, norm360 } from '../../utils/astrology';
import { getDecanDates } from '../../utils/sky';
import { useProfile } from '../../utils/profile';
import { CardLink } from '../CardLink';
import { DiagramCards } from './DiagramCards';
import { DiagramPanel } from './DiagramPanel';
import { useDiagramMarks } from './useDiagramMarks';
import { useToday } from '../../utils/today';

const CENTER = 260;
const R = { outer: 250, sign: 214, decan: 210, inner: 164 };
const DECAN_IDS = Array.from({ length: 36 }, (_, i) => String(i + 1));
const ORDINALS = ['Pierwsza', 'Druga', 'Trzecia'];
const DAY = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long' });

const decanOn = (date: Date) => Math.floor(getPositions(date)[0].longitude / 10);
/** Data z kalendarza jako południe, żeby strefa czasowa nie przesunęła dnia. */
const isoDay = (date: Date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('-');

/** Rok w trzydziestu sześciu dekadach; wybrana stoi u góry. */
export function DecanWheel() {
  const id = useId();
  const now = useToday();
  const [day, setDay] = useState(() => isoDay(now));
  const today = useMemo(() => decanOn(now), [now]);
  const own = useProfile()?.horoscope.planets[0].longitude;
  const ownIndex = own === undefined ? null : Math.floor(own / 10);
  const todayLongitude = useMemo(() => getPositions(now)[0].longitude, [now]);
  const [requested, choose] = useUrlChoice('dekada');
  const index = requested && DECAN_IDS.includes(requested) ? Number(requested) - 1 : today;
  const { group, mark } = useDiagramMarks(DECAN_IDS, String(index + 1), choose);
  const {
    values: [top],
  } = useGlide([index * 10 + 5], { ms: 600, circular: true });

  const drag = useRef<{ angle: number; index: number; moved: boolean } | null>(null);
  const pointerAngle = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - box.left - box.width / 2;
    const dy = e.clientY - box.top - box.height / 2;
    return (Math.atan2(dx, -dy) * 180) / Math.PI;
  };
  function turn(e: PointerEvent<SVGSVGElement>) {
    if (!drag.current) return;
    const turned = norm360(pointerAngle(e) - drag.current.angle + 180) - 180;
    if (!drag.current.moved && Math.abs(turned) < 6) return;
    if (!drag.current.moved) e.currentTarget.setPointerCapture(e.pointerId);
    drag.current.moved = true;
    const next = norm360((drag.current.index - Math.round(turned / 10)) * 10) / 10;
    if (next !== index) choose(String(next + 1));
  }

  const point = (longitude: number, radius: number) => {
    const angle = ((longitude - top) * Math.PI) / 180;
    return { x: CENTER + radius * Math.sin(angle), y: CENTER - radius * Math.cos(angle) };
  };
  const sector = (from: number, to: number, outer: number, inner: number) => {
    const [a, b] = [point(from, outer), point(to, outer)];
    const [c, d] = [point(to, inner), point(from, inner)];
    return `M${a.x} ${a.y}A${outer} ${outer} 0 0 1 ${b.x} ${b.y}L${c.x} ${c.y}A${inner} ${inner} 0 0 0 ${d.x} ${d.y}Z`;
  };
  const nameArc = (sign: number) => {
    const isLower = point(sign * 30 + 15, 1).y > CENTER;
    const radius = isLower ? 237 : 227;
    const from = point(sign * 30 + (isLower ? 30 : 0), radius);
    const to = point(sign * 30 + (isLower ? 0 : 30), radius);
    return `M${from.x} ${from.y}A${radius} ${radius} 0 0 ${isLower ? 0 : 1} ${to.x} ${to.y}`;
  };

  const { sign, part, ruler, card } = getDecan(index * 10 + 5);
  const signCard = getSignCard(sign);
  const dates = useMemo(() => getDecanDates(index, now.getFullYear()), [index, now]);
  const back = {
    from: `/astrologia?dzial=kolo&dekada=${index + 1}`,
    fromLabel: 'Wróć do koła roku',
  };
  const todayDot = point(todayLongitude, 260);
  const todayLabel = point(todayLongitude, 286);

  return (
    <section className="container diagram" aria-label="Koło roku">
      <div className="diagram-figure decan-wheel">
        <svg
          {...group}
          viewBox="-46 -46 612 612"
          aria-label="Koło trzydziestu sześciu dekad zodiaku"
          onPointerDown={(e) => {
            drag.current = { angle: pointerAngle(e), index, moved: false };
          }}
          onPointerMove={turn}
          onPointerUp={() => {
            // Kliknięcie przychodzi zaraz po puszczeniu i ma jeszcze wiedzieć o przeciąganiu.
            setTimeout(() => {
              drag.current = null;
            });
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onClickCapture={(e) => {
            if (drag.current?.moved) e.stopPropagation();
          }}
        >
          {SIGN_NAMES.map((item, i) => (
            <g key={item.id}>
              <path
                d={sector(i * 30, i * 30 + 30, R.outer, R.sign)}
                className={i === sign ? 'decan-sign is-lit' : 'decan-sign'}
              />
              <path id={`${id}-${i}`} d={nameArc(i)} fill="none" />
              <text className="decan-sign-name">
                <textPath href={`#${id}-${i}`} startOffset="50%" textAnchor="middle">
                  {item.name}
                </textPath>
              </text>
            </g>
          ))}
          {DECAN_IDS.map((decanId, i) => {
            const decan = getDecan(i * 10 + 5);
            const label = point(i * 10 + 5, (R.decan + R.inner) / 2);
            return (
              <g
                key={decanId}
                {...mark(
                  decanId,
                  `${ORDINALS[decan.part - 1]} dekada, ${SIGN_NAMES[decan.sign].name}, ${decan.card.name}`
                )}
              >
                <path d={sector(i * 10, i * 10 + 10, R.decan, R.inner)} className="decan-cell" />
                <text x={label.x} y={label.y} className="decan-number">
                  {decan.card.number}
                </text>
              </g>
            );
          })}
          <circle cx={todayDot.x} cy={todayDot.y} r={4} className="decan-today" />
          <text x={todayLabel.x} y={todayLabel.y} className="decan-today-name">
            dziś
          </text>
        </svg>
        <CardLink
          to={`/karta/${card.slug}`}
          state={{ fromSearch: back.from, fromLabel: back.fromLabel }}
          className="decan-card"
          aria-label={`Otwórz opis karty ${card.name}`}
        >
          <img src={card.image} alt="" className="card-img" />
        </CardLink>
      </div>

      <div className="diagram-side">
        <div className="diagram-controls">
          <div className="diagram-control">
            <label htmlFor="decan-day">Wybierz dzień</label>
            <input
              id="decan-day"
              type="date"
              className="field"
              value={day}
              onChange={(e) => {
                setDay(e.target.value);
                const date = new Date(`${e.target.value}T12:00:00`);
                if (!Number.isNaN(date.getTime())) choose(String(decanOn(date) + 1));
              }}
            />
          </div>
          <button
            type="button"
            className="text-btn"
            onClick={() => {
              setDay(isoDay(now));
              choose(String(today + 1));
            }}
          >
            Wróć do dzisiaj
          </button>
          {ownIndex !== null && (
            <button type="button" className="text-btn" onClick={() => choose(String(ownIndex + 1))}>
              Pokaż moją dekadę
            </button>
          )}
        </div>
        <DiagramPanel choice={String(index)}>
          <p className="note">
            {ORDINALS[part - 1]} dekada, od {DAY.format(dates.start)} do {DAY.format(dates.end)}
          </p>
          <h2 className="section-title">{card.name}</h2>
          {ownIndex === index && <p className="own-note">To dekada twoich urodzin</p>}
          <p className="note">
            Słońce {SIGN_NAMES[sign].inSign}, dekadą rządzi {PLANET_NAMES[ruler].name}
          </p>
          <p>{card.esotericCorrespondences.astrology.explanation}</p>
          <h3>Znak i jego Arkanum</h3>
          <DiagramCards cards={[card, signCard]} {...back} />
          <Link to={`/astrologia/znak/${SIGN_NAMES[sign].id}`} className="text-link">
            Poznaj znak: {SIGN_NAMES[sign].name}
          </Link>
          <p className="note">
            Granice dekad przesuwają się co roku o kilka godzin, więc na przełomie policz je w
            horoskopie. Wybrana data nie jest zapisywana.
          </p>
          <Link to="/astrologia?dzial=tarot" className="text-link">
            Zobacz wszystkie dekady w tabeli
          </Link>
        </DiagramPanel>
      </div>
    </section>
  );
}
