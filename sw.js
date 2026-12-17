/* Lumora service worker — app-shell caching.
   API calls (TMDB / Firebase / AutoEmbed) are never cached; only static
   assets and TMDB poster images are cached for speed + offline PWA install. */
const CACHE = "lumora-v1";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Never cache API / config / stream traffic
  if (url.hostname === "api.themoviedb.org" || url.hostname === "autoembed.me" ||
      url.hostname.includes("firebaseio.com") || url.hostname.includes("firestore.googleapis.com") ||
      url.hostname.includes("gstatic.com") || url.hostname.includes("googleapis.com")) {
    return;
  }

  // TMDB images: cache-first (they are immutable)
  if (url.hostname === "image.tmdb.org") {
    e.respondWith(
      caches.open(CACHE).then(async (c) => {
        const hit = await c.match(req);
        if (hit) return hit;
        try {
          const res = await fetch(req);
          if (res.ok) c.put(req, res.clone());
          return res;
        } catch (err) { return hit || Response.error(); }
      })
    );
    return;
  }

  // Same-origin: network-first for the page (so updates apply), cache-first for the rest
  if (url.origin === location.origin) {
    const isPage = req.mode === "navigate" || url.pathname.endsWith("index.html") || url.pathname === "/";
    e.respondWith(
      caches.open(CACHE).then(async (c) => {
        const cached = await c.match(req, { ignoreSearch: isPage });
        if (isPage) {
          try {
            const res = await fetch(req);
            if (res.ok) c.put(req, res.clone());
            return res;
          } catch (err) { return cached || Response.error(); }
        }
        if (cached) return cached;
        try {
          const res = await fetch(req);
          if (res.ok) c.put(req, res.clone());
          return res;
        } catch (err) { return cached || Response.error(); }
      })
    );
  }
});
