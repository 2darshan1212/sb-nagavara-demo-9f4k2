/* 11:11 Reserve demo - offline shell.
   Network first, so a phone on wifi always gets the newest page, with the last
   copy kept for when the signal drops. */
var CACHE = "reserve-v1";
var SHELL = ["./", "./index.html", "./cake/", "./table/", "./today/", "./desk/", "./settings/",
  "./assets/style.css", "./assets/app.js", "./assets/config.js", "./manifest.webmanifest",
  "./assets/icon-192.png", "./assets/icon-512.png",
  "./assets/fonts/outfit-latin.woff2", "./assets/fonts/outfit-latin-ext.woff2"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(SHELL).catch(function () {});
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        return hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error());
      });
    })
  );
});

