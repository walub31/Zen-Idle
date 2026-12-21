/* Zen Idle — Orbital PWA service worker (v1.10.3)
 * Network-first app shell, offline cache fallback, and player-confirmed updates.
 * Activation never navigates clients from inside the activate event; the page
 * reloads itself after controllerchange, avoiding an iOS Home Screen deadlock.
 */
const CACHE_NAME = 'zen-idle-orbital-v1-10-3';
const CACHE_PREFIX = 'zen-idle-orbital-';
const APP_FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_FILES.map(async file => {
      const url = new URL(file, self.registration.scope);
      const request = new Request(url.href, { method: 'GET', cache: 'reload' });
      const response = await fetch(request);
      if (!response.ok) throw new Error(`Failed to precache ${url.pathname}: ${response.status}`);
      await cache.put(url.href, response);
    }));
    // Deliberately wait for the in-app UPDATE NOW confirmation.
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    // The page listens for controllerchange and reloads itself. Do not call
    // client.navigate() here: navigating during activate can deadlock iOS PWAs.
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const isAppShell = request.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/');
  if (isAppShell) {
    event.respondWith((async () => {
      try {
        const response = await fetch(new Request(request, { cache: 'no-store' }));
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match(request)) || (await caches.match(new URL('index.html', self.registration.scope).href));
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return Response.error();
    }
  })());
});
