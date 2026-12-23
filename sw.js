// Keeps the app itself on the phone so it opens with no signal.
// The page always comes from the network first when there is signal, so new builds arrive as usual.
// Map data and map pictures are not handled here.
var CACHE = "landmap-shell-1";
var PAGE = "./index.html";
var LIBS = [
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css",
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    var jobs = [c.add(new Request(PAGE, { cache: "reload" })).catch(function () {})];
    LIBS.forEach(function (u) { jobs.push(c.add(new Request(u, { mode: "cors" })).catch(function () {})); });
    return Promise.all(jobs);
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("landmap-shell-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function cachedPage() {
  return caches.match(PAGE).then(function (r) { return r || caches.match("./"); });
}

// Network first. If the network is slow (5 seconds) or down, use the saved page.
function pageFromNetwork(req) {
  return new Promise(function (resolve) {
    var done = false;
    var timer = setTimeout(function () {
      cachedPage().then(function (r) { if (r && !done) { done = true; resolve(r); } });
    }, 5000);
    fetch(req).then(function (r) {
      clearTimeout(timer);
      if (r && r.ok) { var cp = r.clone(); caches.open(CACHE).then(function (c) { return c.put(PAGE, cp); }).catch(function () {}); }
      if (!done) { done = true; resolve(r); }
    }, function () {
      clearTimeout(timer);
      if (done) return;
      cachedPage().then(function (r) { done = true; resolve(r || Response.error()); });
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin === self.location.origin) {
    var p = url.pathname;
    if (req.mode === "navigate" || p.slice(-1) === "/" || p.slice(-11) === "/index.html") e.respondWith(pageFromNetwork(req));
    return;
  }
  if (LIBS.indexOf(req.url) >= 0) e.respondWith(caches.match(req).then(function (r) { return r || fetch(req); }));
});
