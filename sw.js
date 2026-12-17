var CACHE = "controle-de-experiencia-v29";
var FILES = ["./", "index.html","mk-face-auth.js", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon-180.png", "tutorial-experiencia.mp4"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) { if (e.request.method !== "GET") return; e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request); })); });
