// Offline: a page without network shows /offline. Only the build's static files are cached — never pages
// (a signed-in screen would open for the next person on the phone, or after the account is deleted) and never /api.
const CACHE = "phone-app-v2";
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.add("/offline")).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const r = e.request;
  const u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api") || u.pathname.startsWith("/_next/data")) return;
  e.respondWith(fetch(r).then((res) => { if (res.ok && u.pathname.startsWith("/_next/static")) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); } return res; }).catch(() => (r.mode === "navigate" ? caches.match("/offline") : caches.match(r)).then((hit) => hit || Response.error())));
});
