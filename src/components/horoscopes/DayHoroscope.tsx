import { useMemo, useState } from 'react';
import { PLANET_NAMES, ROMAN, type PlanetId } from '../../data/astrology/basics';
import { ASPECT_INFO } from '../../data/astrology/articles';
import { HOUSE_LORE } from '../../data/astrology/houseLore';
import { ASPECT_DAY, BOOKS, MOON_IN_HOUSES, PASSAGES } from '../../data/daily';
import type { Horoscope } from '../../utils/astrology';
import { getDayAspects, getPassage } from '../../utils/personalSky';
import { formatOrb, pointInfo } from '../../utils/pointInfo';
import { capitalize } from '../../utils/text';
import { DayNav } from '../DayNav';
import { HouseLink, NoHouses, Source } from './shared';

const HOUR = new Intl.DateTimeFormat('pl-PL', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
});
const MAX_ASPECTS = 5;

/** Księżyc i szybkie planety jednego dnia na tle horoskopu urodzeniowego. */
export function DayHoroscope({ horoscope }: { horoscope: Horoscope }) {
  const [date, setDate] = useState(() => new Date());
  const { cusps } = horoscope;
  const aspects = useMemo(() => getDayAspects(date, horoscope).slice(0, MAX_ASPECTS), [date, horoscope]);
  const moon = useMemo(() => cusps && getPassage('ksiezyc', date, cusps), [date, cusps]);
  const fast = useMemo(
    () =>
      cusps
        ? (['slonce', 'merkury', 'wenus', 'mars'] as const).map((id) => getPassage(id, date, cusps))
        : [],
    [date, cusps]
  );

  return (
    <>
      <section className="container birth-section" aria-labelledby="day-date">
        <DayNav id="day-date" date={date} onChange={setDate} />
        {moon ? (
          <div className="day-lead">
            <h3 className="serif-title">{MOON_IN_HOUSES[moon.house - 1].title}</h3>
            <p className="lead">{MOON_IN_HOUSES[moon.house - 1].text}</p>
            <p className="note">
              Księżyc jest w twoim domu {ROMAN[moon.house - 1]}.
              {moon.to && ` Przejdzie dalej: ${HOUR.format(moon.to)}.`}
            </p>
          </div>
        ) : (
          <NoHouses />
        )}
      </section>

      <section className="wash-strip" aria-label="Szczegóły dnia">
        <div className={cusps ? 'container two-columns' : 'container'}>
          <div>
            <h2>Najsilniejsze tematy</h2>
            {aspects.length === 0 ? (
              <p>Szybkie planety nie dotykają dziś żadnego punktu twojego horoskopu. To spokojny dzień.</p>
            ) : (
              <dl className="definitions is-stacked">
                {aspects.map((aspect) => {
                  const [a, b] = [pointInfo(aspect.a), pointInfo(aspect.b)];
                  return (
                    <div key={`${aspect.a}-${aspect.b}`}>
                      <dt>
                        {capitalize(a.domain)}
                        {aspect.a !== aspect.b && `: ${b.domain}`}
                      </dt>
                      <dd>
                        {ASPECT_DAY[aspect.type]}
                        <p className="note">
                          {a.name} dziś, {b.name} w horoskopie: {ASPECT_INFO[aspect.type].name.toLowerCase()},
                          odchylenie {formatOrb(aspect.orb)}
                        </p>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            )}
          </div>
          {cusps && (
            <div>
              <h2>Tło ostatnich dni</h2>
              <dl className="definitions is-stacked">
                {fast.map((passage) => (
                  <div key={passage.id}>
                    <dt>{PLANET_NAMES[passage.id as PlanetId].name}</dt>
                    <dd>
                      {PASSAGES[passage.id]} {HOUSE_LORE[passage.house - 1].arena}.{' '}
                      <HouseLink house={passage.house} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </section>
      <div className="container birth-section">
        <Source>{BOOKS.houses}</Source>
      </div>
    </>
  );
}
