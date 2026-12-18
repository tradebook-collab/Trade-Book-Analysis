'use strict';
const CACHE_NAME = 'trade-book-analysis-v4.0.6';
const APP_PREFIX = 'trade-book-analysis-';
const SHELL = ['./', './index.html', './styles.css?v=4.0.6', './app.js?v=4.0.6', './manifest.webmanifest?v=4.0.6'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    for (const asset of SHELL) {
      try {
        const url = new URL(asset, self.registration.scope);
        const response = await fetch(new Request(url.href, { cache: 'reload' }));
        if (response.ok) await cache.put(url.href, response.clone());
      } catch (_) { /* An offline install may complete with a partial shell. */ }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(APP_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/service-worker.js')) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const fresh = await fetch(request, { cache: 'no-store' });
      if (fresh && fresh.ok && (request.mode === 'navigate' || /\.(?:html|js|css|webmanifest)$/.test(url.pathname))) {
        await cache.put(request, fresh.clone());
      }
      return fresh;
    } catch (error) {
      const cached = await cache.match(request) || (request.mode === 'navigate' ? await cache.match(new URL('./index.html', self.registration.scope).href) : null);
      if (cached) return cached;
      throw error;
    }
  })());
});
