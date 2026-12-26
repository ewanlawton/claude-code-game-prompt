/** Keeps the game on the phone, so that it opens in a tunnel. New builds are fetched whenever there is a signal. */
const BOX = 'victrix';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const keep = r => { if (r.ok) { const c = r.clone(); caches.open(BOX).then(b => b.put(e.request, c)); } return r; };
  if (/\/assets\//.test(u.pathname)) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(keep))); return; } /* these never change: a new build has new names */
  e.respondWith(fetch(e.request).then(keep).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./'))));
});
self.addEventListener('message', e => { if (e.data && e.data.keep) e.waitUntil(caches.open(BOX).then(async b => { const want = e.data.keep, have = await b.keys(); await Promise.all(want.map(u => fetch(u).then(r => r.ok && b.put(u, r)).catch(() => 0))); for (const r of have) if (/\/assets\//.test(r.url) && !want.includes(r.url)) await b.delete(r); })); });
