const CACHE_NAME = 'sjss-nios-v10';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './src/css/style.css',
  './src/js/app.js',
  './src/js/modules.js',
  './src/js/pdfStore.js',
  './src/js/store.js',
  './src/js/translator.js',
  './src/js/soundEngine.js',
  './src/data/curriculumData.js',
  './src/data/quizBanks.js',
  './src/data/syllabusContent.js',
  './src/data/niosData.js',
  './src/assets/school-icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) {
            return caches.delete(k);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const reqUrl = new URL(e.request.url);
  // Never intercept cross-origin CDNs (Tailwind, FontAwesome, Google Fonts) or API calls
  if (e.request.method !== 'GET' || reqUrl.origin !== self.location.origin || reqUrl.pathname.startsWith('/api/')) {
    return;
  }

  // Network-first for same-origin app assets so updates show immediately; cache fallback offline
  e.respondWith(
    fetch(e.request)
      .then((networkRes) => {
        if (networkRes && networkRes.ok) {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        }
        return networkRes;
      })
      .catch(() => caches.match(e.request).then((cached) => {
        if (cached) return cached;
        if (e.request.mode === 'navigate') return caches.match('./index.html');
      }))
  );
});

