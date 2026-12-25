import { edition, installUpdate, type UpdateState } from '../utils/updates';

function describe(state: UpdateState): string {
  switch (state.kind) {
    case 'current':
      return 'Masz najnowszą wersję.';
    case 'available':
      if (edition === 'file') {
        return `Dostępna jest wersja ${state.version}. Pobierz nowy plik i otwórz go zamiast obecnego.`;
      }
      return `${state.version ? `Dostępna jest wersja ${state.version}.` : 'Nowa wersja jest już pobrana.'} Zapisz rozpoczęty rozkład, bo aplikacja uruchomi się ponownie. Zapisane odczyty i notatki zostaną.`;
    case 'downloading':
      return state.percent === undefined ? 'Pobieram nową wersję.' : `Pobieram nową wersję: ${state.percent}%.`;
    case 'installing':
      return 'Instaluję i uruchamiam ponownie.';
    case 'error':
      return state.message;
    default:
      return '';
  }
}

/** Przebieg aktualizacji, wspólny dla stopki i powiadomienia. */
export function UpdateStatus({ state }: { state: UpdateState }) {
  return (
    <>
      <p role="status">{describe(state)}</p>
      {state.kind === 'downloading' && (
        <progress className="update-progress" max={100} value={state.percent} aria-label="Pobieranie" />
      )}
      {state.kind === 'available' &&
        (state.url ? (
          <a className="btn" href={state.url} target="_blank" rel="noreferrer">
            Pobierz plik
          </a>
        ) : (
          <button type="button" className="btn" onClick={() => void installUpdate()}>
            Zainstaluj i uruchom ponownie
          </button>
        ))}
    </>
  );
}
