import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AstroWheel } from '../components/AstroWheel';
import { BirthNumbers } from '../components/BirthNumbers';
import { DayPicker } from '../components/DayPicker';
import { HoroscopeResult } from '../components/HoroscopeResult';
import { DayHoroscope } from '../components/horoscopes/DayHoroscope';
import { HousePassages } from '../components/horoscopes/HousePassages';
import { PairHoroscope } from '../components/horoscopes/PairHoroscope';
import { PersonalPoints } from '../components/horoscopes/PersonalPoints';
import { NumberRhythm } from '../components/numbers/NumberRhythm';
import { PairNumbers } from '../components/numbers/PairNumbers';
import { BirthEntry } from '../components/studio/BirthEntry';
import { NumbersSummary } from '../components/studio/NumbersSummary';
import { StudioOptions, type Person } from '../components/studio/StudioOptions';
import { NameNumbers } from '../components/tools/NameNumbers';
import { getHoroscope, getPositions, type HouseSystem } from '../utils/astrology';
import { calculateHoroscope } from '../utils/birthHoroscope';
import { parseBirthDate } from '../utils/birthDate';
import { myBirth, otherBirth, type BirthMemory } from '../utils/birthMemory';
import { useDeviceMemory } from '../utils/deviceMemory';
import { getProfile, useFirstName } from '../utils/profile';
import { KINDS, layersOf, NUMBER_VIEWS, parseStudio, studioUrl } from '../utils/studio';
import { useDay } from '../utils/today';

const DATE = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
const SKY_KINDS = ['dzien', 'okresy'];

/** Bez godziny lub miejsca nadal da się policzyć znaki planet. */
const horoscopeOf = (birth: BirthMemory, orb: number) =>
  calculateHoroscope(birth, orb).result ??
  calculateHoroscope({ ...birth, unknownTime: true }, orb).result;

/** Pracownia horoskopów: rodzaj po lewej, koło pośrodku, ustawienia po prawej, opis niżej. */
export function HoroscopesPage() {
  const [searchParams] = useSearchParams();
  const kind = KINDS.find(({ id }) => id === searchParams.get('rodzaj')) ?? KINDS[0];
  const view = NUMBER_VIEWS.find(({ id }) => id === searchParams.get('widok'))?.id ?? 'twoje';
  const [memory, setMemory] = useDeviceMemory('arkana_studio', parseStudio);
  const [chosen, setPerson] = useState<Person>('ja');
  const [date, setDate] = useDay();
  const firstName = useFirstName();

  const [mySaved, otherSaved] = [myBirth.useSaved(), otherBirth.useSaved()];
  const [myTyped, otherTyped] = [myBirth.useCurrent(), otherBirth.useCurrent()];
  const isMineSaved = getProfile(mySaved) !== null;
  const isOtherSaved = getProfile(otherSaved) !== null;
  const person: Person = isOtherSaved && kind.id !== 'dwoje' ? chosen : 'ja';
  const isPair = kind.id === 'dwoje';
  const birth = person === 'druga' ? otherSaved! : isMineSaved ? mySaved! : myTyped;
  const otherBorn = isOtherSaved ? otherSaved! : otherTyped;

  const layers = layersOf(memory, kind.id);
  const result = useMemo(() => horoscopeOf(birth, memory.orb), [birth, memory.orb]);
  const other = useMemo(() => (isPair ? horoscopeOf(otherBorn, memory.orb) : null), [isPair, otherBorn, memory.orb]);
  const sky = useMemo(() => getPositions(date), [date]);
  const todayWheel = useMemo(() => getHoroscope({ date, place: null }, 'placidus'), [date]);
  const born = parseBirthDate(birth);
  const otherDate = parseBirthDate(otherBorn);
  const url = studioUrl(kind.id, view);

  useEffect(() => {
    document.title = `${kind.label} — Horoskopy | Wyrocznik`;
  }, [kind.label]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem('arkana_last_search', url);
    } catch {
      // ignore storage errors
    }
  }, [url]);

  // Na wąskim ekranie wybrany rodzaj bywa poza kadrem paska.
  const kinds = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = kinds.current!;
    const link = nav.querySelector<HTMLElement>('[aria-current]');
    if (link) nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
  }, [kind.id]);

  const isSaved = isMineSaved || person === 'druga';
  const who = person === 'druga' ? 'Druga osoba' : firstName || 'Twoje dane';
  const outside = !layers.outside ? null : isPair ? (other?.horoscope.planets ?? null) : sky;

  function setHouseSystem(houseSystem: HouseSystem) {
    if (person === 'druga') otherBirth.save({ houseSystem });
    else myBirth.save({ houseSystem });
    if (isPair && isOtherSaved) otherBirth.save({ houseSystem });
  }

  return (
    <main className="page detail-page">
      <div className="container">
        <div className="page-head">
          <h1>Horoskopy</h1>
          <p className="lead" data-private>
            {isSaved && born
              ? `${who}, ${DATE.format(new Date(born.year, born.month - 1, born.day))}${
                  isPair && otherDate
                    ? ` i druga osoba, ${DATE.format(new Date(otherDate.year, otherDate.month - 1, otherDate.day))}`
                    : ''
                }`
              : 'Podaj datę, godzinę i miejsce urodzenia. Wystarczy raz, dane zostają na tym urządzeniu.'}
          </p>
        </div>

        <div className={isSaved ? 'studio' : 'studio is-entry'}>
          <nav ref={kinds} className="studio-kinds" aria-label="Rodzaje horoskopów">
            <ul>
              {KINDS.map(({ id, label }) => (
                <li key={id}>
                  <Link to={studioUrl(id)} replace aria-current={id === kind.id ? 'page' : undefined}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {!isSaved && <BirthEntry store={myBirth} title="Dane urodzenia" />}

          <div className="studio-main" key={kind.id === 'liczby' ? 'liczby' : 'kolo'}>
            {kind.id === 'liczby' ? (
              <NumbersSummary born={born} view={view} date={date} isMine={person === 'ja'} />
            ) : (
              <figure className="studio-wheel">
                <AstroWheel
                  horoscope={result?.horoscope ?? todayWheel}
                  layers={layers}
                  outside={result ? outside : null}
                  label={
                    result
                      ? 'Koło horoskopu. Położenia planet podaje tabela w dziale Kosmogram.'
                      : 'Koło z dzisiejszymi położeniami planet. Dokładne wartości podaje dział Niebo dziś.'
                  }
                />
                {!isPair && result && (outside || SKY_KINDS.includes(kind.id)) && (
                  <DayPicker date={date} onChange={setDate} />
                )}
                <figcaption className="note">
                  {isPair && !other
                    ? 'Druga osoba pojawi się na zewnątrz koła.'
                    : !result
                    ? 'To dzisiejsze niebo. Po wpisaniu danych planety przesuną się na miejsca z chwili urodzenia.'
                    : outside
                      ? isPair
                        ? `Wewnątrz ${firstName || 'ty'}, na zewnątrz druga osoba.`
                        : 'Wewnątrz horoskop urodzenia, na zewnątrz niebo wybranego dnia.'
                      : 'Linia ciągła to aspekt zgodny, przerywana to napięty.'}
                </figcaption>
              </figure>
            )}
          </div>

          {isSaved && (
            <StudioOptions
              kind={kind.id}
              firstName={firstName}
              person={person}
              hasOther={isOtherSaved}
              onPerson={setPerson}
              layers={layers}
              onLayer={(id, on) =>
                setMemory({
                  ...memory,
                  layers: { ...memory.layers, [kind.id]: { ...memory.layers[kind.id], [id]: on } },
                })
              }
              orb={memory.orb}
              onOrb={(orb) => setMemory({ ...memory, orb })}
              hasHouses={Boolean(result?.horoscope.cusps)}
              houseSystem={birth.houseSystem}
              onHouseSystem={setHouseSystem}
            />
          )}
        </div>
      </div>

      <div className="studio-reading" key={`${kind.id}-${view}-${person}`}>
        {kind.id === 'kosmogram' && result && (
          <HoroscopeResult
            horoscope={result.horoscope}
            uncertain={result.uncertain}
            requestedSystem={birth.houseSystem}
          />
        )}
        {kind.id === 'dzien' && result && <DayHoroscope horoscope={result.horoscope} date={date} />}
        {kind.id === 'okresy' && result && <HousePassages horoscope={result.horoscope} date={date} />}
        {kind.id === 'punkty' && result && <PersonalPoints horoscope={result.horoscope} />}
        {isPair && isMineSaved && !isOtherSaved && (
          <section className="container birth-section other-form">
            <BirthEntry store={otherBirth} title="Dane drugiej osoby" prefix="other-" />
          </section>
        )}
        {isPair && born && otherDate && <PairNumbers mine={born} other={otherDate} />}
        {isPair && result && other && <PairHoroscope mine={result.horoscope} other={other.horoscope} />}
        {kind.id === 'liczby' && view === 'twoje' && born && <BirthNumbers date={born} />}
        {kind.id === 'liczby' && view === 'rytm' && born && (
          <NumberRhythm birth={born} date={date} onDate={setDate} />
        )}
        {kind.id === 'liczby' && view === 'imie' && (
          <div className="container birth-section">
            <NameNumbers inStudio />
          </div>
        )}
      </div>
    </main>
  );
}
