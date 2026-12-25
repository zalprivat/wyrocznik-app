import { openSettings } from '../utils/settings';

/** Zaproszenie do uzupełnienia danych, bez których nie da się nic policzyć. */
export function NeedsBirth({ children }: { children: string }) {
  return (
    <div className="container birth-section">
      <p className="lead">{children}</p>
      <div>
        <button type="button" className="btn is-primary" onClick={() => openSettings([], 'birth')}>
          Uzupełnij dane
        </button>
      </div>
      <p className="note">Podajesz je raz. Zostają na tym urządzeniu.</p>
    </div>
  );
}
