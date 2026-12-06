// LandTrail offline support: keeps the app and the map tiles you have viewed.
const APP = 'landtrail-app-v3';
const TILES = 'landtrail-tiles-v1';
const MAX_TILES = 4000;
const SHELL = [
  './', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png',
  'firebase-config.js', 'lib/firebase.js', 'lib/capacitor.js',
  'lib/leaflet/leaflet.js', 'lib/leaflet/leaflet.css', 'lib/leaflet/images/layers.png', 'lib/leaflet/images/layers-2x.png',
  'lib/fonts/archivo-latin-wdth-normal.woff2', 'lib/fonts/archivo-latin-ext-wdth-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== APP && k !== TILES).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const isTile = u => u.hostname === 'server.arcgisonline.com' || u.hostname === 'tile.openstreetmap.org';

async function tile(req) {
  const cache = await caches.open(TILES);
  const hit = await cache.match(req.url);
  if (hit) return hit;
  try {
    // Fetch with CORS so the stored copy is small and readable (not an opaque response).
    const res = await fetch(req.url, { mode: 'cors' });
    if (res.ok) {
      await cache.put(req.url, res.clone());
      const keys = await cache.keys();
      if (keys.length > MAX_TILES) {
        for (const k of keys.slice(0, keys.length - MAX_TILES)) await cache.delete(k);
      }
    }
    return res;
  } catch (err) {
    try { return await fetch(req); } catch (e) { return new Response('', { status: 504 }); }
  }
}

// The app's own files: try the network first so updates arrive, fall back to the saved copy offline.
async function own(req) {
  const cache = await caches.open(APP);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch (e) {
    return (await cache.match(req, { ignoreSearch: true })) ||
      (req.mode === 'navigate' ? await cache.match('index.html') : null) ||
      new Response('Offline', { status: 503 });
  }
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (isTile(u)) { e.respondWith(tile(e.request)); return; }
  if (u.origin === location.origin) { e.respondWith(own(e.request)); return; }
  if (u.hostname === 'cdnjs.cloudflare.com') {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      if (res.ok) { const c = res.clone(); caches.open(APP).then(x => x.put(e.request, c)); }
      return res;
    })));
  }
});
