// Małe Arkana: po 14 scen na kolor, w kolejności As … Król. Symbole zgodne z opisami w src/data.
import * as K from './kit.mjs';
const { C, p, line, rect, circle, ellipse, g, at, rot, fade, times, each, star, star4, person, child, staff, blade, penta, goblet } = K;

// ── BUŁAWY ──
const salamanders = (pts, s = 1) => each(pts, (x, y) => K.salamander(x, y, s));
const desert = (y) => K.ground(y, C.gold) + each([[90, 150, 110], [300, 200, 80], [500, 170, 130]], (x, w, h) => p(`M${x - w / 2} ${y}L${x} ${y - h}L${x + w / 2} ${y}Z`, C.yellow) + p(`M${x} ${y - h}L${x + w / 2} ${y}H${x + w * 0.1}Z`, C.gold));
const WANDS = [
  () => K.halo(300, 300, 130) + K.cloud(130, 200, 1, C.lilac, 0.5) + K.hills(640, C.wine, C.plum) + K.castle(470, 590, 1) + K.river(440, 640) + K.tree(90, 700, 0.9) + K.tree(160, 730, 0.6) +
    K.glow(300, 500, 200) + staff(300, 190, 300, 640, 1.8) + K.cloudHand(296, 520) +
    each([[210, 250, 30], [390, 230, 150], [190, 340, -10], [410, 320, 190], [230, 420, 40], [380, 410, 140], [350, 160, 100], [250, 170, 70]], (x, y, a) => K.leaf(x, y, a, 1.3, C.cream)),
  () => K.water(560, C.sea, 130) + K.ground(690, C.plum) + K.house(470, 690, 0.8) + K.house(540, 700, 0.6) + K.mountain(490, 640, 200, 100, C.violet, false) +
    person(280, 770, 1.55, { robe: C.wine, long: true, hat: 'cap', trim: C.coral, cape: C.red, hands: [[-78, -140], [68, -170]] }) +
    p('M250 372v-22h14v10h10v-10h14v10h10v-10h14v22Z', C.red) +
    staff(160, 190, 160, 700) + circle(392, 505, 36, C.sky) + line('M358 505h68M392 471q-28 34 0 68q28 -34 0 -68', C.cream, 4) +
    rect(0, 700, 600, 200, C.steel) + times(7, (i) => rect(i * 96, 668, 56, 36, C.steel)) + times(6, (i) => line(`M${i * 110} 750h70M${i * 110 + 50} 800h70`, C.blue, 6)) +
    rect(474, 250, 16, 450, C.cream, 8) + staff(482, 210, 482, 700) + line('M80 720l60 80M140 720l-60 80', C.leaf, 8) + K.rose(80, 715, 22) + K.lily(140, 705, 26),
  () => K.sun(470, 200, 40) + K.mountain(120, 560, 300, 150, C.violet, false) + K.mountain(470, 560, 320, 190, C.violet, false) + K.water(560, C.gold, 190) +
    K.ship(105, 620, 0.9) + K.ship(300, 600, 0.6) + K.ship(490, 640, 0.75) + p('M0 750Q300 710 600 750V1000H0Z', C.plum) +
    staff(100, 300, 100, 790) + staff(500, 280, 500, 790) + staff(400, 320, 400, 780) +
    person(270, 790, 1.55, { robe: C.coral, long: true, cape: C.leaf, hair: C.brown, longHair: true, hands: [[-60, -110], [82, -150]] }) + circle(270, 434, 40, C.brown),
  () => K.sun(300, 200, 44, C.yellow) + K.castle(300, 570, 1.25) + K.water(610, C.sea, 60) + K.ground(676, C.leaf) + K.bridge(412, 604, 200, 66) +
    staff(80, 270, 80, 780) + staff(220, 320, 220, 740) + staff(380, 320, 380, 740) + staff(520, 270, 520, 780) +
    K.garland(80, 260, 520, 260, 45, 15) + K.garland(220, 300, 380, 300, 18, 6) + each([[80], [220], [380], [520]], (x) => line(`M${x} 290q30 40 8 90`, C.red, 9)) +
    person(245, 830, 0.95, { robe: C.white, long: true, hat: 'wreath', hands: [[-40, -250], [20, -245]] }) + person(355, 830, 0.95, { robe: C.sky, long: true, hat: 'wreath', hands: [[-20, -245], [40, -250]] }) +
    K.flower(205, 590, 20) + K.rose(228, 578, 12) + K.flower(395, 590, 20) + K.rose(372, 578, 12) +
    each([[60, C.rose], [100, C.gold], [140, C.violet]], (x, c) => person(x, 760, 0.45, { robe: c, long: true })) + times(8, (i) => K.flower(450 + (i % 4) * 36, 760 + Math.floor(i / 4) * 34, 13, i % 2 ? C.coral : C.cream)),
  () => rect(0, 0, 600, 760, C.sky, 0, { opacity: 0.45 }) + K.cloud(130, 210, 0.9, C.white, 0.5) + K.cloud(460, 170, 0.8, C.white, 0.5) +
    p('M0 700L90 720L180 690L300 730L420 695L520 725L600 700V1000H0Z', C.green) + p('M0 790L150 770L280 810L450 775L600 800V1000H0Z', C.brown) +
    each([[90, 760, C.red, -1], [200, 820, C.yellow, 1], [300, 750, C.leaf, -1], [405, 825, C.violet, 1], [510, 765, C.white, -1]], (x, y, c, d) => person(x, y, 1, { robe: c, flip: d, hands: [[-20, -170], [50, -215]] })) +
    staff(60, 300, 340, 660) + staff(320, 260, 130, 640) + staff(190, 280, 450, 590) + staff(470, 270, 290, 650) + staff(550, 340, 380, 660),
  () => rect(0, 0, 600, 720, C.sky, 0, { opacity: 0.4 }) + K.ground(730, C.plum) +
    each([[60, 240], [130, 290], [470, 290], [520, 230], [555, 330]], (x, y) => staff(x, y, x, 700)) +
    each([[50, C.violet], [120, C.blue], [480, C.wine], [545, C.violet]], (x, c) => person(x, 830, 0.85, { robe: c, hands: [[-30, -120], [10, -230]] })) +
    K.horse(280, 850, 0.95) + p('M165 660h180l-20 90h-140Z', C.green) +
    person(270, 700, 1.15, { robe: C.yellow, legs: C.wine, cape: C.wine, sit: true, hat: 'wreath', hands: [[40, -130], [66, -170]] }) +
    staff(350, 200, 350, 560) + circle(350, 185, 34, 'none', { stroke: C.leaf, 'stroke-width': 13 }) + times(8, (i) => K.leaf(350 + Math.cos(i * 0.785) * 34, 185 + Math.sin(i * 0.785) * 34, i * 45 + 90, 0.8)) + line('M372 210q34 30 16 74', C.red, 9),
  () => K.clouds(200, C.lilac, 0.3) + p('M120 700Q300 520 480 700L520 1000H80Z', C.plum) +
    each([[50, 900, 110, 560], [125, 915, 170, 620], [215, 880, 245, 650], [385, 880, 355, 650], [475, 915, 430, 620], [550, 900, 490, 560]], (a, b, c, d) => staff(c, d, a, b)) +
    person(300, 640, 1.5, { robe: C.leaf, legs: C.red, sleeve: C.yellow, trim: C.gold, shoe: C.leaf, hair: C.brown, hands: [[-58, -160], [50, -125]] }) +
    ellipse(339, 637, 36, 17, C.brown) + rect(322, 604, 24, 30, C.brown, 8) + ellipse(261, 637, 30, 13, C.ink) +
    line('M281 268l14 5M319 268l-14 5', C.ink, 5) + staff(140, 300, 440, 480),
  () => rect(0, 0, 600, 650, C.sky, 0, { opacity: 0.4 }) + K.hills(690, C.green, C.leaf) + K.castle(110, 620, 0.7) + K.river(350, 690, C.sea) +
    times(8, (i) => staff(90 + i * 22, 240 + i * 62, 440 + i * 22, 130 + i * 62)),
  () => K.hills(640, C.green, C.leaf) + K.ground(760, C.plum) + times(8, (i) => staff(60 + i * 69, 250 + (i % 2) * 30, 60 + i * 69, 760)) +
    person(300, 830, 1.65, { robe: C.gold, legs: C.brown, sleeve: C.white, hair: C.brown, hands: [[-10, -150], [34, -110]] }) +
    rect(256, 440, 88, 15, C.white, 4) + circle(322, 446, 5, C.red) + circle(309, 453, 4, C.ink) + circle(291, 453, 4, C.ink) + staff(345, 320, 345, 820),
  () => rect(0, 0, 600, 700, C.sky, 0, { opacity: 0.4 }) + K.house(470, 700, 1.3) + K.house(545, 710, 0.9) + K.ground(720, C.plum) + K.path(380, 700, C.cream) +
    times(5, (i) => staff(120 + i * 75, 690, 300 + i * 62, 210)) + times(5, (i) => staff(120 + i * 62, 210, 300 + i * 75, 690)) +
    g('translate(245 860) rotate(18)', person(0, 0, 1.15, { robe: C.wine, legs: C.brown, blind: true, hands: [[30, -180], [62, -170]] })) + star(300, 165, 8, 26, 10, C.peach),
  () => desert(720) + K.ground(780, C.brown) +
    person(280, 850, 1.85, { robe: C.yellow, legs: C.wine, hat: 'feather', shoe: C.red, hair: C.gold, hands: [[-60, -100], [62, -170]] }) +
    salamanders([[255, 560], [305, 540], [262, 620], [308, 640]], 0.9) + staff(400, 180, 400, 850) +
    each([[232], [328]], (x) => p(`M${x - 24} 848l2 -52l12 18l10 -30l10 30l12 -18l2 52Z`, C.coral)) + line('M285 368Q320 290 370 320', C.coral, 14),
  () => desert(730) + rot(-14, 300, 700, K.horse(280, 800, 1, C.coral, C.yellow) +
    person(270, 650, 1.3, { robe: C.yellow, legs: C.steel, sleeve: C.steel, sit: true, hat: '', hands: [[30, -130], [70, -175]] }) +
    p('M236 340C232 290 308 290 304 340L292 340V330H248V340Z', C.steel) + rect(246, 312, 48, 14, C.silver, 5) +
    p('M270 298C250 240 190 250 160 300C200 280 215 310 270 298Z', C.coral) + salamanders([[258, 470], [288, 500]], 0.8) + staff(365, 180, 355, 560)) +
    each([[160, 560], [120, 620], [435, 590]], (x, y) => p(`M${x} ${y}q22 -40 -2 -70q48 20 34 68q-14 26 -32 2Z`, C.yellow)),
  () => rect(95, 190, 410, 500, C.wine, 24) + each([[140, 260], [460, 260]], (x, y) => K.lionHead(x, y, 24, C.red)) + each([[130, 380], [470, 380]], (x, y) => K.sunflower(x, y, 20)) +
    p('M40 660L130 520L220 660ZM380 660L470 500L560 660Z', C.gold, { opacity: 0.55 }) + K.ground(780, C.plum) +
    K.throne(300, 790, 300, 470, C.gold) + K.lionHead(150, 640, 30, C.yellow) + K.lionHead(450, 640, 30, C.yellow) +
    person(300, 810, 1.85, { robe: C.yellow, long: true, hair: C.brown, longHair: true, cape: C.silver, hat: 'crown', hands: [[-84, -150], [82, -120]] }) +
    times(5, (i) => K.leaf(266 + i * 14, 300, -90, 1, C.green)) + K.lionHead(300, 455, 15) + K.sunflower(146, 532, 30) + staff(452, 190, 452, 800) + K.cat(305, 868, 1.25),
  () => rect(105, 190, 390, 520, C.gold, 24) + each([[150, 240], [450, 240], [150, 400], [450, 400]], (x, y) => K.salamander(x, y, 1.3, C.wine, true)) + each([[140, 320], [460, 320]], (x, y) => K.lionHead(x, y, 26, C.ink)) +
    K.ground(790, C.plum) + rect(110, 790, 380, 42, C.violet, 10) + K.throne(300, 795, 300, 430, C.peach) +
    person(300, 815, 1.85, { robe: C.red, long: true, beard: C.brown, hair: C.brown, trim: C.leaf, hands: [[-78, -100], [72, -135]] }) +
    p('M262 392l38 34l38 -34l-10 56h-56Z', C.green) + p('M262 340q-8 -40 16 -56q0 26 10 26q0 -36 14 -46q10 20 8 46q10 -2 10 -26q24 18 16 56Z', C.yellow) +
    K.salamander(215, 580, 0.9, C.wine, true) + K.salamander(385, 600, 0.9, C.wine, true) + staff(435, 200, 435, 700) + K.salamander(445, 822, 1.2),
];

// ── MIECZE ──
const windy = (y) => K.cloud(110, 230, 1, C.silver, 0.55) + K.cloud(460, 310, 1.2, C.silver, 0.45) + K.tree(70, y, 0.9, C.leaf, 40) + K.tree(520, y - 10, 0.75, C.leaf, 36) + K.tree(560, y, 1, C.green, 44);
const SWORDS = [
  () => K.halo(300, 270, 150, 20) + K.mountain(120, 860, 300, 250, C.violet, false) + K.mountain(470, 860, 340, 300, C.violet, false) + K.clouds(690, C.lilac, 0.55) +
    at(300, 450, 1, K.sword(520, true)) + K.cloudHand(298, 648) + K.crown(300, 232, 1.05) +
    line('M268 232Q190 250 180 340', C.leaf, 8) + times(5, (i) => K.leaf(260 - i * 18, 234 + i * 22, 150 - i * 14, 1.3) + circle(248 - i * 17, 252 + i * 22, 7, C.coral)) +
    line('M332 232Q420 270 416 360', C.green, 7) + times(8, (i) => K.leaf(344 + i * 10, 240 + i * 16, 20 + i * 8, 1.6) + K.leaf(344 + i * 10, 240 + i * 16, 110 + i * 6, 1.1)) +
    K.drops([[150, 420], [120, 500], [190, 540], [440, 430], [480, 510], [410, 560]], C.yellow, 11),
  () => K.crescent(470, 190, 44, C.cream, 180) + K.water(520, C.sea, 230) + each([[60, 560, 90], [170, 540, 60], [480, 550, 100], [545, 600, 60]], (x, y, w) => p(`M${x - w / 2} ${y + 40}L${x - 6} ${y - 30}L${x + w / 2} ${y + 40}Z`, C.navy) + line(`M${x - w / 2} ${y + 40}q${w / 2} -12 ${w} 0`, C.white, 5)) +
    K.ground(750, C.plum) + rect(150, 650, 300, 52, C.steel, 8) + rect(180, 695, 40, 110, C.steel) + rect(380, 695, 40, 110, C.steel) +
    person(300, 805, 1.8, { robe: C.silver, long: true, hair: C.brown, blind: true, trim: C.white, hands: [[24, -150], [-24, -150]] }) +
    blade(215, 390, -42, 1.05) + blade(385, 390, 42, 1.05) + K.hand(257, 535, 22) + K.hand(343, 535, 22) + ellipse(268, 808, 28, 12, C.yellow) + ellipse(332, 808, 28, 12, C.yellow),
  () => K.cloud(120, 190, 1.4, C.steel, 0.9) + K.cloud(420, 180, 1.7, C.steel, 0.9) + K.cloud(300, 210, 1.2, C.blue, 0.9) +
    fade(0.6, times(26, (i) => line(`M${40 + ((i * 83) % 540)} ${260 + ((i * 137) % 540)}l-22 44`, C.silver, 4))) +
    p('M300 720C80 570 95 330 210 318C262 314 295 355 300 390C305 355 338 314 390 318C505 330 520 570 300 720Z', C.red) +
    each([[0], [-36], [36]], (a) => blade(300, 480, a + 180, 1.3)),
  () => rect(150, 170, 300, 300, C.ink, 140) + rect(166, 186, 268, 268, C.violet, 126) +
    each([[C.red, 190, 210], [C.yellow, 265, 190], [C.sky, 340, 210], [C.green, 190, 300], [C.rose, 265, 280], [C.gold, 340, 300]], (c, x, y) => rect(x, y, 66, 84, c, 14, { opacity: 0.85 })) + circle(298, 320, 34, C.cream) +
    each([[180], [300], [420]], (x) => blade(x, 540, 180, 0.62)) +
    rect(70, 700, 460, 150, C.steel, 10) + rect(50, 690, 500, 28, C.silver, 8) + rect(90, 650, 90, 44, C.yellow, 16) +
    rect(150, 648, 290, 44, C.silver, 20) + circle(128, 646, 30, C.skin) + p('M98 640C100 596 160 596 158 640Z', C.steel) + rect(420, 660, 90, 32, C.steel, 14) +
    line('M250 650L270 610M290 650L270 610', C.silver, 18) + K.hand(270, 606, 15) + blade(300, 770, 90, 0.85),
  () => K.cloud(90, 200, 1, C.steel, 0.8) + K.cloud(300, 260, 1.3, C.silver, 0.45) + K.cloud(490, 180, 1.1, C.steel, 0.8) + line('M40 320q60 -20 120 0M380 360q80 -26 160 0', C.silver, 7, { opacity: 0.6 }) +
    K.water(540, C.sea, 160) + K.ground(690, C.plum) +
    g('translate(440 690) rotate(14)', person(0, 0, 0.68, { robe: C.violet, cape: C.ink, hands: [[10, -120], [36, -100]] })) + g('translate(525 672) rotate(12)', person(0, 0, 0.56, { robe: C.blue, cape: C.ink, hands: [[0, -110], [20, -100]] })) +
    person(220, 830, 1.65, { robe: C.leaf, legs: C.red, sleeve: C.red, hair: C.gold, hands: [[-70, -110], [56, -150]] }) +
    line('M208 456q12 14 26 0', C.wine, 5) + blade(100, 470, -6, 0.85) + blade(315, 450, 16, 0.85) + blade(130, 450, -22, 0.8) + blade(390, 830, 76, 0.75) + blade(440, 790, 104, 0.75),
  () => K.cloud(120, 200, 1.2, C.silver, 0.5) + K.cloud(440, 240, 1.4, C.silver, 0.5) + rect(0, 520, 600, 30, C.blue) + each([[60], [110], [500], [545], [160]], (x) => K.tree(x, 530, 0.6)) +
    K.water(540, C.sea) + line('M20 620q30 -26 60 0t60 0M40 690q30 -26 60 0t60 0M10 780q30 -26 60 0t60 0', C.white, 0) + line('M330 610q34 -34 68 0t68 0t68 0M360 690q34 -34 68 0t68 0t68 0M400 780q34 -34 68 0t68 0', C.silver, 7) +
    person(150, 740, 1.45, { robe: C.brown, legs: C.ink, hands: [[30, -180], [55, -130]] }) + line('M105 390L260 850', C.gold, 10) +
    person(285, 760, 1.05, { robe: C.violet, long: true, hat: 'hood', sit: true }) + child(345, 760, 1.05, { robe: C.gold, sit: true }) +
    times(6, (i) => blade(385 + i * 30, 610, 180, 0.62)) + p('M60 720H560Q520 830 420 830H180Q90 820 60 720Z', C.brown) + line('M75 745H545', C.gold, 7),
  () => rect(0, 0, 600, 750, C.yellow, 0, { opacity: 0.75 }) +
    each([[80, C.red], [175, C.sky], [470, C.coral], [545, C.leaf]], (x, c) => p(`M${x - 62} 660L${x} 540L${x + 62} 660Z`, c) + p(`M${x - 14} 660L${x} 590L${x + 14} 660Z`, C.ink) + line(`M${x} 540v-40`, C.ink, 4) + p(`M${x} 500l40 10l-40 14Z`, c)) +
    K.ground(690, C.brown) + blade(470, 650, 180, 0.75) + blade(530, 670, 180, 0.75) +
    g('translate(250 840) rotate(8)', person(0, 0, 1.75, { robe: C.sky, legs: C.wine, shoe: C.brown, hat: 'cap', trim: C.red, hands: [[-42, -130], [30, -130]] })) +
    each([[-36], [-18], [0], [18], [36]], (a) => rot(a, 250, 620, blade(250, 420, 0, 0.82))) + K.hand(215, 620, 18) + K.hand(290, 612, 18) + line('M188 828h62M290 838h62', C.cream, 12),
  () => rect(0, 0, 600, 700, C.silver, 0, { opacity: 0.5 }) + K.castle(470, 500, 0.8, C.steel) + p('M390 500h170l20 90h-210Z', C.violet) + K.ground(660, C.plum) +
    each([[90, 790], [170, 850], [430, 830], [520, 780], [350, 870]], (x, y) => ellipse(x, y, 46, 13, C.sky)) +
    each([[60, 640], [125, 680], [195, 610], [255, 640]], (x, y) => blade(x, y, 180, 0.7)) + each([[360, 640], [420, 610], [485, 685], [545, 640]], (x, y) => blade(x, y, 180, 0.7)) +
    person(300, 820, 1.75, { robe: C.red, long: true, hair: C.brown, longHair: true, blind: true, hands: [[-18, -95], [18, -95]] }) + line('M255 520q45 20 90 0M250 560q50 24 100 0M255 605q45 18 90 0', C.cream, 9) + line('M250 700l20 100M340 690l-10 110', C.wine, 5),
  () => rect(0, 0, 600, 1000, C.ink, 0, { opacity: 0.75 }) + times(9, (i) => g(`translate(300 ${155 + i * 40}) rotate(${i % 2 ? -90 : 90})`, K.sword(420))) +
    rect(70, 720, 460, 140, C.brown, 14) + rect(50, 640, 40, 240, C.brown, 10) + rect(510, 690, 40, 190, C.brown, 10) +
    line('M140 820l40 -34l30 24M180 786v50M250 800l60 16M300 792l-30 44M350 830l44 -40l30 40', C.gold, 8) +
    rect(92, 610, 130, 70, C.yellow, 30) + person(235, 735, 1.05, { robe: C.white, long: true, hair: C.brown, sit: true, hands: [[-18, -222], [18, -222]] }) +
    p('M140 680H520V760H140Z', C.violet) + times(16, (i) => rect(140 + (i % 8) * 47.5, 680 + Math.floor(i / 8) * 40, 47.5, 40, (i + Math.floor(i / 8)) % 2 ? C.navy : C.lilac)) +
    times(8, (i) => i % 2 ? K.rose(211 + (i % 8) * 43, 700 + (i % 3) * 18, 11) : `<text x="${164 + i * 47}" y="${i % 4 ? 745 : 708}" font-size="30" text-anchor="middle" fill="${C.cream}">${['♈', '♌', '♎', '♓'][i / 2]}</text>`),
  () => rect(0, 0, 600, 640, C.ink, 0, { opacity: 0.85 }) + p('M0 560Q300 520 600 560V650H0Z', C.yellow) + p('M0 590Q300 565 600 590V650H0Z', C.gold) +
    K.mountain(90, 640, 260, 90, C.blue) + K.mountain(500, 640, 280, 110, C.blue) + K.water(640, C.sea, 110) + K.ground(730, C.plum) +
    times(10, (i) => blade(115 + i * 42, 560 + Math.abs(i - 5) * 12, 180 + (i - 5) * 3, 0.95)) +
    rect(150, 760, 250, 70, C.silver, 30) + circle(440, 790, 34, C.skin) + p('M448 758C490 760 490 820 448 824Q466 790 448 758Z', C.brown) + p('M150 750Q260 720 330 770L320 835H140Z', C.red) + rect(80, 790, 90, 34, C.navy, 16) +
    line('M390 815q30 40 70 36', C.skin, 14) + line('M462 850l24 -10M460 858l28 0', C.skin, 7),
  () => windy(770) + each([[190, 180], [250, 150], [300, 190], [370, 140], [420, 200], [460, 160], [150, 230], [330, 120]], (x, y) => K.bird(x, y)) +
    p('M0 780L120 740L230 770L330 720L460 790L600 760V1000H0Z', C.leaf) + p('M230 800L330 740L420 800Z', C.steel) +
    person(320, 775, 1.75, { robe: C.rose, legs: C.wine, sleeve: C.yellow, hair: C.brown, flip: -1, hands: [[30, -170], [48, -125]] }) +
    circle(325, 373, 4, C.ink) + p('M352 540q-60 40 -110 110l36 -4q34 -56 90 -80Z', C.green) + blade(240, 330, -36, 0.95) + K.hand(268, 478, 16) + K.hand(245, 535, 16),
  () => windy(790) + K.cloud(280, 170, 0.9, C.silver, 0.6) + K.ground(810, C.plum) + rot(-8, 300, 720, K.horse(320, 860, 1.1, C.white, C.silver) +
    p('M170 620C90 560 80 500 30 520C70 560 60 610 150 660Z', C.red) +
    person(280, 690, 1.3, { robe: C.steel, legs: C.steel, sleeve: C.silver, sit: true, cape: C.red, hands: [[50, -150], [80, -260]] }) +
    p('M248 370C244 325 316 325 312 370L300 366V356H260V366Z', C.silver) + line('M280 330C250 270 210 290 180 320', C.red, 18) + blade(392, 265, 42, 0.72)) +
    K.butterfly(200, 660, 1.1) + K.butterfly(420, 700, 0.9) + K.bird(330, 680, 1, C.red) + K.bird(150, 720, 1, C.red) + K.bird(470, 640, 0.9, C.red),
  () => K.cloud(110, 330, 1, C.silver, 0.8) + K.cloud(480, 270, 1.1, C.silver, 0.8) + K.bird(430, 160, 1.4) + K.tree(75, 700, 0.9, C.leaf, 26) + K.cypress(530, 700, 1.2) + K.cypress(490, 710, 0.9) + K.ground(760, C.plum) +
    K.throne(245, 800, 230, 470, C.steel) + K.butterfly(165, 390, 1.6, C.gold) + K.butterfly(325, 390, 1.6, C.gold) + circle(245, 355, 22, C.cream) + K.wing(232, 358, -1, 0.2) + K.wing(258, 358, 1, 0.2) +
    person(280, 820, 1.8, { robe: C.silver, long: true, hair: C.brown, hat: 'crown', cape: C.sky, hands: [[64, -110], [105, -185]] }) +
    p('M306 370l20 12l-20 8Z', C.skin) + circle(294, 402, 4, C.ink) + line('M194 560Q130 640 128 800', C.gold, 7) + each([[170, 680], [380, 760], [210, 780]], (x, y) => K.cloud(x, y, 0.25, C.white, 0.9)) +
    blade(396, 500, 0, 1) + K.hand(395, 621, 17) + line('M469 488q6 26 -6 44M476 490q10 24 6 46', C.coral, 5),
  () => K.cloud(120, 190, 0.8, C.silver, 0.6) + K.bird(150, 250, 1.2) + K.bird(460, 170, 1.2) + K.tree(65, 730, 1, C.leaf, 30) + K.tree(545, 730, 0.9, C.leaf, 28) + K.ground(780, C.plum) +
    K.throne(300, 800, 300, 560, C.steel) + K.butterfly(195, 290, 1.7) + K.butterfly(405, 290, 1.7) + K.crescent(300, 285, 30, C.cream, -90) + K.wing(182, 380, -1, 0.18) + K.wing(418, 380, 1, 0.18) + circle(182, 385, 12, C.skin) + circle(418, 385, 12, C.skin) +
    person(300, 820, 1.85, { robe: C.sky, long: true, hair: C.brown, hat: 'crown', cape: C.silver, trim: C.gold, hands: [[-56, -100], [80, -130]] }) +
    line('M250 452L172 786M350 452L428 786', C.yellow, 9) + circle(291, 395, 4, C.ink) + circle(309, 395, 4, C.ink) + blade(470, 415, 10, 1),
];

// ── KIELICHY ──
const cupsAt = (pts, s = 0.6) => each(pts, (x, y) => goblet(x, y, s));
const sea = (y) => K.waves(y, C.sea);
const CUPS = [
  () => K.halo(300, 390, 160, 22) + K.water(720, C.sea) + each([[90, 790], [200, 830], [420, 800], [515, 845]], (x, y) => ellipse(x, y, 36, 13, C.leaf) + K.lily(x, y - 22, 22)) +
    at(300, 440, 2, K.cup('M-28 -36l12 40l16 -28l16 28l12 -40')) + K.cloudHand(296, 620) +
    line('M205 318C130 340 100 470 120 700M250 322C180 370 190 520 175 700M395 318C470 340 500 470 480 700M350 322C420 370 410 520 425 700M300 325V250', C.sky, 9) +
    K.wing(292, 205, -1, 0.34, C.white, C.silver) + K.wing(308, 205, 1, 0.34, C.white, C.silver) + ellipse(300, 214, 17, 26, C.white) + circle(300, 184, 13, C.white) + p('M294 190l6 16l6 -16Z', C.yellow) +
    circle(300, 250, 21, C.cream) + line('M300 238v24M288 250h24', C.wine, 5) +
    times(26, (i) => K.drops([[50 + (i % 13) * 41 + (i > 12 ? 18 : 0), 130 + ((i * 71) % 130) + (i % 13 > 3 && i % 13 < 9 ? 450 : 260)]], C.silver, 6)),
  () => K.hills(680, C.leaf, C.plum) + K.mountain(500, 660, 200, 90, C.violet, false) + K.house(500, 620, 0.9) +
    K.wing(282, 255, -1, 0.68, C.red, C.coral) + K.wing(318, 255, 1, 0.68, C.red, C.coral) + K.lionHead(300, 250, 42, C.red) +
    line('M300 300V640', C.yellow, 9) + K.snake('M300 610C230 580 370 520 300 480S240 400 270 345', C.green, 9) + K.snake('M300 610C370 580 230 520 300 480S360 400 330 345', C.leaf, 9) + circle(270, 343, 9, C.green) + circle(330, 343, 9, C.leaf) +
    person(165, 820, 1.4, { robe: C.sky, long: true, hair: C.brown, longHair: true, hat: 'wreath', hands: [[-40, -100], [72, -165]] }) +
    person(435, 820, 1.4, { robe: C.gold, legs: C.wine, hat: 'wreath', hands: [[-72, -165], [40, -100]] }) + goblet(266, 570, 0.55) + goblet(334, 570, 0.55),
  () => K.sun(300, 170, 34) + K.ground(690, C.leaf) +
    person(150, 790, 1.4, { robe: C.red, long: true, longHair: true, hair: C.brown, hat: 'wreath', hands: [[-40, -110], [50, -260]] }) +
    person(450, 790, 1.4, { robe: C.yellow, long: true, longHair: true, hair: C.gold, hat: 'wreath', hands: [[-50, -260], [40, -110]] }) +
    person(300, 770, 1.4, { robe: C.white, long: true, longHair: true, hat: 'wreath', hands: [[-40, -110], [8, -275]] }) +
    cupsAt([[215, 385], [308, 350], [385, 385]], 0.6) +
    each([[75, 835], [500, 830], [545, 800]], (x, y) => ellipse(x, y, 34, 26, C.gold) + ellipse(x, y, 13, 26, C.peach) + line(`M${x} ${y - 24}q4 -16 16 -18`, C.leaf, 6)) + K.grapes(180, 830, 1.5) + K.grapes(420, 840, 1.4) + times(5, (i) => K.wheat(240 + i * 30, 880, 0.8)),
  () => K.hills(640, C.blue, C.violet) + K.cloud(470, 190, 0.8, C.silver, 0.35) +
    line('M140 760C130 620 150 520 120 420', C.brown, 40) + line('M135 520q60 -30 80 -90M128 480q-50 -30 -60 -80M122 430q20 -60 70 -90', C.brown, 17) + each([[215, 415, 60], [70, 390, 55], [190, 320, 66], [120, 290, 55], [280, 300, 45]], (x, y, r) => circle(x, y, r, C.leaf)) +
    K.ground(770, C.plum) + person(210, 800, 1.55, { robe: C.gold, legs: C.wine, sit: true, hair: C.brown, hands: [[34, -140], [-34, -140]] }) + line('M198 448q6 6 14 0M216 448q6 6 14 0', C.ink, 4) +
    cupsAt([[350, 780], [435, 795], [520, 780]], 0.7) + K.cloudHand(465, 505, -1) + goblet(408, 490, 0.75),
  () => K.cloud(130, 200, 1.1, C.steel, 0.6) + K.cloud(420, 240, 1.3, C.steel, 0.5) + K.castle(490, 500, 0.85) + p('M400 500h200v110H400Z', C.violet) + K.water(600, C.sea, 120) + K.bridge(412, 622, 200, 66) + K.ground(720, C.plum) +
    cupsAt([[455, 735], [535, 750]], 0.75) +
    person(285, 800, 1.8, { robe: C.ink, long: true, cape: C.ink, trim: C.plum, hat: 'hood', hands: [[-20, -120], [20, -120]] }) +
    each([[85, 810, -95], [165, 850, 100], [360, 850, 80]], (x, y, a) => ellipse(x + (a > 0 ? 45 : -45), y + 22, 55, 14, C.red) + g(`translate(${x} ${y}) rotate(${a})`, goblet(0, 0, 0.7))),
  () => rect(0, 0, 600, 700, C.gold, 0, { opacity: 0.35 }) + K.house(100, 560, 1.7) + K.house(210, 540, 1.3) + K.house(510, 550, 1.6) + rect(0, 560, 600, 440, C.steel) + times(30, (i) => line(`M${(i % 6) * 110 + (Math.floor(i / 6) % 2) * 50} ${580 + Math.floor(i / 6) * 66}h80`, C.blue, 5)) +
    person(420, 540, 0.55, { robe: C.navy, hands: [[-30, -100], [40, -130]] }) + line('M443 560V360', C.gold, 6) + p('M443 340l10 24h-20Z', C.silver) +
    person(205, 820, 1.4, { robe: C.red, legs: C.blue, hat: 'cap', hands: [[-30, -110], [82, -150]] }) + child(380, 825, 1.5, { robe: C.gold, long: true, longHair: true, hair: C.gold, hands: [[-70, -150], [30, -100]] }) +
    at(318, 610, 0.7, K.cup()) + times(4, (i) => star(296 + i * 16, 560 - (i % 2) * 14, 6, 14, 5, C.white)) +
    rect(470, 740, 100, 110, C.silver, 6) + each([[520, 690], [75, 800], [135, 860], [460, 870], [200, 880], [545, 870]], (x, y) => goblet(x, y, 0.5) + star(x - 8, y - 48, 6, 12, 5, C.white) + star(x + 12, y - 40, 6, 11, 4, C.white)),
  () => each([[130, 250, 1], [300, 190, 1.2], [470, 250, 1], [110, 450, 0.9], [300, 390, 1], [490, 450, 0.9], [300, 570, 0.9]], (x, y, s) => K.cloud(x, y + 75, s * 0.85, C.silver, 0.75)) +
    cupsAt([[110, 440], [300, 190], [470, 240], [130, 240], [490, 440], [210, 540], [390, 540]], 0.65) +
    circle(130, 165, 26, C.skin) + p('M100 160q30 -42 60 0q-30 -16 -60 0Z', C.gold) + p('M270 130Q300 80 330 130Z', C.white) + rect(278, 120, 44, 24, C.white, 10) + K.snake('M470 195q-30 -20 0 -40t0 -40', C.green, 11) + circle(472, 112, 10, C.green) +
    K.castle(110, 376, 0.5) + each([[462, 374, C.red], [488, 362, C.sky], [510, 378, C.green], [480, 386, C.yellow]], (x, y, c) => p(`M${x} ${y - 14}l12 14l-12 14l-12 -14Z`, c)) +
    circle(210, 460, 26, 'none', { stroke: C.leaf, 'stroke-width': 11 }) + circle(210, 468, 13, C.white) + circle(205, 466, 4, C.ink) + circle(216, 466, 4, C.ink) +
    at(390, 465, 1, p('M-30 20C-20 -30 20 -10 24 -40L42 -26L30 -14C40 14 10 30 -30 20Z', C.green), K.wing(-6, -2, -1, 0.22, C.leaf, C.green), circle(28, -28, 4, C.ink)) +
    person(300, 870, 1.05, { robe: C.ink, legs: C.ink, skin: C.ink, trim: C.ink, hair: C.ink, hands: [[-60, -170], [50, -110]] }),
  () => circle(455, 190, 62, C.yellow) + K.crescent(440, 190, 62, C.cream) + line('M465 165q14 -6 26 4M470 210q14 8 26 -4', C.wine, 5) +
    K.mountain(110, 640, 280, 330, C.steel) + K.mountain(420, 640, 340, 260, C.violet) + K.ground(620, C.blue) + K.river(320, 620) + K.ground(830, C.plum) +
    person(390, 640, 0.9, { robe: C.red, long: true, cape: C.red, shoe: C.red, flip: -1, hands: [[-20, -90], [45, -140]] }) + line('M346 345L352 650', C.brown, 9) + ellipse(372, 640, 18, 10, C.red) +
    cupsAt([[90, 790], [160, 790], [230, 790], [440, 790], [510, 790]], 0.55) + cupsAt([[125, 700], [195, 700], [475, 700]], 0.55),
  () => rect(0, 0, 600, 1000, C.gold, 0, { opacity: 0.55 }) + times(9, (i) => goblet(75 + i * 56, 370 - Math.sin((i / 8) * Math.PI) * 150, 0.5)) +
    p('M40 500Q300 350 560 500V600H40Z', C.blue) + line('M80 505v80M160 455v130M300 425v160M440 455v130M520 505v80', C.navy, 7, { opacity: 0.6 }) +
    K.ground(770, C.plum) + rect(120, 700, 360, 36, C.brown, 8) + rect(140, 730, 24, 90, C.brown) + rect(436, 730, 24, 90, C.brown) +
    person(300, 800, 1.6, { robe: C.white, legs: C.wine, sit: true, beard: '', hat: 'cap', trim: C.red, hands: [[34, -142], [-34, -142]] }) + line('M286 446q14 14 30 0', C.wine, 5),
  () => each([[C.red, 0], [C.coral, 26], [C.yellow, 52], [C.green, 78], [C.sky, 104]], (c, d) => line(`M${30 + d} 480A${270 - d} ${270 - d} 0 0 1 ${570 - d} 480`, c, 27)) +
    times(10, (i) => { const a = Math.PI + 0.22 + (i * (Math.PI - 0.44)) / 9; return goblet(300 + Math.cos(a) * 218, 480 + Math.sin(a) * 218, 0.42); }) +
    K.hills(660, C.leaf, C.green) + K.river(470, 640) + K.house(470, 650, 1) + K.tree(550, 690, 1) + K.tree(60, 690, 0.9, C.leaf) + K.ground(810, C.plum) +
    person(150, 800, 1.3, { robe: C.sky, long: true, longHair: true, hair: C.brown, hands: [[-60, -255], [42, -140]] }) + person(235, 800, 1.35, { robe: C.wine, legs: C.navy, hands: [[-42, -140], [62, -255]] }) +
    child(390, 840, 1.15, { robe: C.gold, hands: [[-70, -220], [62, -130]] }) + child(480, 835, 1.1, { robe: C.coral, long: true, hat: 'wreath', hands: [[-62, -130], [70, -220]] }),
  () => sea(560) + p('M0 730Q300 690 600 740V1000H0Z', C.gold) + K.ground(830, C.peach) +
    person(270, 830, 1.8, { robe: C.sky, legs: C.wine, shoe: C.brown, hair: C.brown, hat: 'cap', trim: C.red, hands: [[-55, -105], [70, -170]] }) +
    p('M235 380q-50 20 -44 130l26 6q-8 -80 40 -130Z', C.red) + each([[250, 530], [296, 560], [255, 600], [292, 500]], (x, y) => K.lily(x, y, 14)) + goblet(398, 520, 0.85) + K.fish(398, 432, 1.1, C.sky, -80),
  () => K.mountain(100, 620, 240, 130, C.violet, false) + K.mountain(520, 620, 240, 160, C.violet, false) + K.ground(600, C.leaf) + K.river(150, 610) + K.ground(810, C.plum) +
    K.horse(300, 850, 1, C.white, C.silver) + p('M195 690l-20 60M380 640l30 14', C.ink) +
    person(285, 690, 1.3, { robe: C.sky, legs: C.steel, sleeve: C.steel, sit: true, cape: C.steel, hands: [[40, -130], [90, -175]] }) +
    each([[260, 500], [300, 540], [265, 575]], (x, y) => K.fish(x, y, 0.5, C.red, -15)) +
    p('M250 372C246 326 320 326 316 372L304 368V358H262V368Z', C.silver) + K.wing(254, 345, -1, 0.3) + K.wing(310, 345, 1, 0.3) + K.wing(322, 690, -1, 0.22) + goblet(418, 438, 0.65),
  () => K.water(560, C.sea, 250) + p('M380 570l50 -60l40 40l40 -30l60 50Z', C.blue) + p('M0 790Q300 750 600 800V1000H0Z', C.gold) + each([[130, 850], [190, 872], [430, 860], [490, 880], [250, 860], [360, 878], [75, 880]], (x, y) => ellipse(x, y, 30, 14, C.steel)) +
    K.throne(280, 800, 290, 480, C.silver) + each([[175, 380], [385, 380]], (x, y) => K.fish(x, y, 0.9, C.sea) + circle(x, y + 70, 14, C.skin) + line(`M${x} ${y + 84}q4 30 -18 40`, C.sea, 16)) + K.fish(280, 345, 0.8, C.sea, 180) +
    person(280, 825, 1.85, { robe: C.white, long: true, hair: C.gold, longHair: true, hat: 'crown', trim: C.sky, hands: [[30, -130], [78, -140]] }) +
    line('M210 640q30 -16 60 0t60 0t20 0M200 690q30 -16 60 0t60 0t40 0M190 740q30 -16 60 0t60 0t60 0', C.sky, 7) +
    at(425, 530, 1, K.cup(), K.wing(-30, -30, -1, 0.3), K.wing(30, -30, 1, 0.3), p('M-44 -66Q0 -120 44 -66Z', C.yellow), circle(0, -104, 9, C.cream)),
  () => sea(540) + K.ship(100, 530, 0.9) + K.fish(505, 530, 1.5, C.sky, -55) + line('M480 580q24 -16 56 0', C.white, 6) +
    K.throne(300, 790, 300, 430, C.steel) + sea(760) +
    person(300, 800, 1.85, { robe: C.sky, long: true, cape: C.yellow, beard: C.brown, hair: C.brown, hat: 'crown', hands: [[-80, -130], [76, -135]] }) +
    line('M270 430q30 70 60 0', C.gold, 5) + K.fish(300, 492, 0.6, C.yellow) + goblet(148, 520, 0.55) + line('M441 650V400', C.yellow, 10) + circle(441, 388, 17, C.cream) + sea(850),
];

// ── DENARY ──
const coins = (pts, s = 0.62) => each(pts, (x, y) => penta(x, y, s));
const arch = (fill = C.steel) => p('M40 900V360C40 80 560 80 560 360V900H500V370C500 170 100 170 100 370V900Z', fill);
const PENTS = [
  () => K.halo(300, 310, 165, 24) + K.mountain(470, 620, 280, 190, C.blue) + K.ground(610, C.leaf) + K.path(330, 620, C.gold) +
    line('M110 800V650Q110 520 210 520Q310 520 310 650V800', C.leaf, 20) + times(9, (i) => K.rose(210 + Math.cos(Math.PI + (i * Math.PI) / 8) * 100, 650 + Math.sin(Math.PI + (i * Math.PI) / 8) * 128, 17)) + K.rose(110, 720, 17) + K.rose(310, 720, 17) +
    penta(300, 310, 2) + K.cloudHand(298, 430) + each([[380, 800], [450, 830], [530, 800], [75, 840]], (x, y) => line(`M${x} ${y + 40}V${y}`, C.leaf, 6) + K.lily(x, y - 14, 24)) + each([[410, 770], [500, 850], [150, 850], [250, 860]], (x, y) => K.rose(x, y, 18)),
  () => sea(600) + K.ship(100, 590, 0.9) + K.ship(505, 615, 0.75) + sea(680) + K.ground(810, C.plum) +
    line('M175 560C60 520 70 370 185 370S300 480 300 480S300 590 415 590S540 440 425 400S300 480 300 480S260 580 175 560', C.green, 13) + coins([[150, 465], [450, 495]], 0.8) +
    person(300, 830, 1.6, { robe: C.gold, legs: C.peach, shoe: C.leaf, hair: C.brown, hands: [[-80, -190], [80, -170]] }) + p('M268 446L282 340Q310 300 352 330L325 350L332 446Z', C.coral) + line('M270 430h62', C.red, 8),
  () => rect(0, 0, 600, 1000, C.ink, 0, { opacity: 0.35 }) + arch(C.steel) + p('M140 370Q300 140 460 370Z', C.violet) + coins([[300, 250], [230, 340], [370, 340]], 0.6) + K.pillar(120, 420, 380, C.blue) + K.pillar(480, 420, 380, C.blue) + K.ground(810, C.plum) +
    rect(70, 700, 190, 30, C.brown, 8) + rect(85, 728, 22, 90, C.brown) + rect(220, 728, 22, 90, C.brown) +
    person(165, 700, 1.15, { robe: C.sky, legs: C.wine, hair: C.brown, hands: [[40, -150], [70, -180]] }) + rect(172, 585, 50, 62, C.yellow, 8) + line('M246 494l-22 -40M208 528l26 -28', C.silver, 9) + rect(204, 440, 34, 20, C.brown, 6) +
    person(385, 830, 1.2, { robe: C.brown, long: true, hat: 'hood', hands: [[-20, -140], [20, -140]] }) + person(490, 835, 1.15, { robe: C.red, legs: C.navy, hat: 'cap', hands: [[-80, -140], [-30, -130]] }) +
    rect(370, 640, 80, 90, C.cream, 6) + circle(370, 685, 10, C.peach) + circle(450, 685, 10, C.peach) + line('M384 704v-30l26 -18l26 18v30M384 718h52', C.wine, 4),
  () => each([[60, 90, 120], [130, 70, 180], [200, 80, 90], [400, 80, 140], [470, 90, 200], [545, 70, 110]], (x, w, h) => rect(x - w / 2, 640 - h, w, h, C.steel) + p(`M${x - w / 2 - 6} ${640 - h}l${w / 2 + 6} -34l${w / 2 + 6} 34Z`, C.red) + rect(x - 8, 660 - h, 16, 22, C.yellow, 6)) +
    rect(0, 640, 600, 360, C.violet) + times(36, (i) => ellipse((i % 9) * 70 + (Math.floor(i / 9) % 2) * 35, 665 + Math.floor(i / 9) * 62, 30, 16, C.plum)) +
    rect(180, 670, 240, 60, C.steel, 8) +
    person(300, 780, 1.9, { robe: C.wine, long: true, cape: C.ink, trim: C.ink, hair: C.brown, sit: true, hands: [[-52, -122], [52, -122]] }) +
    p('M250 300v-34h16v14h16v-14h36v14h16v-14h16v34Z', C.silver) + penta(300, 240, 0.55) + penta(300, 540, 1.1) + K.hand(232, 570, 22) + K.hand(368, 570, 22) + coins([[226, 815], [374, 815]], 0.65),
  () => rect(0, 0, 600, 1000, C.ink, 0, { opacity: 0.75 }) + rect(80, 150, 440, 420, C.navy, 200) + K.glow(300, 340, 290) + rect(110, 180, 380, 370, C.yellow, 170, { opacity: 0.85 }) +
    line('M300 185v360M115 370h370', C.wine, 8) + line('M300 545C200 480 420 420 300 360S220 250 300 200', C.leaf, 7) + times(8, (i) => K.leaf(280 + (i % 2) * 36, 240 + i * 38, i % 2 ? -20 : 200, 1.4, C.leaf)) +
    coins([[300, 250], [210, 340], [390, 340], [235, 465], [365, 465]], 0.65) + p('M0 780Q300 720 600 790V1000H0Z', C.silver) +
    person(200, 830, 1.3, { robe: C.blue, legs: C.brown, hair: C.brown, hands: [[-50, -110], [44, -120]] }) + line('M135 690L130 835M258 674L285 835M258 660h26', C.brown, 10) + circle(203, 597, 13, C.yellow) + line('M180 560q22 40 46 2', C.ink, 4) +
    person(410, 840, 1.3, { robe: C.brown, long: true, cape: C.wine, hat: 'hood', shoe: C.skin, hands: [[-22, -130], [22, -130]] }) + each([[395, 690, C.green], [430, 750, C.gold], [380, 780, C.sky]], (x, y, c) => rect(x, y, 26, 26, c, 4)) + ellipse(392, 842, 20, 9, C.skin) + ellipse(434, 842, 20, 9, C.skin) +
    times(90, (i) => circle((i * 137) % 600, 110 + ((i * 271) % 740), 2 + (i % 4), C.white, { opacity: 0.85 })),
  () => K.ground(770, C.plum) +
    person(300, 780, 1.95, { robe: C.red, long: true, cape: C.red, hat: 'cap', trim: C.gold, beard: C.brown, hands: [[-72, -100], [80, -185]] }) +
    line('M456 420V394M400 420H512', C.yellow, 9) + each([[404], [508]], (x) => line(`M${x} 420L${x - 30} 500M${x} 420L${x + 30} 500`, C.yellow, 4) + p(`M${x - 38} 500h76q-38 42 -76 0Z`, C.yellow)) +
    K.drops([[156, 615], [146, 645], [162, 675], [150, 705]], C.yellow, 9) +
    g('translate(135 865) rotate(-6)', person(0, 0, 0.92, { robe: C.sky, long: true, hands: [[10, -140], [42, -150]] })) + rect(96, 760, 30, 30, C.gold, 4) + rect(140, 815, 30, 30, C.leaf, 4) +
    g('translate(470 865) rotate(6)', person(0, 0, 0.92, { robe: C.brown, long: true, hat: 'hood', hands: [[-42, -150], [-10, -140]] })) + rect(452, 775, 30, 30, C.violet, 4) + rect(490, 825, 30, 30, C.green, 4) +
    coins([[100, 250], [100, 390], [100, 530], [500, 210], [500, 330], [300, 190]], 0.62),
  () => K.mountain(120, 620, 280, 150, C.blue) + K.mountain(380, 620, 340, 120, C.steel, false) + K.ground(600, C.gold) + K.ground(760, C.brown) +
    each([[440, 630, 105], [370, 700, 75], [500, 720, 80], [430, 560, 70]], (x, y, r) => circle(x, y, r, C.leaf)) + line('M440 800V660', C.brown, 20) + times(14, (i) => K.leaf(350 + ((i * 61) % 180), 540 + ((i * 47) % 200), i * 70, 1.6)) +
    coins([[420, 520], [500, 590], [360, 640], [450, 650], [520, 710], [390, 740]], 0.55) + penta(330, 850, 0.55) +
    person(195, 830, 1.7, { robe: C.gold, legs: C.blue, hair: C.brown, hat: 'cap', trim: C.wine, hands: [[52, -135], [62, -125]] }) + line('M293 585L262 830', C.brown, 13) + p('M230 828h64v18h-64Z', C.steel),
  () => rect(0, 0, 600, 640, C.sky, 0, { opacity: 0.35 }) + K.house(70, 560, 0.9) + K.house(130, 545, 0.8) + K.castle(100, 520, 0.4) + K.ground(590, C.leaf) + K.path(120, 570, C.yellow) + K.ground(800, C.plum) +
    rect(455, 190, 66, 620, C.brown, 10) + coins([[488, 250], [488, 330], [488, 410], [488, 490], [488, 570], [488, 650]], 0.52) +
    person(250, 790, 1.65, { robe: C.sky, legs: C.wine, sleeve: C.skin, hair: C.brown, sit: true, hands: [[64, -125], [84, -165]] }) + p('M218 575h64l14 130h-92Z', C.brown) + line('M330 585l40 -22M390 520l-22 70', C.silver, 9) + rect(374, 505, 40, 22, C.brown, 6) +
    rect(330, 650, 110, 160, C.gold, 8) + penta(385, 630, 0.6) + penta(130, 850, 0.55) + rect(150, 730, 200, 26, C.brown, 8),
  () => rect(0, 0, 600, 560, C.yellow, 0, { opacity: 0.6 }) + K.hills(580, C.leaf, C.green) + K.castle(110, 530, 0.75) +
    times(22, (i) => { const x = i < 11 ? 30 + (i % 4) * 45 : 410 + (i % 4) * 46; const y = 560 + Math.floor((i % 11) / 4) * 80; return K.grapes(x, y, 1.3); }) + K.ground(810, C.brown) +
    coins([[75, 660], [75, 750], [160, 700], [160, 790], [520, 660], [520, 750]], 0.52) + coins([[440, 790], [110, 830], [510, 830]], 0.45) +
    person(300, 820, 1.9, { robe: C.rose, long: true, hair: C.brown, longHair: true, hat: 'cap', trim: C.wine, hands: [[-92, -175], [40, -100]] }) +
    each([[262, 640], [322, 610], [286, 710], [345, 740], [250, 770]], (x, y) => circle(x, y - 10, 12, 'none', { stroke: C.cream, 'stroke-width': 4 }) + line(`M${x} ${y + 2}v18M${x - 8} ${y + 11}h16`, C.cream, 4)) +
    rect(108, 478, 42, 34, C.brown, 10) + at(125, 440, 1.4, ellipse(0, 0, 18, 30, C.brown), circle(0, -32, 15, C.brown), rect(-15, -48, 30, 17, C.red, 8), p('M10 -30l12 6l-12 6Z', C.yellow), line('M-8 8L-26 40', C.navy, 10)) +
    at(470, 835, 1.1, circle(0, -14, 17, C.peach), circle(0, -14, 8, C.wine), line('M-22 0h48q4 -16 16 -26M38 -22l10 -10', C.gold, 8)),
  () => rect(0, 0, 600, 600, C.sky, 0, { opacity: 0.4 }) + K.tower(510, 640, 330, C.brown) + p('M40 700V360C40 150 420 150 420 360V700H350V370C350 250 110 250 110 370V700Z', C.brown) + times(8, (i) => line(`M50 ${380 + i * 40}h50M360 ${380 + i * 40}h50`, C.wine, 5)) +
    p('M195 170h70v44q-6 30 -35 40q-29 -10 -35 -40Z', C.cream) + line('M230 184v52M206 198h48', C.red, 6) + ellipse(230, 200, 4, 4, C.ink) + K.ground(710, C.plum) +
    coins([[300, 180], [210, 290], [390, 290], [300, 370], [210, 450], [390, 450], [300, 530], [210, 630], [390, 630], [300, 700]], 0.5) +
    person(115, 800, 1.25, { robe: C.violet, long: true, beard: C.silver, hair: C.silver, cape: C.wine, sit: true, hands: [[50, -100], [58, -130]] }) + each([[92, 690], [130, 720], [106, 750]], (x, y) => star(x, y, 6, 12, 5, C.yellow)) +
    person(400, 790, 0.95, { robe: C.gold, legs: C.navy }) + person(470, 790, 0.95, { robe: C.sky, long: true, longHair: true, hair: C.brown }) + child(340, 810, 1, { robe: C.coral, hands: [[-60, -90], [40, -100]] }) +
    K.dog(235, 860, 1, C.white) + K.dog(310, 868, 0.9, C.white, -1),
  () => K.mountain(100, 620, 240, 130, C.blue) + K.ground(610, C.green) + p('M330 640H600V860H360Z', C.brown) + times(7, (i) => line(`M${380 + i * 34} 645L${340 + i * 48} 850`, C.wine, 9)) +
    K.tree(60, 620, 0.9) + K.tree(120, 610, 0.7, C.green) + K.tree(165, 625, 0.8) + K.ground(820, C.leaf) +
    person(255, 830, 1.85, { robe: C.leaf, legs: C.wine, hair: C.brown, hat: 'cap', trim: C.red, hands: [[52, -190], [70, -180]] }) + K.glow(385, 390, 120) + penta(385, 385, 1) +
    times(16, (i) => K.flower(30 + ((i * 97) % 280), 780 + ((i * 41) % 90), 11, i % 3 ? C.cream : C.coral)),
  () => rect(0, 0, 600, 620, C.yellow, 0, { opacity: 0.6 }) + K.mountain(520, 620, 260, 110, C.violet, false) + K.ground(620, C.gold) + times(8, (i) => line(`M${-40 + i * 50} 900Q${120 + i * 56} 720 ${300 + i * 40} 640`, C.brown, 15)) +
    K.horse(300, 850, 1.05, C.ink, C.navy) + line('M225 610q60 60 160 -10M390 500l-40 90', C.red, 11) + p('M255 640h130l-14 80h-110Z', C.red) +
    each([[398, 400, -110], [420, 410, -60]], (x, y, a) => K.leaf(x, y, a, 2.2)) +
    person(285, 670, 1.3, { robe: C.steel, legs: C.steel, sleeve: C.silver, sit: true, cape: C.wine, hands: [[36, -120], [96, -165]] }) +
    p('M250 356C246 308 322 308 318 356L306 350V342H262V350Z', C.silver) + times(4, (i) => K.leaf(262 + i * 13, 316, -120 + i * 20, 1.5)) + circle(410, 455, 18, C.brown) + penta(420, 415, 0.65),
  () => K.mountain(500, 640, 260, 190, C.blue) + K.ground(620, C.leaf) + K.river(480, 640) + K.ground(810, C.plum) +
    line('M110 700V300Q110 160 300 160Q490 160 490 300V700', C.leaf, 16) + times(13, (i) => K.rose(300 + Math.cos(Math.PI + (i * Math.PI) / 12) * 190, 300 + Math.sin(Math.PI + (i * Math.PI) / 12) * 140, 18)) +
    K.throne(300, 800, 280, 420, C.brown) + K.ramHead(178, 420, 1.3, C.peach) + K.ramHead(422, 420, 1.3, C.peach) + K.grapes(180, 480, 1.3) + K.grapes(420, 480, 1.3) + K.pomegranate(165, 660, 20) + K.pomegranate(435, 660, 20) +
    person(300, 820, 1.85, { robe: C.coral, long: true, hair: C.brown, longHair: true, hat: 'crown', cape: C.green, hands: [[-36, -110], [36, -110]] }) +
    penta(300, 600, 1) + K.hand(244, 640, 20) + K.hand(356, 640, 20) +
    at(130, 855, 1.2, ellipse(0, -10, 30, 19, C.white), circle(28, -28, 15, C.white), ellipse(24, -52, 6, 18, C.white), ellipse(40, -48, 6, 17, C.white), circle(33, -31, 3, C.ink), line('M-20 0l-22 10M18 4l24 6', C.white, 8)),
  () => K.castle(75, 450, 1.1) + K.castle(525, 450, 1.1) + rect(0, 450, 600, 250, C.violet, 0, { opacity: 0.6 }) + times(14, (i) => K.leaf(20 + ((i * 41) % 110), 480 + ((i * 67) % 200), i * 50, 2)) + K.ground(790, C.plum) +
    K.throne(300, 800, 310, 500, C.ink) + each([[170, 330], [430, 330], [170, 690], [430, 690]], (x, y) => K.bullHead(x, y, 1.3)) +
    person(300, 820, 1.85, { robe: C.wine, long: true, beard: C.brown, hair: C.brown, hat: 'crown', trim: C.gold, hands: [[-78, -120], [62, -95]] }) +
    times(12, (i) => K.grapes(248 + (i % 3) * 52, 520 + Math.floor(i / 3) * 62, 0.85)) + line('M262 440L256 560M338 440L344 560', C.steel, 18) + rect(232, 790, 50, 40, C.steel, 14) + rect(318, 790, 50, 40, C.steel, 14) +
    times(7, (i) => (i % 2 ? K.leaf(262 + i * 11, 318, -90, 1.2) : K.flower(266 + i * 11, 318, 10, C.coral))) + line('M156 690V430', C.yellow, 11) + circle(156, 415, 24, C.yellow) + penta(420, 660, 0.85),
];

export const MINORS = { wands: WANDS, swords: SWORDS, cups: CUPS, pentacles: PENTS };
