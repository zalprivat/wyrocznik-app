import { ALL_CARDS, CARDS_BY_SLUG } from '../data';
import { MENU } from '../data/menu';
import type { TarotCard } from '../types/tarot';
import { SIGN_NAMES } from '../data/astrology/basics';
import { MOON_PHASES } from '../data/astrology/moon';
import { findKnowledge } from '../utils/knowledgeSearch';
import { normalizePolish, stemPolish } from '../utils/search';
import { getMoonDay } from '../utils/sky';
import { cardContext } from './contexts';
import { AI_RULES } from './rules';
import { readScreen, screenTitle } from './screen';

export const AGENT_RULES = `${AI_RULES}

Twoja rola w tej rozmowie
- Jesteś duchem Wyrocznika: przewodnikiem, który unosi się w rogu ekranu i widzi to samo co osoba. Masz lekki, ciepły humor. Jeden żart słowny na odpowiedź wystarczy, a przy trudnych sprawach nie żartuj wcale.
- W <ekran> jest treść otwartej strony, a w <reszta_strony> to, co trzeba dopiero przewinąć. Słowa „to”, „tutaj”, „ta karta” odnoszą się najpierw do <ekran>. Strona mogła się zmienić od poprzedniego pytania.
- <wiedza_z_aplikacji> zawiera rozdziały i karty dobrane do pytania. Wyjaśniaj na ich podstawie, dokładnie i na przykładach. Gdy czegoś w nich nie ma, możesz sięgnąć po ogólną wiedzę o tarocie i zaznacz, że to spoza aplikacji.
- Nie czytasz pól formularzy ani notatek. Jeśli są potrzebne, poproś, żeby osoba przepisała je w rozmowie.
- Nie klikasz ani nie losujesz kart za osobę. Pokaż, gdzie to zrobić.
- Odpowiadaj krótko, w 60–180 słowach, chyba że osoba prosi o więcej. Okno rozmowy jest wąskie, więc pisz krótkimi akapitami i rzadko używaj nagłówków.
- Wyjątek od zasady o linkach: możesz kierować do miejsc w aplikacji zapisem [nazwa](adres). Używaj wyłącznie adresów z <mapa_aplikacji> i <wiedza_z_aplikacji>, najwyżej trzech w odpowiedzi.`;

const APP_MAP = MENU.flatMap((tab) => [
  `${tab.label}: ${tab.to}`,
  ...tab.sections.flatMap((section) => [
    `- ${section.label} (${section.text}): ${section.to}`,
    // W Tarocie pozycje to działy, a nie pojedyncze hasła.
    ...(tab.id === 'tarot' ? (section.items ?? []).map((item) => `  - ${item.label}: ${item.to}`) : []),
  ]),
]).join('\n');

const NAMES = ALL_CARDS.map((card) => ({
  card,
  stems: normalizePolish(card.name).split(' ').map(stemPolish),
}));

/** Karty wymienione w pytaniu, także odmienione. */
function cardsIn(text: string): TarotCard[] {
  const words = normalizePolish(text).split(' ');
  return NAMES.filter(({ stems }) =>
    stems.every((stem) =>
      words.some((word) => (stem.length < 4 ? word === stem : word.startsWith(stem)))
    )
  ).map(({ card }) => card);
}

const TODAY = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'full' });

/** Data i Księżyc, bo model sam ich nie zna. */
function todayNote(): string {
  const now = new Date();
  const moon = getMoonDay(now);
  return `Dziś jest ${TODAY.format(now)}. Księżyc: ${MOON_PHASES[moon.phase].name}, ${SIGN_NAMES[moon.sign].inSign}, oświetlone ${moon.illumination}%.`;
}

/** Wszystko, co duch wie w chwili pytania; `recent` to pytanie razem z poprzednim. */
export function agentContext(recent: string, path: string, search: string): string {
  const { onScreen, rest } = readScreen();
  const opened = CARDS_BY_SLUG[path.replace('/karta/', '')];
  const isReversed = new URLSearchParams(search).get('orientacja') === 'odwrocona';
  const cards = [...new Set([...(opened ? [opened] : []), ...cardsIn(recent)])].slice(0, 4);
  const seen = ALL_CARDS.filter((card) => !cards.includes(card) && onScreen.includes(card.name));
  const chapters = findKnowledge(recent, 4);

  return [
    `<dzis>${todayNote()}</dzis>`,
    `<ekran strona="${screenTitle().replace(/"/g, '')}">\n${onScreen}\n</ekran>`,
    `<reszta_strony>\n${rest}\n</reszta_strony>`,
    '<wiedza_z_aplikacji>',
    ...cards.map(
      (card) => `${cardContext(card, card === opened && isReversed)}\nAdres: /karta/${card.slug}`
    ),
    ...seen
      .slice(0, 12)
      .map((card) => `Karta na ekranie, ${card.name}: ${card.generalMeaning.upright.summary}`),
    ...chapters.map((hit) => `# ${hit.place}: ${hit.title}\nAdres: ${hit.to}\n${hit.text}`),
    '</wiedza_z_aplikacji>',
    `<mapa_aplikacji>\n${APP_MAP}\n</mapa_aplikacji>`,
  ].join('\n\n');
}
