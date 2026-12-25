import { useMemo } from 'react';
import { ASPECT_INFO } from '../../data/astrology/articles';
import { PLANET_NAMES, ROMAN, type PlanetId } from '../../data/astrology/basics';
import { HOUSE_LORE } from '../../data/astrology/houseLore';
import { BOOKS } from '../../data/daily';
import type { Aspect, AstroPoint, Horoscope } from '../../utils/astrology';
import { calculateHoroscope } from '../../utils/birthHoroscope';
import { otherBirth } from '../../utils/birthMemory';
import { comparePair } from '../../utils/personalSky';
import { formatOrb, pointInfo } from '../../utils/pointInfo';
import { capitalize } from '../../utils/text';
import { BirthForm } from '../BirthForm';
import { SavedBirth } from '../SavedBirth';
import { Source } from './shared';

const MAX_ASPECTS = 8;

/** Co mówi aspekt między planetami partnerstwa obu osób. */
function readRulers(aspect: Aspect | null): string {
  if (!aspect) {
    return 'Nie łączy ich żaden aspekt. To jeszcze o niczym nie przesądza: spójrz na Wenus i na tematy poniżej.';
  }
  const { name, tone } = ASPECT_INFO[aspect.type];
  const reading =
    tone === 'napięty'
      ? 'Macie różne wyobrażenia o byciu razem. Warto mówić o nich wprost, zamiast się ich domyślać.'
      : tone === 'zgodny'
        ? 'Podobnie rozumiecie bycie razem. To dobra podstawa, choć nie jedyna.'
        : 'Szukacie w relacji tego samego, więc łatwo o bliskość i o zapatrzenie w jeden temat.';
  return `${name}. ${reading}`;
}

export function PairHoroscope({ horoscope }: { horoscope: Horoscope }) {
  const form = otherBirth.useCurrent();
  const { error, result } = useMemo(() => calculateHoroscope(form), [form]);
  return (
    <>
      <section className="container birth-section" aria-labelledby="other-person">
        <h2 id="other-person" className="section-title">
          Druga osoba
        </h2>
        <div className="other-form">
          <BirthForm
            prefix="other-"
            values={form}
            invalid={Boolean(error)}
            describedBy="other-note"
            onChange={otherBirth.remember}
          />
        </div>
        <p className="note" id="other-note" role="status">
          {error ?? 'Twoje dane pochodzą z ustawień lub z zakładki Horoskop. Obliczenia odbywają się na tym urządzeniu.'}
        </p>
        <SavedBirth store={otherBirth} canSave={result !== null} />
      </section>
      {result && <PairResult mine={horoscope} other={result.horoscope} />}
    </>
  );
}

function PairResult({ mine, other }: { mine: Horoscope; other: Horoscope }) {
  const pair = useMemo(() => comparePair(mine, other), [mine, other]);
  const aspects = pair.aspects.slice(0, MAX_ASPECTS);
  return (
    <>
      <section className="wash-strip" aria-labelledby="pair-partnership">
        <div className="container two-columns">
          <div>
            <h2 id="pair-partnership">Jak rozumiecie bycie razem</h2>
            {pair.rulers ? (
              <>
                <p>{readRulers(pair.rulerAspect)}</p>
                <p className="note">
                  Twoim związkom patronuje {PLANET_NAMES[pair.rulers.first.id].name}, związkom drugiej
                  osoby {PLANET_NAMES[pair.rulers.second.id].name}. To władcy znaków na descendentach.
                </p>
              </>
            ) : (
              <p>Do tego porównania potrzebna jest godzina urodzenia obu osób.</p>
            )}
          </div>
          <div>
            <h2>Punkt zwrotny</h2>
            <VertexReading mine={pair.atVertexOfFirst} other={pair.atVertexOfSecond} />
          </div>
        </div>
      </section>

      <section className="container birth-section" aria-labelledby="pair-aspects">
        <h2 id="pair-aspects" className="section-title">
          Co was łączy, a co ściera
        </h2>
        {aspects.length === 0 ? (
          <p>Wasze osobiste planety nie tworzą dokładnych aspektów. Każde z was działa po swojemu.</p>
        ) : (
          <dl className="definitions">
            {aspects.map((aspect) => {
              const [a, b] = [pointInfo(aspect.a), pointInfo(aspect.b)];
              const info = ASPECT_INFO[aspect.type];
              return (
                <div key={`${aspect.a}-${aspect.b}`}>
                  <dt>
                    {a.name} u ciebie, {b.name} u drugiej osoby
                    <span className="note">
                      {info.name.toLowerCase()}, odchylenie {formatOrb(aspect.orb)}
                    </span>
                  </dt>
                  <dd>
                    {capitalize(a.domain)} {aspect.a === aspect.b ? 'obu osób' : `oraz ${b.domain}`}{' '}
                    {info.reading}
                  </dd>
                </div>
              );
            })}
          </dl>
        )}
      </section>

      {(pair.guestsOfFirst.length > 0 || pair.guestsOfSecond.length > 0) && (
        <section className="container birth-section" aria-labelledby="pair-houses">
          <h2 id="pair-houses" className="section-title">
            Gdzie trafiacie w swoje życie
          </h2>
          <div className="two-columns">
            <Guests title="Druga osoba w twoich domach" guests={pair.guestsOfFirst} />
            <Guests title="Ty w domach drugiej osoby" guests={pair.guestsOfSecond} />
          </div>
        </section>
      )}
      <div className="container birth-section">
        <p className="note">
          Porównanie pokazuje tematy do rozmowy. Nie mówi, czy ktoś do kogoś pasuje, ani czy relacja
          przetrwa.
        </p>
        <Source>{BOOKS.houses}</Source>
      </div>
    </>
  );
}

const names = (points: AstroPoint[]) => points.map((point) => pointInfo(point.id).name).join(', ');

function VertexReading({ mine, other }: { mine: AstroPoint[]; other: AstroPoint[] }) {
  if (mine.length === 0 && other.length === 0) {
    return (
      <p>
        Żadna z ważnych planet nie stoi na Vertexie drugiej osoby. Znajomość rozwija się raczej
        krok po kroku niż przez jedno przełomowe spotkanie.
      </p>
    );
  }
  return (
    <>
      <p>Spotkanie może zmienić sposób, w jaki patrzycie na siebie i na swoje sprawy.</p>
      {mine.length > 0 && <p className="note">Na twoim Vertexie: {names(mine)} drugiej osoby.</p>}
      {other.length > 0 && <p className="note">Na Vertexie drugiej osoby: {names(other)} z twojego horoskopu.</p>}
    </>
  );
}

function Guests({ title, guests }: { title: string; guests: Array<{ id: PlanetId; house: number }> }) {
  if (guests.length === 0) return null;
  return (
    <div>
      <h3 className="serif-title">{title}</h3>
      <dl className="definitions is-stacked">
        {guests.map(({ id, house }) => (
          <div key={id}>
            <dt>
              {PLANET_NAMES[id].name}, dom {ROMAN[house - 1]}
            </dt>
            <dd>
              {id === 'slonce' && 'Uwaga i wola spotykają się'}
              {id === 'ksiezyc' && 'Uczucia i troska pojawiają się'}
              {id === 'wenus' && 'Sympatia i przyjemność rodzą się'} {HOUSE_LORE[house - 1].arena}.
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
