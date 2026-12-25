// Generuje ilustracje 78 kart i rewers do public/cards/.
// Uruchomienie: node scripts/generate-card-art.mjs [karty…]   np. major-13 cups-02 card-back
// Wymaga: Playwright z Chromium oraz python3 z opencv-python-headless, numpy, scipy, scikit-image.
// Źródło: skany talii Rider–Waite–Smith z 1910 r. (Pamela Colman Smith, domena publiczna, Wikimedia Commons),
// pobierane z paczki npm cortico-world-daily-tarot. Własne skany: SKANY=/ścieżka node scripts/generate-card-art.mjs
import { execFile, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { promisify } from 'node:util';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', 'public', 'cards');
const PACKAGE = 'cortico-world-daily-tarot@0.5.3';

const MAJOR_NAMES = ['Głupiec', 'Mag', 'Kapłanka', 'Cesarzowa', 'Cesarz', 'Kapłan', 'Kochankowie', 'Rydwan', 'Moc', 'Pustelnik', 'Koło Fortuny', 'Sprawiedliwość', 'Wisielec', 'Śmierć', 'Umiarkowanie', 'Diabeł', 'Wieża', 'Gwiazda', 'Księżyc', 'Słońce', 'Sąd Ostateczny', 'Świat'];
const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
const SUITS = { wands: 'Buław', swords: 'Mieczy', cups: 'Kielichów', pentacles: 'Denarów' };
const RANKS = ['As', 'Dwójka', 'Trójka', 'Czwórka', 'Piątka', 'Szóstka', 'Siódemka', 'Ósemka', 'Dziewiątka', 'Dziesiątka', 'Paź', 'Rycerz', 'Królowa', 'Król'];

const pad = (n) => String(n).padStart(2, '0');
const all = [
  ...MAJOR_NAMES.map((name, i) => [`major-${pad(i)}`, name, ROMAN[i]]),
  ...Object.entries(SUITS).flatMap(([suit, genitive]) => RANKS.map((rank, i) => [`${suit}-${pad(i + 1)}`, `${rank} ${genitive}`])),
];
const only = process.argv.slice(2);
const cards = only.length ? all.filter(([id]) => only.includes(id)) : all;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'karty-'));

function scans() {
  if (process.env.SKANY) return process.env.SKANY;
  const file = execFileSync('npm', ['pack', PACKAGE, '--silent'], { cwd: tmp, encoding: 'utf8' }).trim().split('\n').pop();
  execFileSync('tar', ['xzf', file], { cwd: tmp });
  return path.join(tmp, 'package', 'assets', 'cards');
}

// rewers: oko w tarczy, promienie i osiem gwiazd; symetryczny, żeby nie zdradzał karty odwróconej
const star = (x, y, n, R, r, rot = 0) => Array.from({ length: n * 2 }, (_, i) => {
  const a = (i * Math.PI) / n + rot;
  const q = i % 2 ? r : R;
  return `${(x + Math.sin(a) * q).toFixed(1)},${(y - Math.cos(a) * q).toFixed(1)}`;
}).join(' ');
const INK = '#24184a';
const line = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const half = () => {
  const dots = [[92, 210, 3], [168, 118, 2.4], [430, 96, 2.6], [512, 188, 3.2], [118, 330, 2.2], [486, 318, 2.4], [232, 70, 2], [370, 226, 2], [82, 430, 2.6], [522, 424, 2.2], [214, 214, 2.4], [388, 128, 2]]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffeedd" opacity=".85"/>`).join('');
  const cloud = `<path d="M34 150V34H222C226 66 198 82 176 74C176 104 142 116 122 100C120 128 92 138 74 126C70 144 50 154 34 150Z" fill="#b8a6e0" ${line}/>
    <path d="M150 74C146 58 164 48 174 60M98 100C92 82 112 70 124 84M58 128C50 114 62 100 76 108" fill="none" ${line} stroke-width="4"/>`;
  return `${dots}${cloud}<g transform="translate(600 0) scale(-1 1)">${cloud}</g>
    <polygon points="${star(300, 156, 8, 74, 25)}" fill="#e9a873" ${line}/>
    <polygon points="${star(164, 258, 8, 36, 12)}" fill="#fdf1e2" ${line} stroke-width="4"/>
    <polygon points="${star(436, 258, 8, 36, 12)}" fill="#fdf1e2" ${line} stroke-width="4"/>`;
};
const back = () => `<svg width="600" height="1000" viewBox="0 0 600 1000" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2359"/><stop offset=".5" stop-color="#8a4f93"/><stop offset="1" stop-color="#2c2359"/></linearGradient>
<clipPath id="k"><rect x="34" y="34" width="532" height="932" rx="20"/></clipPath><clipPath id="o"><path d="M152 500Q300 372 448 500Q300 628 152 500Z"/></clipPath></defs>
<rect width="600" height="1000" fill="${INK}"/><g clip-path="url(#k)"><rect width="600" height="1000" fill="url(#n)"/>
<circle cx="300" cy="500" r="215" fill="#e9b6c4" opacity=".28"/>
${half()}<g transform="rotate(180 300 500)">${half()}</g>
${Array.from({ length: 24 }, (_, i) => (i % 2
    ? `<path d="M300 336q-11 -16 0 -30q11 -14 0 -30" fill="none" stroke="#f6c987" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 15} 300 500)"/>`
    : `<path d="M288 338L300 262L312 338Z" fill="#f6c987" ${line} stroke-width="4" transform="rotate(${i * 15} 300 500)"/>`)).join('')}
<circle cx="300" cy="500" r="160" fill="#d4506f" ${line}/><circle cx="300" cy="500" r="142" fill="#5a3a86" ${line} stroke-width="4"/>
<path d="M152 500Q300 372 448 500Q300 628 152 500Z" fill="#fdf1e2" ${line} stroke-width="6"/>
<g clip-path="url(#o)"><circle cx="300" cy="500" r="56" fill="#8f7fd0" ${line}/>${Array.from({ length: 20 }, (_, i) => `<path d="M300 452v14" ${line} stroke-width="3.5" transform="rotate(${i * 18} 300 500)"/>`).join('')}
<polygon points="${star(300, 500, 8, 32, 14)}" fill="${INK}"/></g></g>
<rect x="34" y="34" width="532" height="932" rx="20" fill="none" stroke="#f6c987" stroke-width="6"/></svg>`;

const titled = (id, name, numeral) => {
  const text = name.toUpperCase();
  const image = fs.readFileSync(path.join(tmp, `${id}.png`)).toString('base64');
  return `<div style="width:600px;height:1000px;background:url(data:image/png;base64,${image})"><svg width="600" height="1000" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" text-anchor="middle" fill="#fbf3f4">
${numeral ? `<text x="300" y="54" font-size="28" letter-spacing="3" stroke="${INK}" stroke-width="10" stroke-linejoin="round" paint-order="stroke">${numeral}</text>` : ''}<text x="300" y="960" font-size="${text.length > 17 ? 27 : 30}" letter-spacing="3">${text}</text></svg></div>`;
};

if (cards.length) {
  const src = scans();
  const jobs = Math.max(1, Math.min(4, os.cpus().length));
  await Promise.all(Array.from({ length: jobs }, (_, j) => cards.filter((_card, i) => i % jobs === j).map(([id]) => id))
    .filter((ids) => ids.length)
    .map((ids) => promisify(execFile)('python3', [path.join(HERE, 'card-art', 'engraving.py'), src, tmp, ...ids], { env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' } })));
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 600, height: 1000 } });
await page.setContent('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700&display=swap"><style>html,body{margin:0}svg{display:block}</style><div id="c"><b style="font-family:\'Plus Jakarta Sans\'">ąęłóśżźć</b></div>', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
fs.mkdirSync(OUT, { recursive: true });
const save = async (id, markup) => {
  await page.evaluate(async (html) => {
    document.getElementById('c').innerHTML = html;
    await document.fonts.ready;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  }, markup);
  await page.screenshot({ path: path.join(tmp, `gotowe-${id}.png`) });
};
if (!only.length || only.includes('card-back')) await save('card-back', back());
for (const [id, name, numeral] of cards) await save(id, titled(id, name, numeral));
await browser.close();
// progresywny JPEG z optymalizacją jest o kilkanaście procent lżejszy niż zapis z przeglądarki
execFileSync('python3', ['-c', `import cv2, glob, os, sys
for f in glob.glob(sys.argv[1] + '/gotowe-*.png'):
    cv2.imwrite(os.path.join(sys.argv[2], os.path.basename(f)[7:-4] + '.jpg'), cv2.imread(f), [cv2.IMWRITE_JPEG_QUALITY, 72, cv2.IMWRITE_JPEG_OPTIMIZE, 1, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])`, tmp, OUT]);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Zapisano ilustracje w ${OUT}`);
