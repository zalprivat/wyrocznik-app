import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAiChat } from '../ai/chat';
import { numbersContext } from '../ai/contexts';
import { NUMBERS_SUMMARY } from '../ai/summaries';
import { getJourneyStation } from '../data/journey';
import { getNumberEntry } from '../data/numerology';
import type { TarotCard } from '../types/tarot';
import {
  formatReduction,
  getBirthNumbers,
  getYearNumbers,
  type BirthDate,
} from '../utils/numerology';
import { useToday } from '../utils/today';
import { AiPanel } from './AiPanel';
import { AiSummary } from './AiSummary';

/** Karty osobowości, duszy i roku z daty urodzenia. */
export function BirthNumbers({ date }: { date: BirthDate }) {
  const today = useToday();
  const [picked, setYear] = useState<number | null>(null);
  const year = picked ?? today.getFullYear();
  const numbers = getBirthNumbers(date);
  const yearNumbers = getYearNumbers(date, year);
  const entry = getNumberEntry(numbers.root)!;
  const master = numbers.steps.find((n) => n === 11 || n === 22);
  const context = numbersContext(numbers, year, yearNumbers);
  const ai = useAiChat({ context });
  const summary = useAiChat({ context, thread: 'podsumowanie' });
  const isSingle = numbers.personality.id === numbers.soul.id;

  return (
    <>
      <AiSummary
        ai={summary}
        question={NUMBERS_SUMMARY}
        title="Twoje liczby w skrócie"
        invitation="Karty osobowości, duszy i roku połączone w jedną krótką opowieść."
        sends="Do AI trafiają obliczone liczby i karty, bez daty urodzenia."
        backUrl="/horoskopy?rodzaj=liczby"
        onFollowUp={() => ai.continueFrom(summary.turns)}
        conversation={
          <AiPanel
            ai={ai}
            questions={[
              {
                label: 'Połącz moje karty',
                prompt:
                  'Pokaż, jak karta osobowości, karta duszy i liczba drogi życia łączą się w jedną opowieść: co się wspiera, a co ściera. Podaj przykład z codzienności.',
              },
              {
                label: `Co wnosi rok ${year}?`,
                prompt: `Odczytaj kartę i liczbę roku ${year} na tle kart urodzenia. Powiedz, na co zwrócić uwagę i co można w tym roku ćwiczyć.`,
              },
            ]}
            placeholder="Na przykład: jak te karty widać w mojej pracy?"
            sends="Do AI trafiają obliczone liczby i karty, bez daty urodzenia."
            backUrl="/horoskopy?rodzaj=liczby"
          />
        }
      />
      <section className="container birth-section" aria-labelledby="birth-cards">
        <h2 id="birth-cards" className="section-title">
          Twoje karty
        </h2>
        <p className="note" data-private>
          {date.day} + {date.month} + {date.year} = {numbers.steps[0]},{' '}
          {formatReduction(numbers.steps)}
        </p>
        <ul className="birth-cards">
          {isSingle ? (
            <BirthCard
              card={numbers.personality}
              label="Karta osobowości i duszy"
              role="Obie role pełni jedna karta. To, co widać na zewnątrz, i to, czego szukasz w głębi, mówi tym samym językiem."
            />
          ) : (
            <>
              <BirthCard
                card={numbers.personality}
                label="Karta osobowości"
                role="Pokazuje, jak działasz w świecie i czego uczysz się przez codzienne doświadczenia."
              />
              {numbers.bridge && (
                <BirthCard
                  card={numbers.bridge}
                  label="Karta przejścia"
                  role="Pojawia się tylko w tej rodzinie. Łączy to, co na zewnątrz, z tym, co w głębi."
                />
              )}
              <BirthCard
                card={numbers.soul}
                label="Karta duszy"
                role="Pokazuje, co jest stałym celem i źródłem sił, także wtedy, gdy zmieniają się okoliczności."
              />
            </>
          )}
        </ul>
      </section>

      <section className="wash-strip" aria-labelledby="birth-life">
        <div className="container two-columns">
          <div>
            <h2 id="birth-life">Droga życia: {numbers.root}</h2>
            <p>{entry.life}</p>
            {master && (
              <p>
                W obliczeniu pojawia się liczba mistrzowska {master}. Czytaj oba poziomy: {master}{' '}
                jako duży zamiar, a {numbers.root} jako codzienny sposób jego realizacji.
              </p>
            )}
            <Link
              to={`/numerologia/${numbers.root}`}
              state={{ backTo: '/horoskopy?rodzaj=liczby', backLabel: 'Wróć do swoich liczb' }}
              className="text-link"
            >
              Poznaj tę liczbę
            </Link>
          </div>
          <div>
            <h2>Jak to czytać</h2>
            <p>
              Karty nie opisują, jaka osoba z ciebie jest, tylko pod jakim obrazem możesz przyjrzeć
              się sobie. Jeżeli sumujesz inaczej, na przykład wszystkie cyfry daty po kolei, liczba
              końcowa będzie ta sama, a karta osobowości może się różnić.
            </p>
          </div>
        </div>
      </section>

      <section className="container birth-section" aria-labelledby="birth-year-title">
        <div className="birth-year-head">
          <h2 id="birth-year-title" className="section-title">
            Rok {year}
          </h2>
          <div className="birth-year-nav">
            <button type="button" className="text-btn" onClick={() => setYear(year - 1)}>
              Poprzedni rok
            </button>
            <button type="button" className="text-btn" onClick={() => setYear(year + 1)}>
              Następny rok
            </button>
          </div>
        </div>
        <p className="note" data-private>
          {date.day} + {date.month} + {year} = {yearNumbers.steps[0]},{' '}
          {formatReduction(yearNumbers.steps)}
        </p>
        <ul className="birth-cards">
          <BirthCard
            card={yearNumbers.card}
            label={`Karta roku, rok osobisty ${yearNumbers.root}`}
            role={getNumberEntry(yearNumbers.root)!.year!}
          />
        </ul>
        <p className="note">
          Jedni liczą rok osobisty od 1 stycznia, inni od urodzin. Możesz sprawdzić oba sposoby na
          minionym roku i wybrać ten, który lepiej oddaje twój rytm.
        </p>
      </section>
    </>
  );
}

function BirthCard({ card, label, role }: { card: TarotCard; label: string; role: string }) {
  const station = getJourneyStation(card.slug)!;
  return (
    <li>
      <Link
        to={`/karta/${card.slug}`}
        state={{ fromSearch: '/horoskopy?rodzaj=liczby', fromLabel: 'Wróć do swoich liczb' }}
        className="symbol-card-link"
      >
        <img src={card.image} alt="" width={300} height={500} className="card-img" />
        <span className="sr-only">Zobacz kartę {card.name}</span>
      </Link>
      <div className="text-block">
        <p className="note">{label}</p>
        <h3 className="serif-title">
          {card.name}, {card.romanNumeral}
        </h3>
        <p>{role}</p>
        <p>
          <strong>Lekcja.</strong> {station.lesson}
        </p>
        <p>
          <strong>Pytanie.</strong> {station.question}
        </p>
      </div>
    </li>
  );
}
