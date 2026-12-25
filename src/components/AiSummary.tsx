import { useEffect, useId, useState, type ReactNode } from 'react';
import type { AiChat, AiQuestion } from '../ai/chat';
import { aiName, isAutoSummary, setAutoSummary } from '../ai/client';
import { ALL_CARDS } from '../data';
import type { TarotCard } from '../types/tarot';
import { AiProblem, AiSetup, AiText, describePending, plainText, SubstituteNote } from './AiPanel';
import { CardLink } from './CardLink';

interface AiSummaryProps {
  ai: AiChat;
  question: AiQuestion;
  title: string;
  /** Co znajdzie się w podsumowaniu; widać, dopóki go nie ma. */
  invitation: string;
  /** Co dokładnie jest wysyłane. */
  sends: string;
  /** Adres, pod który wraca się z karty otwartej z podsumowania. */
  backUrl: string;
  /** Karty odwrócone; miniatury pokazują je tak, jak leżą. */
  reversedSlugs?: string[];
  /** Podsumowanie może powstać samo, jeśli osoba na to pozwoliła. */
  canStartItself?: boolean;
  /** Otwiera rozmowę, która zna to podsumowanie. */
  onFollowUp: () => void;
  /** Rozmowa rozwijana w tej samej sekcji, jeśli strona nie ma na nią osobnego miejsca. */
  conversation?: ReactNode;
  onAddToNote?: (text: string) => void;
}

/** Wyróżniona sekcja na początku wyniku: krótka odpowiedź AI wpisana w układ strony. */
export function AiSummary(props: AiSummaryProps) {
  const { ai, question, title, canStartItself = false } = props;
  const headingId = useId();
  const { status, turns, pending, error, isReady } = ai;
  const saved = turns.at(-1)?.role === 'assistant' ? turns.at(-1)!.text : '';
  const text = pending ? pending.answer : saved;
  const [auto, setAuto] = useState(isAutoSummary);
  const [talking, setTalking] = useState(false);
  const start = () => void ai.ask(question, true);

  const shouldStart =
    canStartItself && auto && isReady && turns.length === 0 && !pending && !error;
  useEffect(() => {
    if (shouldStart) start();
    // Liczy się tylko chwila, w której warunek zostaje spełniony.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldStart]);

  if (status === 'unavailable' || status === 'checking') return null;

  return (
    <section className="ai-band" aria-labelledby={headingId}>
      <div className="container ai-band-layout">
        <div className="ai-band-head">
          <h2 id={headingId} className="section-title">
            {title}
          </h2>
          <p className="note">Podsumowanie AI, {aiName(status)}</p>
        </div>
        <div className="ai-band-body" aria-busy={pending !== null}>
          {!text && !pending && <p className="lead">{props.invitation}</p>}
          {status === 'setup' ? (
            <Connect />
          ) : (
            <>
              {text && <SummaryText text={text} {...props} />}
              {ai.isOutdated && !pending && (
                <p className="note">
                  Od czasu tego podsumowania coś się zmieniło. Odśwież je, aby pasowało do obecnego
                  układu.
                </p>
              )}
              <div role="status" className="ai-status">
                {pending && (
                  <>
                    <p className={pending.answer ? 'note' : 'ai-waiting'}>{describePending(ai)}</p>
                    <button type="button" className="text-btn" onClick={ai.stop}>
                      Zatrzymaj
                    </button>
                  </>
                )}
                {!pending && ai.substitute && <SubstituteNote model={ai.substitute} />}
              </div>
              {error && <AiProblem error={error} onRetry={start} />}
              {!pending && !error && (
                <SummaryActions
                  {...props}
                  text={saved}
                  onStart={start}
                  onFollowUp={() => {
                    props.onFollowUp();
                    setTalking(true);
                  }}
                />
              )}
              {!pending && props.canStartItself !== undefined && (
                <label className="ai-auto">
                  <input
                    type="checkbox"
                    checked={auto}
                    onChange={(e) => {
                      setAuto(e.target.checked);
                      setAutoSummary(e.target.checked);
                    }}
                  />
                  Twórz podsumowanie od razu po odkryciu wszystkich kart
                </label>
              )}
            </>
          )}
          {talking && props.conversation && status !== 'setup' ? (
            <div className="ai-talk">{props.conversation}</div>
          ) : (
            <p className="note">{props.sends} AI może się mylić.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function SummaryActions({
  ai,
  text,
  onStart,
  onFollowUp,
  onAddToNote,
}: AiSummaryProps & { text: string; onStart: () => void }) {
  const [notedText, setNotedText] = useState('');
  if (!text) {
    return (
      <div className="ai-status">
        <button type="button" className="btn" onClick={onStart}>
          Utwórz podsumowanie
        </button>
        <button type="button" className="text-btn" onClick={onFollowUp}>
          Zadaj własne pytanie
        </button>
      </div>
    );
  }
  return (
    <div className="ai-status">
      <button type="button" className="btn" onClick={ai.isOutdated ? onStart : onFollowUp}>
        {ai.isOutdated ? 'Odśwież podsumowanie' : 'Dopytaj'}
      </button>
      {!ai.isOutdated && (
        <button type="button" className="text-btn" onClick={onStart}>
          Napisz od nowa
        </button>
      )}
      {onAddToNote && (
        <button
          type="button"
          className="text-btn"
          onClick={() => {
            onAddToNote(plainText(text));
            setNotedText(text);
          }}
        >
          {notedText === text ? 'Dopisano do notatki' : 'Dopisz do notatki'}
        </button>
      )}
    </div>
  );
}

function Connect() {
  const [open, setOpen] = useState(false);
  if (open) return <AiSetup />;
  return (
    <div className="ai-status">
      <button type="button" className="btn" onClick={() => setOpen(true)}>
        Połącz z Gemini
      </button>
    </div>
  );
}

const CARDS_BY_NAME = new Map(ALL_CARDS.map((card) => [card.name.toLowerCase(), card]));
/** Wiersz „- **Nazwa karty**: zdanie”. */
const CARD_ROW = /^\s*[-*•]\s+\*\*([^*]+?)(?:\s*\((?:odwrócona|prosta)\))?\s*[:.,]?\*\*\s*[:.,–—-]?\s*(.*)$/;

function findCard(row: string): { card: TarotCard; text: string } | null {
  const found = CARD_ROW.exec(row);
  const card = found && CARDS_BY_NAME.get(found[1].toLowerCase());
  return card ? { card, text: found[2] } : null;
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function SummaryText({ text, backUrl, reversedSlugs = [] }: AiSummaryProps & { text: string }) {
  const [lead, ...parts] = text.split(/^#{1,6}\s+/m);
  return (
    <div className="ai-summary">
      {lead.trim() && (
        <div className="ai-summary-lead">
          <AiText text={lead.trim()} backUrl={backUrl} />
        </div>
      )}
      {parts.length > 0 && (
        <div className="ai-summary-parts">
          {parts.map((part) => {
            const [heading, ...rows] = part.split('\n');
            const blocks: ReactNode[] = [];
            let other: string[] = [];
            const flush = () => {
              if (other.some((row) => row.trim())) {
                blocks.push(<AiText key={blocks.length} text={other.join('\n')} backUrl={backUrl} />);
              }
              other = [];
            };
            for (const row of rows) {
              const found = findCard(row);
              if (!found) {
                other.push(row);
                continue;
              }
              flush();
              const isReversed = reversedSlugs.includes(found.card.slug);
              blocks.push(
                <div key={blocks.length} className="ai-summary-card">
                  <CardLink
                    to={`/karta/${found.card.slug}${isReversed ? '?orientacja=odwrocona' : ''}`}
                    state={{ fromSearch: backUrl, fromLabel: 'Wróć do podsumowania' }}
                  >
                    <img
                      src={found.card.image}
                      alt=""
                      className={`card-img${isReversed ? ' is-reversed' : ''}`}
                    />
                    <span className="sr-only">Zobacz kartę {found.card.name}</span>
                  </CardLink>
                  <p>
                    <strong>{found.card.name}.</strong> {capitalize(found.text).replace(/\*/g, '')}
                  </p>
                </div>
              );
            }
            flush();
            return (
              <div key={heading}>
                <h3>{heading.replace(/\*/g, '')}</h3>
                {blocks}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
