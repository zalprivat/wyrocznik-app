import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getHoroscope } from '../utils/astrology';
import { calculateHoroscope, OTHER_PLACE } from '../utils/birthHoroscope';
import { myBirth } from '../utils/birthMemory';
import { AstroWheel } from './AstroWheel';
import { BirthForm } from './BirthForm';
import { HoroscopeResult } from './HoroscopeResult';
import { SavedBirth } from './SavedBirth';

/** Niebo z chwili wejścia na stronę, pokazywane przed wpisaniem danych. */
const todaySky = () => getHoroscope({ date: new Date(), place: null }, 'placidus');

export function HoroscopeCalculator() {
  const [today] = useState(todaySky);
  const form = myBirth.useCurrent();
  const { error, result } = useMemo(() => calculateHoroscope(form), [form]);
  const isOther = form.city === OTHER_PLACE;

  return (
    <>
      <section className="container birth-form horoscope-start" aria-labelledby="horoscope-form">
        <div>
          <h2 id="horoscope-form" className="section-title">
            Dane urodzenia
          </h2>
          <BirthForm values={form} invalid={Boolean(error)} describedBy="horoscope-note" onChange={myBirth.remember} />
          <p className="note" id="horoscope-note" role="status">
            {error ??
              (isOther
                ? 'Półkula południowa i zachodnia mają znak minus. Mniejszą miejscowość możesz też zastąpić najbliższym miastem z listy.'
                : 'Obliczenia odbywają się na tym urządzeniu. Do AI trafiają tylko położenia planet, gdy poprosisz o odczyt. Mniejszą miejscowość zastąp najbliższym miastem, różnica jest niewielka.')}
          </p>
          <SavedBirth store={myBirth} canSave={result !== null} />
        </div>
        <figure>
          <AstroWheel
            horoscope={result?.horoscope ?? today}
            label={
              result
                ? 'Koło horoskopu. Położenia planet podaje tabela poniżej.'
                : 'Koło z dzisiejszymi położeniami planet. Dokładne wartości podaje dział Niebo dziś.'
            }
          />
          <figcaption className="note">
            {result ? (
              'Twój horoskop. '
            ) : (
              <>
                <Link to="/astrologia?dzial=niebo" className="text-link">
                  Dzisiejsze niebo
                </Link>
                . Po wpisaniu danych planety przesuną się na miejsca z chwili urodzenia.{' '}
              </>
            )}
            Linia ciągła w środku to aspekt zgodny, przerywana to aspekt napięty.
          </figcaption>
        </figure>
      </section>
      {result && (
        <HoroscopeResult
          horoscope={result.horoscope}
          uncertain={result.uncertain}
          requestedSystem={form.houseSystem}
        />
      )}
    </>
  );
}
