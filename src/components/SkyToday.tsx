import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ASPECT_INFO } from '../data/astrology/articles';
import { PLANET_NAMES, ROMAN, SIGN_NAMES, retrogradeLabel, type PlanetId } from '../data/astrology/basics';
import { getPlanetEntry } from '../data/astrology/planets';
import { formatPosition, getDecan, houseOf } from '../utils/astrology';
import { useProfile } from '../utils/profile';
import { getSky } from '../utils/sky';
import { useDay } from '../utils/today';

const URL = '/astrologia?dzial=niebo';
const DATE = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
const DATE_TIME = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export function SkyToday() {
  const [date, setDate] = useDay();
  const sky = useMemo(() => getSky(date), [date]);
  const decan = getDecan(sky.positions[0].longitude);
  const cusps = useProfile()?.horoscope.cusps;
  const retrograde = sky.positions.filter((p) => p.retrograde);

  function shift(days: number) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    setDate(next);
  }

  return (
    <>
      <section className="container birth-section" aria-labelledby="sky-date">
        <div className="birth-year-head">
          <h2 id="sky-date" className="section-title" aria-live="polite">
            {DATE.format(date)}
          </h2>
          <div className="birth-year-nav">
            <button type="button" className="text-btn" onClick={() => shift(-1)}>
              Poprzedni dzień
            </button>
            <button type="button" className="text-btn" onClick={() => setDate(new Date())}>
              Teraz
            </button>
            <button type="button" className="text-btn" onClick={() => shift(1)}>
              Następny dzień
            </button>
          </div>
        </div>
        <ul className="birth-cards">
          <li>
            <Link
              to={`/karta/${decan.card.slug}`}
              state={{ fromSearch: URL, fromLabel: 'Wróć do nieba' }}
              className="symbol-card-link"
            >
              <img src={decan.card.image} alt="" width={300} height={500} className="card-img" />
              <span className="sr-only">Zobacz kartę {decan.card.name}</span>
            </Link>
            <div className="text-block">
              <p className="note">Karta tej dekady</p>
              <h3 className="serif-title">{decan.card.name}</h3>
              <p>
                Słońce przechodzi przez {decan.part}. dekadę znaku {SIGN_NAMES[decan.sign].name}. Ta
                karta towarzyszy każdemu przez około dziesięć dni i dobrze nadaje się na temat
                notatek.
              </p>
            </div>
          </li>
          <li className="is-text">
            <div className="text-block">
              <p className="note">Faza Księżyca, oświetlone {sky.illumination}%</p>
              <h3 className="serif-title">{sky.phase.name}</h3>
              <p>{sky.phase.text}</p>
              <p className="note">
                Księżyc {SIGN_NAMES[sky.positions[1].sign].inSign}, Słońce{' '}
                {SIGN_NAMES[sky.positions[0].sign].inSign}
              </p>
              <Link to="/astrologia?dzial=ksiezyc" className="text-link">
                Więcej o Księżycu
              </Link>
            </div>
          </li>
        </ul>
      </section>

      <section className="wash-strip" aria-label="Położenia i wydarzenia">
        <div className="container two-columns">
          <div>
            <h2>Położenia planet</h2>
            <table className="flat-table">
              <caption className="sr-only">Położenia planet {DATE.format(date)}</caption>
              <tbody>
                {sky.positions.map((planet) => (
                  <tr key={planet.id}>
                    <th scope="row">
                      <Link
                        to={`/astrologia/planeta/${planet.id}`}
                        state={{ backTo: URL, backLabel: 'Wróć do nieba' }}
                        className="text-link"
                      >
                        {PLANET_NAMES[planet.id].name}
                      </Link>
                    </th>
                    <td>
                      {formatPosition(planet.longitude)}
                      {planet.retrograde && (
                        <span className="definition-sub">{retrogradeLabel(planet.id)}</span>
                      )}
                      {cusps && (
                        <span className="own-note">
                          U ciebie: dom {ROMAN[houseOf(planet.longitude, cusps) - 1]}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2>Najbliższe wydarzenia</h2>
            <table className="flat-table">
              <caption className="sr-only">Najbliższe wydarzenia na niebie</caption>
              <tbody>
                {sky.events.map((event) => (
                  <tr key={event.label}>
                    <th scope="row">{event.label}</th>
                    <td>{DATE_TIME.format(event.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="note">
              Godziny według zegara tego urządzenia. Nie każde zaćmienie widać z Polski.
            </p>
          </div>
        </div>
      </section>

      <section className="container birth-section" aria-labelledby="sky-aspects">
        <h2 id="sky-aspects" className="section-title">
          O czym rozmawiają planety
        </h2>
        {sky.aspects.length === 0 ? (
          <p>Tego dnia planety nie tworzą dokładnych aspektów.</p>
        ) : (
          <dl className="definitions">
            {sky.aspects.map(({ a, b, type }) => {
              const [first, second] = [getPlanetEntry(a)!, getPlanetEntry(b)!];
              return (
                <div key={`${a}-${b}`}>
                  <dt>
                    {PLANET_NAMES[a as PlanetId].name} i {PLANET_NAMES[b as PlanetId].name}
                    <span className="note">{ASPECT_INFO[type].name.toLowerCase()}</span>
                  </dt>
                  <dd>
                    {first.domain[0].toUpperCase() + first.domain.slice(1)} oraz {second.domain}{' '}
                    {ASPECT_INFO[type].reading}
                  </dd>
                </div>
              );
            })}
          </dl>
        )}
        {retrograde.length > 0 && (
          <>
            <h2 className="section-title sky-subtitle">Ruch wsteczny</h2>
            <dl className="definitions">
              {retrograde.map((planet) => (
                <div key={planet.id}>
                  <dt>{PLANET_NAMES[planet.id].name}</dt>
                  <dd>{getPlanetEntry(planet.id)!.retrograde}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </section>
    </>
  );
}
