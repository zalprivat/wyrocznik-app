// Wielkie Arkana: [paleta, scena]. Każda scena zawiera symbole z opisu karty w src/data.
import * as K from './kit.mjs';
const { C, p, line, rect, circle, ellipse, g, at, rot, fade, times, each, star, star4, person } = K;
const txt = (x, y, t, size, fill = C.ink) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" font-family="serif" fill="${fill}">${t}</text>`;

export const MAJORS = [
  // 0 Głupiec
  ['dawn', () => K.sun(470, 215, 58) + K.mountain(380, 800, 260, 250) + K.mountain(520, 820, 230, 320) +
    p('M0 720L300 705L380 735L330 790L345 1000H0Z', C.plum) +
    line('M300 330L150 300', C.brown, 10) + circle(140, 298, 38, C.wine) + line('M120 275l40 45', C.gold, 6) +
    person(255, 715, 1.45, { robe: C.navy, legs: C.blue, trim: C.gold, hands: [[-70, -150], [28, -245]], sleeve: C.coral }) +
    times(10, (i) => K.flower(222 + (i % 4) * 22, 540 + Math.floor(i / 4) * 30, 8, i % 2 ? C.gold : C.coral)) +
    line('M270 345Q320 290 345 310', C.red, 11) + K.rose(148, 505, 18, C.white) + K.dog(125, 718, 1.15, C.white)],
  // I Mag
  ['dusk', () => K.lemniscate(300, 190, 1) +
    times(5, (i) => K.rose(50 + i * 34, 150 + (i % 2) * 34, 15) + K.rose(415 + i * 34, 150 + ((i + 1) % 2) * 34, 15)) +
    person(300, 800, 2.1, { robe: C.white, long: true, trim: C.wine, cape: C.red, hands: [[-58, -80], [62, -265]], sleeve: C.white }) +
    line('M430 260V190', C.cream, 12) + star4(430, 176, 24) + line('M178 632v60', C.skin, 9) +
    K.snake('M236 548Q300 578 366 548', C.green, 14) + circle(366, 546, 12, C.green) + circle(370, 542, 3, C.ink) +
    rect(70, 690, 460, 28, C.gold, 8) + rect(96, 716, 24, 120, C.plum) + rect(480, 716, 24, 120, C.plum) +
    K.goblet(135, 652, 0.5) + g('translate(240 672) rotate(90)', K.sword(140)) + K.staff(320, 672, 420, 672) + K.penta(475, 652, 0.55) +
    times(4, (i) => K.lily(70 + i * 40, 800 + (i % 2) * 20, 24) + K.rose(410 + i * 45, 815 - (i % 2) * 20, 17))],
  // II Kapłanka
  ['violet', () => K.water(330, C.sea, 420) + rect(150, 230, 300, 470, C.lilac, 8, { opacity: 0.55 }) +
    times(12, (i) => K.pomegranate(185 + (i % 3) * 115, 260 + Math.floor(i / 3) * 70, 17) + K.leaf(160 + (i % 3) * 115, 285 + Math.floor(i / 3) * 70, -20, 1.4)) +
    K.pillar(95, 220, 600, C.ink) + K.pillar(505, 220, 600, C.silver) + txt(95, 480, 'B', 56, C.cream) + txt(505, 480, 'J', 56, C.ink) +
    person(300, 790, 1.95, { robe: C.blue, long: true, longHair: true, trim: C.silver, hands: [[-24, -110], [24, -110]] }) +
    at(300, 342, 1, K.crescent(-34, -36, 26, C.silver), K.crescent(34, -36, 26, C.silver, 180), circle(0, -36, 24, C.cream)) +
    line('M300 468v66M267 501h66', C.cream, 10) + circle(300, 501, 36, 'none', { stroke: C.cream, 'stroke-width': 6 }) +
    rect(226, 562, 148, 58, C.cream, 10) + circle(226, 591, 30, C.peach) + circle(374, 591, 30, C.peach) + txt(300, 603, 'TORA', 34) +
    K.crescent(300, 790, 62, C.yellow, -90)],
  // III Cesarzowa
  ['rose', () => K.hills(520, C.leaf, C.plum) + K.tree(75, 520, 1.1) + K.tree(150, 500, 0.8, C.green) + K.tree(530, 505, 1) +
    p('M462 400h52v210h-52Z', C.silver) + line('M476 410v190M498 420v180', C.white, 6) + K.river(462, 600) +
    rect(160, 330, 280, 440, C.wine, 80) + ellipse(190, 650, 62, 40, C.red) + ellipse(415, 650, 62, 40, C.red) +
    person(300, 770, 1.8, { robe: C.coral, long: true, longHair: true, hands: [[-60, -100], [66, -150]] }) +
    times(8, (i) => K.pomegranate(255 + (i % 3) * 45 + (Math.floor(i / 3) % 2) * 12, 560 + Math.floor(i / 3) * 58, 10)) +
    K.crown(300, 318, 0.9) + times(12, (i) => star4(300 + Math.cos(Math.PI + (i * Math.PI) / 11) * 82, 330 + Math.sin(Math.PI + (i * Math.PI) / 11) * 88, 13, C.white)) +
    line('M420 500L445 350', C.gold, 10) + circle(447, 338, 20, C.cream) +
    p('M150 660C100 630 80 670 85 715C92 770 150 800 150 800C150 800 208 770 215 715C220 670 200 630 150 660Z', C.peach) +
    circle(150, 705, 24, 'none', { stroke: C.wine, 'stroke-width': 8 }) + line('M150 729v34M134 748h32', C.wine, 8) +
    times(13, (i) => K.wheat(250 + i * 28, 865 - (i % 3) * 14, 0.95))],
  // IV Cesarz
  ['dusk', () => K.mountain(90, 640, 280, 380, C.red, false) + K.mountain(510, 640, 280, 420, C.red, false) + K.mountain(300, 640, 300, 250, C.wine, false) +
    K.water(640, C.sky, 40) + K.ground(680, C.plum) +
    rect(150, 290, 300, 500, C.steel, 6) + p('M150 290l30 -30h300l-30 30Z', C.silver) + p('M450 290l30 -30v500l-30 30Z', C.blue) +
    K.ramHead(175, 320, 1.15) + K.ramHead(425, 320, 1.15) + K.ramHead(180, 640, 1.15) + K.ramHead(420, 640, 1.15) +
    person(300, 800, 1.85, { robe: C.red, long: true, beard: C.silver, hat: 'crown', hands: [[-66, -110], [66, -120]], sleeve: C.steel }) +
    line('M262 800h-20M300 660v120', C.cream, 4, { opacity: 0.4 }) + ellipse(262, 806, 30, 12, C.steel) + ellipse(338, 806, 30, 12, C.steel) +
    line('M422 700V470', C.yellow, 11) + circle(422, 445, 22, 'none', { stroke: C.yellow, 'stroke-width': 10 }) + line('M398 488h48', C.yellow, 11) +
    circle(178, 600, 34, C.peach) + line('M144 600h68M178 566v-26M164 550h28', C.wine, 6)],
  // V Kapłan
  ['violet', () => K.pillar(80, 190, 560, C.steel) + K.pillar(520, 190, 560, C.steel) +
    times(30, (i) => rect((i % 10) * 60, 750 + Math.floor(i / 10) * 60, 60, 60, (i + Math.floor(i / 10)) % 2 ? C.ink : C.lilac)) +
    person(300, 700, 1.85, { robe: C.red, long: true, beard: C.white, trim: C.cream, hands: [[-68, -205], [66, -130]] }) +
    line('M175 325v-36', C.skin, 9) + line('M188 325v-32', C.skin, 9) +
    p('M258 268C255 200 280 150 300 135C320 150 345 200 342 268Z', C.cream) + line('M262 248h76M268 214h64M277 182h46', C.gold, 11) + circle(300, 128, 9, C.yellow) +
    line('M422 640V200M398 230h48M402 262h40M406 294h32', C.yellow, 10) +
    person(155, 850, 0.95, { robe: C.white, long: true, hair: C.brown, hands: [[20, -150], [50, -160]] }) + K.rose(135, 750, 13) + K.rose(165, 790, 13) +
    person(445, 850, 0.95, { robe: C.white, long: true, hair: C.brown, hands: [[-50, -160], [-20, -150]] }) + K.lily(432, 735, 16) + K.lily(466, 775, 16) +
    each([[-35], [35]], (a) => rot(a, 300, 790, line('M300 745v100M300 830h24M300 808h18', C.yellow, 12) + circle(300, 730, 20, 'none', { stroke: C.yellow, 'stroke-width': 10 })))],
  // VI Kochankowie
  ['dawn', () => K.sun(300, 185, 56, C.yellow, 20) + K.wing(280, 330, -1, 0.72, C.wine, C.coral) + K.wing(320, 330, 1, 0.72, C.wine, C.coral) +
    person(300, 450, 0.95, { robe: C.violet, long: true, hair: C.gold, longHair: true, hands: [[-80, -190], [80, -190]] }) + K.clouds(400, C.silver, 0.9) +
    K.mountain(300, 790, 250, 260) + K.ground(780, C.leaf) +
    K.tree(95, 780, 2, C.leaf) + K.snake('M95 780q-30 -30 0 -55t0 -55t0 -55q4 -22 24 -18', C.yellow, 11) + circle(122, 596, 10, C.yellow) +
    each([[65, 535], [130, 560], [85, 500]], (x, y) => circle(x, y, 11, C.red)) +
    line('M505 780V560', C.brown, 18) + times(12, (i) => { const x = 505 + Math.cos((i / 12) * 6.283) * 58; const y = 545 + Math.sin((i / 12) * 6.283) * 78; return p(`M${x} ${y - 24}Q${x + 16} ${y - 2} ${x} ${y + 8}Q${x - 16} ${y - 2} ${x} ${y - 24}Z`, i % 2 ? C.yellow : C.coral); }) +
    person(200, 850, 1.15, { robe: C.skin, legs: C.skin, shoe: C.skin, trim: C.skin, longHair: true, hair: C.brown, hands: [[-45, -100], [50, -130]] }) +
    person(400, 850, 1.15, { robe: C.skin, legs: C.skin, shoe: C.skin, trim: C.skin, hands: [[-50, -130], [45, -100]] })],
  // VII Rydwan
  ['dusk', () => K.water(600, C.sea, 90) + each([[40, 90], [90, 140], [140, 70], [450, 110], [505, 160], [560, 80]], (x, h) => rect(x - 24, 600 - h, 48, h, C.wine) + p(`M${x - 30} ${600 - h}l30 -34l30 34Z`, C.red)) + K.ground(680, C.plum) +
    p('M130 270Q300 160 470 270V315H130Z', C.navy) + each([[180, 280], [240, 255], [300, 240], [360, 255], [420, 280], [270, 290], [335, 290]], (x, y) => star(x, y, 6, 13, 5)) +
    line('M145 310V600M455 310V600', C.gold, 13) +
    person(300, 640, 1.45, { robe: C.steel, long: true, hair: C.gold, hands: [[-56, -100], [62, -175]] }) +
    K.crown(300, 290, 0.6) + star(300, 236, 8, 22, 9) +
    K.crescent(252, 368, 22, C.silver, 20) + K.crescent(348, 368, 22, C.silver, 160) +
    line('M390 390V300', C.yellow, 10) + circle(390, 292, 13, C.cream) +
    rect(150, 530, 300, 180, C.steel, 14) +
    K.wing(280, 590, -1, 0.4, C.gold, C.yellow) + K.wing(320, 590, 1, 0.4, C.gold, C.yellow) + circle(300, 590, 26, C.yellow) +
    circle(300, 660, 24, 'none', { stroke: C.cream, 'stroke-width': 7 }) + line('M276 660h48M300 636v48', C.red, 7) +
    each([[150, C.ink, C.silver, 1], [450, C.white, C.ink, -1]], (x, c, t, d) => g(`translate(${x} 810) scale(${d} 1)`, ellipse(-10, 10, 66, 34, c), rect(22, 0, 24, 46, c, 10), rect(-4, 14, 24, 32, c, 10), p('M-20 -60Q20 -108 60 -60L48 10H-8Z', t), circle(20, -52, 28, c), circle(11, -54, 4, t), circle(31, -54, 4, t)))],
  // VIII Moc
  ['sun', () => K.mountain(420, 660, 330, 270, C.blue) + K.ground(660, C.green) + K.ground(780, C.leaf) + K.lemniscate(245, 225, 0.9) +
    person(245, 800, 1.9, { robe: C.white, long: true, longHair: true, trim: C.rose, hands: [[50, -105], [72, -118]] }) +
    times(8, (i) => K.rose(218 + i * 8, 334 - Math.sin((i / 7) * Math.PI) * 14, 9, i % 2 ? C.red : C.rose)) +
    K.garland(195, 560, 330, 700, 26, 10) + K.lion(430, 800, 1.55) + K.hand(368, 640) + K.hand(384, 576) +
    times(9, (i) => K.flower(40 + i * 66, 830 + (i % 2) * 22, 9))],
  // IX Pustelnik
  ['night', () => K.mountain(130, 900, 420, 340, C.violet) + K.mountain(480, 900, 360, 240, C.blue) + p('M110 800L300 700L500 800L560 1000H40Z', C.silver) +
    line('M440 790L425 230', C.brown, 14) +
    person(315, 790, 2, { robe: C.steel, long: true, beard: C.white, hat: 'hood', trim: C.blue, hands: [[-86, -185], [58, -150]] }) +
    line('M290 345q10 6 18 0M322 345q10 6 18 0', C.ink, 4) +
    K.glow(143, 450, 130) + line('M143 420v-28', C.gold, 7) + p('M108 440L143 412L178 440V520H108Z', C.gold) + rect(120, 447, 46, 62, C.cream) + star(143, 478, 6, 27, 12, C.coral)],
  // X Koło Fortuny
  ['night', () => rect(0, 0, 600, 1000, C.sky, 0, { opacity: 0.35 }) +
    each([[75, 215], [525, 215], [75, 790], [525, 790]], (x, y, i) => K.clouds(y - 30, C.silver, 0.12) + K.wing(x - 6, y, -1, 0.3) + K.wing(x + 6, y, 1, 0.3) +
      [() => circle(x, y - 6, 24, C.skin) + K.crown(x, y - 24, 0.4), () => K.eagle(x, y, 1.3), () => K.bullHead(x, y, 1.2), () => K.lionHead(x, y, 24)][i]() +
      p(`M${x - 36} ${y + 34}q18 -10 36 0q18 -10 36 0v26q-18 -10 -36 0q-18 -10 -36 0Z`, C.cream)) +
    circle(300, 490, 200, C.gold) + circle(300, 490, 184, C.cream) + circle(300, 490, 130, C.peach) + circle(300, 490, 62, C.cream) +
    K.rays(300, 490, 62, 130, 8, C.wine, 7, 1) +
    each([['T', 0], ['י', 45], ['A', 90], ['ה', 135], ['R', 180], ['ו', 225], ['O', 270], ['ה', 315]], (t, a) => rot(a, 300, 490, txt(300, 344, t, 40))) +
    line('M300 448l24 36h-48ZM276 508h48M286 530h28', C.wine, 6) + circle(322, 520, 9, 'none', { stroke: C.wine, 'stroke-width': 5 }) +
    rect(268, 252, 64, 44, C.yellow, 20) + circle(300, 236, 26, C.skin) + p('M268 236Q276 198 300 204Q324 198 332 236L318 226H282Z', C.blue) + line('M352 290L380 190', C.silver, 10) + line('M342 252l34 12', C.lilac, 8) +
    K.snake('M110 320q-35 45 0 90t0 90t0 90q-6 30 20 45', C.yellow, 16) + circle(138, 644, 13, C.yellow) +
    at(478, 590, 1, p('M-6 -20L40 -60L44 -24L62 -4L20 12Z', C.red), p('M16 -56l-4 -44l24 36ZM38 -58l10 -40l6 44Z', C.red), p('M-12 8L34 6L20 90H-30Z', C.red), circle(34, -26, 4, C.ink))],
  // XI Sprawiedliwość
  ['dusk', () => K.glow(300, 420, 320, C.cream, 0.6) + rect(140, 200, 320, 600, C.violet, 6, { opacity: 0.85 }) + line('M180 210v580M240 210v580M360 210v580M420 210v580', C.plum, 8, { opacity: 0.5 }) +
    K.pillar(90, 210, 620, C.steel) + K.pillar(510, 210, 620, C.steel) + rect(150, 560, 300, 250, C.steel, 14, { opacity: 0.7 }) +
    person(300, 800, 1.95, { robe: C.red, long: true, longHair: true, hair: C.brown, hat: 'crown', hands: [[-70, -150], [72, -110]] }) +
    rect(280, 440, 40, 40, C.yellow, 4) + circle(300, 460, 15, C.red) +
    line('M442 590V250', C.silver, 17) + p('M442 214l16 40h-32Z', C.silver) + rect(412, 585, 60, 14, C.gold, 7) +
    line('M164 505V478M96 505H232', C.yellow, 9) + each([[100], [228]], (x) => line(`M${x} 505L${x - 34} 590M${x} 505L${x + 34} 590`, C.yellow, 4) + p(`M${x - 44} 590H${x + 44}Q${x} 636 ${x - 44} 590Z`, C.yellow)) +
    p('M318 792q36 -8 50 16q-30 12 -52 2Z', C.white)],
  // XII Wisielec
  ['violet', () => K.clouds(820, C.lilac, 0.35) +
    rect(276, 150, 40, 700, C.brown, 8) + rect(90, 170, 420, 40, C.brown, 14) + each([[110, 170, -60], [160, 165, -110], [480, 170, -40], [450, 168, -100], [300, 700, 200], [300, 620, -20], [296, 780, 190]], (x, y, a) => K.leaf(x, y, a, 1.8)) +
    circle(330, 672, 100, C.yellow, { opacity: 0.35 }) + circle(330, 672, 74, C.yellow, { opacity: 0.5 }) +
    line('M330 210V290', C.gold, 7) + ellipse(330, 292, 26, 13, 'none', { stroke: C.cream, 'stroke-width': 7 }) +
    line('M330 300V465', C.red, 32) + line('M330 355L410 420L332 448', C.red, 29) + ellipse(330, 290, 20, 28, C.ink) +
    p('M288 450H372L362 600H298Z', C.blue) + rect(290, 462, 80, 14, C.gold, 6) +
    line('M302 580L252 500L312 505M358 580L408 500L348 505', C.blue, 22) +
    rect(320, 596, 20, 30, C.skin) + circle(330, 652, 32, C.skin) + p('M298 660C296 724 364 724 362 660Q330 696 298 660Z', C.gold) + line('M316 646q8 6 14 0M340 646q8 6 14 0', C.ink, 4)],
  // XIII Śmierć — ćma z czaszką jak na wzorze, niżej jeździec i orszak
  ['ash', () => K.clouds(215, C.silver, 0.22) + line('M290 165Q230 125 215 75M310 165Q370 125 385 75', C.cream, 4) +
    each([[1], [-1]], (d) => g(`translate(300 300) scale(${d} 1)`,
      p('M14 -92C90 -60 190 60 205 150C215 215 150 240 100 215C70 198 55 160 14 150Z', C.plum),
      p('M14 30C60 40 80 110 60 160C45 195 14 170 14 150Z', C.violet),
      p('M22 0C70 0 130 40 172 100C120 85 60 70 22 80Z', C.violet),
      circle(122, 148, 45, C.lilac), circle(122, 135, 34, C.cream, { opacity: 0.75 }), circle(122, 146, 25, C.ink), star(122, 146, 8, 19, 6, C.lilac),
      each([[40, 52, 9], [75, 62, 11], [112, 80, 8]], (x, y, r) => circle(x, y, r, C.peach)))) +
    p('M230 240Q300 160 370 240L330 370Q300 400 270 370Z', C.ink) + K.crescent(300, 214, 44, C.cream, -90) + circle(300, 192, 36, C.plum) +
    ellipse(300, 186, 19, 20, C.lilac) + circle(292, 184, 5, C.ink) + circle(308, 184, 5, C.ink) + rect(291, 200, 18, 10, C.lilac, 4) +
    star(270, 280, 6, 17, 7) + star(330, 280, 6, 17, 7) +
    K.sun(300, 570, 34, C.yellow) + K.tower(62, 640, 110) + K.tower(538, 640, 110) + K.water(625, C.sea, 75) + K.boat(490, 650, 0.8) + K.ground(700, C.plum) +
    K.horse(215, 830, 0.55, C.white, C.silver) +
    person(195, 756, 0.56, { robe: C.ink, legs: C.ink, sit: true, skin: C.silver, hands: [[40, -150], [58, -130]] }) + circle(195, 627, 15, C.silver) + circle(190, 627, 4, C.ink) + circle(201, 627, 4, C.ink) + rect(176, 600, 38, 18, C.ink, 9) + line('M205 605q30 -30 50 -12', C.red, 8) +
    K.flag(245, 700, 150, C.ink, K.rose(300, 585, 20, C.white)) +
    K.crown(70, 850, 0.6) + person(355, 865, 0.56, { robe: C.gold, long: true, hat: 'cap', trim: C.cream, hands: [[-30, -150], [-18, -150]] }) +
    person(430, 868, 0.55, { robe: C.coral, long: true, longHair: true, hair: C.brown, hands: [[-45, -110], [30, -80]] }) + K.child(495, 870, 0.62, { robe: C.sky, hands: [[-55, -130], [30, -100]] })],
  // XIV Umiarkowanie
  ['night', () => K.mountain(90, 640, 260, 200) + K.mountain(520, 640, 260, 240) + K.sun(95, 420, 30) + K.ground(640, C.leaf) + K.path(130, 615) +
    K.water(770, C.sea) + p('M330 770Q420 735 520 775L540 830H340Z', C.steel) +
    K.wing(270, 420, -1, 1.05, C.red, C.coral) + K.wing(330, 420, 1, 1.05, C.red, C.coral) +
    person(300, 790, 2, { robe: C.white, long: true, hair: C.gold, longHair: true, trim: C.silver, hands: [[-78, -200], [66, -95]] }) +
    star4(300, 268, 24) + rect(272, 412, 56, 56, C.cream, 4) + p('M300 420L322 460H278Z', C.red) +
    line('M162 402C230 410 330 560 420 590', C.sky, 17) + rot(40, 148, 390, K.goblet(148, 390, 0.62)) + rot(-25, 436, 618, K.goblet(436, 618, 0.62)) +
    line('M265 788L262 830M340 788L352 770', C.skin, 18) +
    each([[60, 790], [110, 815], [540, 800]], (x, y) => line(`M${x} ${y + 50}V${y}`, C.leaf, 6) + K.lily(x, y - 14, 20).replaceAll('url(#g-white)', 'url(#g-yellow)'))],
  // XV Diabeł
  ['dark', () => K.batwing(245, 370, -1, 1) + K.batwing(355, 370, 1, 1) +
    rect(225, 560, 150, 150, C.ink, 8) + p('M225 560l24 -22h150l-24 22Z', C.violet) + p('M375 560l24 -22v150l-24 22Z', C.plum) +
    person(300, 575, 1.45, { robe: C.wine, legs: C.brown, skin: C.coral, hair: C.ink, beard: C.ink, trim: C.ink, hands: [[-80, -235], [74, -70]] }) +
    p('M270 222C225 215 205 170 225 130C232 175 262 190 292 200ZM330 222C375 215 395 170 375 130C368 175 338 190 308 200Z', C.cream) +
    line('M300 213l-11 -30l29 19h-36l29 -19Z', C.cream, 4) + line('M285 243l12 6M315 243l-12 6', C.ink, 5) +
    line('M404 475L446 560', C.brown, 13) + p('M446 556q34 14 18 64q-8 -18 -22 -10q-18 -22 4 -54Z', C.yellow) +
    each([[150, 1], [450, -1]], (x, d, i) => line(`M${x} 690Q${x + 30 * d} 600 ${300 - 70 * d} 640`, C.silver, 8, { 'stroke-dasharray': '16 9' }) +
      person(x, 855, 0.9, { robe: C.peach, legs: C.peach, shoe: C.peach, trim: C.peach, skin: C.peach, longHair: i === 0, hair: C.brown }) + ellipse(x, 680, 26, 12, 'none', { stroke: C.silver, 'stroke-width': 7 }) +
      p(`M${x - 18} 618l-12 -30l22 16ZM${x + 18} 618l12 -30l-22 16Z`, C.coral) + line(`M${x - 20 * d} 760q${-40 * d} 10 ${-36 * d} -40`, C.peach, 9) +
      (i === 0 ? K.grapes(x - 56, 715, 1) : p(`M${x + 56} 700q20 14 4 34q-22 -6 -4 -34Z`, C.yellow)))],
  // XVI Wieża
  ['dark', () => K.clouds(200, C.violet, 0.7) + p('M60 880L190 770L260 800L380 735L540 890L560 1000H40Z', C.blue) +
    p('M225 790L240 340H360L385 790Z', C.steel) + p('M300 340H360L385 790H300Z', C.blue) + p('M222 350v-55h30v22h30v-22h30v22h30v-22h38v55Z', C.steel) +
    each([[275, 420], [318, 530], [262, 640]], (x, y) => rect(x, y, 38, 62, C.ink, 19) + p(`M${x + 4} ${y + 56}q-6 -34 15 -48q0 22 11 20q14 12 6 28Z`, C.coral) + p(`M${x + 12} ${y + 58}q0 -20 9 -26q10 14 6 26Z`, C.yellow)) +
    p('M545 90L420 235L470 238L355 325L530 212L478 208Z', C.yellow) + p('M255 297Q240 235 285 205Q278 255 312 255Q320 215 345 200Q340 250 370 297Z', C.coral) +
    rot(-35, 160, 215, K.crown(160, 225, 1.2)) +
    each([[135, 480, 145], [470, 520, 215]], (x, y, a, i) => rot(a, x, y, person(x, y + 70, 0.55, { robe: i ? C.blue : C.coral, hat: i ? 'crown' : '', hands: [[-75, -230], [75, -200]] }))) +
    times(22, (i) => { const x = (i < 11 ? 70 : 440) + ((i * 47) % 100); const y = 300 + ((i * 89) % 440); return p(`M${x} ${y - 13}Q${x + 9} ${y + 2} ${x} ${y + 9}Q${x - 6} ${y + 2} ${x} ${y - 13}Z`, C.yellow); })],
  // XVII Gwiazda
  ['dawnsky', () => K.glow(300, 290, 230) + star(300, 290, 8, 120, 36) + star(300, 290, 8, 70, 30, C.yellow) +
    each([[105, 190], [190, 130], [415, 130], [500, 200], [90, 340], [510, 340], [160, 440]], (x, y) => star(x, y, 8, 28, 10)) +
    K.mountain(100, 640, 260, 150, C.blue) + K.mountain(230, 640, 200, 100, C.violet) + K.hills(640, C.green, C.leaf) +
    K.tree(510, 650, 1.35) + at(512, 450, 1.3, ellipse(0, 0, 18, 12, C.white), line('M10 -6q20 -20 14 -30', C.white, 7), circle(24, -38, 7, C.white), line('M28 -38q22 4 24 24', C.ink, 4), line('M-6 10v18M6 10v18', C.coral, 4)) +
    ellipse(175, 850, 190, 62, C.sea) +
    person(300, 800, 1.55, { robe: C.skin, legs: C.skin, shoe: C.skin, trim: C.skin, hair: C.gold, longHair: true, sit: true, hands: [[-92, -90], [82, -78]] }) +
    each([[157, 660, -55], [427, 678, 50]], (x, y, a) => rot(a, x, y, p(`M${x - 18} ${y - 30}h36l-6 14q22 16 12 44h-48q-10 -28 12 -44Z`, C.coral))) +
    line('M135 672C95 720 110 790 120 840M450 694C490 730 470 790 500 830M450 694C470 740 440 800 450 850', C.silver, 9)],
  // XVIII Księżyc
  ['night', () => K.glow(300, 290, 250) + circle(300, 290, 128, C.yellow) + K.crescent(285, 290, 128, C.cream) +
    line('M322 262q18 -10 34 2M330 300q22 14 -6 34M318 362q18 12 34 -2M340 290q14 -8 26 0', C.wine, 6) +
    times(15, (i) => K.drops([[105 + i * 28, 455 + Math.sin((i / 14) * Math.PI) * 45 + (i % 2) * 18]], C.yellow, 8)) +
    K.mountain(220, 680, 260, 130, C.blue) + K.mountain(400, 680, 240, 170, C.violet) + K.hills(680, C.blue, C.navy) + K.path(300, 650, C.lilac) +
    K.tower(70, 710, 210) + K.tower(530, 710, 210) +
    K.dog(165, 740, 1.3, C.gold, 1, true) + K.dog(440, 750, 1.3, C.silver, -1, true) + K.water(785, C.sea) +
    at(300, 815, 1, ellipse(0, 0, 30, 40, C.red), line('M-22 -24l-28 -20M22 -24l28 -20', C.red, 9), circle(-56, -50, 14, C.red), circle(56, -50, 14, C.red), line('M-28 0l-22 8M28 0l22 8M-26 18l-20 14M26 18l20 14M-8 -36l-8 -20M8 -36l8 -20', C.red, 6), circle(-9, -26, 4, C.ink), circle(9, -26, 4, C.ink))],
  // XIX Słońce
  ['sun', () => g('translate(0 30)', K.rays(300, 275, 135, 210, 21, C.cream, 13, 1) + circle(300, 275, 122, C.cream) + circle(300, 275, 96, C.yellow)) +
    line('M248 282q20 -20 40 0M312 282q20 -20 40 0M300 292v30M262 342q38 36 76 0', C.wine, 8) +
    each([[70, 500], [165, 470], [440, 470], [530, 505]], (x, y) => K.sunflower(x, y, 34)) +
    rect(0, 575, 600, 110, C.steel) + times(12, (i) => line(`M${i * 55} 612h40M${i * 55 + 25} 648h40`, C.blue, 5)) + K.ground(720, C.coral) +
    K.horse(285, 850, 0.72, C.white, C.silver) +
    K.child(280, 716, 1.3, { robe: C.skin, legs: C.skin, shoe: C.skin, trim: C.skin, skin: C.skin, hair: C.gold, sit: true, hands: [[-70, -215], [70, -160]] }) +
    line('M286 500q26 -44 52 -26', C.red, 10) +
    line('M220 525L170 440', C.brown, 9) + p('M172 444C110 420 70 470 40 440C40 500 110 500 130 545C150 510 190 500 196 484Z', C.coral)],
  // XX Sąd Ostateczny
  ['night', () => K.clouds(330, C.silver, 0.5) + K.wing(268, 290, -1, 0.95) + K.wing(332, 290, 1, 0.95) +
    person(300, 425, 1.05, { robe: C.rose, long: true, hair: C.gold, longHair: true, hands: [[-24, -190], [30, -165]] }) +
    line('M290 220L400 385', C.yellow, 13) + p('M380 390L432 366L420 432Z', C.yellow) +
    K.flag(330, 370, 0, C.white) + rect(336, 372, 92, 66, C.white, 4) + line('M382 376v58M340 405h84', C.red, 11) + K.clouds(420, C.silver, 0.85) +
    K.mountain(100, 620, 270, 140, C.blue) + K.mountain(500, 620, 280, 160, C.blue) + K.mountain(300, 620, 220, 90, C.violet) + K.waves(620, C.sea) +
    each([[120, 790, 1.1, false, C.ink], [480, 790, 1.1, true, C.brown]], (x, y, s, l, h) => person(x, y, s, { robe: C.silver, legs: C.silver, trim: C.silver, skin: C.silver, hair: h, longHair: l, hands: [[-70, -250], [70, -250]] })) +
    K.child(300, 760, 1.15, { robe: C.silver, legs: C.silver, trim: C.silver, skin: C.silver, hair: C.gold, hands: [[-70, -250], [70, -250]] }) +
    each([[120, 760], [300, 735], [480, 760]], (x, y) => p(`M${x - 66} ${y}H${x + 66}L${x + 48} ${y + 72}H${x - 48}Z`, C.steel) + rect(x - 72, y - 10, 144, 18, C.silver, 6))],
  // XXI Świat
  ['violet', () => K.clouds(830, C.lilac, 0.3) +
    ellipse(300, 480, 185, 295, 'none', { stroke: C.leaf, 'stroke-width': 36 }) +
    times(34, (i) => { const a = (i / 34) * 6.283; const x = 300 + Math.cos(a) * 185; const y = 480 + Math.sin(a) * 295; return K.leaf(x - 8, y, (a * 180) / 3.1416 + 90, 1.3); }) +
    K.lemniscate(300, 185, 0.6, C.red, 11) + K.lemniscate(300, 775, 0.6, C.red, 11) +
    line('M295 500L285 660M312 500L356 575L292 610', C.skin, 24) +
    person(300, 590, 1.35, { robe: C.peach, legs: 'none', shoe: 'none', trim: C.peach, hair: C.gold, longHair: true, hands: [[-88, -190], [88, -190]], sleeve: C.skin }) +
    line('M181 355v-70M419 355v-70', C.white, 11) + p('M245 385C340 420 250 500 350 540L300 600C330 540 215 490 290 440L240 410Z', C.violet) +
    each([[72, 190], [528, 190], [72, 790], [528, 790]], (x, y, i) => circle(x, y, 48, C.silver, { opacity: 0.35 }) +
      [() => K.wing(x - 4, y, -1, 0.22) + K.wing(x + 4, y, 1, 0.22) + circle(x, y - 4, 22, C.skin) + p(`M${x - 24} ${y - 6}Q${x} ${y - 46} ${x + 24} ${y - 6}Q${x} ${y - 24} ${x - 24} ${y - 6}Z`, C.gold), () => K.eagle(x, y, 1.25), () => K.bullHead(x, y, 1.2), () => K.lionHead(x, y, 24)][i]())],
];
