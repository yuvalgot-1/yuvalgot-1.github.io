// Minimal offline support: the app shell and already-viewed routes/images
// keep working without a connection.
const CACHE = 'maslulim-v4';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    // 'no-cache' revalidates with the server so a new deploy shows up right away
    const response = await fetch(request, { cache: 'no-cache' });
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (e) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw e;
  }
}

// Build output is content-hashed (a changed file gets a new name), so a cached copy never goes stale.
async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  const fresh = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached);
  return cached || fresh;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (url.origin === self.location.origin) {
    const hashed = url.pathname.includes('/assets/');
    event.respondWith(
      request.mode === 'navigate' ? networkFirst(request) : hashed ? cacheFirst(request) : staleWhileRevalidate(request)
    );
    return;
  }

  if (url.hostname.endsWith('.supabase.co')) {
    if (url.pathname.startsWith('/storage/v1/object/public/')) {
      // Photos are replaced in place (same URL), so revalidate instead of
      // serving the old copy first; the cache is only the offline fallback.
      event.respondWith(networkFirst(request));
      return;
    }
    // Cache route data only for anonymous visitors, so a logged-in creator's
    // drafts never end up in the cache that logged-out visitors could read.
    const isData = url.pathname.startsWith('/rest/v1/routes');
    // A visitor sends the public key as both apikey and Bearer (or, with the
    // new publishable key on some paths, no Authorization at all); a signed-in
    // user sends a session JWT instead.
    const auth = request.headers.get('Authorization');
    const anonymous = !auth || auth === 'Bearer ' + request.headers.get('apikey');
    if (isData && anonymous) event.respondWith(networkFirst(request));
  }
});
