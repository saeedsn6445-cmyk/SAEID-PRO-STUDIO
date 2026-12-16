const CACHE = 'saeid-pro-studio-v10-m40';
const CORE = [
  './', './index.html', './studio-v11.css', './manifest.webmanifest', './icon.svg',
  './audio-engine-v10.js', './sample-editing-engine-v10-23.js',
  './src/audio/multilane-harmony-engine-v10-14.js',
  './src/audio/studio-harmony-adapter-v10-14.js',
  './src/audio/studio-harmony-ui-v10-14.js',
  './src/audio/recording-library-v10-15.js',
  './src/audio/recording-library-ui-v10-15.js',
  './src/audio/loop-launcher-ui-v10-18.js',
  './src/audio/drum-sample-bank-ui-v10-20.js',
  './src/audio/instrument-lab-v10-25.js',
  './src/audio/live-console-v10-27.js',
  './src/audio/performance-deck-v10-29.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match('./index.html')))
  );
});
