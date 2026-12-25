import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { AiChat, AiQuestion } from '../ai/chat';
import {
  AI_MODELS,
  aiErrorDetails,
  aiName,
  chooseModel,
  connectKey,
  currentModel,
  describeAiError,
  forgetKey,
  testConnection,
  type AiModel,
  type ConnectionStep,
  useAiStatus,
} from '../ai/client';
import { ALL_CARDS } from '../data';
import { MENU } from '../data/menu';
import { TAROT_SPREADS } from '../data/spreads';
import { isKnowledgePlace } from '../utils/knowledgeSearch';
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
                      onAddToNote(plainText(turn.text));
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
            <p className="note">{describePending(ai)}</p>
            <button type="button" className="text-btn" onClick={ai.stop}>
              Zatrzymaj
            </button>
          </>
        )}
        {!pending && ai.truncated && (
          <p className="note">Odpowiedź została ucięta, bo była za długa. Poproś o ciąg dalszy.</p>
        )}
        {!pending && ai.substitute && <SubstituteNote model={ai.substitute} />}
      </div>
      {error && <AiProblem error={error} onRetry={() => void ai.ask(error.question)} />}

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

      {status === 'key' && editing && <AiSettings />}
      <p className="note">
        {sends} Odpowiedzi tworzy {name}, model AI firmy {name === 'Claude' ? 'Anthropic' : 'Google'}.
        Może się mylić, więc traktuj je jako punkt wyjścia do własnego odczytu.
      </p>
    </div>
  );
}

/** Co dzieje się podczas czekania na odpowiedź. */
export function describePending({ pending, status }: AiChat): string {
  const name = aiName(status);
  if (pending?.answer) return `${name} pisze.`;
  if (pending?.switched) return 'Wybrany model nie odpowiada. Pytam następny.';
  return `${name} czyta i układa odpowiedź.`;
}

export function SubstituteNote({ model }: { model: string }) {
  return (
    <p className="note">
      Wybrany model nie odpowiadał, więc odpowiedź napisał {model}. Przez kilka minut będzie pytany
      jako pierwszy.
    </p>
  );
}

export function AiProblem({
  error,
  onRetry,
}: {
  error: NonNullable<AiChat['error']>;
  onRetry: () => void;
}) {
  return (
    <div className="ai-problem" role="alert">
      <p>{error.text}</p>
      <button type="button" className="btn" onClick={onRetry}>
        Spróbuj ponownie
      </button>
      {error.details.length > 0 && (
        <details className="table-settings">
          <summary>Szczegóły błędu</summary>
          <ul className="ai-codes">
            {error.details.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
          <ConnectionTest />
        </details>
      )}
    </div>
  );
}

/** Sprawdza internet, klucz i modele, a wynik pokazuje krok po kroku. */
function ConnectionTest() {
  const status = useAiStatus();
  const [steps, setSteps] = useState<ConnectionStep[]>([]);
  const [busy, setBusy] = useState(false);
  // Test wymaga zapisanego klucza.
  if (status !== 'key') return null;

  async function run() {
    setSteps([]);
    setBusy(true);
    try {
      await testConnection((step) => setSteps((previous) => [...previous, step]));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ai-test">
      <button type="button" className="btn" disabled={busy} onClick={() => void run()}>
        {busy ? 'Sprawdzam połączenie' : 'Sprawdź połączenie'}
      </button>
      <dl className="ai-codes" aria-live="polite">
        {steps.map((step) => (
          <div key={step.label}>
            <dt>{step.label}</dt>
            <dd className={step.ok ? undefined : 'is-failed'}>{step.text}</dd>
          </div>
        ))}
      </dl>
      {!busy && steps.length > 0 && (
        <p className="note">
          {steps[steps.length - 1].ok
            ? 'Połączenie działa. Możesz zadać pytanie.'
            : 'Żaden krok nie zakończył się odpowiedzią. Kod obok mówi, co odpowiedział serwer.'}
        </p>
      )}
    </div>
  );
}

export function AiSettings() {
  return (
    <div className="ai-setup">
      <ModelChoice />
      <ConnectionTest />
      <button type="button" className="text-btn" onClick={forgetKey}>
        Usuń klucz z tego urządzenia
      </button>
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

export function AiSetup() {
  const id = useId();
  const [key, setKey] = useState('');
  const [state, setState] = useState<{ busy: boolean; error: string; details?: string[] }>({
    busy: false,
    error: '',
  });

  async function submit(e: FormEvent) {
    e.preventDefault();
    setState({ busy: true, error: '' });
    try {
      await connectKey(key.trim());
    } catch (reason) {
      setState({ busy: false, error: describeAiError(reason), details: aiErrorDetails(reason) });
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
      {state.error && (
        <div role="alert" className="text-block">
          <p>{state.error}</p>
          {state.details?.map((line) => (
            <p key={line} className="note">
              Kod błędu: {line}
            </p>
          ))}
        </div>
      )}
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

/** Odpowiedź bez znaków formatowania, do zwykłej notatki. */
export const plainText = (text: string) =>
  text
    .replace(/^#+ /gm, '')
    .replace(/\[([^\]\n]+)\]\([^()\s]+\)/g, '$1')
   .replace(/(\*{1,2})(\S[^*\n]*)\1/g, '$2');

const LINKS = new Map<string, string>([
  ...ALL_CARDS.map((card) => [card.name.toLowerCase(), `/karta/${card.slug}`] as const),
  ...TAROT_SPREADS.map((s) => [s.name.toLowerCase(), `/rozklady?rozklad=${s.id}`] as const),
]);

/** Miejsca, do których AI może odesłać zapisem [nazwa](adres). */
const PLACES = new Set([
  '/',
  ...MENU.flatMap((tab) => [
    tab.to,
    ...tab.sections.flatMap((section) => [
      section.to,
      ...(section.items ?? []).map((item) => item.to),
    ]),
  ]),
  ...LINKS.values(),
]);
const isPlace = (to: string) => PLACES.has(to) || isKnowledgePlace(to);

/** Pogrubienia i kursywa; pogrubiona nazwa karty lub rozkładu staje się odnośnikiem. */
function inline(text: string, backUrl?: string): ReactNode[] {
  return text.split(/(\[[^\]\n]+\]\([^()\s]+\)|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/).map((part, i) => {
    const link = /^\[(.+)\]\((.+)\)$/.exec(part);
    if (link) {
      const label = link[1].replace(/\*/g, '');
      const to = link[2].replace(/^#/, '');
      // Adres spoza aplikacji zostaje zwykłym tekstem.
      return isPlace(to) ? (
        <Link key={i} to={to} state={{ fromMenu: true }} className="ai-link">
          {label}
        </Link>
      ) : (
        label
      );
    }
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
export function AiText({ text, backUrl }: { text: string; backUrl?: string }) {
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
