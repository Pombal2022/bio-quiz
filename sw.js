
// sw.js v28 - Bio Quiz Pro - OFFLINE PRIMEIRO
const CACHE = 'bioquiz-v28';
const FILES = [
  './',
  './index.html',
  './adm.html',
  './perguntas.js',
  './codigos.js',
  './app.js',
  './offline.js',
  './manifest.json',
  './logo.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      let clone = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, clone));
      return res;
    }).catch(() => {
      return caches.match(e.request).then(hit => hit || caches.match('./index.html'));
    })
  );
});
