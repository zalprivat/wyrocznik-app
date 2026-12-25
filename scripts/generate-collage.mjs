// Generuje wycinanki do kolaży w tle (WebP z przezroczystością) do src/assets/collage/.
// Uruchomienie: node scripts/generate-collage.mjs [nazwa…]   (wymaga Playwright z Chromium)
// Rysunki: scripts/collage-art/elements.mjs. Szarości zamieniane są na kreskowanie jak w miedziorycie.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ELEMENTS } from './collage-art/elements.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src', 'assets', 'collage');
const font = (file) => `data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'node_modules', file)).toString('base64')}`;
const FONTS = ['latin', 'latin-ext'].map((set) => `@font-face{font-family:'Marck Script';src:url(${font(`@fontsource/marck-script/files/marck-script-${set}-400-normal.woff2`)});${set === 'latin-ext' ? 'unicode-range:U+0100-02FF' : ''}}`).join('')
  + `@font-face{font-family:Newsreader;font-weight:200 800;src:url(${font('@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2')})}`;
const PAD = 12;

const svg = (w, h, scale, body, css = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round((w + PAD * 2) * scale)}" height="${Math.round((h + PAD * 2) * scale)}" viewBox="${-PAD} ${-PAD} ${w + PAD * 2} ${h + PAD * 2}"><style>${css}</style><defs>${[4, 14, 22].map((b) => `<filter id="b${b}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${b}"/></filter>`).join('')}</defs>${body}</svg>`;

/** Działa w przeglądarce: składa warstwy i kreskuje. */
async function engrave({ fill, tone, line, cut }) {
  const load = async (markup, white) => {
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup);
    await img.decode();
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const x = c.getContext('2d', { willReadFrequently: true });
    if (white) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
    // Kroje pisma w SVG dochodzą chwilę po obrazie, więc napis rysujemy z opóźnieniem.
    if (markup.includes('<text')) { x.drawImage(img, 0, 0); await new Promise((done) => setTimeout(done, 400)); if (white) x.fillRect(0, 0, c.width, c.height); }
    x.drawImage(img, 0, 0);
    return x.getImageData(0, 0, c.width, c.height);
  };
  const [F, T, K] = [await load(fill), await load(tone, true), await load(line, true)];
  const { width: W, height: H } = F;
  const cells = new Map();
  const cell = (i, j) => { const k = i * 7919 + j; if (!cells.has(k)) { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; cells.set(k, s - Math.floor(s)); } return cells.get(k); };
  const noise = (x, y) => { const i = Math.floor(x); const j = Math.floor(y); const u = x - i; const v = y - j; const a = u * u * (3 - 2 * u); const b = v * v * (3 - 2 * v); return (cell(i, j) * (1 - a) + cell(i + 1, j) * a) * (1 - b) + (cell(i, j + 1) * (1 - a) + cell(i + 1, j + 1) * a) * b; };
  const out = new ImageData(W, H);
  const ink = [38, 20, 44];
  const step = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const hatch = (x, y, angle, period, amount) => {
    if (amount <= 0) return 0;
    const phase = (x * Math.cos(angle) + y * Math.sin(angle)) / period;
    const d = Math.abs(phase - Math.floor(phase) - 0.5) * 2;
    const w = Math.min(0.92, amount);
    return 1 - step(w - 0.16, w + 0.16, d);
  };
  const solid = (x, y) => x >= 0 && y >= 0 && x < W && y < H && F.data[(y * W + x) * 4 + 3] > 100;
  const ringPts = Array.from({ length: 16 }, (_, i) => [Math.cos(i * 0.3927), Math.sin(i * 0.3927)]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const o = (y * W + x) * 4;
    const alpha = F.data[o + 3] / 255;
    let edge = 0;
    if (cut && alpha < 1) { const r = cut * (0.6 + noise(x / 16, y / 16) * 0.8); if (ringPts.some(([a, b]) => solid(Math.round(x + a * r), Math.round(y + b * r))) || solid(x, y)) edge = 1; }
    if (!alpha && !edge) continue;
    const dark = 1 - T.data[o] / 255;
    const wob = (noise(x / 40, y / 40) - 0.5) * 9 + dark * 9;
    const rough = (noise(x / 5, y / 5) - 0.5) * 0.22;
    const t = dark + rough * step(0.05, 0.3, dark);
    const a = Math.max(hatch(x + wob, y + wob, 1.02, 5.6, (t - 0.1) * 0.95), hatch(x - wob, y + wob, 2.2, 5.6, (t - 0.42) * 1.05), hatch(x, y + wob, 1.57, 5, (t - 0.66) * 1.5));
    const drawn = Math.max(a * 0.92, 1 - K.data[o] / 255) * alpha;
    const paper = 0.93 + noise(x / 90, y / 70) * 0.1 + (noise(x / 2.2, y / 2.2) - 0.5) * 0.07;
    for (let c = 0; c < 3; c++) {
      const color = alpha ? F.data[o + c] * alpha + [242, 232, 214][c] * (1 - alpha) : [242, 232, 214][c];
      out.data[o + c] = Math.min(255, color * paper) * (1 - drawn) + ink[c] * drawn;
    }
    out.data[o + 3] = 255 * Math.max(alpha, edge);
  }
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  c.getContext('2d').putImageData(out, 0, 0);
  return c.toDataURL('image/webp', 0.72);
}

const only = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage();
fs.mkdirSync(OUT, { recursive: true });
for (const [name, [w, h, layers, width, { cut = 5 } = {}]] of Object.entries(ELEMENTS)) {
  if (only.length && !only.includes(name)) continue;
  const scale = width / (w + PAD * 2);
  const uri = await page.evaluate(engrave, {
    cut,
    fill: svg(w, h, scale, layers.fill), tone: svg(w, h, scale, layers.tone),
    line: svg(w, h, scale, layers.line, `${/<text/.test(layers.line) ? FONTS : ''}.cover *{fill:#fff!important;stroke:none!important}`),
  });
  fs.writeFileSync(path.join(OUT, `${name}.webp`), Buffer.from(uri.split(',')[1], 'base64'));
}
await browser.close();
console.log(`Gotowe: ${OUT}`);
