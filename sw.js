// Pokeland Helper — service worker
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");

// Monetag service worker integration — keep this alongside OneSignal and PWA caching.
self.options = {
  "domain": "5gvci.com",
  "zoneId": 12420412
};
self.lary = "";
importScripts("https://5gvci.com/act/files/service-worker.min.js?r=sw");
// Bump CACHE_NAME whenever index.html changes to force an update.
const CACHE_NAME = "pokeland-helper-v43";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./app.js?v=game-hub-1204-share",
  "./style.css?v=game-hub-1129",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Network-first for navigation (so users always get the latest app shell when online),
// falling back to cache when offline.
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  if (new URL(request.url).pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    // wiki.html loads inside an iframe: cache it under its own key so it never replaces the app shell
    const key = new URL(request.url).pathname.endsWith("/wiki.html") ? request : "./index.html";
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(key, copy));
          return response;
        })
        .catch(() => caches.match(key))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => cached);
    })
  );
});
