// Øk VERSION når filene endres, så telefoner henter ny versjon.
const VERSION = 'gresk-v7';
const SHELL = ['./', 'index.html', 'data-ord.js', 'data-fraser.js', 'data-grammatikk.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'fonts/noto-serif-greek-wght-normal.woff2', 'fonts/noto-serif-latin-wght-normal.woff2'];

// 'reload' hopper over nettleserens egen buffer, som kan holde på gamle filer en stund.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

// Sletter bare appens egne gamle buffere: domenet deles med andre apper (f.eks. study-quiz).
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('gresk-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Svar fra bufferen med en gang, og oppdater bufferen i bakgrunnen. Bare for appens egne filer.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
