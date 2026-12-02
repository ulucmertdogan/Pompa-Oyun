// Pumpz: offline support. Network first, cached copy when offline.
// This file rarely needs to change; game updates are detected inside index.html.
const CACHE = 'pumpz-v5';
const FILES = ['./', './index.html', './style.css', './skin.css', './game.js', './manifest.webmanifest', './icon.png', './icon-192.png', './icon-512.png',
  './img/riza.webp', './img/riza_h.webp', './img/selin.webp', './img/selin_h.webp',
  './img/begum.webp', './img/begum_h.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
