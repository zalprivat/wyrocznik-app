// Wycinanki do kolaży w tle. Każdy element ma trzy warstwy:
//   fill — sylwetka i kolor papieru, tone — szarości zamieniane na kreskowanie, line — gotowy rysunek kreską.
const INK = '#000';
const f = (n) => +n.toFixed(1);
const P = (d, a = '') => `<path d="${d}" ${a}/>`;
const L = (d, w = 3, a = '') => P(d, `fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}`);
const O = (x, y, r, a = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${a}/>`;
const E = (x, y, rx, ry, a = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" ${a}/>`;
const G = (t, s) => `<g transform="${t}">${s}</g>`;
const dark = (v) => `fill="#000" fill-opacity="${v}"`;
const blur = (n, s) => `<g filter="url(#b${n})">${s}</g>`;
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const merge = (...parts) => ({ fill: parts.map((q) => q.fill ?? '').join(''), tone: parts.map((q) => q.tone ?? '').join(''), line: parts.map((q) => q.line ?? '').join('') });
const move = (t, q) => ({ fill: G(t, q.fill ?? ''), tone: G(t, q.tone ?? ''), line: G(t, q.line ?? '') });
/** Element zasłaniający to, co pod nim: biel w tonie i wymazanie kreski robi generator przez klasę „cover”. */
const cover = (shape, q) => ({ fill: q.fill ?? '', tone: `<g fill="#fff">${shape}</g>${q.tone ?? ''}`, line: `<g class="cover">${shape}</g>${q.line ?? ''}` });
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const TAN = '#cbb083';
const BRASS = '#d6c08a';
const GOLD = '#d6a64f';
const IVORY = '#e6d8b8';
const LILAC = '#b9a3cf';

// ── twarz ──
const face = (lid = 0) => {
  const eye = (m) => G(`translate(${72 * m} -34) scale(${m} 1)`,
    lid
      ? P('M-40 4Q0 26 42 -2Q0 -30 -40 4Z', dark(0.35))
      : P('M-40 2Q-4 -30 42 -2Q2 24 -40 2Z', 'fill="#fff"') + O(2, -3, 15, dark(0.75)));
  const eyeLine = (m) => G(`translate(${72 * m} -34) scale(${m} 1)`,
    (lid
      ? L('M-42 4Q0 30 44 -2', 5) + times(7, (i) => L(`M${-28 + i * 10} ${f(13 + Math.sin(((i + 0.8) / 7) * 3.1) * 6)}l${f(-4 + i * 1.6)} 11`, 2.4)) + L('M-40 -4Q0 -30 42 -8', 2.4)
      : L('M-42 3Q-4 -31 45 -3', 5.5) + L('M-40 2Q2 25 42 -2', 2.4) + O(2, -3, 15, 'fill="none" stroke="#000" stroke-width="2.4"') + O(2, -3, 7.5, 'fill="#000"') + `<g class="cover">${O(7, -8, 3.6)}</g>`
        + times(6, (i) => L(`M${-26 + i * 11} ${f(-13 - Math.sin(((i + 1) / 7) * 3.1) * 7)}l${f(-5 + i * 2)} -9`, 2)) + times(5, (i) => L(`M${-20 + i * 11} ${f(14 + Math.sin(((i + 1) / 6) * 3.1) * 2)}l${-2 + i} 6`, 1.6)))
      + L('M-38 -17Q0 -47 46 -16', 2.4) + P('M-52 -40Q-4 -78 62 -40Q0 -60 -50 -29Z', 'fill="#000"') + L('M-34 20Q4 40 40 18', 1.8));
  return {
    tone: blur(14, P('M-24 -60Q-34 20 -40 58L-12 66L-8 -40Z', dark(0.5)) + E(-72, -44, 54, 24, dark(0.45)) + E(72, -44, 50, 22, dark(0.3)) + E(0, 144, 40, 12, dark(0.45)) + P('M-128 20Q-110 100 -60 140L-96 150Q-140 90 -128 20Z', dark(0.5)) + E(100, 70, 22, 44, dark(0.22)))
      + eye(-1) + eye(1)
      + blur(4, E(0, 70, 30, 9, dark(0.55)) + P('M-20 34Q-32 56 -24 66L-8 60Z', dark(0.4)))
      + P('M-46 104Q-22 84 0 94Q22 84 46 104Q0 110 -46 104Z', dark(0.72)) + P('M-44 105Q0 142 44 105Q0 112 -44 105Z', dark(0.42)) + E(10, 116, 14, 5, 'fill="#fff" fill-opacity=".6"'),
    line: eyeLine(-1) + eyeLine(1) + L('M-22 -36Q-22 16 -30 48Q-36 64 -20 67Q-10 64 0 72Q10 64 20 67Q36 64 28 48', 2.8) + L('M-19 65q7 -7 13 0M19 65q-7 -7 -13 0', 4)
      + L('M-50 103Q-22 84 0 94Q22 84 50 103M-52 102Q-24 108 0 105Q24 108 52 102', 3.4) + L('M-34 118Q0 142 34 118', 2.6) + L('M-20 148Q0 154 20 148M-6 78V88M6 78V88', 1.8),
  };
};
let gradients = 0;
/** Cień kuli oświetlonej z lewej od góry. */
const ball = (r, amount = 0.8) => { const id = `kula${gradients++}`; return `<radialGradient id="${id}" cx=".38" cy=".34" r=".74"><stop offset=".48" stop-opacity="0"/><stop offset=".74" stop-opacity="${f(amount * 10 * 0.42) / 10}"/><stop offset="1" stop-opacity="${amount}"/></radialGradient>${O(0, 0, r * 1.03, `fill="url(#${id})"`)}`; };

// ── gwiazdy ──
const facetStar = (n, R, r, color, turn = 0) => {
  const at = (a, d) => `${f(Math.cos(a) * d)} ${f(Math.sin(a) * d)}`;
  const step = Math.PI / n;
  const a0 = -Math.PI / 2 + turn;
  const long = (i) => (Array.isArray(R) ? R[i % R.length] : R);
  const outline = 'M' + Array.from({ length: n }, (_, i) => `${at(a0 + 2 * i * step, long(i))}L${at(a0 + (2 * i + 1) * step, r)}`).join('L') + 'Z';
  return {
    fill: P(outline, `fill="${color}"`),
    tone: times(n, (i) => P(`M0 0L${at(a0 + 2 * i * step, long(i))}L${at(a0 + (2 * i + 1) * step, r)}Z`, dark(i % 2 ? 0.78 : 0.62)) + P(`M0 0L${at(a0 + 2 * i * step, long(i))}L${at(a0 + (2 * i - 1) * step, r)}Z`, dark(0.12))),
    line: L(outline, 3) + times(n, (i) => L(`M0 0L${at(a0 + 2 * i * step, long(i))}`, 2) + L(`M0 0L${at(a0 + (2 * i + 1) * step, r)}`, 1.6)) + O(0, 0, r * 0.2, 'fill="#000"') + `<g class="cover">${O(0, 0, r * 0.09)}</g>`,
  };
};

// ── słońce i księżyce ──
const sun = (lid, color) => {
  const n = 28;
  const rays = Array.from({ length: n }, (_, i) => {
    const wavy = i % 2;
    const len = wavy ? 128 : 142;
    const d = wavy ? `M-20 -196C-34 -232 6 -250 -8 ${-196 - len * 0.62}C-14 ${-196 - len * 0.8} -2 ${-196 - len * 0.92} 14 ${-196 - len}C6 ${-196 - len * 0.7} 30 ${-196 - len * 0.6} 20 ${-196 - len * 0.38}C16 -226 26 -214 20 -196Z` : `M-23 -194L0 ${-196 - len}L23 -194Z`;
    const half = wavy ? `M2 -196C-14 -232 20 -250 6 ${-196 - len * 0.62}L14 ${-196 - len}C6 ${-196 - len * 0.7} 30 ${-196 - len * 0.6} 20 ${-196 - len * 0.38}C16 -226 26 -214 20 -196Z` : `M0 -194V${-196 - len}L23 -194Z`;
    const t = `rotate(${f((360 / n) * i)})`;
    return { fill: G(t, P(d, `fill="${color}"`)), tone: G(t, P(half, dark(0.74)) + blur(4, P('M-26 -190H26V-214H-26Z', dark(0.5)))), line: G(t, L(d, 3.4) + (wavy ? '' : L(`M0 -196V${-190 - len}`, 1.8))) };
  });
  return move('translate(360 360)', merge(...rays, cover(O(0, 0, 200), { fill: O(0, 0, 200, `fill="${color}"`), tone: ball(196, 0.8), line: O(0, 0, 200, 'fill="none" stroke="#000" stroke-width="5"') + O(0, 0, 190, 'fill="none" stroke="#000" stroke-width="1.8"') }), move('scale(1.12) translate(0 -8)', face(lid))));
};
const moonFace = move('translate(300 300)', merge({ fill: O(0, 0, 284, `fill="${TAN}"`), tone: ball(280, 0.88) + blur(22, E(-60, -190, 150, 40, dark(0.25))), line: O(0, 0, 284, 'fill="none" stroke="#000" stroke-width="5"') }, move('scale(1.62) translate(0 -8)', face())));
const CRESCENT = 'M430 44C200 -30 28 150 40 330C52 520 240 640 452 552C380 540 330 500 306 462C318 448 322 430 310 420C300 414 296 408 306 398C314 392 312 384 304 380C318 376 322 366 310 356C300 350 300 344 312 340C336 334 344 322 330 306C304 276 288 250 292 214C298 140 350 80 430 44Z';
const crescent = {
  fill: P(CRESCENT, `fill="${LILAC}"`),
  tone: blur(22, P('M430 44C200 -30 28 150 40 330C52 520 240 640 452 552C250 590 110 480 104 320C98 180 230 60 430 44Z', dark(0.85))) + blur(14, P('M300 220Q262 246 214 246L220 276Q280 280 312 300Z', dark(0.45)) + E(236, 400, 34, 48, dark(0.35)) + P('M306 462Q250 470 230 440L300 430Z', dark(0.4)))
    + P('M310 356Q286 358 270 372Q290 376 304 380Q318 376 310 356Z', dark(0.7)) + P('M306 398Q286 390 270 374L304 380Q314 388 306 398Z', dark(0.45)),
  line: L(CRESCENT, 5) + L('M226 268Q254 244 292 262Q262 282 226 268Z', 3.4) + P('M262 250Q280 250 284 262Q276 272 264 272Q256 262 262 250Z', 'fill="#000"') + L('M218 262Q254 230 294 250', 4.6) + P('M206 236Q250 204 294 226Q250 220 208 246Z', 'fill="#000"') + L('M264 372Q286 378 302 380', 3.4) + L('M312 340Q292 344 290 326Q298 316 308 322', 3) + L('M242 420Q262 452 296 450M196 300Q206 350 232 372', 2.2)
    + each([[128, 220, 20], [100, 330, 14], [150, 420, 24], [220, 510, 15], [196, 130, 13], [290, 78, 9], [320, 552, 10]], (x, y, r) => O(x, y, r, 'fill="none" stroke="#000" stroke-width="2.6"') + L(`M${x - r * 0.6} ${y + r * 0.5}A${r * 0.8} ${r * 0.8} 0 0 0 ${x + r * 0.7} ${y - r * 0.3}`, 2.4)),
};
function each(list, fn) { return list.map((v, i) => fn(...v, i)).join(''); }
const craters = Array.from({ length: 34 }, () => { const a = rnd() * 6.283; const d = Math.sqrt(rnd()) * 235; return [Math.cos(a) * d, Math.sin(a) * d, 5 + rnd() ** 2 * 26]; });
const moonGlobe = move('translate(300 300)', {
  fill: O(0, 0, 284, `fill="${BRASS}"`),
  tone: ball(280, 0.85) + blur(14, P('M-150 -120Q-60 -200 20 -130Q90 -60 30 -10Q-60 40 -120 0Q-190 -50 -150 -120Z', dark(0.55)) + P('M40 60Q130 20 170 90Q160 170 80 170Q10 130 40 60Z', dark(0.5)) + E(-90, 130, 60, 36, dark(0.45)) + E(130, -110, 40, 50, dark(0.4))) + each(craters, (x, y, r) => blur(4, O(x + r * 0.2, y + r * 0.2, r * 0.7, dark(0.5)))),
  line: O(0, 0, 284, 'fill="none" stroke="#000" stroke-width="5"') + each(craters, (x, y, r) => O(x, y, r, 'fill="none" stroke="#000" stroke-width="1.8"') + (r > 17 ? times(14, (i) => { const a = i * 0.449; return L(`M${f(x + Math.cos(a) * r * 1.2)} ${f(y + Math.sin(a) * r * 1.2)}L${f(x + Math.cos(a) * r * (1.6 + (i % 3) * 0.35))} ${f(y + Math.sin(a) * r * (1.6 + (i % 3) * 0.35))}`, 1.5); }) : '')),
});

// ── planety ──
const planet = (r, kind, color = IVORY) => cover(O(0, 0, r), {
  fill: O(0, 0, r, `fill="${color}"`),
  tone: `<clipPath id="pl${r}${kind}">${O(0, 0, r)}</clipPath><g clip-path="url(#pl${r}${kind})">${blur(4, O(r * 0.5, r * 0.4, r * 0.75, dark(0.5)))}${kind === 1 ? times(4, (i) => E(0, -r * 0.7 + i * r * 0.45, r * 1.1, r * 0.1, dark(0.6))) : kind === 2 ? P(`M${-r} ${-r * 0.2}Q${-r * 0.3} ${-r * 0.8} ${r * 0.2} ${-r * 0.3}Q${r * 0.1} ${r * 0.4} ${-r * 0.5} ${r * 0.3}Z`, dark(0.75)) : kind === 3 ? O(0, 0, r, dark(0.7)) : ''}</g>`,
  line: O(0, 0, r, 'fill="none" stroke="#000" stroke-width="3"'),
});
const saturn = (r, color = IVORY) => {
  const ring = (y) => `M${-r * 1.75} 0A${r * 1.75} ${r * 0.52} 0 0 ${y} ${r * 1.75} 0`;
  return move('rotate(18)', merge(
    { fill: P(`${ring(1)}A${r * 1.75} ${r * 0.52} 0 0 1 ${-r * 1.75} 0ZM${-r * 1.3} 0A${r * 1.3} ${r * 0.3} 0 0 0 ${r * 1.3} 0A${r * 1.3} ${r * 0.3} 0 0 0 ${-r * 1.3} 0Z`, `fill="${color}" fill-rule="evenodd"`), line: L(ring(1), 3) + L(`M${-r * 1.3} 0A${r * 1.3} ${r * 0.3} 0 0 1 ${r * 1.3} 0`, 2.4) },
    planet(r, 1, color),
    cover(P(`${ring(0)}L${r * 1.3} 0A${r * 1.3} ${r * 0.3} 0 0 1 ${-r * 1.3} 0Z`), { fill: P(`${ring(0)}L${r * 1.3} 0A${r * 1.3} ${r * 0.3} 0 0 1 ${-r * 1.3} 0Z`, `fill="${color}"`), tone: P(`${ring(0)}L${r * 1.5} 0A${r * 1.5} ${r * 0.42} 0 0 1 ${-r * 1.5} 0Z`, dark(0.35)), line: L(`${ring(0)}L${r * 1.3} 0A${r * 1.3} ${r * 0.3} 0 0 1 ${-r * 1.3} 0Z`, 3) + L(`M${-r * 1.52} 0A${r * 1.52} ${r * 0.41} 0 0 0 ${r * 1.52} 0`, 1.8) })));
};
const sparkle = (R, color = IVORY) => facetStar(8, [R, R * 0.42, R * 0.78, R * 0.42], R * 0.12, color);
const chain = merge({ fill: P('M55 0H65V930H55Z', `fill="${IVORY}"`), line: L('M60 6V920', 4) },
  ...[[40, 15, 3], [104, 26, 0], [178, 24, 1], [368, 30, 3], [440, 18, 0], [520, 34, 2], [598, 18, 3], [664, 25, 1], [728, 15, 3]].map(([y, r, k]) => move(`translate(60 ${y})`, planet(r, k))),
  move('translate(60 272)', saturn(32)), move('translate(60 850)', sparkle(86)));

// ── girlanda ──
const wire = 'M14 250C70 240 60 150 128 116S250 90 300 50S440 14 500 40S600 70 640 110S700 190 760 212S880 320 900 372S930 420 930 470';
const garland = merge({ fill: P(wire, `fill="none" stroke="${GOLD}" stroke-width="9"`), line: L(wire, 3) },
  ...[[34, 246, 54, 0.3], [122, 118, 60, 0.1], [292, 60, 56, 0.5], [496, 44, 62, 0], [636, 110, 54, 0.35], [764, 216, 62, 0.15], [878, 326, 52, 0.45], [930, 452, 58, 0.2]].map(([x, y, r, t]) => move(`translate(${x} ${y})`, cover(facetStar(6, r, r * 0.46, GOLD, t).fill, facetStar(6, r, r * 0.46, GOLD, t)))));

// ── papier ──
const torn = (w, h, step = 26, bite = 13) => {
  const pts = [];
  const go = (x1, y1, x2, y2, rough) => { const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / step); for (let i = 0; i < n; i++) { const t = i / n; const j = rough ? (rnd() - 0.5) * 2 * bite : (rnd() - 0.5) * 3; pts.push(`${f(x1 + (x2 - x1) * t + (y2 !== y1 ? j : 0))} ${f(y1 + (y2 - y1) * t + (x2 !== x1 ? j : 0))}`); } };
  go(20, 20, w - 20, 30, 0); go(w - 20, 30, w - 34, h - 40, 1); go(w - 34, h - 40, 30, h - 20, 1); go(30, h - 20, 20, 20, 0);
  return 'M' + pts.join('L') + 'Z';
};
const note = (w, h, lines, size, gap = 84) => {
  const d = torn(w, h);
  return {
    fill: P(d, 'fill="#dcc7a1"'),
    tone: blur(22, P(d, 'fill="none" stroke="#000" stroke-width="16" stroke-opacity=".35"')),
    line: L(d, 1.6, 'stroke-opacity=".6"') + times(Math.floor(h / gap), (i) => L(`M34 ${66 + i * gap}L${w - 44} ${60 + i * gap}`, 1.6, 'stroke-opacity=".5"'))
      + lines.map((t, i) => `<text x="${46 + (i % 2) * 14}" y="${58 + i * gap}" font-family="Marck Script" font-size="${size}" fill="#000">${t}</text>`).join(''),
  };
};

// ── karty ──
const EYE = L('M-46 0Q0 -40 46 0Q0 34 -46 0Z', 4) + O(0, -2, 16, 'fill="none" stroke="#000" stroke-width="3"') + O(0, -2, 8, 'fill="#000"') + L('M-42 -14Q0 -52 42 -14', 2.6);
const rays = (r1, r2, n, w = 2) => times(n, (i) => { const a = (i * 2 * Math.PI) / n; const k = i % 2 ? 0.78 : 1; return L(`M${f(Math.cos(a) * r1)} ${f(Math.sin(a) * r1 * 0.8)}L${f(Math.cos(a) * r2 * k)} ${f(Math.sin(a) * r2 * k)}`, w); });
const cardBack = (color = '#8f7bc0', mark = 'eye') => {
  const swirl = (x, y, s, r) => G(`translate(${x} ${y}) rotate(${r}) scale(${s})`, L('M0 0c10 -14 28 -2 18 12c-12 14 -38 4 -34 -16c4 -26 46 -30 56 -4c8 24 -10 42 -30 44', 3.4));
  return cover(`<rect width="300" height="500" rx="16"/>`, {
    fill: `<rect width="300" height="500" rx="16" fill="${color}"/>`,
    tone: `<rect width="300" height="500" rx="16" ${dark(0.34)}/>` + blur(14, O(150, 250, 96, 'fill="#fff" fill-opacity=".7"')),
    line: '<rect x="2" y="2" width="296" height="496" rx="15" fill="none" stroke="#000" stroke-width="4"/><rect x="18" y="18" width="264" height="464" rx="8" fill="none" stroke="#000" stroke-width="5"/><rect x="29" y="29" width="242" height="442" rx="4" fill="none" stroke="#000" stroke-width="2"/>'
      + G('translate(150 250)', mark === 'eye' ? EYE + rays(62, 104, 36) : rays(40, 98, 32) + L('M22 -34A40 40 0 1 0 22 34A32 32 0 1 1 22 -34Z', 4))
      + [[76, 80, 0], [150, 74, 40], [226, 82, 90], [70, 136, 200], [232, 138, 150], [76, 420, 180], [150, 424, 220], [224, 418, 270], [68, 362, 20], [232, 360, 330]].map(([x, y, r]) => swirl(x, y, 0.92, r)).join(''),
  });
};
const cards = merge(move('translate(30 110) rotate(-9 150 250)', cardBack('#8f7bc0')), move('translate(300 40)', cardBack('#9a86c8', 'moon')), move('translate(575 105) rotate(8 150 250)', cardBack('#8f7bc0')));
const fan = merge(...Array.from({ length: 7 }, (_, i) => move(`translate(340 470) rotate(${-54 + i * 18}) translate(-90 -420) scale(.6 .72)`, cardBack(i % 2 ? '#8f7bc0' : '#a48fd0', i % 2 ? 'moon' : 'eye'))));

// ── świeca i kula ──
const turned = (pts, color, x0 = 150) => { // profil toczony: [y, promień]
  const side = (m) => pts.map(([y, r], i) => { if (!i) return `${x0 + r * m} ${y}`; const [py, pr] = pts[i - 1]; return `C${x0 + pr * m} ${(py + y) / 2} ${x0 + r * m} ${(py + y) / 2} ${x0 + r * m} ${y}`; });
  const back = [...pts].reverse().map(([y, r], i, a) => { if (!i) return `L${x0 - r} ${y}`; const [py, pr] = a[i - 1]; return `C${x0 - pr} ${(py + y) / 2} ${x0 - r} ${(py + y) / 2} ${x0 - r} ${y}`; });
  const d = `M${side(1).join('')}${back.join('')}Z`;
  const shade = `M${side(1).join('')}L${x0 + 6} ${pts.at(-1)[0]}L${x0 + 8} ${pts[0][0]}Z`;
  return cover(P(d), { fill: P(d, `fill="${color}"`), tone: blur(4, P(shade, dark(0.62))) + P(d, dark(0.16)), line: L(d, 3.4) + pts.filter(([, r], i) => i && r > 20 && i % 2 === 0).map(([y, r]) => L(`M${x0 - r} ${y}Q${x0} ${y + r * 0.22} ${x0 + r} ${y}`, 2.2)).join('') });
};
const candle = merge(
  { fill: P('M150 14C176 58 176 92 150 108C124 92 124 58 150 14Z', 'fill="#efc76a"'), tone: P('M150 60C160 80 160 96 150 106C140 96 140 80 150 60Z', dark(0.3)), line: L('M150 14C176 58 176 92 150 108C124 92 124 58 150 14Z', 3) + L('M150 50C158 74 158 90 150 102C142 90 142 74 150 50M150 96V126', 2.6) + G('translate(150 66)', times(18, (i) => { const a = i * 0.349; return L(`M${f(Math.cos(a) * 62)} ${f(Math.sin(a) * 62)}L${f(Math.cos(a) * (i % 2 ? 80 : 94))} ${f(Math.sin(a) * (i % 2 ? 80 : 94))}`, 2.4); })) },
  cover('<rect x="120" y="122" width="60" height="240" rx="8"/>', { fill: '<rect x="120" y="122" width="60" height="240" rx="8" fill="#9a78bd"/>', tone: blur(4, `<rect x="154" y="122" width="30" height="240" ${dark(0.7)}/>`) + `<rect x="120" y="122" width="60" height="240" ${dark(0.14)}/>`, line: L('M120 130Q124 120 150 122T180 130V362H120ZM132 128V176Q138 190 142 174V130M162 128V156Q168 166 170 152V130', 3) }),
  turned([[352, 118], [366, 124], [388, 60], [404, 24], [424, 38], [470, 42], [500, 26], [520, 22], [560, 46], [596, 40], [628, 22], [650, 30], [690, 84], [712, 112], [730, 116]], '#bb9361'));
const orb = merge(
  turned([[352, 118], [374, 126], [392, 112], [440, 84], [470, 44], [494, 32], [516, 44], [534, 36], [566, 70], [600, 116], [618, 122]], '#c49a55', 200),
  cover(O(200, 196, 178), { fill: O(200, 196, 178, 'fill="#c9c6de"'), tone: G('translate(200 196)', ball(174, 0.7)) + blur(14, P('M80 190Q130 120 200 160T320 170Q300 250 210 230T80 190Z', dark(0.4)) + E(190, 290, 80, 24, dark(0.35))), line: O(200, 196, 178, 'fill="none" stroke="#000" stroke-width="4.5"') + L('M84 150Q104 84 160 60M76 180Q76 172 78 166', 5) + G('translate(250 170) scale(.6)', facetStar(8, [70, 34], 14, IVORY).line) }));

// ── kot ──
const CAT = 'M132 60L150 6L196 56Q224 48 252 58L300 10L310 72Q334 110 312 152Q300 176 284 186Q320 230 334 300Q352 380 346 470Q420 480 436 430Q440 392 404 392Q380 398 392 420Q360 420 366 386Q382 352 424 358Q474 372 470 436Q456 530 346 532H92Q40 526 48 440Q58 330 110 250Q130 212 158 186Q134 172 124 140Q114 100 132 60Z';
const cat = {
  fill: P(CAT, 'fill="#6d5a86"') + P('M140 186Q220 226 296 180L304 214Q220 250 146 214Z', `fill="${IVORY}"`) + P('M222 226L166 190Q144 226 168 262ZM222 226L286 186Q312 220 288 260ZM214 236L176 310L206 300L226 326L232 240Z', `fill="${IVORY}"`) + O(222, 226, 20, `fill="${GOLD}"`) + E(180, 110, 20, 15, 'fill="#e9dc9c"') + E(264, 110, 20, 15, 'fill="#e9dc9c"'),
  tone: P(CAT, dark(0.8)) + blur(14, E(140, 420, 30, 80, 'fill="#fff" fill-opacity=".75"') + E(300, 330, 12, 60, 'fill="#fff" fill-opacity=".5"') + E(222, 80, 40, 14, 'fill="#fff" fill-opacity=".45"')) + `<g fill="#fff">${P('M140 186Q220 226 296 180L304 214Q220 250 146 214Z')}${P('M222 226L166 190Q144 226 168 262ZM222 226L286 186Q312 220 288 260ZM214 236L176 310L206 300L226 326L232 240Z')}${O(222, 226, 20)}${E(180, 110, 20, 15)}${E(264, 110, 20, 15)}</g>`
    + blur(4, P('M222 226L170 240L168 262ZM222 226L290 240L288 260ZM204 260L176 310L200 302Z', dark(0.5))),
  line: L(CAT, 4) + L('M140 186Q220 226 296 180M146 214Q220 250 304 214M222 226L166 190Q144 226 168 262ZM222 226L286 186Q312 220 288 260ZM214 236L176 310L206 300L226 326L232 240M190 212l-16 -8M192 230l-20 10M252 212l22 -10M252 232l24 10', 2.8) + O(222, 226, 20, 'fill="none" stroke="#000" stroke-width="3"') + E(180, 110, 20, 15, 'fill="none" stroke="#000" stroke-width="3.4"') + E(264, 110, 20, 15, 'fill="none" stroke="#000" stroke-width="3.4"') + E(182, 110, 5, 13, 'fill="#000"') + E(262, 110, 5, 13, 'fill="#000"')
    + L('M150 26L148 62M296 34L294 66', 2) + times(30, () => L(`M${f(70 + rnd() * 250)} ${f(330 + rnd() * 180)}q4 12 0 24`, 1.8)),
};

// ── ornament narożny ──
/** Podwójna spirala (klotoida) — naturalny kształt kutego zawijasa. */
const scroll = (x, y, size, turn, flip = 1, reach = 2.7) => {
  const half = []; let px = 0; let py = 0;
  for (let t = 0; t < reach; t += 0.04) { const a = 1.571 * t * t; px += Math.cos(a) * 0.04; py += Math.sin(a) * 0.04; half.push([px, py]); }
  const pts = [...half.map(([u, v]) => [-u, -v]).reverse(), ...half];
  const c = Math.cos(turn); const q = Math.sin(turn);
  return 'M' + pts.map(([u, v]) => { const m = u * size; const n = v * size * flip; return `${f(x + m * c - n * q)} ${f(y + m * q + n * c)}`; }).join('L');
};
const SCROLLS = [[112, 112, 118, -0.785, 1], [262, 56, 78, 0.25, 1], [392, 40, 54, -0.1, -1], [484, 30, 34, 0.2, 1], [186, 176, 46, 0.785, 1, 2.2]];
const LEAVES = [[176, 34, 20, 1.2], [318, 82, 60, 1], [342, 20, -12, 0.8], [446, 58, 40, 0.7], [204, 118, 45, 1.1], [520, 22, 8, 0.7]];
const leafShape = 'M0 0C10 -26 46 -28 66 -4C44 -2 40 22 12 18C4 14 0 8 0 0Z';
const both = (q) => q + G('matrix(0 1 1 0 0 0)', q);
const ornament = {
  fill: both(SCROLLS.map((q) => P(scroll(...q), `fill="none" stroke="${GOLD}" stroke-width="${f(3 + q[2] / 34)}" stroke-linecap="round"`)).join('') + LEAVES.map(([x, y, r, k]) => G(`translate(${x} ${y}) rotate(${r}) scale(${k})`, P(leafShape, `fill="${GOLD}"`))).join('') + P('M20 14H540', `stroke="${GOLD}" stroke-width="3"`)),
  line: both(LEAVES.map(([x, y, r, k]) => G(`translate(${x} ${y}) rotate(${r}) scale(${k})`, L('M10 -6V14M20 -12V14M30 -14V10M40 -14V2M50 -12V-4', 2))).join('')),
};

// ── tarcza liczb, księga, klucz, dłoń ──
const dial = (() => {
  const nums = Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<text x="${f(Math.sin(a) * 214)}" y="${f(-Math.cos(a) * 214 + 17)}" text-anchor="middle" font-family="Newsreader Variable, Newsreader, serif" font-weight="600" font-size="50" fill="#000">${i || 12}</text>`; }).join('');
  const base = { fill: O(0, 0, 284, `fill="${TAN}"`), tone: ball(280, 0.6) + P('M0 0', '') + O(0, 0, 160, dark(0.2)) + blur(14, O(24, 24, 160, 'fill="none" stroke="#000" stroke-width="22" stroke-opacity=".45"')), line: [284, 270, 172, 162, 60].map((r, i) => O(0, 0, r, `fill="none" stroke="#000" stroke-width="${i % 2 ? 2 : 4.4}"`)).join('') + times(72, (i) => G(`rotate(${i * 5})`, L(`M0 -${i % 6 ? 262 : 254}V-270`, i % 6 ? 1.8 : 3.4))) + nums + times(12, (i) => G(`rotate(${i * 30 + 15})`, L('M0 -172V-270', 1.6))) };
  const star = facetStar(12, [154, 104], 44, BRASS);
  return move('translate(300 300)', merge(base, cover(star.fill, star), move('scale(.3)', cover(O(0, 0, 170), { fill: O(0, 0, 170, `fill="${IVORY}"`), tone: ball(168, 0.4), line: O(0, 0, 170, 'fill="none" stroke="#000" stroke-width="10"') + G('scale(2.4)', EYE) }))));
})();
const book = (() => {
  const page = (m) => { const t = `translate(330 0) scale(${m} 1)`; const d = 'M0 74C60 26 190 22 300 58V356C190 322 60 328 0 372Z'; return move(t, { fill: P('M0 92L312 72V380C200 346 70 352 0 398Z', 'fill="#7d5f9c"') + P(d, `fill="${IVORY}"`), tone: P('M300 58L312 72V380C200 346 70 352 0 398V372C60 328 190 322 300 356Z', dark(0.8)) + blur(14, P('M0 70H46V376H0Z', dark(m > 0 ? 0.7 : 0.5))), line: L(d, 3.6) + L('M312 72V380C200 346 70 352 0 398M306 66V368C200 336 70 340 0 384', 3) + (m < 0 ? times(9, (i) => L(`M44 ${f(100 + i * 27)}C100 ${f(74 + i * 27)} 180 ${f(66 + i * 27)} ${i % 3 === 2 ? 210 : 268} ${f(i % 3 === 2 ? 74 + i * 27 : 82 + i * 27)}`, 3, `stroke-dasharray="${26 + (i % 4) * 9} 9 14 9 36 9"`)) : '') }); };
  const star = move('translate(488 194) scale(.62)', merge({ line: rays(96, 150, 24, 3) + O(0, 0, 84, 'fill="none" stroke="#000" stroke-width="4"') }, { line: G('scale(1.3)', EYE) }));
  return merge(page(-1), page(1), star, { line: L('M330 74V398', 4) + L('M318 380Q330 430 316 470M342 380Q344 420 356 458', 6) });
})();
const key = (() => {
  const d = 'M88 210H112V500H156V526H140V544H156V572H112V600H88Z';
  const loops = [[100, 62], [52, 138], [148, 138]];
  const rings = loops.map(([x, y]) => O(x, y, 42, `fill="none" stroke="${BRASS}" stroke-width="20"`)).join('');
  return { fill: rings + O(100, 118, 24, `fill="${BRASS}"`) + P(d, `fill="${BRASS}"`) + `<rect x="74" y="196" width="52" height="26" rx="8" fill="${BRASS}"/>`, tone: P('M101 210H112V500H156V526H140V544H156V572H112V600H101Z', dark(0.75)) + loops.map(([x, y]) => P(`M${x + 30} ${y - 30}A42 42 0 0 1 ${x - 30} ${y + 30}`, 'fill="none" stroke="#000" stroke-opacity=".6" stroke-width="18"')).join(''),
    line: L(d, 3) + loops.map(([x, y]) => O(x, y, 52, 'fill="none" stroke="#000" stroke-width="3"') + O(x, y, 32, 'fill="none" stroke="#000" stroke-width="3"')).join('') + '<rect x="74" y="196" width="52" height="26" rx="8" fill="none" stroke="#000" stroke-width="3"/>' + L('M84 240H116M84 252H116M84 470H116', 2.6) };
})();
const HAND = 'M112 560V440C70 400 44 350 36 296C28 262 66 250 80 282L108 336V120C108 84 152 84 152 120V262V64C152 28 198 28 198 64V260V84C198 50 242 50 242 84V274V136C242 104 284 104 284 136V330C284 390 262 420 250 446V560Z';
const palm = {
  fill: P(HAND, `fill="${TAN}"`), tone: P('M250 560V446C262 420 284 390 284 330V136C284 124 276 114 266 112V320C262 390 232 430 226 470V560Z', dark(0.72)) + blur(14, P('M80 282L108 336V400Q60 360 40 296Z', dark(0.5)) + E(180, 470, 60, 14, dark(0.4)) + E(130, 380, 26, 40, dark(0.3))),
  line: L(HAND, 4) + L('M152 262V270M198 260V272M242 274V284M112 300Q150 276 250 300M108 450Q180 474 250 448M112 520H250M112 534H250M120 340Q160 400 150 446', 2.6) + times(4, (i) => L(`M${[112, 156, 202, 246][i]} ${[190, 144, 158, 200][i]}h${[36, 38, 36, 34][i]}M${[112, 156, 202, 246][i]} ${[198, 152, 166, 208][i]}h${[36, 38, 36, 34][i]}`, 2)) + G('translate(192 366) scale(.82)', EYE + rays(58, 78, 22, 2.4)),
};

const wrap = (R, q) => move(`translate(${R + 10} ${R + 10})`, q);
/** nazwa → [szerokość, wysokość, warstwy, szerokość pliku w px, { cut: margines papieru }] */
export const ELEMENTS = {
  slonce: [720, 720, sun(0, TAN), 760], 'slonce-senne': [720, 720, sun(1, GOLD), 760], 'ksiezyc-twarz': [600, 600, moonFace, 720], sierp: [490, 600, crescent, 480], 'ksiezyc-kula': [600, 600, moonGlobe, 620],
  gwiazda: [320, 320, wrap(150, facetStar(8, [150, 104], 34, BRASS)), 300], 'gwiazda-zlota': [220, 220, wrap(100, facetStar(5, 100, 38, GOLD, 0.15)), 200], iskra: [320, 320, wrap(150, sparkle(150)), 300],
  girlanda: [1000, 530, garland, 900], lancuch: [120, 950, move('translate(0 6)', chain), 130], saturn: [330, 220, move('translate(165 110)', saturn(84)), 330],
  list: [560, 380, note(560, 380, ['co w górze, to na dole', 'gwiazdy skłaniają,', 'lecz nie zmuszają', 'co w górze…'], 47), 560], rachunek: [440, 480, note(440, 480, ['1 + 9 + 8 + 7 = 25', '2 + 5 = 7', '7, 14, 21', '3 · 7 = 21', '2 + 1 = 3'], 46), 460],
  karty: [900, 640, cards, 860], wachlarz: [820, 520, move('translate(70 -20)', fan), 720], swieca: [300, 745, candle, 300], kula: [400, 640, orb, 420], kot: [490, 550, cat, 460], ornament: [560, 560, ornament, 540, { cut: 0 }],
  tarcza: [600, 600, dial, 700], ksiega: [660, 490, book, 640], klucz: [204, 620, key, 180], dlon: [310, 580, palm, 320],
};
