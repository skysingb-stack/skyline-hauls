var CACHE = 'skyline-hauls-v11';
var SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET') { return; }
  e.respondWith(
    fetch(e.request).catch(function(){ return caches.match(e.request); })
  );
});
