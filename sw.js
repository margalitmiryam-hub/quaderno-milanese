const CACHE_NAME = 'quaderno-milanese-v16';

const APP_SHELL = [
  './',
  './index.html',
  './i18n-he.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-192-maskable.png',
  './icon-512-maskable.png',
];

const PHOTO_ASSETS = [
  './photos/duomo.jpg', './photos/galleria.jpg', './photos/last-supper.jpg',
  './photos/brera.jpg', './photos/castello.jpg', './photos/novecento.jpg',
  './photos/prada.jpg', './photos/scala.jpg', './photos/qcterme.jpg',
  './photos/navigli.jpg', './photos/quadrilatero.jpg', './photos/triennale.jpg',
  './photos/sansatiro.jpg', './photos/necchi.jpg', './photos/cimitero.jpg',
  './photos/mercato.jpg', './photos/solferino.jpg', './photos/palazzoreale.jpg',
  './photos/dt-venice.jpg', './photos/dt-como.jpg', './photos/dt-bergamo.jpg',
  './photos/dt-varenna.jpg', './photos/dt-verona.jpg', './photos/dt-torino.jpg',
  './photos/dt-lugano.jpg', './photos/dt-maggiore.jpg', './photos/dt-pavia.jpg',
  './photos/dt-franciacorta.jpg', './photos/dt-monza.jpg',
];

const CDN_PRECACHE = [
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
];

const CDN_HOSTS = new Set([
  'cdn.tailwindcss.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(APP_SHELL);
      // Best-effort precache of attraction photos & external styling/font assets
      await Promise.allSettled([
        ...PHOTO_ASSETS.map((url) => cache.add(url)),
        ...CDN_PRECACHE.map(async (url) => {
          try {
            const res = await fetch(url, { mode: 'cors' });
            if (res && res.ok) {
              await cache.put(url, res);
              return;
            }
          } catch {}
          try {
            const opaque = await fetch(new Request(url, { mode: 'no-cors' }));
            if (opaque) await cache.put(url, opaque);
          } catch {}
        }),
      ]);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Navigation requests: network-first with cached index.html fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() =>
          caches.match('./index.html').then((cached) => cached || caches.match('./'))
        )
    );
    return;
  }

  // Same-origin code & manifest: network-first so updates show immediately when online
  if (url.origin === self.location.origin && /\.(js|html|webmanifest)$/.test(url.pathname)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Same-origin static media (photos, icons): stale-while-revalidate
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  // Live FX rates: network-first with offline cache fallback
  if (url.hostname === 'api.frankfurter.app') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // CDN assets (Tailwind & Google Fonts): cache-first with network fallback
  if (CDN_HOSTS.has(url.hostname)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && (response.ok || response.type === 'opaque')) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
  }
});
