import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { withCsp } from './csp.mjs';

const DIR = import.meta.dirname;
const ICONS = fs.readdirSync(DIR).filter((name) => name.endsWith('.png'));

const MANIFEST = {
  name: 'Wyrocznik',
  short_name: 'Wyrocznik',
  description: 'Karty tarota, rozkłady, symbole, numerologia i astrologia.',
  lang: 'pl',
  id: './',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#ffffff',
  theme_color: '#ffffff',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};

const HEAD = `<link rel="manifest" href="./manifest.webmanifest" />
    <link rel="apple-touch-icon" href="./icon-180.png" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-title" content="Wyrocznik" />
    <script>
      if ('serviceWorker' in navigator) {
        addEventListener('load', () => {
          navigator.serviceWorker.register('./sw.js');
          navigator.storage?.persist?.();
        });
      }
    </script>
  </head>`;

const hash = (data: string | Buffer) => createHash('sha256').update(data).digest('hex').slice(0, 12);

function listFiles(dir: string, base = ''): string[] {
  return fs
    .readdirSync(path.join(dir, base), { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory() ? listFiles(dir, `${base}${entry.name}/`) : [`${base}${entry.name}`]
    );
}

/** Wersja instalowana z przeglądarki: manifest, ikony i praca bez internetu. */
export function installable(): Plugin {
  let outDir = 'dist';
  return {
    name: 'wyrocznik-installable',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml: { order: 'post', handler: (html) => withCsp(html.replace('</head>', HEAD)) },
    generateBundle(_, bundle) {
      // Strona leży w podkatalogu, więc adresy ilustracji nie mogą zaczynać się od ukośnika.
      for (const file of Object.values(bundle)) {
        if (file.type === 'chunk') file.code = file.code.replace(/(["'`])\/cards\//g, '$1./cards/');
      }
      for (const name of ICONS) {
        this.emitFile({ type: 'asset', fileName: name, source: fs.readFileSync(path.join(DIR, name)) });
      }
      this.emitFile({
        type: 'asset',
        fileName: 'manifest.webmanifest',
        source: JSON.stringify(MANIFEST, null, 2),
      });
    },
    closeBundle() {
      const files = Object.fromEntries(
        listFiles(outDir)
          .filter((file) => file !== 'sw.js')
          .sort()
          .map((file) => [file, hash(fs.readFileSync(path.join(outDir, file)))])
      );
      const list = JSON.stringify(files);
      const worker = fs.readFileSync(path.join(DIR, 'sw.js'), 'utf8');
      fs.writeFileSync(
        path.join(outDir, 'sw.js'),
        worker.replace('__FILES__', () => list).replace('__VERSION__', hash(list + worker))
      );
    },
  };
}
