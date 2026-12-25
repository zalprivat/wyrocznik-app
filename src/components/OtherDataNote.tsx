import { isSameBirth, myBirth } from '../utils/birthMemory';

/** Przypomina, że wynik dotyczy danych wpisanych na próbę, a nie zapisanych. */
export function OtherDataNote() {
  const current = myBirth.useCurrent();
  const saved = myBirth.useSaved();
  if (!saved || isSameBirth(saved, current)) return null;
  return (
    <p className="note saved-birth">
      To obliczenia dla danych wpisanych w kalkulatorze, innych niż zapisane.{' '}
      <button type="button" className="text-link" onClick={myBirth.restore}>
        Wróć do zapisanych
      </button>
    </p>
  );
}
