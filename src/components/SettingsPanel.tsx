import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import {
  AI_MODELS,
  aiErrorDetails,
  chooseModel,
  connectKey,
  currentModel,
  describeAiError,
  forgetKey,
  testConnection,
  useAiStatus,
  type AiModel,
  type ConnectionStep,
} from '../ai/client';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useDialogFocus } from '../hooks/useDialogFocus';
import { useSheetDrag } from '../hooks/useSheetDrag';
import { calculateHoroscope } from '../utils/birthHoroscope';
import { EMPTY_BIRTH, myBirth, otherBirth } from '../utils/birthMemory';
import { isIos } from '../utils/platform';
import { getProfile, useProfile } from '../utils/profile';
import { saveName, useSavedName } from '../utils/savedName';
import {
  changeSetting,
  closeSettings,
  openedSection,
  useLastProblem,
  useSetting,
  useSettingsOpen,
  type Setting,
} from '../utils/settings';
import { APP_VERSION, checkForUpdates, edition, useUpdates } from '../utils/updates';
import { BirthForm } from './BirthForm';
import { CloseIcon } from './icons';
import { UpdateStatus } from './UpdateStatus';

export function SettingsPanel() {
  return useSettingsOpen() ? <Panel /> : null;
}

/** Wszystko, co da się skonfigurować, w jednym miejscu. */
function Panel() {
  const status = useAiStatus();
  const hasGhost = useSetting('ghost');
  const panel = useDialogFocus<HTMLElement>(true, closeSettings);
  useBodyScrollLock(true);
  useSheetDrag(panel, true, closeSettings);

  return (
    <div className="settings-layer">
      <div className="settings-scrim" onClick={closeSettings} />
      <section
        ref={panel}
        className="settings-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
      >
        <header className="settings-head" data-grab>
          <h2 id="settings-title" className="section-title">
            Ustawienia
          </h2>
          <button type="button" className="icon-btn" aria-label="Zamknij ustawienia" onClick={closeSettings}>
            <CloseIcon />
          </button>
        </header>

        <section className="settings-group" aria-labelledby="settings-ai">
          <h3 id="settings-ai" className="serif-title">
            Połączenie z AI
          </h3>
          {status === 'checking' && <p>Sprawdzam połączenie z AI.</p>}
          {status === 'unavailable' && (
            <p>AI nie działa w tym podglądzie. Otwórz stronę po zalogowaniu na konto Claude.</p>
          )}
          {status === 'account' && (
            <p>W tym podglądzie odpowiada Claude przez twoje konto, więc klucz nie jest potrzebny.</p>
          )}
          {status === 'setup' && <KeyForm />}
          {status === 'key' && <Connection />}
        </section>

        <BirthSettings />

        {status !== 'unavailable' && (
          <>
            <section className="settings-group" aria-labelledby="settings-ghost">
              <h3 id="settings-ghost" className="serif-title">
                Duch Wyrocznika
              </h3>
              <Switch name="ghost" label="Duch w rogu ekranu" text="Objaśnia to, co widać na stronie." />
              {hasGhost && (
                <Switch name="nudges" label="Zaczepki w dymkach" text="Krótkie żarty z podpowiedzią, o co zapytać." />
              )}
              {hasGhost && (
                <Switch
                  name="explain"
                  label="Rozwijanie zaznaczonego tekstu"
                  text="Zaznacz fragment, a duch rozwinie go w dymku. Każdy zużywa jedno zapytanie."
                />
              )}
            </section>
            <section className="settings-group" aria-labelledby="settings-summary">
              <h3 id="settings-summary" className="serif-title">
                Podsumowania
              </h3>
              <Switch
                name="autoSummary"
                label="Od razu po odkryciu kart"
                text="Podsumowanie rozkładu powstaje samo. Każde zużywa jedno zapytanie."
              />
            </section>
            <section className="settings-group" aria-labelledby="settings-privacy">
              <h3 id="settings-privacy" className="serif-title">
                Prywatność
              </h3>
              <p>
                Do AI trafiają twoje pytania oraz karty, liczby lub położenia planet, których dotyczą.
                Duch wysyła też tekst otwartej strony, również wtedy, gdy zaznaczysz jej fragment. Notatki, dziennik kart, zapisane imię i pola formularzy,
                poza pytaniem do kart, zostają na urządzeniu. Z położeń planet da się odtworzyć datę urodzenia.
              </p>
              {(status === 'key' || status === 'setup') && (
                <p>
                  Klucz jest wysyłany tylko do Google. W bezpłatnym planie Google może używać treści
                  rozmów do ulepszania swoich usług; zależy to od kraju.
                </p>
              )}
              <p>AI może się mylić. Traktuj odpowiedź jako punkt wyjścia do własnego odczytu.</p>
            </section>
          </>
        )}

        <AppVersion />
      </section>
    </div>
  );
}

/** To samo co w stopce, bo na telefonie stopka leży dopiero pod całą treścią. */
function AppVersion() {
  const { state } = useUpdates();
  const isBusy = ['checking', 'downloading', 'installing'].includes(state.kind);
  return (
    <section className="settings-group settings-version" aria-labelledby="settings-version">
      <h3 id="settings-version" className="serif-title">
        Aplikacja
      </h3>
      <p>Wersja {APP_VERSION}</p>
      {edition && (
        <button
          type="button"
          className="btn"
          aria-disabled={isBusy}
          onClick={() => !isBusy && void checkForUpdates()}
        >
          {state.kind === 'checking' ? 'Sprawdzam' : 'Sprawdź aktualizacje'}
        </button>
      )}
      {edition && <UpdateStatus state={state} />}
    </section>
  );
}

/** Zapisują się od razu, tak jak pozostałe ustawienia. */
function BirthSettings() {
  const saved = myBirth.useSaved();
  const values = saved ?? EMPTY_BIRTH;
  const { error, result } = calculateHoroscope(values);
  const group = useRef<HTMLElement>(null);
  useEffect(() => {
    if (openedSection() !== 'birth') return;
    const frame = requestAnimationFrame(() => {
      group.current?.scrollIntoView();
      group.current?.querySelector<HTMLElement>('input')?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section ref={group} className="settings-group settings-birth" aria-labelledby="settings-birth">
      <h3 id="settings-birth" className="serif-title">
        Dane do horoskopu
      </h3>
      <p>Wpisz je raz, a horoskop i numerologia same z nich skorzystają.</p>
      <BirthForm
        prefix="saved-"
        values={values}
        invalid={Boolean(error)}
        describedBy="saved-birth-note"
        onChange={myBirth.save}
      />
      <p className="note" id="saved-birth-note" role="status">
        {error ??
          (result
            ? 'Zapisane na tym urządzeniu. To komplet danych do horoskopu.'
            : saved
              ? 'Zapisane na tym urządzeniu. Do pełnego horoskopu brakuje jeszcze części danych.'
              : 'Dane zapisują się od razu i zostają na tym urządzeniu.')}
      </p>
      {saved && (
        <button type="button" className="text-btn" onClick={myBirth.forget}>
          Usuń dane urodzenia
        </button>
      )}
      {saved && (
        <Switch
          name="daily"
          label="Podpowiedź na stronie głównej"
          text="Codziennie jedna krótka porada, wróżba albo horoskop z książek."
        />
      )}
      <Unlocked />
      <NameSettings />
      <OtherSettings />
    </section>
  );
}

/** Co aplikacja już pokazuje dzięki danym i co dojdzie po ich uzupełnieniu. */
function Unlocked() {
  const profile = useProfile();
  const name = useSavedName();
  const other = getProfile(otherBirth.useSaved());
  const steps = [
    { data: 'Data', gives: 'znak zodiaku, planeta, faza Księżyca, liczby i karty', isKnown: profile !== null },
    { data: 'Godzina i miejsce', gives: 'ascendent, domy, Księżyc w domu i dokładne okresy', isKnown: Boolean(profile?.hasHouses) },
    { data: 'Imię', gives: 'liczby imienia i ich związek z drogą życia', isKnown: name.trim() !== '' },
    { data: 'Druga osoba', gives: 'porównanie horoskopów i liczb', isKnown: other !== null },
  ];
  return (
    <ul className="unlocked" aria-label="Co dają kolejne dane">
      {steps.map((step) => (
        <li key={step.data} className={step.isKnown ? 'is-known' : undefined}>
          <span>{step.data}</span>
          <span className="note">
            {step.isKnown ? 'Już widzisz' : 'Zobaczysz'}: {step.gives}
          </span>
        </li>
      ))}
    </ul>
  );
}

function NameSettings() {
  const name = useSavedName();
  return (
    <div className="settings-field">
      <label htmlFor="saved-name">Imię do numerologii</label>
      <input
        id="saved-name"
        type="text"
        className="field"
        autoComplete="off"
        placeholder="Na przykład: Zofia"
        value={name}
        onChange={(e) => saveName(e.target.value)}
      />
      <p className="note">Nieobowiązkowe. Liczby imienia policzą się same.</p>
    </div>
  );
}

/** Zwinięte, bo potrzebne tylko w porównaniach. */
function OtherSettings() {
  const saved = otherBirth.useSaved();
  const [isOpen, setIsOpen] = useState(() => openedSection() === 'other');
  const group = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (openedSection() !== 'other') return;
    const frame = requestAnimationFrame(() => {
      group.current?.scrollIntoView();
      group.current?.querySelector<HTMLElement>('input')?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const values = saved ?? EMPTY_BIRTH;
  const { error, result } = calculateHoroscope(values);

  return (
    <details
      ref={group}
      className="settings-other"
      open={isOpen}
      onToggle={(e) => setIsOpen(e.currentTarget.open)}
    >
      <summary>Druga osoba do porównań</summary>
      <BirthForm
        prefix="saved-other-"
        values={values}
        invalid={Boolean(error)}
        describedBy="saved-other-note"
        onChange={otherBirth.save}
      />
      <p className="note" id="saved-other-note" role="status">
        {error ?? (result ? 'Zapisane na tym urządzeniu.' : 'Do liczb wystarczy data, do horoskopu potrzebne jest też miejsce.')}
      </p>
      {saved && (
        <button type="button" className="text-btn" onClick={otherBirth.forget}>
          Usuń dane drugiej osoby
        </button>
      )}
    </details>
  );
}

function Switch({ name, label, text }: { name: Setting; label: string; text: string }) {
  const id = useId();
  const isOn = useSetting(name);
  return (
    <div className="switch-row">
      <div>
        <label htmlFor={id}>{label}</label>
        <p id={`${id}-text`} className="note">
          {text}
        </p>
      </div>
      <input
        id={id}
        type="checkbox"
        role="switch"
        className="switch"
        checked={isOn}
        aria-describedby={`${id}-text`}
        onChange={(e) => changeSetting(name, e.target.checked)}
      />
    </div>
  );
}

function KeyForm() {
  const id = useId();
  const [key, setKey] = useState('');
  const [isKept, setIsKept] = useState(true);
  const [state, setState] = useState<{ busy: boolean; error: string; details: string[] }>({
    busy: false,
    error: '',
    details: [],
  });
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    // Na iPhonie klawiatura zasłoniłaby resztę ustawień.
    if (openedSection() !== 'top' || isIos) return;
    // Panel przy otwarciu sam ustawia fokus na przycisku zamykania, więc pole czeka na swoją kolej.
    const frame = requestAnimationFrame(() => input.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setState({ busy: true, error: '', details: [] });
    try {
      await connectKey(key.trim(), isKept);
    } catch (reason) {
      setState({ busy: false, error: describeAiError(reason), details: aiErrorDetails(reason) });
    }
  }

  return (
    <form className="settings-form" onSubmit={submit}>
      <p>
        Potrzebny jest własny klucz Gemini. Utworzysz go za darmo w{' '}
        <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" className="ai-link">
          Google AI Studio
        </a>
        .
      </p>
      <div>
        <label htmlFor={id}>Klucz API</label>
        <input
          ref={input}
          id={id}
          type="password"
          className="field"
          autoComplete="off"
          spellCheck={false}
          placeholder="Wklej klucz"
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />
        <label className="check-label">
          <input type="checkbox" checked={isKept} onChange={(e) => setIsKept(e.target.checked)} />
          Zapamiętaj na tym urządzeniu
        </label>
        <p className="note">
          {isKept
            ? 'Klucz zostaje tylko tutaj. Na cudzym komputerze wyłącz zapamiętywanie.'
            : 'Klucz zniknie po zamknięciu aplikacji.'}{' '}
          W Google AI Studio ogranicz go do Gemini API i ustaw limit wydatków.
        </p>
      </div>
      {state.error && (
        <div role="alert" className="text-block">
          <p>{state.error}</p>
          {state.details.map((line) => (
            <p key={line} className="note">
              Kod błędu: {line}
            </p>
          ))}
        </div>
      )}
      <button type="submit" className="btn is-primary" disabled={state.busy || !key.trim()}>
        {state.busy ? 'Sprawdzam klucz' : 'Połącz'}
      </button>
    </form>
  );
}

function Connection() {
  const problem = useLastProblem();
  const [model, setModel] = useState(currentModel);
  const [steps, setSteps] = useState<ConnectionStep[]>([]);
  const [isBusy, setIsBusy] = useState(false);

  async function test() {
    setSteps([]);
    setIsBusy(true);
    try {
      await testConnection((step) => setSteps((previous) => [...previous, step]));
    } finally {
      setIsBusy(false);
    }
  }

  function choose(next: AiModel) {
    setModel(next);
    chooseModel(next);
  }

  return (
    <div className="settings-form">
      <p>Połączono z Gemini. Klucz jest zapisany na tym urządzeniu.</p>
      <fieldset className="model-list">
        <legend>Model</legend>
        {AI_MODELS.map((item) => (
          <label key={item.id}>
            <input
              type="radio"
              name="ai-model"
              checked={item.id === model}
              onChange={() => choose(item.id)}
            />
            <span>
              {item.label}
              <span className="note">{item.text}</span>
            </span>
          </label>
        ))}
      </fieldset>

      {problem.length > 0 && steps.length === 0 && !isBusy && (
        <div>
          <h4>Ostatni błąd</h4>
          <ul className="ai-codes">
            {problem.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      )}
      <dl className="ai-codes" aria-live="polite">
        {steps.map((step) => (
          <div key={step.label}>
            <dt>{step.label}</dt>
            <dd className={step.ok ? undefined : 'is-failed'}>{step.text}</dd>
          </div>
        ))}
      </dl>
      {!isBusy && steps.length > 0 && (
        <p>
          {steps[steps.length - 1].ok
            ? 'Połączenie działa. Możesz zadać pytanie.'
            : 'Żaden krok nie zakończył się odpowiedzią. Kod mówi, co odpowiedział serwer.'}
        </p>
      )}
      <div className="ai-status">
        <button type="button" className="btn" disabled={isBusy} onClick={() => void test()}>
          {isBusy ? 'Sprawdzam połączenie' : 'Sprawdź połączenie'}
        </button>
        <button type="button" className="text-btn" onClick={forgetKey}>
          Usuń klucz
        </button>
      </div>
    </div>
  );
}
