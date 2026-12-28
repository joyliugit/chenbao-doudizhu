const CACHE_NAME = 'chenbao-ddz-v10.8';
const VOICE_CACHE = 'chenbao-ddz-voice-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/bgm.mp3',
  './assets/peerjs.min.js',
  './assets/lobby/bg.jpg',
  './assets/lobby/girl.png',
  './assets/lobby/landlord.png',
  './assets/lobby/avatar.jpg',
  './assets/table/courtyard-bg.jpg',
  './assets/table/opp-1.jpg',
  './assets/table/opp-2.jpg'
];
const PRECACHE_VOICES = [
  './assets/voice/m/splash_title.mp3',
  './assets/voice/f/splash_title.mp3',
  './assets/voice/m/win_slam.mp3',
  './assets/voice/f/win_slam.mp3',
  './assets/voice/m/pass_1.mp3',
  './assets/voice/f/pass_1.mp3',
  './assets/voice/m/suppress_1.mp3',
  './assets/voice/f/suppress_1.mp3',
  './assets/voice/m/bomb.mp3',
  './assets/voice/f/bomb.mp3',
  './assets/voice/m/rocket.mp3',
  './assets/voice/f/rocket.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((cache) =>
        Promise.allSettled(
          ASSETS.map((url) =>
            fetch(url, { cache: 'no-cache' })
              .then((res) => (res && res.ok ? cache.put(url, res) : null))
              .catch(() => null)
          )
        )
      ),
      caches.open(VOICE_CACHE).then((vCache) =>
        Promise.allSettled(
          PRECACHE_VOICES.map((url) =>
            vCache.match(url).then((hit) =>
              hit ? null : fetch(url).then((res) => (res && res.ok ? vCache.put(url, res) : null)).catch(() => null)
            )
          )
        )
      )
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== VOICE_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data.type === 'GET_CACHE_STATUS' && event.ports && event.ports[0]) {
    Promise.all([
      caches.open(CACHE_NAME).then((c) => c.keys()),
      caches.open(VOICE_CACHE).then((c) => c.keys())
    ]).then(([appKeys, voiceKeys]) => {
      event.ports[0].postMessage({
        cacheName: CACHE_NAME,
        appCached: appKeys.length,
        voiceCached: voiceKeys.length
      });
    }).catch(() => {});
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (!event.request.url.startsWith(self.location.origin)) return;
  const isAudioAsset = event.request.url.includes('/assets/voice/') || event.request.url.endsWith('/assets/bgm.mp3');
  if (isAudioAsset) {
    // Permanent cache-first for offline MP3 voices & BGM
    event.respondWith(
      caches.open(VOICE_CACHE).then((cache) =>
        cache.match(event.request).then((cached) => {
          if (cached) return cached;
          return fetch(event.request).then((res) => {
            if (res && res.status === 200 && res.type === 'basic') {
              cache.put(event.request, res.clone()).catch(() => {});
            }
            return res;
          }).catch(() => new Response('', { status: 404 }));
        })
      )
    );
    return;
  }
  // Stale-While-Revalidate for core app assets (instant offline boot + background refresh)
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(event.request).then((cached) => {
        const netFetch = fetch(event.request).then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            cache.put(event.request, res.clone()).catch(() => {});
          }
          return res;
        }).catch(() => null);
        if (cached) {
          event.waitUntil(netFetch);
          return cached;
        }
        return netFetch.then((res) => res || caches.match('./index.html'));
      })
    )
  );
});
