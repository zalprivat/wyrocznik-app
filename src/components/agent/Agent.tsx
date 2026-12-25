import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { AGENT_RULES, agentContext } from '../../ai/agent';
import { useAiChat, type AiQuestion } from '../../ai/chat';
import { aiName } from '../../ai/client';
import { screenTitle } from '../../ai/screen';
import { topicFor } from '../../data/agent';
import {
  AiProblem,
  AiSettings,
  AiSetup,
  AiText,
  describePending,
  SubstituteNote,
} from '../AiPanel';
import { IconField } from '../IconField';
import { Ghost } from './Ghost';
import { useNudges } from './useNudges';

const MAX_QUOTE = 600;

/** Ostatnio zaznaczony fragment strony; dotknięcie ducha kasuje zaznaczenie, więc trzeba go pamiętać. */
function useSelectedText(place: string) {
  const [selected, setSelected] = useState({ text: '', place });
  useEffect(() => {
    function remember() {
      const selection = document.getSelection();
      const text = selection?.toString().replace(/\s+/g, ' ').trim() ?? '';
      const node = selection?.anchorNode;
      const element = node instanceof Element ? node : node?.parentElement;
      if (text.length > 2 && element?.closest('main')) {
        setSelected({ text: text.slice(0, MAX_QUOTE), place });
      }
    }
    document.addEventListener('selectionchange', remember);
    return () => document.removeEventListener('selectionchange', remember);
  }, [place]);
  return {
    quote: selected.place === place ? selected.text : '',
    forget: () => setSelected({ text: '', place }),
  };
}

const shorten = (text: string) => (text.length > 60 ? `${text.slice(0, 60).trim()}…` : text);

/** Duch w rogu ekranu: widzi otwartą stronę i odpowiada na pytania o nią. */
export function Agent() {
  const { pathname, search } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [hasSettings, setHasSettings] = useState(false);
  /** Pytanie z klikniętego dymka. */
  const [invited, setInvited] = useState('');
  const [title, setTitle] = useState('');
  const { quote, forget } = useSelectedText(pathname + search);

  const ai = useAiChat({
    context: '',
    thread: 'duch',
    system: AGENT_RULES,
    live: (question, earlier) => {
      const previous = earlier.findLast((turn) => turn.role === 'user')?.text ?? '';
      return agentContext(`${question} ${previous}`, pathname, search);
    },
  });
  const { status, turns, pending, error, isReady } = ai;
  const { nudge, silence } = useNudges(pathname, isOpen, turns.length > 0);

  const opener = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  /** Przewinięta ręcznie rozmowa nie wraca sama do pytania. */
  const isFollowing = useRef(true);

  // Nagłówek strony pojawia się dopiero po jej narysowaniu.
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => setTitle(screenTitle()), 60);
    return () => window.clearTimeout(timer);
  }, [isOpen, pathname, search]);

  useEffect(() => {
    if (!isOpen) return;
    // Na telefonie klawiatura zasłoniłaby gotowe pytania, więc wysuwa ją dopiero dotknięcie pola.
    if (window.matchMedia('(pointer: fine)').matches && input.current) input.current.focus();
    else panel.current?.focus();
  }, [isOpen]);

  const shown = pending ? [...turns, pending.question] : turns;
  useEffect(() => {
    const box = log.current;
    const questions = box?.querySelectorAll<HTMLElement>('.agent-question');
    const last = questions?.[questions.length - 1];
    if (box && last && isFollowing.current) box.scrollTop = last.offsetTop - 16;
  }, [isOpen, shown.length, pending?.answer, error]);

  // Po przejściu na inną stronę fokus jest poza rozmową, więc Escape działa z każdego miejsca.
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (document.querySelector('dialog[open], .full-panel, header [aria-expanded="true"]')) return;
      setIsOpen(false);
      window.setTimeout(() => opener.current?.focus({ preventScroll: true }));
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  function open(question = '') {
    setInvited(question);
    isFollowing.current = true;
    setIsOpen(true);
  }

  function close() {
    setIsOpen(false);
    window.setTimeout(() => opener.current?.focus({ preventScroll: true }));
  }

  function ask(question: AiQuestion) {
    isFollowing.current = true;
    setHasSettings(false);
    setInvited('');
    void ai.ask(question);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const label = ai.draft.trim();
    if (!label || pending) return;
    ai.setDraft('');
    ask({ label });
  }

  if (!isOpen) {
    return (
      <div className="agent">
        {nudge && (
          <div className="agent-bubble">
            <button type="button" className="agent-bubble-text" onClick={() => open(nudge.ask)}>
              {nudge.text}
            </button>
            <button type="button" className="agent-close" aria-label="Zamknij dymek i nie zaczepiaj mnie dziś" onClick={silence}>
              <CloseIcon />
            </button>
          </div>
        )}
        <button
          ref={opener}
          type="button"
          className="agent-opener"
          aria-label="Zapytaj ducha Wyrocznika"
          onClick={() => open()}
        >
          <Ghost />
        </button>
      </div>
    );
  }

  const topic = topicFor(pathname).questions;
  const asked = new Set(turns.map((turn) => turn.text));
  const questions = [
    ...(quote
      ? [
          {
            label: `Wyjaśnij: „${shorten(quote)}”`,
            prompt: `Wyjaśnij prostym językiem zaznaczony na stronie fragment i jego znaczenie w tym miejscu:\n„${quote}”`,
          },
        ]
      : []),
    ...(invited && !topic.some(({ label }) => label === invited) ? [{ label: invited }] : []),
    ...[...topic].sort((a, b) => Number(b.label === invited) - Number(a.label === invited)),
  ].filter(({ label }) => !asked.has(label)) as AiQuestion[];

  return (
    <section
      ref={panel}
      className="agent-panel"
      role="dialog"
      aria-label="Rozmowa z duchem Wyrocznika"
      tabIndex={-1}
    >
      <header className="agent-head">
        <Ghost isThinking={pending !== null} />
        <div>
          <h2 className="serif-title">Duch Wyrocznika</h2>
          <p className="note">{title ? `Widzę: ${title}` : 'Widzę otwartą stronę'}</p>
        </div>
        <button type="button" className="agent-close" aria-label="Zamknij rozmowę" onClick={close}>
          <CloseIcon />
        </button>
      </header>

      <div
        ref={log}
        className="agent-log"
        onWheel={() => (isFollowing.current = false)}
        onTouchMove={() => (isFollowing.current = false)}
        // Odnośnik z odpowiedzi prowadzi na stronę, którą na telefonie zasłania rozmowa.
        onClick={(e) => {
          if ((e.target as Element).closest('a.ai-link:not([target])') && window.innerWidth < 768) {
            setIsOpen(false);
          }
        }}
      >
        {status === 'checking' && <p role="status">Sprawdzam połączenie z AI.</p>}
        {status === 'unavailable' && (
          <p>W tym podglądzie duch nie mówi. Otwórz stronę po zalogowaniu na konto Claude.</p>
        )}
        {status === 'setup' && (
          <>
            <p>
              Żeby przemówić, potrzebuję klucza. Nie do drzwi, przez te przechodzę bez pukania. Do
              Gemini.
            </p>
            <AiSetup />
          </>
        )}
        {status === 'key' && hasSettings && <AiSettings />}
        {isReady && !hasSettings && (
          <>
            {shown.length === 0 && (
              <p>
                Widzę tę samą stronę co ty i mogę ją objaśnić. Zaznacz fragment, wybierz pytanie albo
                zadaj własne.
              </p>
            )}
            {shown.map((turn, i) =>
              turn.role === 'user' ? (
                <h3 key={i} className="agent-question">
                  {turn.text}
                </h3>
              ) : (
                <div key={i} className="ai-answer">
                  <AiText text={turn.text} />
                </div>
              )
            )}
            {pending?.answer && (
              <div className="ai-answer">
                <AiText text={pending.answer} />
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
                <p className="note">Odpowiedź została ucięta. Poproś o ciąg dalszy.</p>
              )}
              {!pending && ai.substitute && <SubstituteNote model={ai.substitute} />}
            </div>
            {error && <AiProblem error={error} onRetry={() => ask(error.question)} />}
            {!pending && !error && (
              <ul className="agent-suggestions" aria-label="Gotowe pytania">
                {questions.slice(0, 4).map((question) => (
                  <li key={question.label}>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => {
                        if (question.prompt?.includes(quote)) forget();
                        ask(question);
                      }}
                    >
                      {question.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      {isReady && (
        <form className="agent-form" onSubmit={submit}>
          <label htmlFor="agent-input" className="sr-only">
            Pytanie do ducha
          </label>
          <IconField kind="write">
            <textarea
              ref={input}
              id="agent-input"
              className="field"
              rows={2}
              placeholder="Zapytaj o to, co widzisz"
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
                Nowa rozmowa
              </button>
            )}
            {status === 'key' && (
              <button
                type="button"
                className="text-btn"
                aria-expanded={hasSettings}
                onClick={() => setHasSettings(!hasSettings)}
              >
                {hasSettings ? 'Wróć do rozmowy' : 'Ustawienia AI'}
              </button>
            )}
          </div>
          <p className="note">
            Do {aiName(status)} trafiają pytania i tekst otwartej strony, także pytanie do kart. Notatki
            i pozostałe pola zostają na urządzeniu. AI może się mylić.
          </p>
        </form>
      )}
    </section>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  );
}
