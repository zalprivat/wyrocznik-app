import { useMemo, useState } from 'react';
import { PRACTICE_QUESTIONS } from '../../data/learning';
import { getSpreadById } from '../../data/spreads';
import { drawCards } from '../../utils/deck';
import { pickOne } from '../../utils/deviceMemory';
import { analyzeSpread, evaluateElementalDignity } from '../../utils/spreadAnalysis';
import { compareCards } from '../../utils/spreadInsights';
import { IconField } from '../IconField';

const SPREAD = getSpreadById('trzy-karty')!;
const SLOTS = [...SPREAD.slots].sort((a, b) => a.position - b.position).slice(0, 3);

function newTask() {
  const cards = drawCards(3, 'cala', new Set(), true);
  return {
    question: pickOne(PRACTICE_QUESTIONS),
    placed: Object.fromEntries(SLOTS.map((slot, i) => [slot.position, cards[i]])),
  };
}

/** Pięć kroków odczytu z własną notatką i podpowiedzią na żądanie. */
export function PracticeReading() {
  const [task, setTask] = useState(newTask);
  const [step, setStep] = useState(0);
  const [thoughts, setThoughts] = useState<string[]>([]);
  const [shown, setShown] = useState(false);
  const analysis = useMemo(() => analyzeSpread(SPREAD, task.placed), [task]);
  const [first, second, third] = analysis.slotAnalyses;

  const steps = [
    {
      title: 'Pierwsze wrażenie',
      ask: 'Co widać, zanim zaczniesz czytać? Zwróć uwagę na barwy, nastrój i kierunek spojrzeń.',
      hint: [analysis.arcanaNarrative, analysis.elementNarrative],
    },
    ...[first, second, third].map((item) => ({
      title: `${item.slot.label}: ${item.card.name}`,
      ask: `Odpowiedz tą kartą na pytanie miejsca: ${item.slot.question}`,
      hint: [`Słowa kluczowe: ${item.activeKeywords.slice(0, 4).join(', ')}.`, item.focusReading],
    })),
    {
      title: 'Jedno zdanie',
      ask: 'Połącz trzy karty w zdanie z „ponieważ” i „dlatego”, a potem odpowiedz na pytanie.',
      hint: [
        `${first.card.name} i ${second.card.name}: ${evaluateElementalDignity(first.card, second.card).explanation}`,
        ...compareCards(second, third)
          .slice(0, 1)
          .map((row) => `${second.card.name} i ${third.card.name}: ${row.text}`),
        analysis.closingMessage,
      ],
    },
  ];
  const current = steps[step];
  const isLast = step === steps.length - 1;

  function go(to: number) {
    setStep(to);
    setShown(false);
  }

  return (
    <div className="tool">
      <h3 className="serif-title">„{task.question}”</h3>
      <ul className="practice-cards">
        {analysis.slotAnalyses.map((item, i) => (
          <li key={item.slot.position} className={step === 0 || isLast || step === i + 1 ? undefined : 'is-other'}>
            <img
              src={item.card.image}
              alt={`${item.card.name}${item.isReversed ? ', karta odwrócona' : ''}`}
              className={`card-img${item.isReversed ? ' is-reversed' : ''}`}
            />
            <p className="note">{item.slot.label}</p>
          </li>
        ))}
      </ul>
      <div className="question-field">
        <label htmlFor="practice-thought">
          Krok {step + 1} z {steps.length}. {current.title}
        </label>
        <p>{current.ask}</p>
        <IconField kind="write">
          <textarea
            id="practice-thought"
            className="field"
            rows={3}
            placeholder="Twoja myśl, choćby jedno słowo"
            value={thoughts[step] ?? ''}
            onChange={(e) => {
              const next = [...thoughts];
              next[step] = e.target.value;
              setThoughts(next);
            }}
          />
        </IconField>
      </div>
      <div className="text-block" aria-live="polite">
        {shown && current.hint.map((text) => <p key={text}>{text}</p>)}
      </div>
      <div className="tool-row">
        {!shown && (
          <button type="button" className="btn" onClick={() => setShown(true)}>
            Pokaż podpowiedź
          </button>
        )}
        {!isLast && (
          <button type="button" className={shown ? 'btn' : 'text-btn'} onClick={() => go(step + 1)}>
            Następny krok
          </button>
        )}
        {step > 0 && (
          <button type="button" className="text-btn" onClick={() => go(step - 1)}>
            Poprzedni krok
          </button>
        )}
        <button
          type="button"
          className="text-btn"
          onClick={() => {
            setTask(newTask());
            setThoughts([]);
            go(0);
          }}
        >
          Nowe karty
        </button>
      </div>
      <p className="note">Te notatki nie są zapisywane.</p>
    </div>
  );
}
