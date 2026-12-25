/** Ikony aplikacji: litera „w” z logo i gwiazda z talii. Wymaga pakietu playwright. */
import { createRequire } from 'node:module';
import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

const file = (path) => new URL(`../${path}`, import.meta.url);
const logo = fs.readFileSync(file('src/components/Logo.tsx'), 'utf8');
const letter = logo.match(/M56\.5 262\.5[^M]*Z/)[0];
const STAR = 'M0-56C6-16 16-6 56 0 16 6 6 16 0 56-6 16-16 6-56 0-16-6-6-16 0-56Z';

/**
 * `scale` to szerokość litery względem tła, `inset` margines wokół tła, `radius` zaokrąglenie rogów.
 * Bez gwiazdy litera stoi na środku; tak wyglądają rozmiary, w których gwiazda byłaby plamką.
 */
const svg = ({ scale, inset = 0, radius = 0, star = true }) => {
  const side = 512 - 2 * inset;
  const y = 256 + (star ? side * scale * 0.14 : 0);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect x="${inset}" y="${inset}" width="${side}" height="${side}" rx="${radius}" fill="#5f4690"/><path transform="translate(256 ${y}) scale(${(side * scale) / 251}) translate(-127.5 -171.5)" fill="#fbf4e6" d="${letter}"/>${
    star
      ? `<path transform="translate(256 ${y - side * scale * 0.56}) scale(${(side * scale) / 400})" fill="#f2c879" d="${STAR}"/>`
      : ''
  }</svg>`;
};

const PHONE = { scale: 0.56 };
const MASKABLE = { scale: 0.46 };
const small = (size) => size <= 32;
/** Windows i Linux: tło niemal do krawędzi. */
const desktop = (size) =>
  small(size)
    ? { scale: 0.74, radius: 96, star: false }
    : { scale: 0.58, inset: 12, radius: 96 };
/** macOS: tło zajmuje 824 z 1024 punktów, jak w siatce ikon Apple. */
const mac = (size) =>
  small(size)
    ? { scale: 0.74, inset: 32, radius: 100, star: false }
    : { scale: 0.58, inset: 50, radius: 92 };

const browser = await chromium.launch();
const page = await browser.newPage();

async function png(size, look) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<style>*{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg(look)}`
  );
  return page.screenshot({ omitBackground: true });
}

/** Warstwa ICO bez kompresji: Windows wymaga jej poniżej 256 pikseli. */
async function bitmap(size, image) {
  const rgba = await page.evaluate(async (url) => {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = new OffscreenCanvas(img.width, img.height);
    const context = canvas.getContext('2d');
    context.drawImage(img, 0, 0);
    return [...context.getImageData(0, 0, img.width, img.height).data];
  }, `data:image/png;base64,${image.toString('base64')}`);
  const header = Buffer.alloc(40);
  header.writeUInt32LE(40, 0);
  header.writeInt32LE(size, 4);
  header.writeInt32LE(size * 2, 8);
  header.writeUInt16LE(1, 12);
  header.writeUInt16LE(32, 14);
  const pixels = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const from = (y * size + x) * 4;
      const to = ((size - 1 - y) * size + x) * 4;
      pixels.set([rgba[from + 2], rgba[from + 1], rgba[from], rgba[from + 3]], to);
    }
  }
  // Przezroczystość jest w kanale alfa, więc osobna maska zostaje pusta.
  const mask = Buffer.alloc(Math.ceil(size / 32) * 4 * size);
  return Buffer.concat([header, pixels, mask]);
}

async function ico(sizes) {
  const layers = [];
  for (const size of sizes) {
    const image = await png(size, desktop(size));
    layers.push(size < 256 ? await bitmap(size, image) : image);
  }
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(sizes.length, 4);
  let offset = head.length;
  sizes.forEach((size, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size % 256, at);
    head.writeUInt8(size % 256, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(layers[i].length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += layers[i].length;
  });
  return Buffer.concat([head, ...layers]);
}

async function icns(types) {
  const parts = [];
  for (const [type, size] of types) {
    const image = await png(size, mac(size));
    const head = Buffer.from(`${type}    `);
    head.writeUInt32BE(image.length + 8, 4);
    parts.push(head, image);
  }
  const body = Buffer.concat(parts);
  const head = Buffer.from('icns    ');
  head.writeUInt32BE(body.length + 8, 4);
  return Buffer.concat([head, body]);
}

const save = (path, data) => fs.writeFileSync(file(path), data);

save('pwa/icon-180.png', await png(180, PHONE));
save('pwa/icon-192.png', await png(192, PHONE));
save('pwa/icon-512.png', await png(512, PHONE));
save('pwa/icon-maskable-512.png', await png(512, MASKABLE));

const TAURI = 'src-tauri/icons';
save(`${TAURI}/32x32.png`, await png(32, desktop(32)));
save(`${TAURI}/128x128.png`, await png(128, desktop(128)));
save(`${TAURI}/128x128@2x.png`, await png(256, desktop(256)));
save(`${TAURI}/icon.png`, await png(512, desktop(512)));
// Warstwa 32 px jest pierwsza, bo jej Tauri używa w oknie programu.
save(`${TAURI}/icon.ico`, await ico([32, 16, 24, 48, 64, 128, 256]));
save(
  `${TAURI}/icon.icns`,
  await icns([
    ['icp4', 16],
    ['ic11', 32],
    ['icp5', 32],
    ['ic12', 64],
    ['ic07', 128],
    ['ic13', 256],
    ['ic08', 256],
    ['ic14', 512],
    ['ic09', 512],
    ['ic10', 1024],
  ])
);

// Ikona karty przeglądarki jest wpisana w stronę, żeby działała też w pliku offline.
const favicon = svg(desktop(32)).replaceAll('"', "'").replaceAll('#', '%23').replaceAll('<', '%3C').replaceAll('>', '%3E');
const html = fs.readFileSync(file('index.html'), 'utf8');
save('index.html', html.replace(/href="data:image\/svg\+xml,[^"]*"/, () => `href="data:image/svg+xml,${favicon}"`));

await browser.close();
