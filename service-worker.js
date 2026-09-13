const CACHE_NAME = "lista-compras-v1";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./imgs/icon192.png",
    "./imgs/icon512.png"
];

self.addEventListener("install", function(event) {

    console.log("Service Worker instalado!");

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                return cache.addAll(ARQUIVOS);
            })
    );

});


self.addEventListener("fetch", function(event) {

    event.respondWith(
        caches.match(event.request)
            .then(function(resposta) {

                if (resposta) {
                    return resposta;
                }

                return fetch(event.request);

            })
    );

});