// Galery Alcsta48 — Lightweight Offline Media & Static Shell Service Worker
// CacheFirst for 720p avatar videos & poster (download once -> saved locally on device, 0 KB repeat quota!)
// NetworkFirst for HTML pages so menu & UI updates always arrive fresh.

const SHELL_CACHE = "galery-alcsta48-shell-v7";
const MEDIA_CACHE = "christy-avatar-media-sw-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      cache.addAll([
        "/assets/avatar-720p/poster-720p.jpg",
      ]).catch(() => {}),
    ),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== MEDIA_CACHE && k !== "christy-avatar-720p-v1")
          .map((k) => caches.delete(k)),
      ),
    ).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Only intercept same-origin GETs (never interfere with /pm/ sub-app's own SW or cross-origin APIs)
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/pm/")) return;

  // 1. 720p Avatar MP4 & poster: CacheFirst (download once -> stored locally on user's phone)
  if (url.pathname.startsWith("/assets/avatar-720p/")) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const fresh = await fetch(req);
        if (fresh && fresh.status === 200) {
          cache.put(req, fresh.clone()).catch(() => {});
        }
        return fresh;
      }),
    );
    return;
  }

  // 2. HTML navigation: NetworkFirst (always latest UI, offline fallback)
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req)),
    );
  }
});
