/* GalaMedTech — service worker (PWA).
   Caché básica para lectura sin conexión de la portada y los artículos.
   Versión inicial: estrategia cache-first para las rutas del sitio y
   network-first con fallback a caché para el resto. */

const CACHE_NAME = 'galamedtech-v1';

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/site.webmanifest',
  '/el-genoma-llego-a-la-clinica',
  '/la-misma-dosis-no-es-la-misma-para-todos',
  '/agentes-que-vigilan-el-hato',
  '/del-expediente-al-agente',
  '/del-laboratorio-al-consultorio'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch(() => {
        // Si alguna URL no se puede precachear (por ejemplo, una ruta
        // de redirección), la instalación continúa sin ella.
      })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  // Solo peticiones del mismo origen.
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      // Si hay copia en caché, se sirve de inmediato y se actualiza
      // en segundo plano; si no, se espera a la red.
      return cached || network;
    })
  );
});
