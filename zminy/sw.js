// Opens the page without internet: the newest version when online, the saved one when not
const CACHE = 'zminy-1', saved = r => caches.open(CACHE).then(c => c.match(r, { ignoreSearch: r.mode === 'navigate' }));
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'icon.png', 'manifest.webmanifest'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await saved(e.request)) || Response.error()));
});
