import { useSyncExternalStore } from 'react';
import { version as APP_VERSION } from '../../package.json';

/**
 * Aktualizacje zależą od tego, jak uruchomiono aplikację:
 * - `desktop`: program sam pobiera podpisany instalator z wydania na GitHubie i uruchamia się ponownie,
 * - `phone`: wersja z ekranu początkowego pobiera nowe pliki strony i przeładowuje się,
 * - `file`: plik offline nie może podmienić sam siebie, więc podaje odnośnik do nowego pliku.
 */
type Edition = 'desktop' | 'phone' | 'file';

const REPO = 'zalprivat/wyrocznik-app';
const OFFLINE_FILE = 'wyrocznik-offline.html';

interface TauriInternals {
  invoke: <T = unknown>(cmd: string, args?: Record<string, unknown>) => Promise<T>;
  transformCallback: (callback: (response: unknown) => void) => number;
}
const host = window as { __TAURI_INTERNALS__?: TauriInternals; claude?: unknown };
const tauri = host.__TAURI_INTERNALS__;

/** Strona w claude.ai jest zawsze aktualna i nie może łączyć się z innymi serwerami. */
export const edition: Edition | null = tauri
  ? 'desktop'
  : host.claude
    ? null
    : document.querySelector('link[rel="manifest"]')
      ? 'phone'
      : 'file';

export { APP_VERSION };

export type UpdateState =
  | { kind: 'idle' | 'checking' | 'current' | 'installing' }
  /** Bez numeru na telefonie, gdzie o nowej wersji decyduje zawartość strony. */
  | { kind: 'available'; version?: string; url?: string }
  /** `percent` jest nieznany, gdy serwer nie podał rozmiaru pliku. */
  | { kind: 'downloading'; percent?: number }
  | { kind: 'error'; message: string };

interface Snapshot {
  state: UpdateState;
  /** Po samoczynnym sprawdzeniu stan pokazuje powiadomienie, a po użyciu przycisku stopka. */
  place: 'toast' | 'footer';
}

let snapshot: Snapshot = { state: { kind: 'idle' }, place: 'footer' };
const listeners = new Set<() => void>();

function set(state: UpdateState, place = snapshot.place) {
  snapshot = { state, place };
  listeners.forEach((listener) => listener());
}

export function useUpdates(): Snapshot {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => snapshot
  );
}

export const moveToFooter = () => set(snapshot.state, 'footer');

class UpdateError extends Error {}

const NO_RELEASE = 'Nie znaleziono opublikowanego wydania aplikacji. Spróbuj ponownie później.';
const OFFLINE = 'Nie udało się połączyć z serwerem. Sprawdź internet i spróbuj ponownie.';

export function isNewer(candidate: string, current: string): boolean {
  const parts = (value: string) => value.replace(/^v/, '').split(/[.+-]/).slice(0, 3).map(Number);
  const [a, b] = [parts(candidate), parts(current)];
  const at = a.findIndex((part, i) => part !== b[i]);
  return at >= 0 && a[at] > b[at];
}

/* ---------- Program na komputerze ---------- */

let updateId = 0;

async function checkDesktop(): Promise<UpdateState> {
  try {
    const update = await tauri!.invoke<{ rid: number; version: string } | null>(
      'plugin:updater|check',
      { timeout: 20000 }
    );
    if (!update) return { kind: 'current' };
    updateId = update.rid;
    return { kind: 'available', version: update.version };
  } catch (error) {
    // Tak wtyczka zgłasza brak wydania, brak pliku latest.json i brak wersji dla tego systemu.
    throw /release JSON|platform/i.test(String(error)) ? new UpdateError(NO_RELEASE) : error;
  }
}

type DownloadEvent =
  | { event: 'Started'; data: { contentLength: number | null } }
  | { event: 'Progress'; data: { chunkLength: number } }
  | { event: 'Finished' };

/** Kanał Tauri numeruje wiadomości, bo mogą dotrzeć w innej kolejności, niż zostały wysłane. */
function openChannel(onEvent: (event: DownloadEvent) => void): string {
  const waiting = new Map<number, DownloadEvent>();
  let next = 0;
  const id = tauri!.transformCallback((raw) => {
    const { index, message } = raw as { index: number; message?: DownloadEvent };
    if (!message) return;
    waiting.set(index, message);
    for (let event = waiting.get(next); event; event = waiting.get(next)) {
      waiting.delete(next);
      next += 1;
      onEvent(event);
    }
  });
  return `__CHANNEL__:${id}`;
}

async function installDesktop() {
  let total = 0;
  let done = 0;
  const onEvent = openChannel((event) => {
    if (event.event === 'Started') total = event.data.contentLength ?? 0;
    if (event.event === 'Progress') done += event.data.chunkLength;
    if (event.event === 'Finished') set({ kind: 'installing' });
    else {
      const percent = total ? Math.min(100, Math.round((done / total) * 100)) : undefined;
      const { state } = snapshot;
      if (state.kind !== 'downloading' || state.percent !== percent) set({ kind: 'downloading', percent });
    }
  });
  // W Windows program zamyka się w tym miejscu, a instalator uruchamia go ponownie.
  await tauri!.invoke('plugin:updater|download_and_install', {
    rid: updateId,
    onEvent,
    restartAfterInstall: true,
  });
  await tauri!.invoke('plugin:process|restart').catch(() => {
    throw new UpdateError('Aktualizacja jest zainstalowana. Zamknij program i otwórz go ponownie.');
  });
}

/* ---------- Wersja z ekranu początkowego ---------- */

let waitingWorker: ServiceWorker | null = null;

async function checkPhone(): Promise<UpdateState> {
  const registration = await navigator.serviceWorker?.getRegistration();
  if (!registration) throw new UpdateError('Ta przeglądarka nie pozwala aktualizować aplikacji.');
  await registration.update();
  const worker = registration.installing ?? registration.waiting;
  if (!worker || (worker === registration.installing && !registration.active)) return { kind: 'current' };
  if (worker.state === 'installing') {
    set({ kind: 'downloading' });
    await new Promise<void>((resolve) => {
      worker.addEventListener('statechange', () => resolve(), { once: true });
    });
    if ((worker.state as ServiceWorkerState) === 'redundant') throw new TypeError('download failed');
  }
  waitingWorker = worker;
  return { kind: 'available' };
}

function installPhone() {
  navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
  waitingWorker!.postMessage('zainstaluj');
}

/* ---------- Plik offline ---------- */

async function checkFile(): Promise<UpdateState> {
  const response = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
    cache: 'no-store',
  });
  if (response.status === 404) throw new UpdateError(NO_RELEASE);
  if (response.status === 403 || response.status === 429) {
    throw new UpdateError('GitHub chwilowo ogranicza liczbę zapytań. Spróbuj ponownie za godzinę.');
  }
  if (!response.ok) throw new TypeError(`GitHub: ${response.status}`);
  const release = (await response.json()) as {
    tag_name: string;
    assets: Array<{ name: string; browser_download_url: string }>;
  };
  const url = release.assets.find(({ name }) => name === OFFLINE_FILE)?.browser_download_url;
  if (!isNewer(release.tag_name, APP_VERSION)) return { kind: 'current' };
  if (!url) throw new UpdateError('Nowa wersja jest właśnie przygotowywana. Spróbuj ponownie za kwadrans.');
  return { kind: 'available', version: release.tag_name.replace(/^v/, ''), url };
}

/* ---------- Wspólne ---------- */

export async function checkForUpdates() {
  set({ kind: 'checking' }, 'footer');
  try {
    const check = { desktop: checkDesktop, phone: checkPhone, file: checkFile }[edition!];
    set(await check());
  } catch (error) {
    set({ kind: 'error', message: error instanceof UpdateError ? error.message : OFFLINE });
  }
}

export async function installUpdate() {
  if (edition === 'phone') {
    set({ kind: 'installing' });
    installPhone();
    return;
  }
  set({ kind: 'downloading' });
  try {
    await installDesktop();
  } catch (error) {
    console.error(error);
    set({
      kind: 'error',
      message:
        error instanceof UpdateError
          ? error.message
          : 'Nie udało się zainstalować aktualizacji. Sprawdź internet i spróbuj ponownie. Twoje dane są bezpieczne.',
    });
  }
}

/** Program po uruchomieniu sam szuka nowej wersji. Brak sieci czy wydania nie jest wtedy błędem. */
export function checkQuietly(): () => void {
  if (edition !== 'desktop') return () => {};
  const timer = window.setTimeout(async () => {
    const state = await checkDesktop().catch(() => null);
    if (state?.kind === 'available' && snapshot.state.kind === 'idle') set(state, 'toast');
  }, 3000);
  return () => window.clearTimeout(timer);
}
