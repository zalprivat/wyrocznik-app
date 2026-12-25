import { useCallback, useEffect, useState } from 'react';
import { version as APP_VERSION } from '../../package.json';

interface TauriInternals {
  invoke: <T = unknown>(cmd: string, args?: Record<string, unknown>) => Promise<T>;
  transformCallback?: (callback: (response: unknown) => void, once?: boolean) => number;
  unregisterCallback?: (id: number) => void;
}

function getTauriInternals(): TauriInternals | null {
  if (typeof window === 'undefined') return null;
  const internals = (window as unknown as { __TAURI_INTERNALS__?: TauriInternals })
    .__TAURI_INTERNALS__;
  return internals && typeof internals.invoke === 'function' ? internals : null;
}

function isTauriDesktop(): boolean {
  return getTauriInternals() !== null;
}

type DownloadEvent =
  | { event: 'Started'; data?: { contentLength?: number } }
  | { event: 'Progress'; data?: { chunkLength?: number } }
  | { event: 'Finished' };

interface UpdateMetadata {
  rid: number;
  currentVersion: string;
  version: string;
  date?: string;
  body?: string;
}

type UpdateState =
  | { kind: 'idle' }
  | { kind: 'checking' }
  | { kind: 'up-to-date'; manual: boolean }
  | { kind: 'available'; version: string; body?: string }
  | { kind: 'downloading'; version: string; downloaded: number; total: number }
  | { kind: 'installing'; version: string }
  | { kind: 'error'; message: string; manual: boolean };

let pendingUpdateRef: UpdateMetadata | null = null;

function makeTauriChannel(
  internals: TauriInternals,
  onEvent: (event: DownloadEvent) => void
): { spec: string; cleanup: () => void } | null {
  if (typeof internals.transformCallback !== 'function') return null;

  let nextIdx = 0;
  let endIdx: number | undefined;
  const pending = new Map<number, DownloadEvent>();
  let id = -1;

  const cleanup = () => {
    try {
      internals.unregisterCallback?.(id);
    } catch {
      // ignore cleanup errors
    }
  };

  id = internals.transformCallback((raw: unknown) => {
    if (!raw || typeof raw !== 'object') return;
    const msg = raw as { index?: number; end?: boolean; message?: DownloadEvent };
    const idx = typeof msg.index === 'number' ? msg.index : nextIdx;

    if (msg.end) {
      if (idx === nextIdx) cleanup();
      else endIdx = idx;
      return;
    }

    if (msg.message) {
      if (idx === nextIdx) {
        onEvent(msg.message);
        nextIdx += 1;
        while (pending.has(nextIdx)) {
          const queued = pending.get(nextIdx)!;
          pending.delete(nextIdx);
          onEvent(queued);
          nextIdx += 1;
        }
        if (endIdx !== undefined && nextIdx === endIdx) {
          cleanup();
        }
      } else {
        pending.set(idx, msg.message);
      }
    }
  });

  return { spec: `__CHANNEL__:${id}`, cleanup };
}

export function UpdateNotifier() {
  const [state, setState] = useState<UpdateState>({ kind: 'idle' });
  const [dismissed, setDismissed] = useState(false);

  const checkForUpdates = useCallback(async (manual: boolean) => {
    const internals = getTauriInternals();
    if (!internals) return;

    setDismissed(false);
    setState({ kind: 'checking' });

    try {
      const update = await internals.invoke<UpdateMetadata | null>('plugin:updater|check', {});
      if (update && typeof update.rid === 'number' && update.version) {
        pendingUpdateRef = update;
        setState({
          kind: 'available',
          version: update.version,
          body: update.body ?? undefined,
        });
      } else {
        pendingUpdateRef = null;
        setState({ kind: 'up-to-date', manual });
      }
    } catch (err) {
      const raw = err instanceof Error ? err.message : String(err);
      if (!manual) {
        setState({ kind: 'idle' });
        return;
      }
      setState({
        kind: 'error',
        manual: true,
        message: raw.slice(0, 180) || 'Nie udało się połączyć z serwerem aktualizacji.',
      });
    }
  }, []);

  useEffect(() => {
    if (!isTauriDesktop()) return;
    const timer = window.setTimeout(() => {
      void checkForUpdates(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [checkForUpdates]);

  useEffect(() => {
    if (state.kind === 'up-to-date' && state.manual) {
      const t = window.setTimeout(() => setState({ kind: 'idle' }), 4500);
      return () => window.clearTimeout(t);
    }
  }, [state]);

  const installUpdate = useCallback(async () => {
    const internals = getTauriInternals();
    const update = pendingUpdateRef;
    if (!internals || !update) return;

    let downloaded = 0;
    let total = 0;
    setState({ kind: 'downloading', version: update.version, downloaded: 0, total: 0 });

    const channel = makeTauriChannel(internals, (event) => {
      if (event.event === 'Started') {
        total = event.data?.contentLength ?? 0;
        setState({ kind: 'downloading', version: update.version, downloaded, total });
      } else if (event.event === 'Progress') {
        downloaded += event.data?.chunkLength ?? 0;
        setState({ kind: 'downloading', version: update.version, downloaded, total });
      } else if (event.event === 'Finished') {
        setState({ kind: 'installing', version: update.version });
      }
    });

    try {
      const args: Record<string, unknown> = { rid: update.rid, restartAfterInstall: true };
      if (channel) {
        args.onEvent = channel.spec;
      }
      await internals.invoke('plugin:updater|download_and_install', args);
      channel?.cleanup();

      setState({ kind: 'installing', version: update.version });
      await internals.invoke('plugin:process|restart');
    } catch (err) {
      channel?.cleanup();
      const raw = err instanceof Error ? err.message : String(err);
      setState({
        kind: 'error',
        manual: true,
        message: `Aktualizacja przerwana: ${raw.slice(0, 160)}`,
      });
    }
  }, []);

  if (dismissed) return null;
  if (state.kind === 'idle') return null;
  if (state.kind === 'up-to-date' && !state.manual) return null;
  if (state.kind === 'error' && !state.manual) return null;

  const pct =
    state.kind === 'downloading' && state.total > 0
      ? Math.min(100, Math.round((state.downloaded / state.total) * 100))
      : null;

  return (
    <aside className="update-toast" role="status" aria-live="polite">
      <div className="update-toast-head">
        <div className="update-toast-title">
          {state.kind === 'checking' && 'Sprawdzam aktualizacje…'}
          {state.kind === 'up-to-date' &&
            `Masz najnowszą wersję (v${APP_VERSION})`}
          {state.kind === 'available' && `Dostępna aktualizacja v${state.version}`}
          {state.kind === 'downloading' &&
            `Pobieram Wyrocznik v${state.version}${pct !== null ? ` (${pct}%)` : '…'}`}
          {state.kind === 'installing' && `Instaluję v${state.version} i uruchamiam ponownie…`}
          {state.kind === 'error' && 'Błąd sprawdzania aktualizacji'}
        </div>
        {(state.kind === 'available' ||
          state.kind === 'up-to-date' ||
          state.kind === 'error') && (
          <button
            type="button"
            className="text-btn"
            onClick={() => setDismissed(true)}
            aria-label="Zamknij powiadomienie"
          >
            Zamknij
          </button>
        )}
      </div>

      {state.kind === 'available' && (
        <>
          <p className="update-toast-body">
            {state.body
              ? state.body.replace(/[#*`]/g, '').trim().slice(0, 180)
              : 'Nowe wydanie jest gotowe do bezpiecznej instalacji bez pobierania instalatora.'}
          </p>
          <div className="update-toast-actions">
            <button
              type="button"
              className="btn"
              onClick={() => void installUpdate()}
            >
              Zainstaluj i uruchom ponownie
            </button>
            <button
              type="button"
              className="text-btn"
              onClick={() => setDismissed(true)}
            >
              Później
            </button>
          </div>
        </>
      )}

      {state.kind === 'downloading' && (
        <div className="update-progress-wrap" aria-hidden="true">
          <div
            className="update-progress-bar"
            style={{ width: pct !== null ? `${pct}%` : '45%' }}
          />
        </div>
      )}

      {state.kind === 'error' && (
        <div className="update-error-block">
          <p className="update-toast-body">{state.message}</p>
          <div className="update-toast-actions">
            <button
              type="button"
              className="text-btn"
              onClick={() => void checkForUpdates(true)}
            >
              Spróbuj ponownie
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
