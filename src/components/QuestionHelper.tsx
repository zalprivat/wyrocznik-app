import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSpreadById } from '../data/spreads';
import { checkQuestion } from '../utils/questionCheck';
import { addReading, emptyTable, loadDraft, saveDraft } from '../utils/readings';
import { IconField } from './IconField';

const SPREAD = getSpreadById('trzy-karty')!;

const EXAMPLES = [
  'Co mogę zmienić, aby praca dawała mi więcej satysfakcji?',
  'Czego uczy mnie ta trudna rozmowa?',
  'Jak mogę zadbać o tę przyjaźń?',
  'Co odciąga mnie od tego, co ważne?',
  'Jakiej mojej siły nie zauważam?',
];

/** Sprawdza brzmienie pytania na bieżąco i zabiera je do rozkładu. */
export function QuestionHelper() {
  const [question, setQuestion] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  // Karty z poprzedniego pytania trafiają do zapisanych odczytów, żeby nie zginęły.
  const [isBusy] = useState(() => Object.keys(loadDraft(SPREAD).placed).length > 0);
  const [failed, setFailed] = useState(false);
  const advice = checkQuestion(question);

  function begin(starter: string) {
    setQuestion(`${starter} `);
    inputRef.current?.focus();
  }

  function ask() {
    const draft = loadDraft(SPREAD);
    if (isBusy && !addReading(SPREAD.id, draft)) {
      setFailed(true);
      return;
    }
    const { deck, withReversed, faceDown, variant } = draft;
    saveDraft(SPREAD.id, {
      ...emptyTable(),
      deck,
      withReversed,
      faceDown,
      variant,
      intention: question.trim(),
    });
    navigate(`/rozklady?rozklad=${SPREAD.id}`);
  }

  return (
    <div className="question-helper">
      <div className="question-field">
        <label htmlFor="question-input">Twoje pytanie</label>
        <IconField kind="write">
          <input
            ref={inputRef}
            id="question-input"
            type="text"
            className="field"
            placeholder="Na przykład: czy zmienić pracę?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
        </IconField>
      </div>
      <div className="text-block" aria-live="polite">
        <h3 className="serif-title">{advice ? advice.title : 'Pytania, które otwierają'}</h3>
        <p>
          {advice
            ? advice.text
            : 'Wpisz własne albo zacznij od jednego z przykładów i dopasuj je do siebie.'}
        </p>
      </div>
      {(!advice || advice.starters.length > 0) && (
        <ul className="sample-questions" aria-label={advice ? 'Lepsze początki' : 'Przykłady'}>
          {(advice?.starters ?? EXAMPLES).map((item) => (
            <li key={item}>
              <button
                type="button"
                className="text-btn"
                onClick={() => (advice ? begin(item) : setQuestion(item))}
              >
                {advice ? `${item}…` : item}
              </button>
            </li>
          ))}
        </ul>
      )}
      {advice?.canAsk && (
        <div className="stack">
          <button type="button" className="btn" onClick={ask}>
            Połóż trzy karty na to pytanie
          </button>
          {isBusy && (
            <p className="note" role="status">
              {failed
                ? 'Nie udało się zapisać kart z poprzedniego pytania. Pamięć przeglądarki jest pełna lub wyłączona.'
                : 'Karty, które leżą teraz w rozkładzie Trzy karty, zapiszą się w odczytach.'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
