"use strict";
const CACHE_NAME = "english-learner-v1.2";
const APP_FILES = ["./", "./index.html", "./style.css", "./app.js", "./data.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
const APP_URLS = new Set(APP_FILES.map((file) => new URL(file, self.registration.scope).href));
const INDEX_URL = new URL("./index.html", self.registration.scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith("english-learner-") && name !== CACHE_NAME).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  // Restrict the cache to this app's assets, including query-string reloads.
  const canonical = new URL(url.href);
  canonical.search = "";
  canonical.hash = "";
  if (!APP_URLS.has(canonical.href) && request.mode !== "navigate") return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(canonical.href);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && APP_URLS.has(canonical.href)) await cache.put(canonical.href, response.clone());
      return response;
    } catch {
      if (request.mode === "navigate") {
        const home = await cache.match(INDEX_URL);
        if (home) return home;
      }
      return new Response("离线资源暂未缓存，请联网后重试。", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
  })());
});
