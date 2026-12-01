'use strict';

const CACHE_NAME = 'astraea-tarot-v1-beta';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/card-back.svg',
  './css/tokens.css',
  './css/style.css',
  './css/cards.css',
  './js/data/major-arcana.js',
  './js/data/minor-wands.js',
  './js/data/minor-cups.js',
  './js/data/minor-swords.js',
  './js/data/minor-pentacles.js',
  './js/data/deck-registry.js',
  './js/tarot-engine.js',
  './js/cosmic-utils.js',
  './js/storage-journal.js',
  './js/cosmos-canvas.js',
  './js/sound-ambient.js',
  './js/keepsake-export.js',
  './js/ui-reading.js',
  './js/ui-utilities.js',
  './js/ui-library-journal.js',
  './js/app.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(CORE_ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (k) { return k !== CACHE_NAME; })
            .map(function (k) { return caches.delete(k); })
        );
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then(function (cached) {
      const networkFetch = fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, copy);
          });
        }
        return res;
      }).catch(function () {
        return cached;
      });
      return cached || networkFetch;
    })
  );
});
