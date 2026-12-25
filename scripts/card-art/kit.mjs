// Wspólna paleta, prymitywy i symbole. Płótno karty: 600×1000; tytuł zajmuje dół (y > 870).
export const C = {
  cream: '#f7e3bd', peach: '#f6c295', gold: '#e9a86f', coral: '#e67388', rose: '#cf5d86',
  wine: '#963a6e', plum: '#4a2068', violet: '#6f4a9c', lilac: '#ab8fd6', silver: '#cdd2f4',
  steel: '#8f95cd', blue: '#55649f', navy: '#2d2a5c', ink: '#211645', skin: '#efb49c', white: '#fbf3f4',
  green: '#6f9a8b', leaf: '#4d7a74', brown: '#8a4f63', red: '#c4456b', yellow: '#f5cd7c', sky: '#8f9bd6', sea: '#6479b8',
};

const mix = (hex, to, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - t) + parseInt(to.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const GRAD = new Map(Object.entries(C).map(([k, v]) => [v, `url(#g-${k})`]));
export const gradientDefs = () => Object.entries(C).map(([k, v]) =>
  `<linearGradient id="g-${k}" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${mix(v, '#ffffff', 0.16)}"/><stop offset="1" stop-color="${mix(v, '#3a1760', 0.24)}"/></linearGradient>`).join('');

export const el = (tag, attrs, inner = '') =>
  `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${k === 'fill' ? GRAD.get(v) ?? v : v}"`).join(' ')}>${inner}</${tag}>`;
export const circle = (cx, cy, r, fill, x = {}) => el('circle', { cx, cy, r, fill, ...x });
export const ellipse = (cx, cy, rx, ry, fill, x = {}) => el('ellipse', { cx, cy, rx, ry, fill, ...x });
export const rect = (x, y, width, height, fill, rx = 0, e = {}) => el('rect', { x, y, width, height, fill, rx, ...e });
export const p = (d, fill, x = {}) => el('path', { d, fill, ...x });
export const line = (d, stroke, sw, x = {}) => el('path', { d, fill: 'none', stroke, 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...x });
export const g = (transform, ...inner) => el('g', { transform }, inner.join(''));
export const at = (x, y, s, ...inner) => g(`translate(${x} ${y}) scale(${s})`, ...inner);
export const rot = (a, x, y, ...inner) => g(`rotate(${a} ${x} ${y})`, ...inner);
export const fade = (op, ...inner) => el('g', { opacity: op }, inner.join(''));
export const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const each = (list, fn) => list.map((v, i) => fn(...v, i)).join('');

// ── niebo i krajobraz ──
export const star4 = (x, y, r, fill = C.cream, op = 1) =>
  p(`M${x} ${y - r}Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y}Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r}Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y}Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z`, fill, { opacity: op });
export const star = (x, y, n, R, r, fill = C.cream) =>
  p('M' + Array.from({ length: n * 2 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    const d = i % 2 ? r : R;
    return `${(x + Math.cos(a) * d).toFixed(1)} ${(y + Math.sin(a) * d).toFixed(1)}`;
  }).join('L') + 'Z', fill);
export const rays = (x, y, r1, r2, n, stroke = C.cream, sw = 6, op = 0.8) =>
  fade(op, times(n, (i) => {
    const a = (i * 2 * Math.PI) / n;
    const r = i % 2 ? r2 * 0.82 : r2;
    return line(`M${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`, stroke, sw);
  }));
export const glow = (x, y, r, color = C.cream, op = 0.5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow-${color === C.coral ? 'c' : 'w'})" opacity="${op}"/>`;
/** Aureola z listków (jak przy Asie Mieczy na wzorze). */
export const halo = (x, y, r, n = 18, fill = C.cream) =>
  fade(0.55, times(n, (i) => rot((i * 360) / n, x, y, ellipse(x, y - r, r * 0.09, r * 0.28, fill))));
export const cloud = (x, y, s = 1, fill = C.lilac, op = 0.45) =>
  el('g', { transform: `translate(${x} ${y}) scale(${s})`, opacity: op },
    p('M-130 50C-135 10 -100 -5 -72 4C-70 -40 -20 -62 18 -38C40 -66 100 -52 98 -6C130 -12 148 20 138 50Z', fill));
export const clouds = (y, fill = C.lilac, op = 0.4) => cloud(70, y, 1.2, fill, op) + cloud(330, y + 55, 1.5, fill, op * 0.8) + cloud(550, y - 10, 1.25, fill, op);
export const hills = (y, a = C.violet, b = C.plum) =>
  p(`M0 ${y}Q150 ${y - 80} 320 ${y - 8}T600 ${y - 30}V1000H0Z`, a) + p(`M0 ${y + 60}Q200 ${y - 5} 400 ${y + 55}T600 ${y + 35}V1000H0Z`, b);
export const ground = (y, fill = C.plum) => p(`M0 ${y}Q300 ${y - 34} 600 ${y}V1000H0Z`, fill);
export const mountain = (x, y, w, h, fill = C.violet, snow = true) =>
  p(`M${x - w / 2} ${y}L${x} ${y - h}L${x + w / 2} ${y}Z`, fill) +
  (snow ? p(`M${x} ${y - h}L${x + w * 0.13} ${y - h * 0.74}L${x + w * 0.04} ${y - h * 0.79}L${x - w * 0.03} ${y - h * 0.7}L${x - w * 0.13} ${y - h * 0.74}Z`, C.silver) : '');
export const water = (y, fill = C.sea, h = 1000 - y) =>
  rect(0, y, 600, h, fill) + times(4, (i) => line(`M${30 + i * 40} ${y + 18 + i * 26}q30 -12 60 0t60 0M${340 + i * 22} ${y + 30 + i * 24}q30 -12 60 0t60 0`, C.silver, 5, { opacity: 0.55 }));
export const waves = (y, fill = C.sea) => p(`M0 ${y}q50 -36 100 0t100 0t100 0t100 0t100 0t100 0V1000H0Z`, fill) + line(`M0 ${y + 34}q50 -30 100 0t100 0t100 0t100 0t100 0t100 0`, C.silver, 5, { opacity: 0.5 });
export const river = (x, y, fill = C.sky) => p(`M${x} ${y}C${x + 40} ${y + 50} ${x - 80} ${y + 90} ${x - 40} ${1000}H${x + 90}C${x + 20} ${y + 100} ${x + 110} ${y + 60} ${x + 14} ${y}Z`, fill, { opacity: 0.85 });
export const path = (x, y, fill = C.gold) => p(`M${x} ${y}C${x + 50} ${y + 40} ${x - 70} ${y + 100} ${x - 60} 1000H${x + 60}C${x + 10} ${y + 110} ${x + 110} ${y + 50} ${x + 12} ${y}Z`, fill, { opacity: 0.8 });
export const sun = (x, y, r, fill = C.yellow, n = 14) => glow(x, y, r * 2.4) + rays(x, y, r * 1.2, r * 1.8, n, C.cream, Math.max(4, r / 9)) + circle(x, y, r, fill);
export const crescent = (x, y, r, fill = C.cream, a = 0) => rot(a, x, y, p(`M${x} ${y - r}A${r} ${r} 0 1 0 ${x} ${y + r}A${r * 1.35} ${r * 1.35} 0 0 1 ${x} ${y - r}Z`, fill));
export const bird = (x, y, s = 1, fill = C.ink) => line(`M${x - 18 * s} ${y - 6 * s}Q${x - 8 * s} ${y - 12 * s} ${x} ${y}Q${x + 8 * s} ${y - 12 * s} ${x + 18 * s} ${y - 6 * s}`, fill, 4 * s);
export const tree = (x, y, s = 1, fill = C.leaf, bend = 0) => at(x, y, s, line(`M0 0Q${bend * 0.3} -50 ${bend} -95`, C.brown, 14), circle(bend, -125, 45, fill), circle(bend - 28, -100, 30, fill), circle(bend + 30, -102, 32, fill));
export const cypress = (x, y, s = 1, fill = C.leaf) => at(x, y, s, rect(-5, -20, 10, 22, C.brown), ellipse(0, -80, 24, 72, fill));
export const house = (x, y, s = 1) => at(x, y, s, rect(-30, -40, 60, 40, C.cream), p('M-40 -38L0 -76L40 -38Z', C.red), rect(-8, -24, 16, 24, C.plum, 8));
export const castle = (x, y, s = 1, fill = C.silver) => at(x, y, s,
  rect(-50, -55, 100, 55, fill), rect(-64, -90, 30, 90, fill), rect(34, -90, 30, 90, fill), rect(-18, -108, 36, 60, fill),
  p('M-68 -88L-49 -125L-30 -88ZM30 -88L49 -125L68 -88ZM-24 -106L0 -148L24 -106Z', C.red), rect(-10, -30, 20, 30, C.plum, 10));
/** Kamienny most z trzema łukami; (x, y) to lewy koniec jezdni, h — wysokość do wody. */
export const bridge = (x, y, w, h, fill = C.silver) => {
  const span = w / 3;
  const arch = (i) => `M${x + span * i + 9} ${y + h}V${y + h * 0.62}A${span / 2 - 9} ${h * 0.42} 0 0 1 ${x + span * (i + 1) - 9} ${y + h * 0.62}V${y + h}Z`;
  return p(`M${x} ${y}H${x + w}V${y + h}H${x}Z${arch(0)}${arch(1)}${arch(2)}`, fill, { 'fill-rule': 'evenodd' }) +
    rect(x - 6, y - 12, w + 12, 13, C.steel, 5) + times(4, (i) => rect(x + span * i - 9, y - 24, 18, 26, fill, 4));
};
export const tower = (x, y, h = 200, fill = C.steel) => rect(x - 28, y - h, 56, h, fill) + p(`M${x - 36} ${y - h}v-30h16v12h12v-12h16v12h12v-12h16v30Z`, fill) + rect(x - 9, y - h + 30, 18, 34, C.ink, 9);
export const pillar = (x, y, h, fill = C.steel) => rect(x - 28, y, 56, h, fill, 6) + rect(x - 40, y - 20, 80, 24, fill, 8) + rect(x - 40, y + h - 4, 80, 24, fill, 8) + line(`M${x - 9} ${y + 20}V${y + h - 20}M${x + 11} ${y + 20}V${y + h - 20}`, C.ink, 4, { opacity: 0.25 });
export const boat = (x, y, s = 1) => at(x, y, s, p('M-45 0H45L30 20H-30Z', C.brown), line('M0 0V-55', C.cream, 4), p('M3 -55L38 -8H3Z', C.white));
export const ship = (x, y, s = 1) => at(x, y, s, p('M-60 0H60L42 24H-42Z', C.brown), each([[-32, 50], [2, 70], [34, 46]], (mx, h) => line(`M${mx} 0V${-h - 6}`, C.cream, 4) + p(`M${mx + 3} ${-h}Q${mx + 34} ${-h / 2} ${mx + 3} -8Z`, C.white)));

// ── rośliny ──
export const rose = (x, y, r = 16, fill = C.red) => circle(x, y, r, fill) + line(`M${x - r * 0.5} ${y}q${r * 0.5} ${-r * 0.7} ${r} 0q${-r * 0.3} ${r * 0.6} ${-r * 0.7} ${r * 0.1}`, C.cream, r * 0.16) + ellipse(x - r, y + r * 0.7, r * 0.6, r * 0.25, C.leaf) + ellipse(x + r, y + r * 0.7, r * 0.6, r * 0.25, C.leaf);
export const lily = (x, y, r = 18) => each([[-40], [0], [40]], (a) => rot(a, x, y + r, ellipse(x, y, r * 0.34, r, C.white))) + circle(x, y + r * 0.8, r * 0.2, C.yellow);
export const flower = (x, y, r = 10, fill = C.cream) => star(x, y, 6, r, r * 0.45, fill) + circle(x, y, r * 0.3, C.gold);
export const sunflower = (x, y, r = 22) => line(`M${x} ${y}v${r * 3}`, C.leaf, r * 0.25) + times(12, (i) => rot(i * 30, x, y, ellipse(x, y - r, r * 0.24, r * 0.55, C.yellow))) + circle(x, y, r * 0.62, C.brown);
export const leaf = (x, y, a, s = 1, fill = C.green) => rot(a, x, y, p(`M${x} ${y}q${10 * s} ${-9 * s} ${24 * s} 0q${-14 * s} ${9 * s} ${-24 * s} 0Z`, fill));
export const garland = (x1, y1, x2, y2, sag, n = 9) => line(`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}`, C.leaf, 9) +
  times(n, (i) => { const t = (i + 0.5) / n; const x = x1 + (x2 - x1) * t; const y = y1 + (y2 - y1) * t + 4 * sag * t * (1 - t); return i % 3 === 0 ? rose(x, y, 11) : i % 3 === 1 ? leaf(x - 10, y, 30, 1.1) : circle(x, y, 9, C.gold); });
export const wheat = (x, y, s = 1) => at(x, y, s, line('M0 0V-70', C.gold, 4), times(4, (i) => ellipse(-7, -48 - i * 13, 5, 10, C.yellow, { transform: `rotate(-30 -7 ${-48 - i * 13})` }) + ellipse(7, -48 - i * 13, 5, 10, C.yellow, { transform: `rotate(30 7 ${-48 - i * 13})` })), ellipse(0, -100, 5, 11, C.yellow));
export const grapes = (x, y, s = 1) => at(x, y, s, each([[-10, 0], [0, 0], [10, 0], [-5, 10], [5, 10], [0, 20]], (a, b) => circle(a, b, 7, C.lilac)), leaf(0, -8, -30, 1.2));
export const pomegranate = (x, y, r = 14) => circle(x, y, r, C.red) + p(`M${x - 6} ${y - r}l2 -8l4 6l4 -6l2 8Z`, C.red) + circle(x - 4, y, 2.5, C.cream) + circle(x + 4, y + 4, 2.5, C.cream);

// ── przedmioty ──
export const wand = (len = 420) =>
  rect(-9, -len / 2, 18, len, C.cream, 9) + rect(-13, -len / 2 + 26, 26, 12, C.peach, 6) + rect(-12, len / 2 - 40, 24, 10, C.peach, 5) +
  p(`M0 ${-len / 2 - 46}C14 ${-len / 2 - 30} 12 ${-len / 2 - 14} 0 ${-len / 2 - 2}C-12 ${-len / 2 - 14} -14 ${-len / 2 - 30} 0 ${-len / 2 - 46}Z`, C.cream) +
  p(`M-4 ${-len / 2}C-28 ${-len / 2 - 4} -30 ${-len / 2 - 22} -24 ${-len / 2 - 34}C-20 ${-len / 2 - 20} -8 ${-len / 2 - 18} -4 ${-len / 2}ZM4 ${-len / 2}C28 ${-len / 2 - 4} 30 ${-len / 2 - 22} 24 ${-len / 2 - 34}C20 ${-len / 2 - 20} 8 ${-len / 2 - 18} 4 ${-len / 2}Z`, C.cream) +
  circle(0, len / 2 + 4, 11, C.peach);
/** Kwitnąca buława między dwoma punktami. */
export const staff = (x1, y1, x2, y2, s = 1) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  return g(`translate(${(x1 + x2) / 2} ${(y1 + y2) / 2}) rotate(${(Math.atan2(x1 - x2, y2 - y1) * 180) / Math.PI}) scale(${s} 1)`, wand(len), leaf(8, -len * 0.18, -30, 1), leaf(-8, len * 0.08, 210, 1));
};
export const sword = (len = 420, wings = false) => {
  const t = -len / 2;
  const b = len / 2;
  return p(`M0 ${t}L17 ${t + 50}V${b - 90}H-17V${t + 50}Z`, C.silver) + p(`M0 ${t}L17 ${t + 50}V${b - 90}H0Z`, C.steel) +
    (wings
      ? p(`M0 ${b - 98}C30 ${b - 118} 70 ${b - 100} 100 ${b - 98}C80 ${b - 72} 40 ${b - 66} 0 ${b - 70}C-40 ${b - 66} -80 ${b - 72} -100 ${b - 98}C-70 ${b - 100} -30 ${b - 118} 0 ${b - 98}Z`, C.lilac) + circle(0, b - 92, 16, C.violet)
      : rect(-44, b - 92, 88, 17, C.lilac, 8) + circle(-44, b - 84, 11, C.lilac) + circle(44, b - 84, 11, C.lilac)) +
    rect(-9, b - 75, 18, 60, C.violet, 6) + circle(0, b - 8, 15, C.lilac);
};
export const blade = (x, y, a, s = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, sword(400));
export const cup = (mark = '') =>
  p('M-52 -62H52C52 -5 30 26 0 30C-30 26 -52 -5 -52 -62Z', C.peach) + p('M0 -62H52C52 -5 30 26 0 30Z', C.gold, { opacity: 0.7 }) +
  ellipse(0, -62, 52, 13, C.cream) + ellipse(0, -61, 42, 8, C.wine) + rect(-8, 26, 16, 40, C.peach, 4) + circle(0, 44, 13, C.cream) +
  p('M-40 80C-30 62 30 62 40 80Z', C.peach) + rect(-42, 76, 84, 10, C.gold, 5) +
  (mark ? line(mark, C.wine, 5) : star4(0, -20, 14, C.white, 0.85));
export const goblet = (x, y, s = 1, mark) => at(x, y, s, cup(mark));
export const coin = () => circle(0, 0, 66, C.gold) + circle(0, -3, 62, C.peach) + circle(0, -3, 49, 'none', { stroke: C.cream, 'stroke-width': 5 }) + line('M0 -45L25 31L-40 -16H40L-25 31Z', C.wine, 6);
export const penta = (x, y, s = 0.6) => at(x, y, s, coin());
export const lemniscate = (x, y, s = 1, color = C.cream, sw = 8) => line(`M${x} ${y}c${-18 * s} ${-30 * s} ${-64 * s} ${-26 * s} ${-64 * s} 0s${46 * s} ${30 * s} ${64 * s} 0c${18 * s} ${-30 * s} ${64 * s} ${-26 * s} ${64 * s} 0s${-46 * s} ${30 * s} ${-64 * s} 0Z`, color, sw);
export const crown = (x, y, s = 1, fill = C.yellow) => at(x, y, s, p('M-34 0L-40 -40L-18 -18L0 -48L18 -18L40 -40L34 0Z', fill), rect(-34, -5, 68, 12, C.gold, 4), circle(0, -50, 6, C.cream), circle(-40, -42, 5, C.cream), circle(40, -42, 5, C.cream));
export const wing = (x, y, dir, s = 1, a = C.lilac, b = C.silver) => g(`translate(${x} ${y}) scale(${dir * s} ${s})`,
  each([[-42, 210], [-24, 200], [-6, 180], [12, 150], [30, 115]], (r, len, i) => g(`rotate(${r})`, ellipse(len / 2, 0, len / 2, 23, i % 2 ? b : a))), circle(14, 0, 26, b));
export const batwing = (x, y, dir, s = 1) => g(`translate(${x} ${y}) scale(${dir * s} ${s})`, p('M0 0C70 -150 190 -170 240 -150C215 -120 215 -105 230 -85C195 -80 190 -55 200 -35C165 -35 155 -12 160 12C120 8 100 30 98 55C60 45 20 40 0 0Z', C.ink), line('M20 0C80 -80 150 -115 210 -125M28 12C80 -35 130 -55 180 -62', C.violet, 5, { opacity: 0.5 }));
export const flag = (x, y, h, cloth, mark = '') => line(`M${x} ${y}v${-h}`, C.cream, 7) + p(`M${x + 3} ${y - h}q30 -12 60 0t60 0v70q-30 12 -60 0t-60 0Z`, cloth) + mark;
export const drops = (pts, fill = C.cream, r = 7) => each(pts, (x, y) => p(`M${x} ${y - r * 1.8}Q${x + r} ${y - r * 0.3} ${x + r} ${y + r * 0.2}A${r} ${r} 0 0 1 ${x - r} ${y + r * 0.2}Q${x - r} ${y - r * 0.3} ${x} ${y - r * 1.8}Z`, fill));
export const hand = (x, y, r = 14) => circle(x, y, r, C.skin);
/** Dłoń wysuwająca się z obłoku. */
export const cloudHand = (x, y, dir = 1) => line(`M${x - 130 * dir} ${y + 26}L${x - 14 * dir} ${y + 4}`, C.silver, 40) + cloud(x - 140 * dir, y - 4, 0.75, C.silver, 0.95) + hand(x, y, 24) + line(`M${x + 4 * dir} ${y - 12}l${22 * dir} 6M${x + 6 * dir} ${y + 4}l${22 * dir} 4M${x + 4 * dir} ${y + 18}l${18 * dir} 2`, C.skin, 11);

// ── postacie ──
const hairs = (long, fill) => (long ? p('M0 -258C-42 -258 -28 -200 -46 -150Q0 -138 46 -150C28 -200 42 -258 0 -258Z', fill) : '');
/**
 * Postać ze stopami w (x, y), wysokość ok. 260·s.
 * o.hands = [[lx,ly],[rx,ry]] we współrzędnych postaci; o.long — szata do ziemi.
 */
export function person(x, y, s, o = {}) {
  const { robe = C.violet, legs = C.navy, long = false, hair = C.ink, longHair = false, skin = C.skin, trim = C.gold,
    hands = [[-52, -105], [52, -105]], sleeve = robe, hat = '', cape = '', beard = '', flip = 1, shoe = C.ink, blind = false, sit = false } = o;
  const [[lx, ly], [rx, ry]] = hands;
  const lower = sit
    ? p('M-40 -110H40L58 -62H-58Z', robe) + rect(-52, -70, 34, 70, long ? robe : legs, 12) + rect(18, -70, 34, 70, long ? robe : legs, 12) + ellipse(-36, 0, 24, 11, shoe) + ellipse(36, 0, 24, 11, shoe)
    : long
      ? p('M-32 -150H32L66 -4Q0 16 -66 -4Z', robe) + line('M0 -130L8 0', trim, 6, { opacity: 0.7 })
      : line('M-16 -100L-22 -6M16 -100L22 -6', legs, 24) + ellipse(-26, -2, 23, 11, shoe) + ellipse(26, -2, 23, 11, shoe) + p('M-32 -150H32L48 -72Q0 -60 -48 -72Z', robe);
  return g(`translate(${x} ${y}) scale(${s * flip} ${s})`,
    cape ? p('M-30 -196C-60 -150 -78 -80 -86 -18Q0 4 86 -18C78 -80 60 -150 30 -196Z', cape) : '',
    hairs(longHair, hair), lower,
    p('M-34 -186Q-34 -202 0 -202Q34 -202 34 -186L32 -106H-32Z', robe), rect(-33, -122, 66, 13, trim, 6),
    line(`M-28 -184Q${(lx - 40) / 2} ${(ly - 160) / 2} ${lx} ${ly}M28 -184Q${(rx + 40) / 2} ${(ry - 160) / 2} ${rx} ${ry}`, sleeve, 20),
    hand(lx, ly, 12), hand(rx, ry, 12),
    rect(-9, -212, 18, 16, skin), circle(0, -230, 26, skin),
    p('M-29 -226C-34 -266 34 -266 29 -226Q6 -248 -29 -226Z', hair),
    blind ? rect(-28, -240, 56, 13, C.white, 4) : '',
    beard ? p(`M-22 -224Q0 -208 22 -224Q22 -170 0 -156Q-22 -170 -22 -224Z`, beard) : '',
    hat === 'crown' ? crown(0, -250, 0.68) : '',
    hat === 'cap' ? p('M-30 -244Q-14 -282 30 -250Q0 -256 -30 -244Z', trim) : '',
    hat === 'feather' ? p('M-30 -244Q-14 -282 30 -250Q0 -256 -30 -244Z', trim) + line('M8 -264Q40 -300 62 -282', C.red, 9) : '',
    hat === 'hood' ? p('M-38 -198C-50 -280 50 -280 38 -198L26 -208C32 -262 -32 -262 -26 -208Z', robe) : '',
    hat === 'wreath' ? times(9, (i) => circle(-28 + i * 7, -250 - Math.sin((i / 8) * Math.PI) * 9, 6, i % 2 ? C.leaf : C.rose)) : '',
  );
}
export const child = (x, y, s, o = {}) => person(x, y, s * 0.68, o);
export const throne = (x, y, w = 300, h = 430, fill = C.steel) => rect(x - w / 2, y - h, w, h, fill, 36) + rect(x - w / 2 + 22, y - h + 24, w - 44, h - 24, C.ink, 24, { opacity: 0.28 }) + rect(x - w / 2 - 20, y - 130, 56, 130, fill, 14) + rect(x + w / 2 - 36, y - 130, 56, 130, fill, 14);

// ── zwierzęta ──
export const horse = (x, y, s = 1, fill = C.white, mane = C.peach, dir = 1) => g(`translate(${x} ${y}) scale(${s * dir} ${s}) translate(-300 -790)`,
  p('M150 640C150 560 220 545 300 555C350 560 370 540 385 480L395 420L420 440L470 470Q490 500 465 515L425 500C420 575 430 620 390 660L400 790H368L350 690L300 690L285 790H253L260 680L215 670L190 720L205 790H173L150 710Z', fill),
  p('M395 420C360 440 350 500 325 556C370 550 385 500 392 465Z', mane), p('M155 620C105 620 90 690 105 750C130 700 140 690 170 665Z', mane), circle(436, 462, 7, C.ink), line('M462 510L360 565', C.wine, 7));
export const lion = (x, y, s = 1, fill = C.gold) => at(x, y, s, ellipse(10, -45, 75, 46, fill), line('M75 -45Q120 -70 100 -115', fill, 13), star(-45, -95, 15, 68, 52, C.wine), circle(-45, -95, 42, C.peach), circle(-75, -128, 13, fill), circle(-15, -128, 13, fill), circle(-60, -102, 5, C.ink), circle(-30, -102, 5, C.ink), p('M-55 -84H-35L-45 -73Z', C.ink), line('M-45 -73q-8 12 -17 3M-45 -73q8 12 17 3', C.ink, 3), ellipse(-55, -4, 24, 12, C.peach), ellipse(25, -4, 24, 12, C.peach));
export const lionHead = (x, y, r = 22, fill = C.gold) => star(x, y, 12, r * 1.35, r, fill) + circle(x, y, r * 0.8, C.peach) + circle(x - r * 0.3, y - r * 0.15, 3, C.ink) + circle(x + r * 0.3, y - r * 0.15, 3, C.ink) + p(`M${x - 6} ${y + r * 0.2}h12l-6 8Z`, C.ink);
export const dog = (x, y, s = 1, fill = C.white, dir = 1, howl = false) => g(`translate(${x} ${y}) scale(${s * dir} ${s})`,
  ellipse(0, -38, 40, 22, fill), line('M-24 -30V-2M-6 -30V-2M16 -30V-2M30 -30V-2', fill, 9), line('M-36 -44q-24 -6 -20 -34', fill, 8),
  howl ? p('M20 -48L40 -92L52 -106L58 -88L50 -44Z', fill) : circle(38, -58, 19, fill) + ellipse(54, -52, 13, 9, fill), p(howl ? 'M34 -84L26 -106L46 -94Z' : 'M28 -70L26 -92L44 -74Z', fill), howl ? '' : circle(43, -62, 3, C.ink));
export const cat = (x, y, s = 1) => at(x, y, s, ellipse(0, -26, 24, 30, C.ink), circle(0, -66, 22, C.ink), p('M-22 -74L-20 -100L-4 -84ZM22 -74L20 -100L4 -84Z', C.ink), line('M20 -8q34 4 26 -34', C.ink, 9), circle(-8, -68, 4, C.yellow), circle(8, -68, 4, C.yellow));
export const ramHead = (x, y, s = 1, fill = C.silver) => at(x, y, s, line('M-12 -12C-44 -34 -52 14 -22 12M12 -12C44 -34 52 14 22 12', C.gold, 10), p('M-18 -16H18L9 24Q0 32 -9 24Z', fill), circle(-7, -2, 3, C.ink), circle(7, -2, 3, C.ink));
export const bullHead = (x, y, s = 1, fill = C.brown) => at(x, y, s, line('M-14 -12Q-38 -14 -34 -38M14 -12Q38 -14 34 -38', C.cream, 8), p('M-20 -18H20L14 20Q0 32 -14 20Z', fill), ellipse(0, 17, 12, 9, C.peach), circle(-8, -4, 3, C.ink), circle(8, -4, 3, C.ink));
export const eagle = (x, y, s = 1) => at(x, y, s, wing(-6, 0, -1, 0.2, C.brown, C.gold), wing(6, 0, 1, 0.2, C.brown, C.gold), ellipse(0, 6, 13, 22, C.brown), circle(0, -18, 11, C.cream), p('M7 -20l14 6l-14 4Z', C.yellow));
export const snake = (d, fill = C.green, sw = 12) => line(d, fill, sw);
export const fish = (x, y, s = 1, fill = C.sky, a = 0) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M-30 0Q0 -24 26 0Q0 24 -30 0Z', fill), p('M-28 0L-48 -17V17Z', fill), circle(12, -4, 4, C.ink));
export const butterfly = (x, y, s = 1, fill = C.yellow) => at(x, y, s, ellipse(-11, -6, 11, 14, fill, { transform: 'rotate(-25 -11 -6)' }), ellipse(11, -6, 11, 14, fill, { transform: 'rotate(25 11 -6)' }), ellipse(-8, 11, 7, 8, fill), ellipse(8, 11, 7, 8, fill), rect(-2, -14, 4, 30, C.ink, 2));
export const salamander = (x, y, s = 1, fill = C.ink, ring = false) => at(x, y, s, ring
  ? line('M14 -12A18 18 0 1 0 18 2', fill, 7) + circle(16, -10, 7, fill)
  : line('M-22 14q4 -16 18 -16t20 -16M-12 0l-10 -6M-6 4l4 11M8 -8l-3 -11M12 -6l11 4', fill, 6) + circle(18, -20, 7, fill));
