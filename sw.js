var CACHE = 'skyline-hauls-v18';
var SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){ return c.addAll(SHELL); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        if (k !== CACHE) { return caches.delete(k); }
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('message', function(e){
  if (e.data === 'SKIP_WAITING') { self.skipWaiting(); }
});

self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET') { return; }
  var sameOrigin = false;
  try { sameOrigin = (new URL(e.request.url)).origin === self.location.origin; } catch (err) {}
  // Network-first for everything; cache is only an offline fallback for the app shell.
  e.respondWith(
    fetch(e.request).then(function(res){
      if (sameOrigin && res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
      }
      return res;
    }).catch(function(){ return caches.match(e.request); })
  );
});
