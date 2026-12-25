// Generuje ikony słownika symboli (SVG) do src/assets/symbols/.
// Uruchomienie: node scripts/generate-symbol-icons.mjs
// Rysunki: scripts/card-art/symbols.mjs; paleta i kształty wspólne z ilustracjami kart: scripts/card-art/kit.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gradientDefs } from './card-art/kit.mjs';
import { SYMBOL_ICONS } from './card-art/symbols.mjs';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'symbols');
const DEFS = [
  ...gradientDefs().match(/<linearGradient.*?<\/linearGradient>/g),
  '<radialGradient id="glow-w"><stop offset="0" stop-color="#fff1d6" stop-opacity=".85"/><stop offset="1" stop-color="#fff1d6" stop-opacity="0"/></radialGradient>',
];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const [id, { bg, art }] of Object.entries(SYMBOL_ICONS)) {
  const body = `<path fill="${bg}" d="M0 0H240V240H0Z"/>${art}`
    .replace(/<(\w+)([^>]*)><\/\1>/g, '<$1$2/>')
    .replace(/ rx="0"/g, '')
    .replace(/\d+\.\d{2,}/g, (n) => String(+(+n).toFixed(2)));
  const defs = DEFS.filter((def) => body.includes(`url(#${def.match(/id="([^"]+)"/)[1]})`)).join('');
  fs.writeFileSync(path.join(OUT, `${id}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><defs>${defs}</defs>${body}</svg>\n`);
}
console.log(`Zapisano ${Object.keys(SYMBOL_ICONS).length} ikon w ${OUT}`);
