const CACHE_NAME = "osa-cache-v2";
const INDEX_URL = new URL("index.html", self.registration.scope).href;
const APP_SHELL = [
  INDEX_URL,
  new URL("manifest.json", self.registration.scope).href,
  new URL("start-sound.mp3", self.registration.scope).href,
  new URL("signal-sound.mp3", self.registration.scope).href,
  new URL("end-sound.mp3", self.registration.scope).href,
  new URL("icon-192.png", self.registration.scope).href,
  new URL("icon-512.png", self.registration.scope).href
];

self.addEventListener("install", (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (evt) => {
  evt.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && (key.startsWith("osa-") || key.startsWith("sporttimer-")))
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evt) => {
  const request = evt.request;
  if (request.method !== "GET") return;

  // HTML immer aktuell vom Netz laden; offline den letzten Stand verwenden.
  if (request.mode === "navigate") {
    evt.respondWith(
      fetch(request)
        .then((response) => {
          if (!response.ok) return response;
          const copy = response.clone();
          return caches.open(CACHE_NAME)
            .then((cache) => cache.put(INDEX_URL, copy))
            .then(() => response);
        })
        .catch(() => caches.match(INDEX_URL).then((response) => response || fetch(request)))
    );
    return;
  }

  // Statische Dateien zuerst aus dem Cache, sonst vom Netz laden.
  evt.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(request, copy))
            .catch(() => {});
        }
        return response;
      });
    })
  );
});
