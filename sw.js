/* Wordwise — service worker : l'app fonctionne hors ligne (cours, quiz, cartes). */
const CACHE = 'wordwise-v4';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'config.js', 'lessons-daily.js', 'lessons-more-daily.js', 'lessons-prepa.js', 'lessons-more-prepa.js', 'lessons-extra-1.js', 'lessons-extra-2.js', 'curriculum.js', 'vocab.js',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Même origine uniquement : on sert le cache tout de suite et on le rafraîchit en arrière-plan.
   Les appels à Gemini / Firebase (autres origines) ne passent jamais par le cache. */
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
