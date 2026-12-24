/* Little Baghdad - offline shell.
   Network first, so a phone on wifi always gets the newest page, with the
   last copy kept for when the signal drops. */
var CACHE = "lb-v2";
var SHELL = ["./", "./index.html", "./menu.html", "./platter.html", "./group.html", "./kitchen.html", "./settings.html",
  "./style.css", "./app.js", "./config.js", "./home.js", "./menu.js", "./platter.js", "./platter3d.js", "./group.js", "./kitchen.js",
  "./manifest.webmanifest", "./icon-192.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL).catch(function () {}); }).then(function () { return self.skipWaiting(); }));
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
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error()); });
    })
  );
});
