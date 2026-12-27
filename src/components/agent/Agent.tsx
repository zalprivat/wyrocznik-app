import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AGENT_RULES, agentContext } from '../../ai/agent';
import { useAiChat, type AiQuestion } from '../../ai/chat';
import { explainPrompt, useExplanation } from '../../ai/explain';
import { screenTitle } from '../../ai/screen';
import { topicFor } from '../../data/agent';
import { placeOf } from '../../utils/tarotUrl';
import { useSheetDrag } from '../../hooks/useSheetDrag';
import { openSettings, useSetting } from '../../utils/settings';
import { AiProblem, AiText, ConnectButton, describePending, SubstituteNote } from '../AiPanel';
import { AskField } from '../AskField';
import { CloseIcon, RestartIcon, SettingsIcon } from '../icons';
import { ExplainBubble } from './ExplainBubble';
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
  const isShown = useSetting('ghost');
  const [isOpen, setIsOpen] = useState(false);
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
  const canExplain = useSetting('explain');
  const { explanation, dismiss } = useExplanation(isShown && canExplain && !isOpen, pathname, search);
  const { nudge, silence } = useNudges(
    placeOf(pathname, search),
    isOpen || explanation !== null,
    turns.length > 0
  );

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
      if (document.querySelector('dialog[open], .full-panel, header [aria-expanded="true"], .settings-panel')) return;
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
    setInvited('');
    void ai.ask(question);
  }

  /** Przenosi rozwiniętą myśl do rozmowy, żeby można było o nią dopytać. */
  function discuss() {
    if (!explanation) return;
    const { quote: text, answer } = explanation;
    ai.add([
      { role: 'user', text: `Wyjaśnij: „${shorten(text)}”`, prompt: explainPrompt(text) },
      { role: 'assistant', text: answer },
    ]);
    open();
  }

  useSheetDrag(panel, isOpen, close);

  if (!isShown) return null;
  if (!isOpen) {
    return (
      <div className="agent">
        {explanation && (
          <ExplainBubble
            explanation={explanation}
            title={shorten(explanation.quote)}
            onClose={dismiss}
            onDiscuss={pending ? undefined : discuss}
          />
        )}
        {nudge && (
          <div className="agent-bubble">
            <button type="button" className="agent-bubble-text" onClick={() => open(nudge.ask)}>
              {nudge.text}
            </button>
            <button type="button" className="icon-btn" aria-label="Zamknij dymek i nie zaczepiaj mnie dziś" onClick={silence}>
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
          <Ghost isThinking={explanation !== null && !explanation.isDone} />
        </button>
      </div>
    );
  }

  const isTalking = shown.length > 0 || error !== null;
  const topic = topicFor(placeOf(pathname, search)).questions;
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
      <header className={isTalking ? 'agent-head' : 'agent-head is-empty'} data-grab>
        {isTalking && (
          <>
            <Ghost isThinking={pending !== null} />
            <p className="note" title={title}>
              {title && `Widzę: ${title}`}
            </p>
          </>
        )}
        <div className="agent-tools">
          {turns.length > 0 && !pending && (
            <button type="button" className="icon-btn" aria-label="Nowa rozmowa" title="Nowa rozmowa" onClick={ai.clear}>
              <RestartIcon />
            </button>
          )}
          <button type="button" className="icon-btn" aria-label="Ustawienia" title="Ustawienia" onClick={() => openSettings()}>
            <SettingsIcon />
          </button>
          <button type="button" className="icon-btn" aria-label="Zamknij rozmowę" title="Zamknij" onClick={close}>
            <CloseIcon />
          </button>
        </div>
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
        {!isTalking && (
          <div className="agent-welcome">
            <Ghost />
            <h2 className="serif-title">
              {status === 'setup' ? 'Podaj mi klucz, a przemówię' : 'Nie duś pytań w duchu'}
            </h2>
            <p>
              {status === 'setup'
                ? 'Nie do drzwi, przez te przechodzę bez pukania. Do Gemini.'
                : status === 'unavailable'
                  ? 'W tym podglądzie milczę. Otwórz stronę po zalogowaniu na konto Claude.'
                  : status === 'checking'
                    ? 'Zbieram myśli.'
                    : `Widzę to, co ty${title ? `: ${title}` : ''}. Zaznacz fragment, a go objaśnię.`}
            </p>
            {status === 'setup' && <ConnectButton />}
          </div>
        )}
        {isReady && (
          <>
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
              {pending && <p className="note">{describePending(ai)}</p>}
              {!pending && ai.truncated && (
                <p className="note">Odpowiedź została ucięta. Poproś o ciąg dalszy.</p>
              )}
              {!pending && ai.substitute && <SubstituteNote model={ai.substitute} />}
            </div>
            {error && <AiProblem error={error} onRetry={() => ask(error.question)} />}
            {!pending && !error && (
              <ul className="agent-suggestions" aria-label="Gotowe pytania">
                {questions.slice(0, 3).map((question) => (
                  <li key={question.label}>
                    <button
                      type="button"
                      className="text-link"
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
        <div className="agent-foot">
          <AskField
            ai={ai}
            id="agent-input"
            label="Pytanie do ducha"
            placeholder="Zapytaj o to, co widzisz"
            onAsk={ask}
            inputRef={input}
          />
          <p className="note">Czytam otwartą stronę, ale nie notatki. Mogę się mylić.</p>
        </div>
      )}
    </section>
  );
}
