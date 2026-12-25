import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(PROJECT_DIR, 'dist');
const PUBLIC_CARDS_DIR = path.join(PROJECT_DIR, 'public/cards');
const OUTPUT_HTML = path.join(PROJECT_DIR, 'wyrocznik-offline.html');

function findSingleAsset(ext) {
  const assetsDir = path.join(DIST_DIR, 'assets');
  const matches = fs.readdirSync(assetsDir).filter((f) => f.endsWith(ext));
  if (matches.length !== 1) {
    throw new Error(`Expected 1 ${ext} file in dist/assets, found: ${matches.join(', ')}`);
  }
  return path.join(assetsDir, matches[0]);
}

function generateWebpMap(paths, maxW, maxH, quality) {
  const tmpOut = path.join(PROJECT_DIR, '.tmp_inline_imgs.json');
  const py = `
import sys, os, io, json, base64
from PIL import Image
cards_dir, out_path, max_w, max_h, q = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
items = json.loads(sys.stdin.read())
out = {}
for rel_url in items:
    fname = os.path.basename(rel_url)
    p = os.path.join(cards_dir, fname)
    im = Image.open(p).convert("RGB")
    im.thumbnail((max_w, max_h), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, format="WEBP", quality=q, method=4)
    out[rel_url] = "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode("ascii")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(out, f)
`;
  try {
    execFileSync('python3', ['-c', py, PUBLIC_CARDS_DIR, tmpOut, String(maxW), String(maxH), String(quality)], {
      input: JSON.stringify(paths),
      stdio: ['pipe', 'inherit', 'inherit'],
    });
    return JSON.parse(fs.readFileSync(tmpOut, 'utf8'));
  } finally {
    try { fs.unlinkSync(tmpOut); } catch {}
  }
}

function buildSingleFileHtml({ outputPath, maxW, maxH, quality, title }) {
  const cssPath = findSingleAsset('.css');
  const jsPath = findSingleAsset('.js');
  const css = fs.readFileSync(cssPath, 'utf8');
  let js = fs.readFileSync(jsPath, 'utf8');

  const cardUrls = Array.from(new Set(js.match(/\/cards\/[a-z0-9-]+\.jpg/g) || [])).sort();
  if (cardUrls.length !== 79) {
    throw new Error(`Expected 79 /cards/*.jpg references in bundle, found ${cardUrls.length}`);
  }

  const webpMap = generateWebpMap(cardUrls, maxW, maxH, quality);
  for (const [url, dataUri] of Object.entries(webpMap)) {
    js = js.split(url).join(dataUri);
  }
  // Wycinanki kolażu: odwołania do plików z dist/assets zamieniamy na dane w treści.
  js = js.replace(/new URL\([`'"]([\w-]+\.webp)[`'"],import\.meta\.url\)\.href/g, (_, file) =>
    JSON.stringify(`data:image/webp;base64,${fs.readFileSync(path.join(DIST_DIR, 'assets', file)).toString('base64')}`));
  // Safe escaping for inline <script>
  js = js.replace(/<\/script/gi, '<\\/script');

  const favicon =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' fill='none'%3E%3Crect width='32' height='32' rx='8' fill='%23EFEAF7'/%3E%3Cpath d='M16 5L18.9 13.1L27 16L18.9 18.9L16 27L13.1 18.9L5 16L13.1 13.1L16 5Z' fill='%237B5EA7'/%3E%3C/svg%3E";

  // Tiny defensive shim ensures HashRouter never throws in sandboxed srcdoc iframes
  const safeShim = `(function(){try{var h=window.history;if(h){var ps=h.pushState,rs=h.replaceState;if(ps)h.pushState=function(){try{return ps.apply(this,arguments)}catch(e){}};if(rs)h.replaceState=function(){try{return rs.apply(this,arguments)}catch(e){}};}}catch(e){}})();`;

  const html = `<!doctype html>
<html lang="pl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/svg+xml" href="${favicon}" />
  <title>${title}</title>
  <style>${css}</style>
</head>
<body>
  <div id="root"></div>
  <script>${safeShim}</script>
  <script type="module">
${js}
  </script>
</body>
</html>
`;

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html, 'utf8');
  const sz = fs.statSync(outputPath).size;
  console.log(`SUCCESS: Wrote ${outputPath} (${(sz / 1024 / 1024).toFixed(2)} MiB, ${cardUrls.length} WebP embedded)`);
}

buildSingleFileHtml({
  outputPath: OUTPUT_HTML,
  maxW: 330,
  maxH: 560,
  quality: 72,
  title: 'Wyrocznik',
});
