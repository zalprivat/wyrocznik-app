import { useId, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { AiChat, AiQuestion } from '../ai/chat';
import { aiName } from '../ai/client';
import { ALL_CARDS } from '../data';
import { MENU } from '../data/menu';
import { TAROT_SPREADS } from '../data/spreads';
import { isKnowledgePlace } from '../utils/knowledgeSearch';
import { openSettings } from '../utils/settings';
import { AskField } from './AskField';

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
  const { status, turns, pending, error } = ai;

  if (status === 'checking') return <p role="status">Sprawdzam połączenie z AI.</p>;
  if (status === 'unavailable') {
    return <p>AI nie działa w tym podglądzie. Otwórz stronę po zalogowaniu na konto Claude.</p>;
  }
  if (status === 'setup') {
    return (
      <div className="ai-panel">
        <p>Rozmowa zacznie działać po połączeniu aplikacji z Gemini.</p>
        <div>
          <ConnectButton />
        </div>
      </div>
    );
  }

  const shown = pending && !ai.isOutdated ? [...turns, pending.question] : pending ? [pending.question] : turns;

  return (
    <div className="ai-panel">
      <ul className="ai-questions" aria-label="Gotowe pytania">
        {questions.map((question) => (
          <li key={question.label}>
            <button
              type="button"
              className="text-link"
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
          <p className="note">{describePending(ai)}</p>
        )}
        {!pending && ai.truncated && (
          <p className="note">Odpowiedź została ucięta, bo była za długa. Poproś o ciąg dalszy.</p>
        )}
        {!pending && ai.substitute && <SubstituteNote model={ai.substitute} />}
      </div>
      {error && <AiProblem error={error} onRetry={() => void ai.ask(error.question)} />}

      <AskField
        ai={ai}
        id={inputId}
        label={turns.length > 0 ? 'Dopytaj' : 'Zapytaj po swojemu'}
        placeholder={placeholder}
      />
      <div className="ai-foot">
        <p className="note">{sends} AI może się mylić.</p>
        {turns.length > 0 && !pending && (
          <button type="button" className="text-btn" onClick={ai.clear}>
            Usuń rozmowę
          </button>
        )}
      </div>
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
      <div className="ai-status">
        <button type="button" className="btn" onClick={onRetry}>
          Spróbuj ponownie
        </button>
        {error.details.length > 0 && (
          <button type="button" className="text-btn" onClick={() => openSettings(error.details)}>
            Sprawdź połączenie
          </button>
        )}
      </div>
      {error.details.length > 0 && <p className="note">Kod błędu: {error.details[0]}</p>}
    </div>
  );
}

/** Zamiast rozmowy, dopóki aplikacja nie ma klucza; sam klucz podaje się w ustawieniach. */
export function ConnectButton() {
  return (
    <button type="button" className="btn is-primary" onClick={() => openSettings()}>
      Połącz z Gemini
    </button>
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
