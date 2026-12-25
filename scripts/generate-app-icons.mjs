/** Ikony na ekran początkowy: litera „w” z logo i gwiazda z talii. Wymaga pakietu playwright. */
import { createRequire } from 'node:module';
import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

const logo = fs.readFileSync(new URL('../src/components/Logo.tsx', import.meta.url), 'utf8');
const letter = logo.match(/M56\.5 262\.5[^M]*Z/)[0];

/** `scale` to szerokość litery względem ikony; wersja maskowalna potrzebuje większego marginesu. */
const svg = (scale) => {
  const k = (512 * scale) / 251;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#5f4690"/>
  <g transform="translate(256 ${256 + 512 * 0.05}) scale(${k}) translate(-127.5 -171.5)" fill="#fbf4e6"><path d="${letter}"/></g>
  <path transform="translate(256 ${256 - 512 * scale * 0.46}) scale(${scale * 0.78})" fill="#f2c879" d="M0-56C6-16 16-6 56 0 16 6 6 16 0 56-6 16-16 6-56 0-16-6-6-16 0-56Z"/>
</svg>`;
};

const browser = await chromium.launch();
for (const [name, size, scale] of [
  ['icon-180', 180, 0.6],
  ['icon-192', 192, 0.6],
  ['icon-512', 512, 0.6],
  ['icon-maskable-512', 512, 0.48],
]) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<style>*{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg(scale)}`);
  await page.screenshot({ path: new URL(`../pwa/${name}.png`, import.meta.url).pathname });
}
await browser.close();
