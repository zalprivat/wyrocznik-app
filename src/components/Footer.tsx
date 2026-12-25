import { Link } from 'react-router-dom';
import { APP_VERSION, checkForUpdates, edition, useUpdates } from '../utils/updates';
import { Logo } from './Logo';
import { UpdateStatus } from './UpdateStatus';

export function Footer() {
  const { state, place } = useUpdates();
  const busy = ['checking', 'downloading', 'installing'].includes(state.kind);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link to="/" className="footer-brand" aria-label="Wyrocznik, strona główna">
          <Logo className="footer-logo" />
        </Link>
        <div className="footer-version">
          <span>Wersja {APP_VERSION}</span>
          {edition && (
            <button
              type="button"
              className="text-btn"
              aria-disabled={busy}
              onClick={() => !busy && void checkForUpdates()}
            >
              {state.kind === 'checking' ? 'Sprawdzam' : 'Sprawdź aktualizacje'}
            </button>
          )}
        </div>
        {edition && (
          <div className="footer-update">{place === 'footer' && <UpdateStatus state={state} />}</div>
        )}
      </div>
    </footer>
  );
}
