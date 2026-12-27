import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ASPECT_INFO } from '../../data/astrology/articles';
import { SIGN_NAMES } from '../../data/astrology/basics';
import { MOON_CHAPTERS, MOON_PHASES, MOON_SIGN_DAYS, MOON_SOURCE } from '../../data/astrology/moon';
import { getSignCard, signOf } from '../../utils/astrology';
import { moonRows } from '../../utils/moonRows';
import { getMoonDay, getMoonEvents, getPhaseIndex, QUARTER_NAMES } from '../../utils/sky';
import { capitalize } from '../../utils/text';
import { DayNav } from '../DayNav';
import { KnowledgeArticle } from '../KnowledgeArticle';
import { MonthGrid } from '../MonthGrid';
import { PersonalSection } from '../personal/PersonalSection';
import { MoonDisc } from './MoonDisc';
import { useDay } from '../../utils/today';

const URL = '/astrologia?dzial=ksiezyc';
const MONTH = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric' });
const DAY_HOUR = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
});

export function MoonPage() {
  const [date, setDate] = useDay();
  const [viewed, setViewed] = useState<number | null>(null);
  const moon = useMemo(() => getMoonDay(date), [date]);
  const events = useMemo(() => getMoonEvents(date), [date]);
  const phase = MOON_PHASES[moon.phase];
  const card = getSignCard(moon.sign);
  const shown = viewed ?? moon.phase;

  function pick(next: Date) {
    setDate(next);
    setViewed(null);
  }
  function shiftMonth(step: number) {
    // Dzień 31 nie istnieje w każdym miesiącu.
    const last = new Date(date.getFullYear(), date.getMonth() + step + 1, 0).getDate();
    pick(new Date(date.getFullYear(), date.getMonth() + step, Math.min(date.getDate(), last), 12));
  }

  return (
    <>
      <section className="container birth-section" aria-labelledby="moon-date">
        <DayNav id="moon-date" date={date} onChange={pick} />
        <div className="moon-today">
          <MoonDisc angle={moon.angle} />
          <div className="day-lead">
            <h3 className="serif-title">{phase.name}</h3>
            <p className="lead">{phase.text}</p>
            <p>{phase.reading}</p>
            <p className="note">
              Oświetlone {moon.illumination}%, światła {moon.angle < 180 ? 'przybywa' : 'ubywa'}
            </p>
          </div>
        </div>
      </section>

      <section className="wash-strip" aria-label="Nastrój i praktyka dnia">
        <div className="container two-columns">
          <div>
            <h2>Księżyc {SIGN_NAMES[moon.sign].inSign}</h2>
            <p>{MOON_SIGN_DAYS[moon.sign]}</p>
            <p className="note">Przejdzie do następnego znaku: {DAY_HOUR.format(moon.leaves)}.</p>
            <Link
              to={`/karta/${card.slug}`}
              state={{ fromSearch: URL, fromLabel: 'Wróć do Księżyca' }}
              className="text-link"
            >
              Karta tego znaku: {card.name}
            </Link>
          </div>
          <div>
            <h2>Z kartami w ręku</h2>
            <p>{phase.practice}</p>
          </div>
        </div>
      </section>

      <PersonalSection
        id="moon"
        title="Księżyc i ty"
        rows={(profile) => moonRows(profile, date)}
        invitation="Zapisz datę urodzenia, a zobaczysz tu swoją fazę i swój znak Księżyca."
      />

      <section className="container birth-section" aria-labelledby="moon-month">
        <div className="birth-year-head">
          <h2 id="moon-month" className="section-title">
            {capitalize(MONTH.format(date))}
          </h2>
          <div className="birth-year-nav">
            <button type="button" className="text-btn" onClick={() => shiftMonth(-1)}>
              Poprzedni miesiąc
            </button>
            <button type="button" className="text-btn" onClick={() => shiftMonth(1)}>
              Następny miesiąc
            </button>
          </div>
        </div>
        <div className="moon-month">
          <MoonCalendar date={date} onPick={pick} />
          <div>
            <h3>Najbliższe fazy</h3>
            <table className="flat-table">
              <caption className="sr-only">Najbliższe dokładne fazy Księżyca</caption>
              <tbody>
                {events.map((event) => (
                  <tr key={event.quarter}>
                    <th scope="row">{QUARTER_NAMES[event.quarter]}</th>
                    <td>
                      {DAY_HOUR.format(event.date)}
                      <span className="definition-sub">
                        {SIGN_NAMES[signOf(event.longitude)].inSign}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="wash-strip" aria-labelledby="moon-phases">
        <div className="container">
          <h2 id="moon-phases" className="section-title">
            Osiem faz
          </h2>
          <div className="moon-phases" role="group" aria-labelledby="moon-phases">
            {MOON_PHASES.map((item, i) => (
              <button
                key={item.name}
                type="button"
                className={i === shown ? 'moon-phase is-picked' : 'moon-phase'}
                aria-pressed={i === shown}
                onClick={() => setViewed(i)}
              >
                <MoonDisc angle={i * 45} />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
          <div className="two-columns moon-phase-text" aria-live="polite">
            <div>
              <h3 className="serif-title">{MOON_PHASES[shown].name}</h3>
              {MOON_PHASES[shown].aspect && (
                <p className="note">
                  Słońce i Księżyc: {ASPECT_INFO[MOON_PHASES[shown].aspect].name.toLowerCase()}
                </p>
              )}
              <p>{MOON_PHASES[shown].reading}</p>
            </div>
            <dl className="definitions is-stacked">
              <div>
                <dt>Z kartami</dt>
                <dd>{MOON_PHASES[shown].practice}</dd>
              </div>
              <div>
                <dt>Urodzenie w tej fazie</dt>
                <dd>{MOON_PHASES[shown].birth}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="container knowledge">
        {MOON_CHAPTERS.map((section) => (
          <KnowledgeArticle key={section.id} section={section} />
        ))}
        <p className="note">
          Na podstawie: {MOON_SOURCE}. Opisy ośmiu faz to własne opracowanie, wyprowadzone z aspektów Słońca i Księżyca.
        </p>
      </div>
    </>
  );
}

function MoonCalendar({ date, onPick }: { date: Date; onPick: (date: Date) => void }) {
  const [year, month] = [date.getFullYear(), date.getMonth()];
  const days = useMemo(
    () =>
      Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, i) => {
        const day = new Date(year, month, i + 1, 12);
        return { angle: getMoonDay(day).angle, phase: getPhaseIndex(day) };
      }),
    [year, month]
  );
  return (
    <MonthGrid
      date={date}
      onPick={onPick}
      cell={(day) => {
        const { angle, phase } = days[day.getDate() - 1];
        return { label: MOON_PHASES[phase].name, content: <MoonDisc angle={angle} /> };
      }}
    />
  );
}
