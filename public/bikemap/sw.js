// Sidan hämtas alltid färsk från nätet. Utan nät används senaste kopian, så att appen ändå startar.
const CACHE = 'bikemap-1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.add('/bikemap/')).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('bikemap-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const page = e.request.mode === 'navigate';
  const library = u.host === 'cdn.jsdelivr.net' || u.host.startsWith('fonts.g');
  if (!page && !library) return;
  const key = page ? '/bikemap/' : e.request;
  const fresh = () => fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return r; });
  e.respondWith(page ? fresh().catch(() => caches.match(key).then(r => r || Response.error())) : caches.match(key).then(r => r || fresh()));
});
