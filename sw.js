// Keeps a complete copy of the app on the device, so it opens even when the host or the internet is down.
// build.py changes VERSION whenever a file changes; the new copy is fetched whole and used on the next visit.
const VERSION = 'someday-83333233ec95';
const FILES = ["./", "art.js", "cloud.js", "fonts/instrument-latin-400.woff2", "fonts/instrument-latin-500.woff2", "fonts/instrument-latin-600.woff2", "fonts/instrument-latin-ext-400.woff2", "fonts/instrument-latin-ext-500.woff2", "fonts/instrument-latin-ext-600.woff2", "fonts/tenor-latin-400.woff2", "fonts/tenor-latin-ext-400.woff2", "index.html", "know.js", "manifest.webmanifest", "reach-180.png", "reach-192.png", "reach-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('someday-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.url.endsWith('/firebase-config.js')) { // edited by hand, so ask the network first
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open('config').then(c => c.put(e.request, copy))); } return r; }).catch(() => caches.match(e.request).then(hit => hit || Response.error())));
    return;
  }
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.open(VERSION).then(c => c.match('./')) : Response.error())));
});
