// Generuje ilustracje 78 kart i rewers (wektorowe, z fakturą ziarna) do public/cards/.
// Uruchomienie: node scripts/generate-card-art.mjs  (wymaga Playwright z Chromium)
// Sceny: scripts/card-art/majors.mjs i minors.mjs; wspólne symbole: scripts/card-art/kit.mjs.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as K from './card-art/kit.mjs';
import { MAJORS } from './card-art/majors.mjs';
import { MINORS } from './card-art/minors.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'cards');
const { C } = K;

// tło: [góra, dół, chmury]
const PAL = {
  wands: ['#4f3272', '#e0708a', C.coral], swords: ['#b296e6', '#3b2063', C.lilac],
  cups: ['#33306a', '#7d78b4', C.lilac], pentacles: ['#2a1f52', '#7a4a80', C.violet],
  dawn: ['#e8847f', '#f8cc9a', C.peach], dusk: ['#3d2a68', '#c0607f', C.coral], night: ['#211d4c', '#565d9c', C.blue],
  violet: ['#33245c', '#8a62ab', C.lilac], rose: ['#8d3d7c', '#ee8385', C.rose], sun: ['#e86c80', '#f8c08c', C.peach],
  ash: ['#38325e', '#8a89a8', C.silver], dark: ['#140f2e', '#4a2b63', C.violet], dawnsky: ['#2c2a62', '#9b93c8', C.lilac],
};
const MAJOR_NAMES = ['Głupiec', 'Mag', 'Kapłanka', 'Cesarzowa', 'Cesarz', 'Kapłan', 'Kochankowie', 'Rydwan', 'Moc', 'Pustelnik', 'Koło Fortuny', 'Sprawiedliwość', 'Wisielec', 'Śmierć', 'Umiarkowanie', 'Diabeł', 'Wieża', 'Gwiazda', 'Księżyc', 'Słońce', 'Sąd Ostateczny', 'Świat'];
const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
const SUITS = { wands: 'Buław', swords: 'Mieczy', cups: 'Kielichów', pentacles: 'Denarów' };
const RANKS = ['As', 'Dwójka', 'Trójka', 'Czwórka', 'Piątka', 'Szóstka', 'Siódemka', 'Ósemka', 'Dziewiątka', 'Dziesiątka', 'Paź', 'Rycerz', 'Królowa', 'Król'];

function frame([top, bottom], inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="1000" viewBox="0 0 600 1000">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>
<linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c0f3d" stop-opacity="0"/><stop offset="1" stop-color="#1c0f3d" stop-opacity="0.82"/></linearGradient>
<radialGradient id="glow-w"><stop offset="0" stop-color="#fff1d6" stop-opacity="0.85"/><stop offset="1" stop-color="#fff1d6" stop-opacity="0"/></radialGradient>
<radialGradient id="glow-c"><stop offset="0" stop-color="#f58a94" stop-opacity="0.85"/><stop offset="1" stop-color="#f58a94" stop-opacity="0"/></radialGradient>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter>
${K.gradientDefs()}
</defs>
<rect width="600" height="1000" fill="url(#bg)"/>${inner}
<rect width="600" height="1000" filter="url(#grain)" opacity="0.3" style="mix-blend-mode:soft-light"/>
</svg>`;
}

const sparkles = (seed) => {
  let s = seed * 97 + 13;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return K.times(16, (i) => {
    const x = Math.round(30 + rnd() * 540);
    const y = Math.round(40 + rnd() * 620);
    return i % 3 ? K.circle(x, y, 1.5 + rnd() * 2.5, C.cream, { opacity: 0.55 }) : K.star4(x, y, 7 + rnd() * 9, C.cream, 0.7);
  });
};

function title(text) {
  const words = text.toUpperCase().split(' ');
  const lines = words.length > 1 ? [words[0], words.slice(1).join(' ')] : words;
  return `<rect y="780" width="600" height="220" fill="url(#scrim)"/><g font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="46" text-anchor="middle" fill="#fbf3f4">${lines
    .map((l, i) => `<text x="300" y="${955 - (lines.length - 1 - i) * 52}">${l}</text>`).join('')}</g>`;
}

function card(palette, seed, art, name, numeral) {
  const colors = PAL[palette];
  const num = numeral ? `<text x="300" y="72" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="42" text-anchor="middle" fill="#fbf3f4">${numeral}</text>` : '';
  return frame(colors, sparkles(seed) + K.clouds(260, colors[2], 0.16) + K.clouds(700, colors[2], 0.3) + art + title(name) + num);
}

const back = () => frame(['#221b45', '#4f3078'],
  sparkles(99) + K.clouds(860, C.violet, 0.3) +
  K.rect(34, 34, 532, 932, 'none', 28, { stroke: C.peach, 'stroke-width': 7 }) + K.rect(58, 58, 484, 884, 'none', 18, { stroke: C.lilac, 'stroke-width': 3 }) +
  K.halo(300, 500, 190, 24, C.peach) + K.circle(300, 500, 130, 'none', { stroke: C.cream, 'stroke-width': 5 }) +
  K.p('M160 500Q300 390 440 500Q300 610 160 500Z', C.cream) + K.circle(300, 500, 46, C.plum) + K.circle(316, 484, 12, C.cream) +
  K.star(300, 200, 8, 52, 18) + K.star(300, 800, 8, 52, 18) + K.crescent(130, 140, 36, C.peach) + K.crescent(470, 860, 36, C.peach, 180));

const pad = (n) => String(n).padStart(2, '0');
const cards = [['card-back', back()]];
MAJORS.forEach(([palette, art], i) => cards.push([`major-${pad(i)}`, card(palette, i + 1, art(), MAJOR_NAMES[i], ROMAN[i])]));
Object.entries(SUITS).forEach(([suit, genitive], s) => {
  MINORS[suit].forEach((art, i) => cards.push([`${suit}-${pad(i + 1)}`, card(suit, 30 + s * 14 + i, art(), `${RANKS[i]} ${genitive}`)]));
});

// opcjonalnie: node scripts/generate-card-art.mjs major-13 cups-02
const only = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 600, height: 1000 } });
await page.setContent('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700&display=swap"><style>html,body{margin:0}svg{display:block}</style><div id="c" style="font:700 40px \'Plus Jakarta Sans\'">Ą</div>', { waitUntil: 'networkidle' }).catch(() => {});
await page.evaluate(() => document.fonts.ready);
fs.mkdirSync(OUT, { recursive: true });
let saved = 0;
for (const [name, svg] of cards) {
  if (only.length && !only.includes(name)) continue;
  await page.evaluate(async (markup) => {
    document.getElementById('c').innerHTML = markup;
    await document.fonts.ready;
  }, svg);
  await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 82 });
  saved++;
}
await browser.close();
console.log(`Zapisano ${saved} obrazów w ${OUT}`);
