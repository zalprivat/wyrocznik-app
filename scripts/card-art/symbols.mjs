// Ikony słownika symboli: jeden duży motyw na płótnie 240×240, czytelny przy 72 px.
import {
  C, at, bridge, bullHead, butterfly, castle, cat, circle, cloud, cloudHand, crescent, crown, drops, each, eagle, ellipse, fish, flower, g, goblet, halo, horse, leaf, lemniscate, lily, line, lionHead, mountain, p, penta, person, pillar, ramHead, rays, rect, rose, rot, star, star4, sun, sunflower, sword, throne, times, tower, tree, wand, wheat, wing,
} from './kit.mjs';

const sky = (...pts) => pts.map(([x, y, r = 11]) => star4(x, y, r, C.cream, 0.8)).join('');
const ring = (x, y, r, stroke, sw, extra = {}) => circle(x, y, r, 'none', { stroke, 'stroke-width': sw, ...extra });
const eyes = (x, y, dx, r = 7, fill = C.ink) => circle(x - dx, y, r, fill) + circle(x + dx, y, r, fill);
const sea = (y, fill = C.sea) => p(`M0 ${y}q20 -16 40 0t40 0t40 0t40 0t40 0t40 0V240H0Z`, fill) +
  line(`M20 ${y + 26}q15 -10 30 0t30 0M130 ${y + 34}q15 -10 30 0t30 0`, C.silver, 7, { opacity: 0.6 });
const land = (y, fill = C.ink) => p(`M0 ${y}Q120 ${y - 26} 240 ${y}V240H0Z`, fill);
const flame = (x, y, s, a = C.coral, b = C.yellow) => at(x, y, s,
  p('M0 -100C10 -62 62 -46 60 14C58 58 28 80 0 80C-28 80 -58 58 -60 14C-60 -14 -42 -30 -32 -54C-24 -40 -18 -34 -12 -32C-18 -58 -12 -82 0 -100Z', a),
  p('M2 -30C8 -6 34 4 32 36C30 62 14 74 0 74C-14 74 -32 62 -32 38C-32 14 -4 4 2 -30Z', b));
const drop = (x, y, s, fill) => at(x, y, s, p('M0 -92C34 -44 62 -14 62 22A62 62 0 0 1 -62 22C-62 -14 -34 -44 0 -92Z', fill));
const heart = (x, y, s, fill) => at(x, y, s, p('M0 74C-54 34 -84 6 -84 -30C-84 -62 -62 -78 -40 -78C-20 -78 -6 -66 0 -50C6 -66 20 -78 40 -78C62 -78 84 -62 84 -30C84 6 54 34 0 74Z', fill));
const bigLeaf = (x, y, a, s, fill) => rot(a, x, y, at(x, y, s, p('M0 80C-66 40 -56 -40 0 -90C56 -40 66 40 0 80Z', fill), line('M0 96V-50M0 40L28 12M0 40L-28 12M0 4L22 -20M0 4L-22 -20', C.cream, 6, { opacity: 0.6 })));
const bust = (x, s, o) => person(x, 120 + 215 * s, s, o);

const people = {
  nagosc: person(120, 306, 1.08, { robe: C.skin, trim: C.skin, longHair: true, hair: C.wine, hands: [[22, -150], [-22, -150]] })
    + each([[14, -50], [52, -72], [92, -84], [148, -96], [188, -108], [226, -130]], (x, a) => leaf(x, 246, a, 3.4, a % 4 ? C.leaf : C.green)) + rect(0, 222, 240, 18, C.leaf),
  dziecko: circle(120, 112, 80, C.yellow) + rays(120, 112, 90, 112, 18, C.cream, 7) + bust(120, 1, { robe: C.cream, trim: C.coral, hat: 'wreath', hands: [[-78, -210], [78, -210]] }),
  aniol: wing(104, 128, -1, 0.5) + wing(136, 128, 1, 0.5) + ring(120, 72, 42, C.yellow, 8) + bust(120, 0.92, { robe: C.cream, trim: C.gold, hair: C.gold, longHair: true, hands: [[-18, -128], [18, -128]] }),
  'dlon-z-chmury': rays(172, 70, 42, 62, 12, C.cream, 6) + star(172, 70, 8, 34, 15, C.yellow) + at(-30, -36, 1.12, cloudHand(168, 174)),
  jezdziec: circle(150, 84, 62, C.peach) + at(-27, -166, 0.5, person(300, 612, 0.98, { robe: C.red, cape: C.wine, trim: C.yellow, sit: true, hands: [[30, -120], [62, -120]] })
    + horse(300, 790)) + rect(0, 226, 240, 14, C.ink),
  'zasloniete-oczy': p('M46 240C40 150 40 34 120 34C200 34 200 150 194 240Z', C.ink) + rect(100, 170, 40, 60, C.skin) + ellipse(120, 122, 54, 66, C.skin)
    + p('M64 118C58 40 182 40 176 118Q120 56 64 118Z', C.ink) + p('M62 98Q120 112 178 98V130Q120 144 62 130Z', C.white) + p('M174 108L214 92L206 116L220 138L176 124Z', C.silver)
    + line('M106 166Q120 172 134 166', C.wine, 6) + p('M40 240Q60 200 120 204Q180 200 200 240Z', C.lilac),
  kleczenie: star(184, 60, 8, 26, 12, C.yellow) + rays(184, 60, 34, 50, 10, C.cream, 6) + p('M96 96C54 104 44 160 40 206L176 212Q182 176 130 170Q128 130 124 104Z', C.coral)
    + p('M40 206L176 212Q186 232 160 232H34Z', C.wine) + line('M106 120L136 146L160 116', C.red, 20) + circle(163, 110, 13, C.skin) + circle(112, 72, 27, C.skin)
    + p('M136 58C120 32 76 38 82 80Q84 100 98 100Q96 72 136 58Z', C.ink),
  taniec: ring(120, 122, 98, C.leaf, 12) + times(12, (i) => rot(i * 30, 120, 122, i % 3 ? leaf(112, 24, 20, 1.2) : circle(120, 24, 9, C.coral)))
    + rot(7, 120, 120, person(120, 208, 0.68, { robe: C.peach, sleeve: C.skin, legs: C.skin, shoe: C.skin, trim: C.coral, longHair: true, hands: [[-72, -216], [76, -170]] }))
    + line('M62 82C100 150 160 100 176 150C182 178 150 184 132 170', C.cream, 11),
  para: heart(120, 48, 0.36, C.red) + bust(72, 0.8, { robe: C.gold, trim: C.cream, hands: [[-30, -90], [58, -122]] }) + bust(168, 0.8, { robe: C.lilac, longHair: true, hair: C.wine, hands: [[-58, -122], [30, -90]] }),
  'postac-tylem': circle(120, 92, 74, C.peach) + land(182, C.navy) + p('M120 82C82 84 72 150 62 240H178C168 150 158 84 120 82Z', C.wine) + line('M120 116V240', C.rose, 7) + circle(120, 66, 29, C.ink) + rect(108, 84, 24, 16, C.ink),
  'splecione-nogi': rect(30, 14, 180, 16, C.brown, 8) + line('M120 26V46', C.cream, 6) + ring(120, 204, 34, C.yellow, 7) + line('M112 128L66 104L124 82', C.coral, 23) + line('M120 54V130', C.red, 25)
    + ellipse(120, 48, 12, 17, C.ink) + p('M92 122H148L144 184H96Z', C.sky) + line('M98 180L74 152L104 140M142 180L166 152L136 140', C.sky, 14) + rect(90, 118, 60, 13, C.gold, 6) + circle(120, 204, 24, C.skin) + p('M96 208C94 240 146 240 144 208Q120 222 96 208Z', C.ink),
};

const animals = {
  pies: p('M62 78C22 74 18 150 48 172Q74 150 72 100ZM178 78C218 74 222 150 192 172Q166 150 168 100Z', C.brown) + ellipse(120, 118, 66, 74, C.white) + p('M120 44C164 44 190 82 184 124Q150 132 146 92Q142 60 120 44Z', C.gold)
    + ellipse(120, 156, 40, 34, C.cream) + eyes(120, 112, 28, 8) + ellipse(120, 142, 16, 11, C.ink) + line('M120 152v14q-14 14 -26 4M120 166q14 14 26 4', C.ink, 6) + p('M108 178h24v14a12 12 0 0 1 -24 0Z', C.coral),
  wilk: circle(120, 104, 92, C.cream, { opacity: 0.9 }) + p('M50 24L98 70H142L190 24L196 116L160 178L120 216L80 178L44 116Z', C.steel) + p('M64 52L88 76L64 96ZM176 52L152 76L176 96Z', C.plum)
    + p('M44 116L98 128L120 200L142 128L196 116L160 178L120 216L80 178Z', C.white) + p('M78 106L106 120L84 124ZM162 106L134 120L156 124Z', C.yellow) + p('M106 178H134L120 196Z', C.ink),
  lew: at(120, 122, 3.05, lionHead(0, 0, 24, C.gold)) + line('M120 160v14q-12 14 -24 4M120 174q12 14 24 4', C.ink, 6),
  kon: p('M150 26C176 60 206 128 200 240H92C108 204 116 178 108 156C88 164 66 184 48 178C30 170 34 150 48 136C68 104 84 66 120 52L128 22Z', C.white)
    + p('M146 24C196 48 226 130 222 240H176C184 150 172 90 132 60Z', C.peach) + circle(106, 88, 8, C.ink) + circle(50, 158, 5, C.ink) + line('M76 116L104 152L166 128', C.wine, 9),
  waz: line('M60 200H156A32 32 0 0 0 156 136H92A32 32 0 0 1 92 72H138', C.green, 32) + line('M66 200H156A32 32 0 0 0 156 136H92A32 32 0 0 1 92 72H130', C.cream, 7, { 'stroke-dasharray': '2 20', opacity: 0.8 })
    + ellipse(154, 70, 34, 24, C.green) + circle(162, 62, 7, C.ink) + line('M188 74L212 74M212 74l10 -8M212 74l10 8', C.coral, 6),
  byk: p('M66 110L26 104Q34 138 72 134ZM174 110L214 104Q206 138 168 134Z', C.wine) + at(120, 132, 2.4, bullHead(0, 0)) + eyes(120, 172, 11, 4, C.wine),
  baran: at(120, 112, 2.35, ramHead(0, 0)) + p('M108 158H132L120 172Z', C.steel) + p('M88 66Q120 40 152 66Q146 90 120 84Q94 90 88 66Z', C.white),
  ptak: p('M22 96L64 82C92 44 146 62 160 104L222 156L150 162C104 172 66 146 62 108Z', C.sky) + p('M96 104C116 40 168 20 206 22C200 76 170 124 122 134Z', C.lilac) + p('M22 96L64 84L62 108Z', C.yellow) + circle(80, 92, 7, C.ink) + line('M132 100L176 50', C.silver, 7),
  golab: circle(120, 112, 94, C.yellow, { opacity: 0.32 }) + wing(108, 98, -1, 0.46, C.silver, C.white) + wing(132, 98, 1, 0.46, C.silver, C.white) + p('M96 24H144L132 84H108Z', C.silver)
    + ellipse(120, 118, 27, 48, C.white) + circle(120, 172, 22, C.white) + p('M111 190H129L120 212Z', C.gold) + eyes(120, 176, 10, 4),
  orzel: p('M36 240C40 176 60 150 84 132H150C184 160 200 196 204 240Z', C.brown) + p('M70 152C58 74 98 32 142 40C176 46 184 78 180 100L150 128C152 144 160 154 166 166L138 160L124 178L106 160L84 172Z', C.white)
    + p('M150 78C190 70 222 90 212 136C200 116 180 118 154 118Z', C.yellow) + circle(136, 82, 9, C.ink) + line('M116 66L150 74', C.steel, 8),
  kot: circle(120, 112, 90, C.peach) + at(114, 216, 1.75, cat(0, 0)) + rect(0, 212, 240, 28, C.navy),
  rak: line('M84 132L40 150M84 150L46 178M92 166L62 204M156 132L200 150M156 150L194 178M148 166L178 204', C.red, 9) + line('M96 104L58 84M144 104L182 84', C.red, 16)
    + p('M62 92C22 86 20 34 54 20L56 52L78 28C92 56 84 86 62 92ZM178 92C218 86 220 34 186 20L184 52L162 28C148 56 156 86 178 92Z', C.coral) + ellipse(120, 126, 40, 48, C.coral)
    + ellipse(120, 176, 28, 14, C.red) + ellipse(120, 194, 23, 12, C.coral) + p('M96 204L120 200L144 204L152 230H88Z', C.red) + line('M108 84V68M132 84V68', C.red, 7) + eyes(120, 66, 12, 7),
  ryba: at(132, 104, 2.15, g('rotate(-28)', fish(0, 0, 1, C.peach))) + drops([[52, 52], [206, 152]], C.silver, 9) + sea(182),
  motyl: at(120, 124, 4.5, butterfly(0, 0, 1, C.peach)) + eyes(120, 92, 48, 15, C.coral) + eyes(120, 172, 36, 9, C.coral) + line('M116 64Q104 36 84 34M124 64Q136 36 156 34', C.cream, 6),
  salamandra: flame(120, 124, 1.18, C.coral, C.yellow) + line('M96 112L64 96M136 118L168 96M100 154L70 170M136 150L168 168', C.ink, 12) + each([[60, 94], [172, 93], [66, 172], [172, 171]], (x, y) => circle(x, y, 9, C.ink))
    + line('M116 86C140 112 96 132 116 158C132 180 156 196 128 218', C.ink, 26) + ellipse(112, 70, 22, 25, C.ink) + eyes(112, 64, 11, 5, C.yellow) + each([[122, 104], [112, 132], [122, 160]], (x, y) => circle(x, y, 5, C.gold)),
  slimak: p('M28 204C28 190 44 184 62 184H164C176 176 172 146 184 124C192 108 216 112 216 134C216 168 204 204 176 204Z', C.peach) + line('M192 116L184 88M206 118L214 90', C.peach, 8) + circle(184, 86, 7, C.cream) + circle(215, 88, 7, C.cream)
    + circle(104, 126, 66, C.wine) + line('M104 126a12 12 0 0 1 22 8a28 28 0 0 1 -50 0a40 40 0 0 1 72 -28', C.peach, 11),
  zajac: p('M150 84C132 50 128 18 142 14C158 14 166 50 168 78ZM170 82C170 46 184 18 198 22C210 32 198 64 186 88Z', C.cream) + circle(36, 176, 18, C.white) + p('M36 206C30 140 74 112 112 112Q136 112 144 92L184 120Q176 150 158 164V212H48Z', C.cream)
    + ellipse(166, 104, 36, 29, C.cream) + ellipse(82, 180, 40, 33, C.peach) + ellipse(92, 211, 50, 12, C.peach) + ellipse(156, 211, 27, 11, C.peach) + circle(176, 98, 7, C.ink) + circle(200, 108, 5, C.coral),
  sfinks: rect(0, 200, 240, 40, C.plum) + line('M214 170Q232 134 212 118', C.gold, 10) + p('M104 200C96 140 128 126 158 130C196 126 222 150 222 200Z', C.gold) + p('M72 112H132L144 200H74Z', C.gold) + rect(16, 178, 104, 24, C.peach, 12) + ellipse(184, 176, 32, 25, C.peach) + rect(150, 184, 68, 18, C.peach, 9)
    + p('M98 24C58 24 56 66 44 122L74 130H122L152 122C140 66 138 24 98 24Z', C.sky) + line('M62 72L56 122M134 72L140 122', C.yellow, 9) + ellipse(98, 82, 30, 38, C.skin) + p('M66 70C66 34 130 34 130 70Q98 54 66 70Z', C.yellow) + eyes(98, 82, 12, 5) + line('M88 102Q98 108 108 102', C.wine, 5),
};

const nature = {
  slonce: sun(120, 120, 58, C.yellow, 16) + eyes(120, 112, 20, 6, C.wine) + line('M100 134Q120 150 140 134', C.wine, 6),
  ksiezyc: sky([176, 74, 18], [194, 142], [160, 186, 8]) + crescent(128, 120, 78, C.cream, 18),
  gwiazda: sky([42, 50], [198, 58, 14], [46, 190, 14], [196, 192]) + star(120, 120, 8, 92, 38, C.yellow) + star(120, 120, 8, 48, 22, C.cream),
  chmury: cloud(156, 82, 0.62, C.steel, 1) + cloud(88, 128, 0.72, C.lilac, 1) + cloud(142, 178, 0.78, C.silver, 1),
  blyskawica: p('M136 84L82 160H116L98 228L168 134H130L152 84Z', C.yellow) + cloud(120, 74, 0.8, C.steel, 1),
  'deszcz-i-snieg': cloud(120, 80, 0.8, C.silver, 1) + drops([[70, 158], [104, 206], [166, 150]], C.sky, 14) + each([[126, 156], [180, 204], [48, 212]], (x, y) => times(3, (i) => rot(i * 60, x, y, line(`M${x - 15} ${y}h30`, C.white, 6)))),
  gory: circle(176, 62, 28, C.peach) + mountain(66, 212, 150, 116, C.blue) + mountain(174, 212, 150, 106, C.lilac) + mountain(116, 222, 190, 172, C.violet) + land(212, C.plum),
  rzeka: circle(120, 60, 34, C.peach) + land(100, C.leaf) + p('M112 88C150 104 172 116 124 140C70 166 60 190 72 240H196C150 206 160 180 188 154C222 118 160 100 124 88Z', C.sky) + line('M120 166Q104 188 112 214', C.white, 7, { opacity: 0.8 }) + tree(44, 156, 0.5) + tree(204, 222, 0.52),
  morze: circle(120, 104, 56, C.cream) + p('M0 118q20 -18 40 0t40 0t40 0t40 0t40 0t40 0V240H0Z', C.sky) + p('M-20 156q20 -18 40 0t40 0t40 0t40 0t40 0t40 0t40 0V240H-20Z', C.sea) + p('M0 196q20 -18 40 0t40 0t40 0t40 0t40 0t40 0V240H0Z', C.blue),
  ogrod: line('M44 232V110Q120 -40 196 110V232', C.leaf, 16) + each([[44, 176], [48, 118], [78, 62], [120, 38], [162, 62], [192, 118], [196, 176]], (x, y) => rose(x, y, 16, C.coral)) + land(212, C.leaf)
    + lily(98, 158, 27) + line('M98 204V188M146 214V176', C.green, 8) + flower(146, 162, 26, C.yellow),
  drzewo: line('M120 216V120M120 170L84 132M120 160L156 124', C.brown, 20) + circle(120, 72, 52, C.green) + circle(72, 104, 40, C.leaf) + circle(168, 104, 40, C.leaf) + circle(120, 112, 34, C.green) + line('M120 200Q104 222 70 220M120 200Q136 222 170 220M120 204V234', C.brown, 11)
    + each([[96, 66], [146, 76], [72, 104], [168, 108], [120, 110]], (x, y) => circle(x, y, 9, C.coral)),
  przepasc: sky([120, 48, 20], [146, 94, 9]) + p('M0 92L70 86L92 104L78 146L94 186L80 240H0Z', C.lilac) + p('M0 92L70 86L92 104L0 116Z', C.silver) + p('M240 128L172 122L154 140L168 176L152 210L160 240H240Z', C.violet) + p('M240 128L172 122L154 140L240 152Z', C.lilac),
  roza: line('M120 130V228', C.leaf, 12) + p('M122 196C140 160 178 160 196 170C184 200 150 210 122 196ZM118 214C104 182 72 178 52 188C62 214 92 226 118 214Z', C.green) + star(120, 88, 5, 72, 56, C.wine) + circle(120, 88, 56, C.red) + circle(118, 82, 40, C.coral)
    + line('M92 86C96 54 144 54 146 84C146 110 108 112 108 90C108 74 130 74 130 88', C.cream, 8),
  lilia: line('M120 150V232', C.leaf, 12) + bigLeaf(152, 196, 60, 0.4, C.green) + each([[-58], [58]], (a) => rot(a, 120, 150, p('M120 154C86 110 96 62 120 34C144 62 154 110 120 154Z', C.silver))) + each([[-26], [26]], (a) => rot(a, 120, 154, p('M120 158C88 110 98 56 120 28C142 56 152 110 120 158Z', C.white)))
    + p('M120 160C92 112 100 60 120 34C140 60 148 112 120 160Z', C.cream) + line('M120 138V88M120 140L102 98M120 140L138 98', C.gold, 6),
  slonecznik: sunflower(120, 98, 58) + leaf(120, 208, -24, 2.6) + leaf(120, 212, 204, 2.6) + times(6, (i) => circle(120 + Math.round(Math.cos(i * 1.047) * 18), 98 + Math.round(Math.sin(i * 1.047) * 18), 5, C.gold)),
  winorosl: line('M120 70V30Q150 16 170 34', C.brown, 10) + each([[76, 104], [120, 104], [164, 104], [98, 142], [142, 142], [120, 180]], (x, y) => circle(x, y, 25, C.lilac) + circle(x - 8, y - 8, 6, C.white, { opacity: 0.6 })) + p('M118 78C70 92 40 62 44 30L66 40L82 16L98 42Q120 48 118 78Z', C.green),
  granat: p('M96 52L90 18L108 32L120 14L132 32L150 18L144 52Z', C.gold) + circle(120, 132, 84, C.red) + p('M120 66C170 76 184 120 164 162C146 196 94 196 76 162C56 120 70 76 120 66Z', C.cream)
    + each([[104, 98], [136, 98], [88, 128], [120, 126], [152, 128], [104, 156], [136, 156], [120, 180]], (x, y) => ellipse(x, y, 12, 14, C.rose)),
  zboze: land(206, C.gold) + at(64, 218, 1.55, g('rotate(-12)', wheat(0, 0))) + at(176, 218, 1.55, g('rotate(12)', wheat(0, 0))) + at(120, 226, 1.8, wheat(0, 0)),
  tecza: each([[92, C.coral], [74, C.peach], [56, C.yellow], [38, C.sky]], (r, fill) => line(`M${120 - r} 176A${r} ${r} 0 0 1 ${120 + r} 176`, fill, 18, { 'stroke-linecap': 'butt' })) + cloud(56, 186, 0.44, C.silver, 1) + cloud(184, 186, 0.44, C.silver, 1),
};

const key = (fill) => ring(0, -66, 26, fill, 15) + rect(-8, -40, 16, 128, fill, 6) + rect(4, 48, 30, 14, fill, 4) + rect(4, 72, 24, 14, fill, 4);
const objects = {
  korona: at(120, 152, 2.1, crown(0, 0)) + circle(120, 154, 10, C.red) + eyes(120, 154, 40, 7, C.sky),
  berlo: rot(-24, 82, 120, rect(74, 66, 16, 156, C.gold, 8), circle(82, 52, 25, C.yellow), star(82, 52, 4, 17, 7, C.wine), rect(64, 78, 36, 12, C.peach, 6)) + circle(166, 162, 46, C.peach) + line('M121 156Q166 172 211 156M166 116V162', C.wine, 9) + line('M166 112V74M150 90H182', C.yellow, 11),
  tron: at(120, 226, 0.47, throne(0, 0, 300, 420, C.lilac)) + at(120, 36, 0.62, crown(0, 0)) + rect(76, 152, 88, 22, C.red, 9),
  miecz: g('translate(120 120) rotate(38) scale(1.02)', sword(226)),
  kielich: at(120, 110, 1.24, goblet(0, 0, 1)),
  bulawa: g('translate(116 138) rotate(24) scale(1.28)', wand(116), leaf(8, -10, -30, 1.2), leaf(-8, 22, 210, 1.2)),
  pentakl: penta(120, 122, 1.38),
  klucze: g('translate(120 118) rotate(40)', key(C.steel)) + g('translate(120 118) rotate(-40)', key(C.yellow)),
  latarnia: circle(120, 132, 92, C.gold, { opacity: 0.28 }) + ring(120, 42, 20, C.peach, 9) + p('M120 52L168 88H72Z', C.gold) + rect(80, 88, 80, 104, C.cream, 6) + star(120, 140, 6, 34, 15, C.yellow) + line('M80 92V190M160 92V190', C.gold, 11) + rect(68, 186, 104, 20, C.gold, 6),
  waga: rect(113, 44, 14, 158, C.gold, 6) + p('M76 214Q120 180 164 214Z', C.gold) + line('M42 74H198', C.yellow, 12) + circle(120, 46, 14, C.yellow) + line('M46 78L22 138M46 78L70 138M194 78L170 138M194 78L218 138', C.cream, 5) + p('M14 138H78Q74 170 46 170Q18 170 14 138ZM162 138H226Q222 170 194 170Q166 170 162 138Z', C.peach),
  lancuch: g('rotate(-42 120 120)', rect(8, 92, 92, 56, 'none', 28, { stroke: C.steel, 'stroke-width': 17 }), rect(140, 92, 92, 56, 'none', 28, { stroke: C.steel, 'stroke-width': 17 }), rect(78, 111, 84, 18, C.silver, 9)),
  traba: g('rotate(-30 120 120)', rect(20, 110, 140, 20, C.gold, 8), p('M136 108C176 104 198 86 212 62V178C198 154 176 136 136 132Z', C.yellow), ellipse(212, 120, 13, 58, C.wine), rect(10, 104, 16, 32, C.peach, 6), p('M56 130H126V184L108 172L91 190L74 172L56 184Z', C.white), line('M91 140V168M78 152H104', C.red, 8)),
  zwoj: p('M58 54H178V186H58Z', C.cream) + line('M82 90H154M82 114H154M82 138H130', C.wine, 8, { opacity: 0.7 }) + rect(38, 32, 164, 34, C.peach, 17) + rect(38, 176, 164, 34, C.peach, 17) + eyes(120, 49, 74, 9, C.brown) + eyes(120, 193, 74, 9, C.brown),
  zbroja: p('M90 58C98 20 142 20 150 58L156 92H84Z', C.silver) + rect(92, 56, 56, 12, C.ink, 6) + line('M120 20Q150 0 172 26', C.red, 13) + p('M66 100H174L166 196Q120 226 74 196Z', C.silver) + p('M120 100H174L166 196Q144 210 120 211Z', C.steel) + circle(56, 118, 29, C.lilac) + circle(184, 118, 29, C.lilac) + star(120, 146, 8, 24, 11, C.yellow),
  choragiew: line('M58 226V26', C.cream, 11) + circle(58, 22, 11, C.yellow) + p('M64 38Q100 20 136 38T212 38V142Q174 160 136 142T64 142Z', C.white) + rose(138, 92, 27, C.red),
  wieniec: times(18, (i) => i === 0 ? '' : rot(i * 20, 120, 118, rot(i < 9 ? -24 : 24, 120, 40, ellipse(120, 40, 12, 28, i % 2 ? C.green : C.leaf)))) + p('M120 188L84 226L104 224L112 234L120 206L128 234L136 224L156 226Z', C.red) + circle(120, 194, 14, C.coral),
  lodz: circle(172, 66, 28, C.cream) + line('M112 168V32', C.cream, 8) + p('M120 36Q188 96 186 152H120Z', C.white) + p('M104 58Q62 104 58 152H104Z', C.peach) + p('M30 164H210Q198 206 164 206H76Q42 206 30 164Z', C.brown) + sea(198),
  zaslona: rect(20, 24, 200, 14, C.gold, 7) + rect(36, 38, 168, 202, C.ink) + star4(120, 126, 40, C.yellow) + p('M28 38H122C116 104 86 138 62 152Q76 190 74 226H28Z', C.wine) + p('M212 38H118C124 104 154 138 178 152Q164 190 166 226H212Z', C.wine) + rect(28, 220, 46, 20, C.wine) + rect(166, 220, 46, 20, C.wine) + line('M54 40Q56 100 44 140M84 40Q80 98 56 136M186 40Q184 100 196 140M156 40Q160 98 184 136', C.rose, 7) + eyes(120, 152, 66, 11, C.gold),
  kolo: ring(120, 120, 84, C.gold, 20) + times(4, (i) => rot(i * 45, 120, 120, rect(113, 38, 14, 164, C.peach, 4))) + times(8, (i) => rot(i * 45, 120, 120, circle(120, 26, 10, C.cream))) + circle(120, 120, 24, C.yellow) + circle(120, 120, 9, C.wine),
  laska: line('M44 222L170 52', C.brown, 15) + circle(170, 90, 48, C.coral) + p('M170 48C150 22 132 30 134 46C144 54 160 54 170 48C190 24 208 32 206 48C194 56 180 54 170 48Z', C.red) + each([[154, 84], [186, 80], [168, 112], [198, 106]], (x, y) => circle(x, y, 6, C.cream)),
};

const places = {
  kolumny: at(66, 40, 0.92, pillar(0, 0, 168, C.ink)) + at(174, 40, 0.92, pillar(0, 0, 168, C.silver)) + star4(120, 118, 24, C.yellow),
  wieza: p('M184 18L152 76H172L158 118L210 56H186L204 18Z', C.yellow) + p('M66 74C48 40 74 32 70 8C98 28 92 46 102 52C102 32 116 22 112 4C152 32 146 52 144 74Z', C.coral) + at(104, 240, 1.18, tower(0, 0, 128, C.silver)),
  mur: circle(120, 74, 38, C.peach) + times(5, (i) => rect(4 + i * 48, 62, 32, 34, C.silver, 4)) + rect(0, 88, 240, 160, C.silver) + line('M0 126H240M0 164H240M0 202H240M60 90V126M150 90V126M104 126V164M196 126V164M56 164V202M146 164V202M100 202V240M190 202V240', C.steel, 7),
  zamek: circle(120, 92, 78, C.peach, { opacity: 0.85 }) + p('M0 240Q30 168 120 166Q210 168 240 240Z', C.leaf) + at(120, 184, 1.12, castle(0, 0)),
  brama: p('M40 226V110A80 80 0 0 1 200 110V226Z', C.steel) + p('M62 226V112A58 58 0 0 1 178 112V226Z', C.yellow) + star4(120, 120, 34, C.white) + p('M62 226V112A58 58 0 0 1 84 67L100 96V240Z', C.brown) + p('M178 226V112A58 58 0 0 0 156 67L140 96V240Z', C.brown) + eyes(120, 166, 28, 6, C.cream) + rect(28, 220, 184, 14, C.silver, 5),
  most: circle(120, 66, 32, C.cream) + rect(0, 178, 240, 62, C.sea) + bridge(14, 112, 212, 88) + line('M34 216q15 -10 30 0t30 0M140 222q15 -10 30 0t30 0', C.silver, 7, { opacity: 0.7 }),
  dom: circle(178, 56, 24, C.cream) + rect(154, 76, 22, 44, C.brown) + rect(60, 118, 120, 98, C.cream) + p('M36 126L120 50L204 126Z', C.red) + rect(104, 156, 34, 60, C.plum, 15) + rect(74, 144, 22, 24, C.yellow, 4) + rect(148, 144, 22, 24, C.yellow, 4) + land(218, C.leaf),
  droga: circle(120, 84, 46, C.yellow) + rays(120, 84, 54, 74, 16, C.cream, 6) + land(116, C.violet) + p('M114 104C168 116 176 134 124 152C66 172 40 196 34 240H190C160 214 164 190 190 168C226 134 172 112 128 104Z', C.peach) + line('M144 128Q148 138 122 148M106 178Q94 192 92 218', C.cream, 7),
  grob: rays(120, 74, 38, 66, 14, C.cream, 6) + circle(120, 74, 26, C.yellow) + p('M34 132H206L222 160H18Z', C.silver) + rect(32, 158, 176, 62, C.steel, 6) + line('M120 172V208M104 186H136', C.cream, 9) + line('M56 176V204M184 176V204', C.ink, 6, { opacity: 0.35 }) + rect(18, 214, 204, 14, C.silver, 5),
};

const tri = (r, dir, stroke) => line(`M120 ${120 - r * dir}L${120 + r * 0.866} ${120 + (r / 2) * dir}H${120 - r * 0.866}Z`, stroke, 15);
const signs = {
  lemniskata: g('translate(120 120)', lemniscate(0, 0, 1.45, C.yellow, 20)) + sky([120, 50, 16], [120, 190, 16]),
  krzyz: rays(120, 98, 44, 88, 16, C.gold, 6, 0.55) + rect(108, 24, 24, 192, C.peach, 6) + rect(56, 86, 128, 24, C.peach, 6) + circle(120, 98, 24, C.red) + circle(120, 98, 11, C.yellow),
  trojkat: sky([42, 58, 15], [198, 58, 15]) + g('translate(0 16)', tri(92, 1, C.yellow)) + circle(120, 140, 18, C.coral),
  kwadrat: p('M120 28L204 74L120 120L36 74Z', C.cream) + p('M36 74L120 120V214L36 168Z', C.lilac) + p('M204 74L120 120V214L204 168Z', C.steel),
  pentagram: ring(120, 120, 94, C.steel, 9) + line(`M${[0, 2, 4, 1, 3].map((i) => `${(120 + 88 * Math.sin(i * 1.2566)).toFixed(1)} ${(120 - 88 * Math.cos(i * 1.2566)).toFixed(1)}`).join('L')}Z`, C.yellow, 13),
  heksagram: tri(92, 1, C.yellow) + tri(92, -1, C.lilac) + circle(120, 120, 15, C.cream),
  jod: each([[70, 70, 1.05], [156, 52, 0.85], [120, 128, 1.3], [54, 164, 0.8], [182, 164, 1]], (x, y, s) => at(x, y, s, p('M-24 -24C-6 -34 24 -26 24 -2C24 18 6 30 -6 36C4 20 8 8 -4 4C-20 0 -30 -12 -24 -24Z', C.yellow))),
  tetramorf: rect(114, 20, 12, 200, C.steel, 6) + rect(20, 114, 200, 12, C.steel, 6) + circle(64, 62, 27, C.skin) + p('M34 62C32 18 96 18 94 62Q64 42 34 62Z', C.wine) + at(180, 68, 1.12, eagle(0, 0)) + at(64, 178, 1.35, lionHead(0, 0, 24)) + at(176, 176, 1.15, bullHead(0, 0)),
  aureola: halo(120, 96, 78, 20, C.yellow) + circle(120, 96, 64, C.gold) + ring(120, 96, 52, C.cream, 6) + bust(120, 1.02, { robe: C.lilac, hair: C.wine, longHair: true, trim: C.yellow }),
};

// Kolory: całe pole w danej barwie, motyw w jej odcieniach.
const tone = (bg, ...inner) => ({ bg, art: inner.join('') });
const colors = {
  'kolor-bialy': tone('#e2dcee', rot(38, 120, 120, p('M120 18C168 60 172 142 120 190C68 142 72 60 120 18Z', '#ffffff'), line('M120 60V228', C.lilac, 9), line('M120 108L148 84M120 138L150 114M120 108L92 84M120 138L90 114', C.lilac, 7, { opacity: 0.6 }))),
  'kolor-czarny': tone('#17102f', circle(120, 120, 78, C.navy), circle(136, 108, 66, '#17102f'), sky([148, 104, 20], [186, 176, 9], [54, 46, 9])),
  'kolor-czerwony': tone(C.red, heart(120, 124, 1.02, C.coral), line('M66 88Q70 72 86 70', C.cream, 9)),
  'kolor-zolty': tone(C.yellow, rays(120, 120, 72, 104, 16, C.gold, 9, 1), circle(120, 120, 58, C.gold), circle(120, 120, 38, C.cream)),
  'kolor-niebieski': tone(C.sea, drop(120, 130, 1.12, C.silver), line('M84 156Q92 182 118 188', C.blue, 10)),
  'kolor-zielony': tone(C.green, bigLeaf(120, 116, 32, 1.05, C.leaf)),
  'kolor-fioletowy': tone(C.violet, p('M72 60H168L206 108L120 214L34 108Z', C.lilac), p('M72 60L90 108H34ZM168 60L150 108H206ZM90 108H150L120 214Z', C.silver, { opacity: 0.6 })),
  'kolor-pomaranczowy': tone(C.gold, circle(120, 130, 82, '#ee9058'), circle(120, 130, 64, C.cream), times(8, (i) => rot(i * 45 + 22.5, 120, 130, p('M120 122L102 80Q120 66 138 80Z', '#ee9058'))), leaf(124, 46, -20, 2.6)),
  'kolor-szary': tone('#8b88a3', circle(154, 82, 42, '#d9d7e2'), line('M34 112H150M78 144H206M34 176H168M110 208H206', '#c1bed0', 17)),
};

// Liczby: duża cyfra w kręgu z tylu światełek, ile wynosi liczba.
const DIGITS = ['M120 72C88 72 88 168 120 168C152 168 152 72 120 72Z', 'M98 92L124 72V168', 'M92 96C94 62 148 62 146 98C144 124 106 140 92 168H148', 'M94 78H144L114 110C160 108 156 168 118 168C104 168 94 160 90 150',
  'M132 168V72L86 138H152', 'M144 72H102L96 114C130 98 152 116 148 140C144 172 102 176 90 152', 'M138 74C106 82 92 112 92 138C92 178 148 178 148 140C148 106 100 106 93 136', 'M90 72H150L112 168',
  'M120 116C88 108 92 72 120 72C148 72 152 108 120 116C84 124 86 168 120 168C154 168 156 124 120 116Z', 'M102 166C134 158 148 128 148 102C148 62 92 62 92 100C92 134 140 134 147 104'];
const digit = (d, x = 0) => g(`translate(${x} 0)`, line(DIGITS[d], C.cream, 17));
const numbers = Object.fromEntries(Array.from({ length: 11 }, (_, n) => [`liczba-${n}`,
  ring(120, 120, 88, C.lilac, 5, { opacity: 0.55 }) + times(n, (i) => rot((i * 360) / n, 120, 120, circle(120, 32, 14, C.yellow)))
  + (n === 10 ? g('translate(120 120) scale(0.82) translate(-120 -120)', digit(1, -42), digit(0, 28)) : digit(n))]));

const elements = {
  'zywiol-ogien': { bg: C.wine, art: flame(120, 128, 1.1) },
  'zywiol-woda': { bg: C.blue, art: drop(120, 104, 0.92, C.silver) + sea(166, C.sea) + line('M88 118Q92 140 110 146', C.sea, 9) },
  'zywiol-powietrze': { bg: C.steel, art: line('M28 98H146A30 30 0 1 0 116 68', C.white, 15) + line('M28 134H188A28 28 0 1 1 160 162', C.cream, 15) + line('M52 170H112A22 22 0 1 1 90 192', C.white, 15) },
  'zywiol-ziemia': { bg: C.brown, art: p('M14 240C24 164 70 142 120 142C170 142 216 164 226 240Z', C.wine) + line('M120 150V84', C.green, 13) + p('M120 98C74 104 50 74 52 38C96 34 122 58 120 98Z', C.green) + p('M120 82C124 44 158 26 192 34C192 72 162 96 120 82Z', C.leaf) + each([[78, 196], [130, 180], [168, 208]], (x, y) => ellipse(x, y, 12, 8, C.peach)) },
  'zywiol-duch': { bg: C.ink, art: rays(120, 120, 46, 78, 16, C.lilac, 6) + star(120, 120, 8, 42, 20, C.white) + ring(120, 120, 88, C.lilac, 6) + each([[120, 32, C.coral], [208, 120, C.silver], [120, 208, C.sea], [32, 120, C.green]], (x, y, f) => circle(x, y, 19, f)) },
};

const globe = (fill, ...inner) => circle(120, 120, 70, fill) + inner.join('');
const sign = (d, stroke = C.ink) => line(d, stroke, 11);
// Planety: kula o właściwym sobie wyglądzie i jej znak astrologiczny.
const planets = {
  'planeta-slonce': rays(120, 120, 80, 108, 20, C.gold, 9, 1) + globe(C.yellow) + ring(120, 120, 34, C.wine, 11) + circle(120, 120, 9, C.wine),
  'planeta-ksiezyc': globe(C.silver, circle(84, 92, 13, C.steel), circle(162, 152, 17, C.steel), circle(96, 160, 9, C.steel)) + sky([32, 60], [208, 196]) + p('M134 84A38 38 0 1 0 134 156A44 44 0 0 1 134 84Z', C.ink),
  'planeta-merkury': globe(C.peach, circle(74, 140, 10, C.gold), circle(168, 104, 12, C.gold)) + sign('M120 134V170M104 154H136M102 74Q120 94 138 74') + ring(120, 113, 21, C.ink, 11),
  'planeta-wenus': globe(C.coral, line('M56 146Q90 128 124 146T186 140', C.peach, 12)) + ring(120, 100, 25, C.ink, 11) + sign('M120 126V170M100 150H140'),
  'planeta-mars': globe(C.red, ellipse(92, 160, 26, 10, C.wine), ellipse(170, 116, 13, 18, C.wine)) + ring(108, 130, 26, C.cream, 11) + sign('M127 111L154 84M130 84H154V108', C.cream),
  'planeta-jowisz': globe(C.gold, p('M53 100H187Q191 120 187 134H53Q49 118 53 100Z', C.peach), rect(62, 154, 116, 11, C.brown, 5)) + sign('M94 92C104 70 132 80 124 106C118 124 102 134 92 140H148M136 84V166'),
  'planeta-saturn': line('M52 96C-10 146 24 178 124 142C214 110 236 66 178 78', C.peach, 13) + globe(C.lilac) + line('M50 98C-8 146 24 178 124 142C214 110 236 66 180 78', C.peach, 13, { 'stroke-dasharray': '0 34 310 400' }) + sign('M110 68V122M94 84H128M110 106C124 88 146 98 138 118C132 130 124 134 132 154'),
  'planeta-uran': rot(-18, 120, 120, ellipse(120, 120, 22, 106, 'none', { stroke: C.silver, 'stroke-width': 7 })) + globe(C.sky) + sign('M94 82V128M146 82V128M94 105H146M120 82V136') + circle(120, 150, 12, C.ink),
  'planeta-neptun': globe(C.sea, line('M58 100Q92 86 122 100T186 96', C.sky, 11), line('M58 152Q92 138 122 152T182 150', C.sky, 11)) + sign('M88 82V100Q88 128 120 128Q152 128 152 100V82M120 78V168M102 150H138', C.cream),
  'planeta-pluton': sky([40, 48], [204, 74, 9], [52, 196, 9]) + globe(C.plum, ring(120, 120, 70, C.lilac, 6)) + circle(196, 178, 13, C.steel) + circle(120, 90, 12, C.cream) + sign('M92 88Q92 122 120 122Q148 122 148 88M120 122V166M102 146H138', C.cream),
};

// Zodiak: znak wpisany jak gwiazdozbiór — jasna linia z gwiazdami w węzłach.
const zodiacSign = (d, ...nodes) => line(d, C.lilac, 14) + nodes.map(([x, y, r = 18]) => star(x, y, 8, r, r * 0.55, C.yellow) + circle(x, y, r * 0.36, C.white)).join('');
const zodiac = {
  'zodiak-baran': zodiacSign('M52 108C36 48 112 36 120 118V202V118C128 36 204 48 188 108', [52, 108], [120, 118], [188, 108], [120, 204]),
  'zodiak-byk': zodiacSign('M56 40C66 92 174 92 184 40M120 84A50 50 0 1 0 120.1 84', [56, 40], [184, 40], [120, 82], [120, 184]),
  'zodiak-bliznieta': zodiacSign('M52 42Q120 74 188 42M52 198Q120 166 188 198M90 58V182M150 58V182', [52, 42], [188, 42], [52, 198], [188, 198]),
  'zodiak-rak': zodiacSign('M48 92C76 40 158 40 194 74M192 148C164 200 82 200 46 166', [194, 74], [46, 166]) + ring(76, 96, 24, C.lilac, 14) + ring(164, 144, 24, C.lilac, 14) + circle(76, 96, 9, C.white) + circle(164, 144, 9, C.white),
  'zodiak-lew': zodiacSign('M84 148C56 88 78 42 122 42C172 42 174 94 154 132C136 168 146 204 188 186', [122, 42], [154, 132], [190, 184]) + ring(72, 160, 24, C.lilac, 14) + circle(72, 160, 9, C.white),
  'zodiak-panna': zodiacSign('M36 58Q56 54 56 84V176V84Q60 54 78 54Q96 54 96 84V176V84Q100 54 118 54Q136 54 136 84V170Q138 200 170 210M136 104C156 74 196 88 186 126C178 158 150 178 116 200', [36, 58], [56, 176], [96, 176], [188, 116], [172, 210]),
  'zodiak-waga': zodiacSign('M40 198H200M40 156H88C58 116 74 58 120 58C166 58 182 116 152 156H200', [40, 156], [120, 58], [200, 156], [40, 198], [200, 198]),
  'zodiak-skorpion': zodiacSign('M34 58Q54 54 54 84V176V84Q58 54 76 54Q94 54 94 84V176V84Q98 54 116 54Q134 54 134 84V168Q138 200 172 194L204 160M204 160L176 162M204 160L206 188', [34, 58], [54, 176], [94, 176], [204, 160]),
  'zodiak-strzelec': zodiacSign('M48 196L192 48M120 48H192V120M74 116L128 170', [192, 48], [48, 196], [120, 48, 13], [192, 120, 13]),
  'zodiak-koziorozec': zodiacSign('M44 56Q70 52 72 92V160V92Q78 52 104 54Q124 58 124 94V160Q124 206 92 212M124 156C130 116 194 116 194 156C194 196 134 194 124 156', [44, 56], [72, 160], [194, 156], [92, 212]),
  'zodiak-wodnik': zodiacSign('M34 104L66 68L94 104L126 68L154 104L186 68L208 98M34 172L66 136L94 172L126 136L154 172L186 136L208 166', [66, 68], [126, 68], [186, 68], [94, 172], [154, 172]),
  'zodiak-ryby': zodiacSign('M62 34Q124 120 62 206M178 34Q116 120 178 206M48 120H192', [62, 34], [62, 206], [178, 34], [178, 206], [120, 120]),
};

const on = (bg, set) => Object.fromEntries(Object.entries(set).map(([id, v]) => [id, typeof v === 'string' ? { bg, art: v } : v]));

/** id hasła → { bg: kolor pola, art: rysunek }. */
export const SYMBOL_ICONS = {
  ...on(C.violet, people), ...on(C.blue, animals), ...on(C.navy, nature), ...on(C.plum, objects), ...on(C.wine, places), ...on(C.ink, signs),
  ...colors, ...on(C.violet, numbers), ...elements, ...on(C.ink, planets), ...on(C.navy, zodiac),
};
