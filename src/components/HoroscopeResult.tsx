import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAiChat } from '../ai/chat';
import { horoscopeContext } from '../ai/contexts';
import { HOROSCOPE_SUMMARY } from '../ai/summaries';
import { ASPECT_INFO } from '../data/astrology/articles';
import {
  ELEMENTS,
  MODALITIES,
  PLANET_NAMES,
  ROMAN,
  SIGN_NAMES,
  retrogradeLabel,
  type PlanetId,
} from '../data/astrology/basics';
import { AXIS_BY_MIDHEAVEN } from '../data/astrology/houseLore';
import { HOUSES } from '../data/astrology/houses';
import { getPlanetEntry } from '../data/astrology/planets';
import { PLANETS_IN_SIGNS } from '../data/astrology/planetsInSigns';
import type { TarotCard } from '../types/tarot';
import {
  formatPosition,
  getDecan,
  getPositions,
  getSignCard,
  getTransits,
  signOf,
  type AstroPoint,
  type Horoscope,
  type HouseSystem,
} from '../utils/astrology';
import { getAccents, getRuledHouses } from '../utils/chartReading';
import { AiPanel } from './AiPanel';
import { AiSummary } from './AiSummary';
import { Tabs } from './Tabs';

const CARD_STATE = { fromSearch: '/astrologia', fromLabel: 'Wróć do horoskopu' };
const BACK_STATE = { backTo: '/astrologia', backLabel: 'Wróć do horoskopu' };

const RESULT_TABS = [
  { id: 'planety' as const, label: 'Planety' },
  { id: 'ai' as const, label: 'Rozmowa z AI' },
  { id: 'domy' as const, label: 'Domy i władcy' },
  { id: 'aspekty' as const, label: 'Aspekty' },
  { id: 'tranzyty' as const, label: 'Tranzyty na dziś' },
];
type ResultTab = (typeof RESULT_TABS)[number]['id'];

const POINT_NAMES: Record<string, { name: string; domain: string }> = {
  ascendent: { name: 'Ascendent', domain: 'sposób bycia' },
  'medium-coeli': { name: 'Medium Coeli', domain: 'kierunek w życiu' },
};
const pointInfo = (id: AstroPoint['id']) =>
  POINT_NAMES[id] ?? {
    name: PLANET_NAMES[id as PlanetId].name,
    domain: getPlanetEntry(id)!.domain,
  };

const formatOrb = (orb: number): string => `${orb.toFixed(1).replace('.', ',')}°`;

interface HoroscopeResultProps {
  horoscope: Horoscope;
  uncertain: Array<{ id: string; signs: [number, number] }>;
  requestedSystem: HouseSystem;
}

export function HoroscopeResult({ horoscope, uncertain, requestedSystem }: HoroscopeResultProps) {
  const [tab, setTab] = useState<ResultTab>('planety');
  const { planets, angles, cusps, northNode, elements, modalities, houseSystem } = horoscope;
  const [sun, moon] = planets;
  const decan = getDecan(sun.longitude);
  const accents = useMemo(() => getAccents(horoscope), [horoscope]);
  const context = useMemo(
    () => horoscopeContext(horoscope, uncertain.map(({ id }) => id)),
    [horoscope, uncertain]
  );
  const ai = useAiChat({ context });
  const summary = useAiChat({ context, thread: 'podsumowanie' });
  const tabs = RESULT_TABS.filter(
    (item) => (cusps || item.id !== 'domy') && (ai.status !== 'unavailable' || item.id !== 'ai')
  );
  const activeTab = tabs.some((item) => item.id === tab) ? tab : 'planety';
  const isUncertain = (id: string) => uncertain.some((item) => item.id === id);

  return (
    <>
      <AiSummary
        ai={summary}
        question={HOROSCOPE_SUMMARY}
        title="Horoskop w skrócie"
        invitation="Główny temat, to, co wspiera, najważniejsze napięcie i jedna podpowiedź na dziś."
        sends="Do AI trafiają położenia planet, z których da się odtworzyć datę urodzenia. Miejscowość nie jest wysyłana."
        backUrl="/astrologia"
        onFollowUp={() => {
          ai.continueFrom(summary.turns);
          setTab('ai');
          requestAnimationFrame(() =>
            document.getElementById('horoskop-panel')?.scrollIntoView({ block: 'start' })
          );
        }}
      />
      <section className="container birth-section" aria-labelledby="horoscope-core">
        <h2 id="horoscope-core" className="section-title">
          Punkty wyjścia
        </h2>
        {!angles && (
          <p className="note">
            Bez godziny nie da się wyznaczyć ascendentu ani domów. Położenia podano dla południa.
          </p>
        )}
        {uncertain.map(({ id, signs }) => (
          <p key={id} className="note">
            {PLANET_NAMES[id as PlanetId].name} tego dnia zmienia znak: najpierw{' '}
            {SIGN_NAMES[signs[0]].name}, później {SIGN_NAMES[signs[1]].name}. Przeczytaj oba opisy
            albo ustal godzinę.
          </p>
        ))}
        <ul className="birth-cards">
          <CoreCard
            card={getSignCard(sun.sign)}
            label="Słońce, czyli kim się stajesz"
            title={`Słońce ${SIGN_NAMES[sun.sign].inSign}`}
            sign={sun.sign}
          >
            {PLANETS_IN_SIGNS.slonce[sun.sign]}
          </CoreCard>
          <CoreCard
            card={getSignCard(moon.sign)}
            label="Księżyc, czyli czego potrzebujesz"
            title={
              isUncertain('ksiezyc')
                ? `Księżyc prawdopodobnie ${SIGN_NAMES[moon.sign].inSign}`
                : `Księżyc ${SIGN_NAMES[moon.sign].inSign}`
            }
            sign={moon.sign}
          >
            {PLANETS_IN_SIGNS.ksiezyc[moon.sign]}
          </CoreCard>
          {angles && (
            <CoreCard
              card={getSignCard(signOf(angles.ascendant))}
              label="Ascendent, czyli jak wchodzisz w świat"
              title={`Ascendent ${SIGN_NAMES[signOf(angles.ascendant)].inSign}`}
              sign={signOf(angles.ascendant)}
            >
              {PLANETS_IN_SIGNS.ascendent[signOf(angles.ascendant)]}
            </CoreCard>
          )}
          <CoreCard
            card={decan.card}
            label="Karta dekady Słońca"
            title={decan.card.name}
          >
            {`Słońce stoi w ${['pierwszej', 'drugiej', 'trzeciej'][decan.part - 1]} dekadzie znaku ${SIGN_NAMES[decan.sign].name}, którą włada ${PLANET_NAMES[decan.ruler].name}. Karta pokazuje, w jakiej codziennej sytuacji ćwiczysz swoją główną lekcję.`}
          </CoreCard>
        </ul>
      </section>

      <section className="wash-strip" aria-labelledby="horoscope-chart">
        <div className="container">
          <h2 id="horoscope-chart" className="section-title">
            Położenia planet
          </h2>
          <div className="wheel-layout">
            <div>
              <table className="flat-table">
                <caption className="sr-only">Położenia planet i punktów</caption>
                <thead>
                  <tr>
                    {['Punkt', 'Położenie', ...(cusps ? ['Dom'] : [])].map((head) => (
                      <th key={head} scope="col" className="meta-label">
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {planets.map((planet) => (
                    <tr key={planet.id}>
                      <th scope="row">{PLANET_NAMES[planet.id].name}</th>
                      <td>
                        {angles
                          ? formatPosition(planet.longitude)
                          : `około ${Math.floor(planet.longitude % 30)}° ${SIGN_NAMES[planet.sign].name}`}
                        {planet.retrograde && (
                          <span className="definition-sub">{retrogradeLabel(planet.id)}</span>
                        )}
                      </td>
                      {planet.house && <td>{ROMAN[planet.house - 1]}</td>}
                    </tr>
                  ))}
                  {angles && (
                    <>
                      <tr>
                        <th scope="row">Ascendent</th>
                        <td>{formatPosition(angles.ascendant)}</td>
                        <td>I</td>
                      </tr>
                      <tr>
                        <th scope="row">Medium Coeli</th>
                        <td>{formatPosition(angles.midheaven)}</td>
                        <td>
                          {houseSystem === 'placidus' && 'X'}
                        </td>
                      </tr>
                    </>
                  )}
                  <tr>
                    <th scope="row">Węzeł północny</th>
                    <td>{formatPosition(northNode)}</td>
                    {cusps && <td />}
                  </tr>
                </tbody>
              </table>
              {requestedSystem !== houseSystem && cusps && (
                <p className="note">
                  Tak daleko na północy lub południu system Placidusa nie działa, dlatego użyto
                  całych znaków.
                </p>
              )}
            </div>
            <div>
              <dl className="metadata is-four balance">
                {ELEMENTS.map((element) => (
                  <div key={element} className={topKey(elements) === element ? 'is-dominant' : undefined}>
                    <dt>{element}</dt>
                    <dd>{elements[element] ?? 0}</dd>
                  </div>
                ))}
              </dl>
              <dl className="metadata balance">
                {MODALITIES.map((modality) => (
                  <div
                    key={modality}
                    className={topKey(modalities) === modality ? 'is-dominant' : undefined}
                  >
                    <dt>Znak {modality}</dt>
                    <dd>{modalities[modality] ?? 0}</dd>
                  </div>
                ))}
              </dl>
              <p className="note balance-note">
                Liczba planet w znakach każdego żywiołu i każdej jakości. Mała liczba nie jest brakiem,
                tylko wskazuje, czego uczysz się bardziej świadomie.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container birth-section" aria-label="Interpretacja">
        <Tabs items={tabs} value={activeTab} onChange={setTab} label="Interpretacja" idPrefix="horoskop" />
        <div id="horoskop-panel" role="tabpanel" aria-labelledby={`horoskop-tab-${activeTab}`} className="tab-panel">
          {activeTab === 'planety' && <PlanetReadings planets={planets} />}
          {activeTab === 'ai' && (
            <AiPanel
              ai={ai}
              questions={[
                {
                  label: 'Odczytaj mój horoskop',
                  prompt:
                    'Odczytaj ten horoskop jako całość. Zacznij od dwóch lub trzech zdań o głównym temacie. Potem w częściach z nagłówkami opisz: Słońce, Księżyc i Ascendent razem, najsilniejsze napięcie, najsilniejsze wsparcie. Łącz znaki, domy i aspekty, zamiast omawiać planety po kolei. Zakończ jednym praktycznym wnioskiem.',
                },
                {
                  label: 'Zbadaj powiązania planet',
                  prompt:
                    'Wybierz trzy najważniejsze powiązania w tym horoskopie: aspekty, skupiska, osie, brakujące żywioły. Wyjaśnij każde na przykładzie z codzienności i pokaż, jak wpływają na siebie nawzajem.',
                },
                {
                  label: 'Które karty tarota mi odpowiadają?',
                  prompt:
                    'Połącz ten horoskop z tarotem: karty znaków Słońca, Księżyca i Ascendentu oraz karta dekady. Powiedz, jaką opowieść tworzą razem i jak z nimi pracować.',
                },
              ]}
              placeholder="Na przykład: jak rozumieć mojego Saturna?"
              sends="Do AI trafiają położenia planet, z których da się odtworzyć datę urodzenia. Miejscowość nie jest wysyłana."
              backUrl="/astrologia"
            />
          )}
          {activeTab === 'domy' && (
            <div className="stack">
              {accents.length > 0 && (
                <div>
                  <h2 className="serif-title">Akcenty</h2>
                  <dl className="definitions">
                    {accents.map((accent) => (
                      <div key={accent.term}>
                        <dt>{accent.term}</dt>
                        <dd>{accent.text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {angles && (
                <div>
                  <h2 className="serif-title">Od korzeni do celu</h2>
                  <p>{AXIS_BY_MIDHEAVEN[signOf(angles.midheaven)]}</p>
                  <p className="note">
                    Dół nieba: {formatPosition(angles.midheaven + 180)}. Medium Coeli:{' '}
                    {formatPosition(angles.midheaven)}.
                  </p>
                </div>
              )}
              <RuledHouses horoscope={horoscope} />
            </div>
          )}
          {activeTab === 'aspekty' && <AspectReadings horoscope={horoscope} />}
          {activeTab === 'tranzyty' && <TransitReadings horoscope={horoscope} />}
        </div>
      </section>
    </>
  );
}

/** Klucz z jedyną najwyższą wartością; przy remisie nic się nie wyróżnia. */
function topKey(counts: Record<string, number>): string | null {
  const [first, second] = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return first[1] === second?.[1] ? null : first[0];
}

interface CoreCardProps {
  card: TarotCard;
  label: string;
  title: string;
  sign?: number;
  children: string;
}

function CoreCard({ card, label, title, sign, children }: CoreCardProps) {
  return (
    <li>
      <Link to={`/karta/${card.slug}`} state={CARD_STATE} className="symbol-card-link">
        <img src={card.image} alt="" width={300} height={500} className="card-img" />
        <span className="sr-only">Zobacz kartę {card.name}</span>
      </Link>
      <div className="text-block">
        <p className="note">{label}</p>
        <h3 className="serif-title">{title}</h3>
        <p>{children}</p>
        {sign !== undefined && (
          <p>
            <Link
              to={`/astrologia/znak/${SIGN_NAMES[sign].id}`}
              state={BACK_STATE}
              className="text-link"
            >
              {SIGN_NAMES[sign].name} i karta {card.name}
            </Link>
          </p>
        )}
      </div>
    </li>
  );
}

function PlanetReadings({ planets }: { planets: Horoscope['planets'] }) {
  return (
    <dl className="definitions">
      {planets.map((planet) => {
        const personal = PLANETS_IN_SIGNS[planet.id as keyof typeof PLANETS_IN_SIGNS];
        const entry = getPlanetEntry(planet.id)!;
        return (
          <div key={planet.id}>
            <dt>
              {PLANET_NAMES[planet.id].name}
              <span className="note">{entry.domain}</span>
            </dt>
            <dd>
              <p>
                <strong>{capitalize(SIGN_NAMES[planet.sign].inSign)}.</strong>{' '}
                {personal?.[planet.sign] ??
                  (entry.group === 'pokoleniowa'
                    ? 'To położenie dzielisz z całym pokoleniem. Osobisty sens daje dopiero dom i aspekty.'
                    : 'To położenie dzielisz z rówieśnikami. Najwięcej mówi o nim dom i aspekty.')}
              </p>
              {planet.house && (
                <p>
                  <strong>W domu {ROMAN[planet.house - 1]}.</strong>{' '}
                  {HOUSES[planet.house - 1].planets[planet.id]}
                </p>
              )}
              {planet.retrograde && (
                <p>
                  <strong>{capitalize(retrogradeLabel(planet.id))}.</strong> {entry.retrograde}
                </p>
              )}
              <p>
                <Link to={`/astrologia/planeta/${planet.id}`} state={BACK_STATE} className="text-link">
                  Poznaj planetę {PLANET_NAMES[planet.id].name}
                </Link>
              </p>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function RuledHouses({ horoscope }: { horoscope: Horoscope }) {
  return (
    <div>
      <h2 className="serif-title">Władcy domów</h2>
      <p>
        Znak na początku domu mówi, jak podchodzisz do jego spraw, a planeta władająca tym znakiem,
        gdzie się one rozgrywają.{' '}
        <Link to="/astrologia?dzial=domy" className="text-link">
          Jak czytać władców
        </Link>
      </p>
      <dl className="definitions">
        {getRuledHouses(horoscope).map((item) => (
          <div key={item.house}>
            <dt>
              <Link to={`/astrologia/dom/${item.house}`} state={BACK_STATE} className="text-link">
                Dom {ROMAN[item.house - 1]}
              </Link>
              <span className="note">
                {SIGN_NAMES[item.sign].name},{' '}
                {item.guests.length > 0
                  ? item.guests.map((id) => PLANET_NAMES[id].name).join(', ')
                  : 'bez planet'}
              </span>
            </dt>
            <dd>
              {item.rulers.map((ruler, i) => (
                <p key={ruler.planet}>
                  <strong>
                    {i === 0 ? 'Włada' : 'Współcześnie też'} {PLANET_NAMES[ruler.planet].name}{' '}
                    {SIGN_NAMES[ruler.sign].inSign}, w domu {ROMAN[ruler.house - 1]}.
                  </strong>{' '}
                  {ruler.reading}
                  {ruler.dignity && ` ${PLANET_NAMES[ruler.planet].name} jest tu ${ruler.dignity}.`}
                </p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function AspectReadings({ horoscope }: { horoscope: Horoscope }) {
  if (horoscope.aspects.length === 0) return <p>W tym układzie nie ma dokładnych aspektów.</p>;
  return (
    <>
      {!horoscope.angles && (
        <p className="note panel-note">
          Bez godziny pominięto aspekty Księżyca, bo w ciągu doby przesuwa się on o kilkanaście stopni.
        </p>
      )}
      <dl className="definitions">
        {horoscope.aspects.map((aspect) => {
          const [a, b] = [pointInfo(aspect.a), pointInfo(aspect.b)];
          const info = ASPECT_INFO[aspect.type];
          return (
            <div key={`${aspect.a}-${aspect.b}`}>
              <dt>
                {a.name} i {b.name}
                <span className="note">
                  {info.name.toLowerCase()}, odchylenie {formatOrb(aspect.orb)}
                </span>
              </dt>
              <dd>
                {capitalize(a.domain)} oraz {b.domain} {info.reading}
              </dd>
            </div>
          );
        })}
      </dl>
    </>
  );
}

function TransitReadings({ horoscope }: { horoscope: Horoscope }) {
  const [now] = useState(() => getPositions(new Date()));
  const transits = useMemo(() => {
    const { planets, angles } = horoscope;
    const natal: AstroPoint[] = [
      ...planets.filter((p) => angles || p.id !== 'ksiezyc'),
      ...(angles
        ? [
            { id: 'ascendent' as const, longitude: angles.ascendant },
            { id: 'medium-coeli' as const, longitude: angles.midheaven },
          ]
        : []),
    ];
    return getTransits(now, natal);
  }, [horoscope, now]);

  return (
    <>
      <p className="panel-note">
        Tranzyt to spotkanie dzisiejszej planety z punktem twojego horoskopu. Pokazuje temat okresu,
        a nie wydarzenie. Pominięto szybkie planety, których wpływ mija po kilku dniach.
      </p>
      {transits.length === 0 ? (
        <p>Dziś żadna z wolniejszych planet nie tworzy dokładnego aspektu z twoim horoskopem.</p>
      ) : (
        <dl className="definitions">
          {transits.map((transit) => {
            const planet = getPlanetEntry(transit.a)!;
            const target = pointInfo(transit.b);
            return (
              <div key={`${transit.a}-${transit.b}`}>
                <dt>
                  {PLANET_NAMES[planet.id].name} i {target.name}
                  <span className="note">
                    {ASPECT_INFO[transit.type].name.toLowerCase()}, odchylenie {formatOrb(transit.orb)}
                  </span>
                </dt>
                <dd>
                  <p>
                    <strong>Temat: {target.domain}.</strong> {planet.transit}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </>
  );
}

const capitalize = (text: string): string => text[0].toUpperCase() + text.slice(1);
