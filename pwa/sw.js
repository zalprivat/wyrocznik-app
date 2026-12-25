/* Cała aplikacja trafia do pamięci telefonu przy pierwszym uruchomieniu i dalej działa bez internetu.
   Listę plików z sumami kontrolnymi wpisuje tu budowanie (pwa/plugin.ts). */
const FILES = __FILES__;
const CACHE = 'wyrocznik-__VERSION__';
const PREFIX = 'wyrocznik-';

const scopeUrl = (path) => new URL(path, self.registration.scope).href;
/** Adres z sumą kontrolną pozwala przenieść niezmienione pliki ze starej wersji bez pobierania. */
const keyOf = (path) => `${scopeUrl(path)}?rev=${FILES[path]}`;

async function install() {
  const cache = await caches.open(CACHE);
  const paths = Object.keys(FILES);
  async function worker() {
    for (let path = paths.pop(); path; path = paths.pop()) {
      const key = keyOf(path);
      let response = await caches.match(key);
      if (!response) {
        response = await fetch(scopeUrl(path), { cache: 'no-cache' });
        if (!response.ok) throw new Error(`${path}: ${response.status}`);
      }
      await cache.put(key, response);
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
}

async function removeOldVersions() {
  const names = await caches.keys();
  await Promise.all(
    names.filter((name) => name.startsWith(PREFIX) && name !== CACHE).map((name) => caches.delete(name))
  );
  await self.clients.claim();
}

async function respond(request, path) {
  const cache = await caches.open(CACHE);
  return (await cache.match(keyOf(path))) ?? fetch(request);
}

self.addEventListener('install', (event) => event.waitUntil(install()));
self.addEventListener('activate', (event) => event.waitUntil(removeOldVersions()));
// Przycisk w stopce włącza pobraną wersję od razu; bez niego zaczyna działać po zamknięciu aplikacji.
self.addEventListener('message', (event) => {
  if (event.data === 'zainstaluj') self.skipWaiting();
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const path =
    request.mode === 'navigate'
      ? 'index.html'
      : decodeURI(new URL(request.url).pathname.slice(new URL(self.registration.scope).pathname.length));
  if (path in FILES) event.respondWith(respond(request, path));
});
