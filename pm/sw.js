const SHELL_CACHE = "pmgo-shell-v6";
const SHELL_ASSETS = ["./", "index.html", "style.css?v=2.5", "app.js?v=2.5", "pm-go-logo.png", "icon-192.png", "favicon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL_CACHE).then((c) => c.addAll(SHELL_ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith("pmgo-shell-") && k !== SHELL_CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.pathname.includes("/pm/thumb/") || url.pathname.includes("/pm/member-avatar/")) {
    e.respondWith(
      caches.open("pmgo-media-cache-v2").then(async (cache) => {
        const hit = await cache.match(e.request);
        if (hit) return hit;
        const resp = await fetch(e.request);
        if (resp.ok) cache.put(e.request, resp.clone());
        return resp;
      })
    );
    return;
  }
  if (url.origin === self.location.origin && url.pathname.startsWith("/pm/")) {
    e.respondWith(
      fetch(e.request).catch(() => caches.match(e.request))
    );
  }
});
