import { useMemo, useState } from 'react';
import { PLANET_IDS, PLANET_NAMES } from '../../data/astrology/basics';
import { HOUSE_LORE } from '../../data/astrology/houseLore';
import { BOOKS, PASSAGES } from '../../data/daily';
import { norm360, type Horoscope } from '../../utils/astrology';
import { getPassage, type Passage } from '../../utils/personalSky';
import { HouseLink, NoHouses, Source } from './shared';

const DAY = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'short', year: 'numeric' });
const MONTH = new Intl.DateTimeFormat('pl-PL', { month: 'short', year: 'numeric' });
const SLOW = ['uran', 'neptun', 'pluton'];

/** Odcinek drogi przez dom, który planeta ma już za sobą. */
function progressOf({ from, to }: Passage, now: number): number {
  if (!from || !to) return 0;
  return (now - from.getTime()) / (to.getTime() - from.getTime());
}

/** Gdzie są teraz wszystkie planety i jak długo tam zostaną. */
export function HousePassages({ horoscope }: { horoscope: Horoscope }) {
  const { cusps } = horoscope;
  const [now] = useState(() => new Date());
  const passages = useMemo(
    () =>
      cusps
        ? PLANET_IDS.filter((id) => id !== 'ksiezyc')
            .map((id) => getPassage(id, now, cusps))
            .reverse()
        : [],
    [cusps, now]
  );
  if (!cusps) {
    return (
      <div className="container birth-section">
        <NoHouses />
      </div>
    );
  }

  const widths = cusps.map((cusp, i) => norm360(cusps[(i + 1) % 12] - cusp));
  const widest = widths.indexOf(Math.max(...widths)) + 1;
  const narrowest = widths.indexOf(Math.min(...widths)) + 1;
  const isEven = Math.max(...widths) - Math.min(...widths) < 1;

  return (
    <section className="container birth-section" aria-labelledby="passages">
      <h2 id="passages" className="section-title">
        Przez które domy idą teraz planety
      </h2>
      <p>
        Im wolniejsza planeta, tym dłuższy i ważniejszy okres. Dom mówi, której części życia dotyczy.
      </p>
      <dl className="definitions passages">
        {passages.map((passage) => {
          const format = SLOW.includes(passage.id) ? MONTH : DAY;
          return (
            <div key={passage.id}>
              <dt>
                {PLANET_NAMES[passage.id].name}
                <span className="note">
                  {passage.from && format.format(passage.from)} – {passage.to && format.format(passage.to)}
                </span>
              </dt>
              <dd>
                <p>
                  {PASSAGES[passage.id]} {HOUSE_LORE[passage.house - 1].arena}.{' '}
                  <HouseLink house={passage.house} />
                </p>
                <span className="passage-line" aria-hidden="true">
                  <span style={{ width: `${Math.round(progressOf(passage, now.getTime()) * 100)}%` }} />
                </span>
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="note">
        Linia pokazuje, ile drogi przez dom planeta ma za sobą. Gdy się cofa, może jeszcze wrócić do
        poprzedniego domu.
      </p>
      {!isEven && (
        <div className="two-columns">
          <div>
            <h3 className="serif-title">Twój najszerszy dom</h3>
            <p>
              {HOUSE_LORE[widest - 1].theme}: te sprawy zajmują cię na długo, bo planety idą przez
              ten dom najwolniej. <HouseLink house={widest} />
            </p>
          </div>
          <div>
            <h3 className="serif-title">Twój najwęższy dom</h3>
            <p>
              {HOUSE_LORE[narrowest - 1].theme}: tu wszystko dzieje się krócej, a czasem gęściej.{' '}
              <HouseLink house={narrowest} />
            </p>
          </div>
        </div>
      )}
      <Source>{BOOKS.houses}</Source>
    </section>
  );
}
