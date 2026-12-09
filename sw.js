/* Funciona sem internet, mas sempre busca a versão mais nova quando há conexão. */
var CACHE = 'ficha-transporte-v9';
var FILES = ['./', 'index.html', 'style.css', 'app.js', 'pdf.js', 'fontdata.js', 'manifest.webmanifest', 'icon-v3-192.png', 'icon-v3-512.png', 'icon-v3-maskable-512.png', 'favicon-v3-64.png', 'apple-touch-icon-v3.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () { return caches.match(e.request); })
  );
});
