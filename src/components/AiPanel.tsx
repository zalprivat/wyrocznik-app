import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { AiChat, AiQuestion } from '../ai/chat';
import {
  AI_MODELS,
  aiName,
  chooseModel,
  connectKey,
  currentModel,
  describeAiError,
  forgetKey,
  type AiModel,
} from '../ai/client';
import { ALL_CARDS } from '../data';
import { TAROT_SPREADS } from '../data/spreads';
import { IconField } from './IconField';

interface AiPanelProps {
  ai: AiChat;
  questions: AiQuestion[];
  placeholder: string;
  /** Co dokładnie jest wysyłane. */
  sends: string;
  onAddToNote?: (text: string) => void;
  /** Adres, pod który wraca się z karty otwartej z odpowiedzi. */
  backUrl?: string;
}

/** Gotowe pytania, rozmowa i pole na własne pytanie. */
export function AiPanel({ ai, questions, placeholder, sends, onAddToNote, backUrl }: AiPanelProps) {
  const inputId = useId();
  const [noted, setNoted] = useState<number | null>(null);
  const [editing, setEditing] = useState(false);
  const { status, turns, pending, error } = ai;
  const name = aiName(status);

  if (status === 'checking') return <p role="status">Sprawdzam połączenie z AI.</p>;
  if (status === 'unavailable') {
    return <p>AI nie działa w tym podglądzie. Otwórz stronę po zalogowaniu na konto Claude.</p>;
  }
  if (status === 'setup') return <AiSetup />;

  function submit(e: FormEvent) {
    e.preventDefault();
    const label = ai.draft.trim();
    if (!label || pending) return;
    ai.setDraft('');
    void ai.ask({ label });
  }

  const shown = pending && !ai.isOutdated ? [...turns, pending.question] : pending ? [pending.question] : turns;

  return (
    <div className="ai-panel">
      <ul className="ai-questions" aria-label="Gotowe pytania">
        {questions.map((question) => (
          <li key={question.label}>
            <button
              type="button"
              className="btn"
              disabled={pending !== null}
              onClick={() => void ai.ask(question)}
            >
              {question.label}
            </button>
          </li>
        ))}
      </ul>

      {ai.isOutdated && !pending && (
        <p className="note">
          Ta rozmowa dotyczy wcześniejszego układu lub pytania. Następne pytanie zacznie nową.
        </p>
      )}

      {shown.length > 0 && (
        <div className="ai-turns">
          {shown.map((turn, i) =>
            turn.role === 'user' ? (
              <h3 key={i} className="serif-title">
                {turn.text}
              </h3>
            ) : (
              <div key={i} className="ai-answer">
                <AiText text={turn.text} backUrl={backUrl} />
                {onAddToNote && (
                  <button
                    type="button"
                    className="text-btn"
                    onClick={() => {
                      onAddToNote(turn.text.replace(/^#+ /gm, '').replace(/(\*{1,2})(\S[^*\n]*)\1/g, '$2'));
                      setNoted(i);
                    }}
                  >
                    {noted === i ? 'Dopisano do notatki' : 'Dopisz do notatki'}
                  </button>
                )}
              </div>
            )
          )}
          {pending?.answer && (
            <div className="ai-answer">
              <AiText text={pending.answer} backUrl={backUrl} />
            </div>
          )}
        </div>
      )}

      <div role="status" className="ai-status">
        {pending && (
          <>
            <p className="note">{pending.answer ? `${name} pisze.` : `${name} czyta i układa odpowiedź.`}</p>
            <button type="button" className="text-btn" onClick={ai.stop}>
              Zatrzymaj
            </button>
          </>
        )}
        {!pending && ai.truncated && (
          <p className="note">Odpowiedź została ucięta, bo była za długa. Poproś o ciąg dalszy.</p>
        )}
        {error && (
          <>
            <p>{error.text}</p>
            <button type="button" className="text-btn" onClick={() => void ai.ask(error.question)}>
              Spróbuj ponownie
            </button>
          </>
        )}
      </div>

      <form className="ai-form" onSubmit={submit}>
        <label htmlFor={inputId}>{turns.length > 0 ? 'Dopytaj' : 'Zapytaj po swojemu'}</label>
        <IconField kind="write">
          <textarea
            id={inputId}
            className="field"
            rows={2}
            placeholder={placeholder}
            value={ai.draft}
            onChange={(e) => ai.setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
            }}
          />
        </IconField>
        <div className="ai-actions">
          <button type="submit" className="btn" disabled={pending !== null || !ai.draft.trim()}>
            Zapytaj
          </button>
          {turns.length > 0 && !pending && (
            <button type="button" className="text-btn" onClick={ai.clear}>
              Usuń rozmowę
            </button>
          )}
          {status === 'key' && (
            <button
              type="button"
              className="text-btn"
              aria-expanded={editing}
              onClick={() => setEditing(!editing)}
            >
              Ustawienia AI
            </button>
          )}
        </div>
      </form>

      {status === 'key' && editing && (
        <div className="ai-setup">
          <ModelChoice />
          <button type="button" className="text-btn" onClick={forgetKey}>
            Usuń klucz z tego urządzenia
          </button>
        </div>
      )}
      <p className="note">
        {sends} Odpowiedzi tworzy {name}, model AI firmy {name === 'Claude' ? 'Anthropic' : 'Google'}.
        Może się mylić, więc traktuj je jako punkt wyjścia do własnego odczytu.
      </p>
    </div>
  );
}

function ModelChoice() {
  const id = useId();
  const [model, setModel] = useState(currentModel);
  return (
    <div>
      <label htmlFor={id}>Model</label>
      <select
        id={id}
        className="field"
        value={model}
        onChange={(e) => {
          const next = e.target.value as AiModel;
          setModel(next);
          chooseModel(next);
        }}
      >
        {AI_MODELS.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function AiSetup() {
  const id = useId();
  const [key, setKey] = useState('');
  const [state, setState] = useState<{ busy: boolean; error: string }>({ busy: false, error: '' });

  async function submit(e: FormEvent) {
    e.preventDefault();
    setState({ busy: true, error: '' });
    try {
      await connectKey(key.trim());
    } catch (reason) {
      setState({ busy: false, error: describeAiError(reason) });
    }
  }

  return (
    <form className="ai-setup" onSubmit={submit}>
      <h3 className="serif-title">Połącz aplikację z Gemini</h3>
      <p>
        Do odczytów AI potrzebny jest własny klucz API Google. Utworzysz go za darmo na stronie{' '}
        <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" className="ai-link">
          aistudio.google.com
        </a>
        . Bezpłatny plan ma dzienne limity i nie obejmuje wszystkich modeli. Jeśli włączysz płatności,
        ustaw też limit wydatków.
      </p>
      <div>
        <label htmlFor={id}>Klucz API</label>
        <input
          id={id}
          type="password"
          className="field"
          autoComplete="off"
          spellCheck={false}
          placeholder="Wklej klucz"
          value={key}
          aria-describedby={`${id}-note`}
          onChange={(e) => setKey(e.target.value)}
        />
      </div>
      <ModelChoice />
      {state.error && <p role="alert">{state.error}</p>}
      <button type="submit" className="btn" disabled={state.busy || !key.trim()}>
        {state.busy ? 'Sprawdzam klucz' : 'Połącz'}
      </button>
      <p id={`${id}-note`} className="note">
        Klucz zostaje w pamięci tego urządzenia i jest wysyłany tylko do Google. Nie wpisuj go na
        cudzym komputerze. W bezpłatnym planie Google może używać treści rozmów do ulepszania swoich
        usług; zależy to od kraju. Bez AI reszta aplikacji działa tak samo.
      </p>
    </form>
  );
}

/* ---------- Tekst odpowiedzi ---------- */

const LINKS = new Map<string, string>([
  ...ALL_CARDS.map((card) => [card.name.toLowerCase(), `/karta/${card.slug}`] as const),
  ...TAROT_SPREADS.map((s) => [s.name.toLowerCase(), `/rozklady?rozklad=${s.id}`] as const),
]);

/** Pogrubienia i kursywa; pogrubiona nazwa karty lub rozkładu staje się odnośnikiem. */
function inline(text: string, backUrl?: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/).map((part, i) => {
    if (part.startsWith('**') && part.length > 4) {
      const label = part.slice(2, -2);
      const to = LINKS.get(label.replace(/\s*\((odwrócona|prosta)\)$/, '').toLowerCase());
      return to ? (
        <Link
          key={i}
          to={to}
          state={backUrl && { fromSearch: backUrl, fromLabel: 'Wróć do rozmowy' }}
          className="ai-link"
        >
          {label}
        </Link>
      ) : (
        <strong key={i}>{label}</strong>
      );
    }
    return part.length > 2 && /^\*[^*]+\*$/.test(part) ? <em key={i}>{part.slice(1, -1)}</em> : part;
  });
}

const BULLET = /^\s*[-*•]\s+/;
const NUMBER = /^\s*\d+[.)]\s+/;

/** Zamienia prosty zapis z odpowiedzi na elementy strony; HTML nigdy nie jest wstawiany. */
function AiText({ text, backUrl }: { text: string; backUrl?: string }) {
  const blocks: ReactNode[] = [];
  const rows = text.split('\n');
  for (let i = 0; i < rows.length; ) {
    const row = rows[i];
    const marker = BULLET.test(row) ? BULLET : NUMBER.test(row) ? NUMBER : null;
    if (marker) {
      const items: string[] = [];
      while (i < rows.length && marker.test(rows[i])) items.push(rows[i++].replace(marker, ''));
      const List = marker === BULLET ? 'ul' : 'ol';
      blocks.push(
        <List key={i} className={marker === BULLET ? 'ai-list' : 'numbered-list'}>
          {items.map((item, n) => (
            <li key={n}>{inline(item, backUrl)}</li>
          ))}
        </List>
      );
      continue;
    }
    const heading = /^#{1,6}\s+(.*)/.exec(row);
    if (heading) blocks.push(<h4 key={i}>{heading[1].replace(/\*\*/g, '')}</h4>);
    else if (row.trim() && !/^\s*-{3,}\s*$/.test(row)) blocks.push(<p key={i}>{inline(row, backUrl)}</p>);
    i += 1;
  }
  return <>{blocks}</>;
}
