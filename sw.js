'use strict';

const CACHE_NAME = 'astraea-tarot-v2.1-beta';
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
  './js/data/card-contexts.js',
  './js/data/deck-registry.js',
  './js/tarot-engine.js',
  './js/cosmic-utils.js',
  './js/storage-journal.js',
  './js/cosmos-canvas.js',
  './js/sound-ambient.js',
  './js/keepsake-export.js',
  './js/ui-card-view.js?v=0.2.0-beta.2',
  './js/ui-reading.js?v=0.2.0-beta.2',
  './js/ui-utilities.js',
  './js/ui-library-journal.js',
  './js/app.js'
];

function buildAllCardUrls() {
  const urls = [];
  for (let i = 0; i <= 21; i++) {
    urls.push('./assets/cards/maj-' + String(i).padStart(2, '0') + '.jpg');
  }
  const suits = ['wands', 'cups', 'swords', 'pentacles'];
  for (const suit of suits) {
    for (let r = 1; r <= 14; r++) {
      urls.push('./assets/cards/' + suit + '-' + String(r).padStart(2, '0') + '.jpg');
    }
  }
  return urls;
}

function isCacheableResponse(url, res) {
  if (!res || !res.ok || res.status !== 200 || res.type !== 'basic') return false;
  if (url.pathname.includes('/assets/cards/')) {
    const ct = res.headers.get('content-type') || '';
    return ct.startsWith('image/');
  }
  return true;
}

async function warmCacheCardsInBatches(cache) {
  const cardUrls = buildAllCardUrls();
  const batchSize = 6;
  for (let i = 0; i < cardUrls.length; i += batchSize) {
    const batch = cardUrls.slice(i, i + batchSize);
    await Promise.all(batch.map(async function (relUrl) {
      try {
        const existing = await cache.match(relUrl);
        if (existing) return;
        const res = await fetch(relUrl);
        const absUrl = new URL(relUrl, self.location.href);
        if (isCacheableResponse(absUrl, res)) {
          await cache.put(relUrl, res.clone());
        }
      } catch (_) {
        // Gentle best-effort warm cache; live fetch handles retries
      }
    }));
  }
}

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
      .then(function () {
        // Warm cache all 78 cards gently without blocking activation
        caches.open(CACHE_NAME).then(warmCacheCardsInBatches).catch(function () {});
      })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isRetry = url.searchParams.has('retry');
  event.respondWith(
    (isRetry ? Promise.resolve(undefined) : caches.match(req)).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (isCacheableResponse(url, res)) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, copy);
          });
        }
        return res;
      }).catch(function () {
        return cached || Response.error();
      });
    })
  );
});
