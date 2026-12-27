const CACHE_NAME = 'chenbao-ddz-v9.5';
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

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== VOICE_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (!event.request.url.startsWith(self.location.origin)) return;
  const isVoiceClip = event.request.url.includes('/assets/voice/');
  const targetCache = isVoiceClip ? VOICE_CACHE : CACHE_NAME;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(targetCache).then((c) => c.put(event.request, clone));
        }
        return res;
      }).catch(() => isVoiceClip ? new Response('', { status: 404 }) : caches.match('./index.html'));
    })
  );
});
