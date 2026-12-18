const CACHE_PREFIX = 'wic-ejs-shell-';
const CACHE_NAME = CACHE_PREFIX + 'v5';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json?v=5',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // Hanya hapus cache milik aplikasi ini (prefix wic-ejs-shell-)
  // agar tidak pernah mengganggu cache PWA lain di domain GitHub Pages yang sama.
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Jangan pernah cache request ke Google Apps Script / domain eksternal
  // agar setiap perubahan di Google Script selalu auto-update secara real-time.
  if (url.origin !== self.location.origin) {
    return;
  }

  // Network-First untuk file shell PWA GitHub Pages, fallback ke cache jika offline.
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
