import { Link } from 'react-router-dom';
import { BOOKS, NUMBER_DAYS } from '../../data/daily';
import { getJourneyStation } from '../../data/journey';
import { ARCANA_FAMILIES, getNumberEntry } from '../../data/numerology';
import {
  formatReduction,
  getArcanumByNumber,
  getBirthNumbers,
  reduceToDigit,
  type BirthDate,
} from '../../utils/numerology';

const BACK = { fromSearch: '/horoskopy?rodzaj=dwoje', fromLabel: 'Wróć do porównania' };

/** Wspólna karta i liczba relacji z dwóch dat urodzenia. */
export function PairNumbers({ mine, other }: { mine: BirthDate; other: BirthDate }) {
  const [a, b] = [getBirthNumbers(mine).root, getBirthNumbers(other).root];
  const sum = a + b;
  const steps = reduceToDigit(sum);
  const root = steps[steps.length - 1];
  const card = getArcanumByNumber(sum);
  const station = getJourneyStation(card.slug)!;
  const family = ARCANA_FAMILIES.find((item) => item.root === a)!;

  return (
    <>
      <section className="container birth-section" aria-labelledby="pair-card">
        <h2 id="pair-card" className="section-title">
          Wasza wspólna karta
        </h2>
        <p className="note">
          {a} + {b} = {sum}
          {steps.length > 1 && `, ${formatReduction(steps)}`}
        </p>
        <ul className="birth-cards">
          <li>
            <Link to={`/karta/${card.slug}`} state={BACK} className="symbol-card-link">
              <img src={card.image} alt="" width={300} height={500} className="card-img" />
              <span className="sr-only">Zobacz kartę {card.name}</span>
            </Link>
            <div className="text-block">
              <h3 className="serif-title">
                {card.name}, {card.romanNumeral}
              </h3>
              <p>{station.lesson}</p>
              <p>
                <strong>Pytanie dla was.</strong> {station.question}
              </p>
              <p className="note">Na podstawie: {BOOKS.misterium}</p>
            </div>
          </li>
          <li className="is-text">
            <div className="text-block">
              <p className="note">Liczba relacji {root}</p>
              <h3 className="serif-title">{getNumberEntry(root)!.theme}</h3>
              <p>Wspólne tematy: {NUMBER_DAYS[root].keywords}.</p>
              <p className="note">Na podstawie: {BOOKS.intuitive}</p>
            </div>
          </li>
        </ul>
      </section>
      <section className="wash-strip" aria-label="Dwie drogi życia">
        <div className="container two-columns">
          <PathColumn title={`Twoja droga: ${a}`} root={a} />
          <PathColumn title={`Droga drugiej osoby: ${b}`} root={b} isOther />
        </div>
      </section>
      <div className="container birth-section">
        {a === b && (
          <p>
            Macie tę samą liczbę, a więc jedno zadanie i dwa sposoby jego wykonania. Pytanie tej
            rodziny kart: {family.question}
          </p>
        )}
        <p className="note">
          Dodawanie liczb dwóch osób to umowny zwyczaj. Wynik jest tematem do rozmowy, a nie oceną
          związku.
        </p>
      </div>
    </>
  );
}

function PathColumn({ title, root, isOther }: { title: string; root: number; isOther?: boolean }) {
  const life = getNumberEntry(root)!.life!;
  return (
    <div>
      <h2>{title}</h2>
      <p>{isOther ? life.replace(/^Uczysz/, 'Uczy').replace(', czego chcesz', ' o potrzebach') : life}</p>
      <Link
        to={`/numerologia/${root}`}
        state={{ backTo: '/horoskopy?rodzaj=dwoje', backLabel: 'Wróć do porównania' }}
        className="text-link"
      >
        Poznaj tę liczbę
      </Link>
    </div>
  );
}
