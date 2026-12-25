/** Odczytuje treść otwartej strony tak, jak widzi ją osoba przed ekranem. */

const INLINE = new Set(['SPAN', 'A', 'STRONG', 'EM', 'B', 'I', 'SMALL', 'SUP', 'ABBR', 'MARK', 'TSPAN']);
/** Pola formularzy i własne notatki nie trafiają do AI. */
const PRIVATE = 'script, style, input, textarea, select, .saved-note, [data-private], [aria-hidden="true"]';
const SCREEN_LIMIT = 7000;
const REST_LIMIT = 9000;

interface Line {
  text: string;
  isOnScreen: boolean;
}

function cut(lines: Line[], limit: number): string {
  const text = lines.map((line) => line.text).join('\n');
  return text.length > limit ? `${text.slice(0, limit)}\n(dalszy ciąg pominięty)` : text;
}

const isShown = (element: Element) =>
  typeof element.checkVisibility !== 'function' ||
  element.checkVisibility({ visibilityProperty: true });

/** Dopisek o stanie zakładki lub przycisku, którego nie widać w samym tekście. */
function markOf(element: Element): string {
  if (element.getAttribute('aria-selected') === 'true') return ' (otwarta zakładka)';
  return element.getAttribute('aria-pressed') === 'true' ? ' (wybrane)' : '';
}

function readLines(root: Element): Line[] {
  const lines: Line[] = [];
  let words: string[] = [];
  let owner = root;

  function flush() {
    const text = words.join(' ').replace(/\s+/g, ' ').replace(/ ([.,;:?!])/g, '$1').trim();
    words = [];
    if (!text) return;
    const { top, bottom } = owner.getBoundingClientRect();
    const heading = /^H([1-4])$/.exec(owner.tagName);
    lines.push({
      text: `${heading ? `${'#'.repeat(Number(heading[1]))} ` : ''}${text}${markOf(owner)}`,
      isOnScreen: bottom > 72 && top < window.innerHeight,
    });
  }

  function visit(element: Element) {
    // Pytanie do kart jest częścią odczytu, więc jako jedyne pole jest czytane.
    if (element instanceof HTMLTextAreaElement && element.dataset.agent !== undefined) {
      flush();
      owner = element;
      if (element.value.trim()) words.push(`Pytanie do kart: „${element.value.trim()}”`);
      flush();
      return;
    }
    if (element.matches(PRIVATE) || !isShown(element)) return;
    const isInline = INLINE.has(element.tagName.toUpperCase()) && !element.hasAttribute('role');
    const parent = owner;
    if (!isInline) {
      flush();
      owner = element;
    }
    const name = element.getAttribute('aria-label');
    if (element instanceof HTMLImageElement) words.push(element.alt && `Obraz: ${element.alt}`);
    else if (name && element.matches('a, button, [role="img"], [role="button"]')) words.push(name);
    else {
      for (const child of element.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) words.push(child.textContent ?? '');
        else if (child instanceof Element) visit(child);
      }
    }
    if (!isInline) {
      flush();
      owner = parent;
    }
  }

  visit(root);
  // Powtórzenia, na przykład ten sam podpis przy każdej karcie, niczego nie wnoszą.
  const seen = new Set<string>();
  return lines.filter(({ text }) => !seen.has(text) && seen.add(text));
}

/** Nazwa otwartej strony, a gdy ma zakładki, także otwartej zakładki. */
export function screenTitle(): string {
  const main = document.querySelector('main');
  const title = main?.querySelector('h1')?.textContent?.trim() ?? '';
  const tab = main?.querySelector('[role="tab"][aria-selected="true"]')?.textContent?.trim();
  return [title, tab].filter(Boolean).join(', ');
}

export function readScreen(): { onScreen: string; rest: string } {
  const main = document.querySelector('main');
  if (!main) return { onScreen: '', rest: '' };
  const lines = readLines(main);
  return {
    onScreen: cut(lines.filter((line) => line.isOnScreen), SCREEN_LIMIT),
    rest: cut(lines.filter((line) => !line.isOnScreen), REST_LIMIT),
  };
}
