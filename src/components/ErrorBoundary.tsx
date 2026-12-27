import { Component, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

/** Dane, które mogły wywołać błąd obliczeń. Odczytów i notatek nie ma na tej liście. */
const CALCULATED = ['arkana_birth', 'arkana_birth_other', 'arkana_studio', 'arkana_daily'];

function reload() {
  // Sam adres po znaku # nie wczytuje strony ponownie.
  window.location.hash = '#/';
  window.location.reload();
}

function forgetBirth() {
  try {
    CALCULATED.forEach((key) => localStorage.removeItem(key));
  } catch {
    // ignore storage errors
  }
  reload();
}

interface BoundaryProps {
  /** Przejście pod inny adres daje stronie nową szansę. */
  place: string;
  children: ReactNode;
}

class Boundary extends Component<BoundaryProps, { hasFailed: boolean }> {
  state = { hasFailed: false };

  static getDerivedStateFromError() {
    return { hasFailed: true };
  }

  componentDidUpdate({ place }: BoundaryProps) {
    if (this.state.hasFailed && place !== this.props.place) this.setState({ hasFailed: false });
  }

  render() {
    if (!this.state.hasFailed) return this.props.children;
    return (
      <main className="page">
        <div className="container empty-state" role="alert">
          <h1>Tej strony nie udało się pokazać</h1>
          <p>
            Twoje odczyty i notatki są bezpieczne. Wróć na stronę główną, a jeśli błąd się powtórzy,
            usuń zapisane dane urodzenia i wpisz je jeszcze raz.
          </p>
          <div className="own-actions">
            <button type="button" className="btn is-primary" onClick={reload}>
              Wróć na stronę główną
            </button>
            <button type="button" className="text-btn" onClick={forgetBirth}>
              Usuń dane urodzenia i wróć
            </button>
          </div>
        </div>
      </main>
    );
  }
}

/** Zamiast białego ekranu pokazuje, co się stało i jak wrócić. */
export function ErrorBoundary({ children }: { children: ReactNode }) {
  const { pathname, search } = useLocation();
  return <Boundary place={pathname + search}>{children}</Boundary>;
}
