import { useMemo } from 'react';
import { PLANET_NAMES } from '../../data/astrology/basics';
import { HOUSE_LORE } from '../../data/astrology/houseLore';
import { BOOKS } from '../../data/daily';
import { formatPosition, type Horoscope } from '../../utils/astrology';
import { getHemispheres, getPersonalPoints, getSettledPlanets, type PersonalPoint } from '../../utils/personalSky';
import { HouseLink, NoHouses, Source } from './shared';

const POINTS: Record<PersonalPoint['id'], { name: string; role: string; reading: string }> = {
  vertex: {
    name: 'Vertex',
    role: 'spotkania, które coś zmieniają',
    reading: 'Znaczące spotkania i zwroty przychodzą do ciebie',
  },
  antyvertex: {
    name: 'Antyvertex',
    role: 'twój własny ruch',
    reading: 'Naprzeciwko leżą twoje prywatne pragnienia. To, co robisz w pojedynkę, uruchamia te spotkania',
  },
  szczescie: {
    name: 'Punkt Szczęścia',
    role: 'to, co przychodzi lekko',
    reading: 'Bez wielkiego wysiłku dostajesz najwięcej',
  },
  wezel: {
    name: 'Węzeł północny',
    role: 'kierunek rozwoju',
    reading: 'Tego, co jeszcze przed tobą, uczysz się',
  },
  lilith: {
    name: 'Czarny Księżyc',
    role: 'potrzeba, o której trudno mówić',
    reading: 'Najtrudniej nazwać to, czego potrzebujesz',
  },
};

const ENOUGH = 7;

/** Vertex, Punkt Szczęścia, węzeł i półkule horoskopu. */
export function PersonalPoints({ horoscope }: { horoscope: Horoscope }) {
  const points = useMemo(() => getPersonalPoints(horoscope), [horoscope]);
  if (!horoscope.angles) {
    return (
      <div className="container birth-section">
        <NoHouses />
      </div>
    );
  }
  const { above, below, east, west } = getHemispheres(horoscope);
  const settled = getSettledPlanets(horoscope);

  return (
    <>
      <section className="container birth-section" aria-labelledby="points">
        <h2 id="points" className="section-title">
          Wrażliwe punkty
        </h2>
        <p>To miejsca wyliczone, a nie planety. Czytaj je na końcu, jako dopowiedzenie.</p>
        <dl className="definitions">
          {points.map((point) => (
            <div key={point.id}>
              <dt>
                {POINTS[point.id].name}
                <span className="note">{POINTS[point.id].role}</span>
              </dt>
              <dd>
                <p>
                  {POINTS[point.id].reading}
                  {point.id === 'antyvertex' ? '. Ich teren: ' : ' '}
                  {point.id === 'antyvertex'
                    ? HOUSE_LORE[point.house - 1].theme.toLowerCase()
                    : HOUSE_LORE[point.house - 1].arena}
                  .
                </p>
                <p className="note">
                  {formatPosition(point.longitude)}. <HouseLink house={point.house} />
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wash-strip" aria-labelledby="hemispheres">
        <div className="container three-columns">
          <div>
            <h2 id="hemispheres">Nad horyzontem i pod nim</h2>
            <Balance first={['Nad', above]} second={['Pod', below]} />
            <p>
              {below >= ENOUGH
                ? 'Większość planet jest w strefie nocy. Najwięcej dzieje się u ciebie w domu, w bliskości i w twórczości.'
                : above >= ENOUGH
                  ? 'Większość planet jest w strefie dnia. Twoje sprawy chętnie wychodzą na zewnątrz, do ludzi i pracy.'
                  : 'Życie prywatne i publiczne ważą podobnie. Warto dbać o przejście między nimi.'}
            </p>
          </div>
          <div>
            <h2>Wschód i zachód</h2>
            <Balance first={['Wschód', east]} second={['Zachód', west]} />
            <p>
              {east >= ENOUGH
                ? 'Przewaga po stronie ascendentu: zwykle to ty zaczynasz i ty nadajesz kierunek.'
                : west >= ENOUGH
                  ? 'Przewaga po stronie descendentu: wiele ważnych spraw przychodzi do ciebie przez innych.'
                  : 'Własna inicjatywa i odpowiedź na innych równoważą się.'}
            </p>
          </div>
          <div>
            <h2>Planety na swoim miejscu</h2>
            <p>
              {settled.length > 0
                ? `${settled.map((p) => PLANET_NAMES[p.id].name).join(', ')}. Tu planeta działa swobodniej.`
                : 'Żadna planeta nie stoi po swojej stronie, więc każda uczy się działać w obcych warunkach.'}
            </p>
            <p className="note">
              Słońce, Jowisz i Saturn wolą być nad horyzontem, a Księżyc, Wenus i Mars pod nim.
            </p>
          </div>
        </div>
      </section>
      <div className="container birth-section">
        <p className="note">
          Punkt Szczęścia liczy się z ascendentu, Słońca i Księżyca, inaczej dla urodzeń w dzień i w
          nocy.
        </p>
        <Source>{BOOKS.houses}</Source>
      </div>
    </>
  );
}

type Side = [label: string, count: number];

function Balance({ first, second }: { first: Side; second: Side }) {
  return (
    <div className="side-balance">
      <p>
        <span>
          {first[0]}: {first[1]}
        </span>
        <span>
          {second[0]}: {second[1]}
        </span>
      </p>
      <span className="passage-line" aria-hidden="true">
        <span style={{ width: `${(first[1] / (first[1] + second[1])) * 100}%` }} />
      </span>
    </div>
  );
}
