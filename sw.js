/* Zen Idle — Orbital PWA service worker (v1.9.3)
 * - Network-first for the app shell while online, cache fallback while offline.
 * - Install precache bypasses the browser HTTP cache.
 * - A new version waits for the player to tap UPDATE NOW before activation.
 */
const CACHE_NAME = 'zen-idle-orbital-v1-9-3';
const CACHE_PREFIX = 'zen-idle-orbital-';
const APP_FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg'];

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
    // Wait for the player to confirm the update via the in-app UPDATE NOW button.
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const hadPreviousVersion = keys.some(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME);
    await Promise.all(keys
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map(key => caches.delete(key)));

    await self.clients.claim();

    // Older builds did not have a controllerchange reload handler. Navigating existing
    // app windows here makes the very first auto-update work from those older builds too.
    // Their pagehide handler checkpoints localStorage before this navigation occurs.
    if (hadPreviousVersion) {
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      await Promise.all(windows.map(client => {
        if (!client.url.startsWith(self.registration.scope)) return Promise.resolve();
        return client.navigate(client.url).catch(() => null);
      }));
    }
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isAppShell = request.mode === 'navigate' ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/');

  if (isAppShell) {
    // Always try the published page first. This avoids keeping an old index.html
    // pinned behind the service-worker cache while the device is online.
    event.respondWith((async () => {
      try {
        const freshRequest = new Request(request, { cache: 'no-store' });
        const response = await fetch(freshRequest);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match(request)) ||
          (await caches.match(new URL('index.html', self.registration.scope).href));
      }
    })());
    return;
  }

  // Static assets use cache-first for fast repeat launches, with network fallback.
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
