self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("reset-store").then(cache => {
      return cache.addAll([
        "/",
        "/index.html",
        "/register.html",
        "/services.html",
        "/style.css",
        "/logo192.png",
        "/logo512.png"
      ]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});