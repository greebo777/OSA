const CACHE_NAME = "osa-greebo777-cache-v3";
const CACHE_PREFIX = "osa-greebo777-";
const LEGACY_CACHES = new Set(["osa-cache-v1", "osa-cache-v2"]);
const SCOPE_URL = new URL(self.registration.scope);
const INDEX_URL = new URL("index.html", SCOPE_URL).href;
const INDEX_PATH = new URL(INDEX_URL).pathname;
const APP_SHELL = [
  INDEX_URL,
  new URL("manifest.json", SCOPE_URL).href,
  new URL("start-sound.mp3", SCOPE_URL).href,
  new URL("signal-sound.mp3", SCOPE_URL).href,
  new URL("end-sound.mp3", SCOPE_URL).href,
  new URL("icon-192.png", SCOPE_URL).href,
  new URL("icon-512.png", SCOPE_URL).href
];

self.addEventListener("install", (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        APP_SHELL.map((url) => cache.add(url).catch(() => undefined))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (evt) => {
  evt.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME &&
            (key.startsWith(CACHE_PREFIX) || LEGACY_CACHES.has(key)))
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function isAppNavigation(request) {
  const url = new URL(request.url);
  return url.origin === SCOPE_URL.origin &&
    (url.pathname === SCOPE_URL.pathname || url.pathname === INDEX_PATH);
}

self.addEventListener("fetch", (evt) => {
  const request = evt.request;
  if (request.method !== "GET") return;

  if (request.mode === "navigate") {
    // Nur die App selbst wird gecacht; andere Navigationen bleiben unverändert.
    if (!isAppNavigation(request)) return;
    evt.respondWith(
      fetch(request)
        .then((response) => {
          if (!response.ok || response.type !== "basic") return response;
          const copy = response.clone();
          return caches.open(CACHE_NAME)
            .then((cache) => cache.put(INDEX_URL, copy))
            .catch(() => {})
            .then(() => response);
        })
        .catch(() => caches.match(INDEX_URL).then((cached) =>
          cached || new Response("Offline", {
            status: 503,
            headers: { "Content-Type": "text/plain" }
          })
        ))
    );
    return;
  }

  // Online aktuell laden, offline auf den Cache zurückfallen.
  evt.respondWith(
    fetch(request)
      .then((response) => {
        if (!response.ok || response.type !== "basic") return response;
        const copy = response.clone();
        return caches.open(CACHE_NAME)
          .then((cache) => cache.put(request, copy))
          .catch(() => {})
          .then(() => response);
      })
      .catch(() => caches.match(request).then((cached) =>
        cached || new Response("", { status: 504, statusText: "Offline" })
      ))
  );
});
