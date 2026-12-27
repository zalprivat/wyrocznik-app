const { userAgent, platform, maxTouchPoints } = navigator;

/** iPhone albo iPad; iPad przedstawia się jako Mac, ale ma ekran dotykowy. */
export const isIos =
  /iPhone|iPad|iPod/.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1);

/** Klawiatura ekranowa zabiera co najmniej tyle wysokości okna. */
const KEYBOARD = 160;

/** Włącza na urządzeniach Apple układ i zachowania znane z ich aplikacji. */
export function initPlatform() {
  if (!isIos) return;
  const root = document.documentElement;
  root.dataset.platform = 'ios';
  // Bez nasłuchu dotyku Safari nie pokazuje stanu wciśnięcia (:active).
  document.addEventListener('touchstart', () => {}, { passive: true });

  // Pasek i duch nie mogą stać na klawiaturze, zasłaniając pole.
  const view = window.visualViewport;
  view?.addEventListener('resize', () => {
    const isTyping = window.innerHeight - view.height * view.scale > KEYBOARD;
    root.toggleAttribute('data-keyboard', isTyping);
  });
}
