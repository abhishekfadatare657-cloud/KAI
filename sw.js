'use strict';
const CACHE = 'kai-shell-v4';
const CORE = [
  './', './index.html', './styles.css', './app.js', './kai-dossier.js',
  './manifest.webmanifest', './assets/kai-mark.svg', './assets/kai-hero.png'
];
const FRESH_FILES = new Set(['index.html', 'styles.css', 'app.js', 'kai-dossier.js', 'sw.js']);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const fileName = url.pathname.split('/').pop() || 'index.html';
  const mustRefresh = request.mode === 'navigate' || FRESH_FILES.has(fileName);

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (mustRefresh) {
      try {
        const fresh = await fetch(request, { cache: 'no-cache' });
        if (fresh && fresh.ok) await cache.put(request, fresh.clone());
        return fresh;
      } catch (error) {
        return (await cache.match(request)) || (await cache.match('./index.html')) || Response.error();
      }
    }

    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      return (await cache.match('./index.html')) || Response.error();
    }
  })());
});
