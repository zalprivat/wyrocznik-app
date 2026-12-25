import { useEffect } from 'react';
import { checkQuietly, moveToFooter, useUpdates } from '../utils/updates';
import { UpdateStatus } from './UpdateStatus';

/** Powiadomienie, gdy program po uruchomieniu sam znajdzie nową wersję. */
export function UpdateNotifier() {
  const { state, place } = useUpdates();
  useEffect(checkQuietly, []);

  if (place !== 'toast') return null;
  return (
    <aside className="update-toast" aria-label="Aktualizacja">
      <UpdateStatus state={state} />
      {(state.kind === 'available' || state.kind === 'error') && (
        <button type="button" className="text-btn" onClick={moveToFooter}>
          {state.kind === 'available' ? 'Później' : 'Zamknij'}
        </button>
      )}
    </aside>
  );
}
