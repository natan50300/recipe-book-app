// Offline cache for the recipe book app shell.
const CACHE = 'recipe-book-v34';
const ASSETS = ['./', './index.html', './styles.css?v=20261229a', './app.js?v=20261229a', './cloud.js?v=20261229a', './firebase-config.js?v=20261229a', './manifest.json?v=5',
  './app-icon-cake-192.png', './app-icon-cake-512.png', './images/hero-foods.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k.startsWith('recipe-book-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first: always get the latest version when online, fall back to cache offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return; // Firebase etc. go straight to the network
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
  );
});
