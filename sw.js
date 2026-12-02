
const CACHE_NAME = "zhanik-marketing-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./manifest.webmanifest",
    "./icon-192.png",
    "./icon-512.png"
];

// Қолданба файлдарын кэшке сақтау
self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME).then(cache => {

            return cache.addAll(FILES_TO_CACHE);

        })

    );

    self.skipWaiting();

});

// Ескі кэшті тазалау
self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys().then(keys => {

            return Promise.all(

                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))

            );

        })

    );

    self.clients.claim();

});

// Интернетсіз жұмыс істеу
self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") {
        return;
    }

    event.respondWith(

        caches.match(event.request).then(cached => {

            if (cached) {
                return cached;
            }

            return fetch(event.request).catch(() => {

                if (event.request.mode === "navigate") {

                    return caches.match("./index.html");

                }

                return new Response("", {
                    status: 503
                });

            });

        })

    );

});
