/* Jabroni Voice Changer service worker - root /sw.js, offline app shell. */
var CACHE = "jabroni-voice-v2";
var SHELL = [
  "",
  "index.html",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "apple-touch-icon.png"
];

self.addEventListener("install", function (e) {
  var scope = self.registration.scope;
  e.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(SHELL.map(function (p) {
        return cache.add(scope + p).catch(function () { /* optional shell piece */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  var sameOrigin = url.origin === self.location.origin;

  /* Page loads: network first so updates land, cache fallback offline. */
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(self.registration.scope, copy); });
        return res;
      }).catch(function () {
        return caches.match(self.registration.scope)
          .then(function (hit) { return hit || caches.match(self.registration.scope + "index.html"); });
      })
    );
    return;
  }

  /* Everything else (icons, fonts, the MP3 encoder): cache first, then network,
     and stash what we fetch so the installed app works offline. */
  e.respondWith(
    caches.match(req, { ignoreSearch: sameOrigin }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && (res.ok || res.type === "opaque")) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
