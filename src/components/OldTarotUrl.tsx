import { Navigate, useLocation } from 'react-router-dom';
import { movedTarotUrl } from '../utils/movedTarotUrl';

/** Przenosi adresy dawnych zakładek Talia, Rozkłady i Symbole do zakładki Tarot. */
export function OldTarotUrl() {
  const { pathname, search, state } = useLocation();
  return <Navigate to={movedTarotUrl(pathname, search)} state={state} replace />;
}
