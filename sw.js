// Service worker: red primero, caché como respaldo (la app funciona sin internet).
const CACHE = 'wil-fit-timer-v1';
const PRECARGA = [
  './', 'index.html', 'rutina.html', 'css/styles.css',
  'js/config.js', 'js/ejercicios.js', 'js/inicio.js', 'js/reloj.js', 'js/rutina.js', 'js/pwa.js',
  'assets/img/logo-icon.svg', 'assets/img/logo.svg', 'assets/sounds/alert.mp3',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECARGA).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && (r.type === 'basic' || r.type === 'cors')) {
        const copia = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia));
      }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
