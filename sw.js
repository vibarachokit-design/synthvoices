const CACHE = 'desafinando-v2';
const CORE = ["./", "index.html", "manifest.json", "assets/apple-touch-icon.png", "assets/favicon.png", "assets/icon-192.png", "assets/icon-512.png", "assets/icon-maskable-512.png", "assets/logo.webp", "assets/vb-badge.webp", "assets/vb-full.webp", "assets/ic/acordes.webp", "assets/ic/afinacion.webp", "assets/ic/ajustes.webp", "assets/ic/cantar.webp", "assets/ic/cargar.webp", "assets/ic/config.webp", "assets/ic/coro.webp", "assets/ic/descargar.webp", "assets/ic/detectar.webp", "assets/ic/detener.webp", "assets/ic/efectos.webp", "assets/ic/estilo.webp", "assets/ic/exportar.webp", "assets/ic/fonetica.webp", "assets/ic/grabar.webp", "assets/ic/pausa.webp", "assets/ic/play.webp", "assets/ic/synth.webp", "assets/ic/tema.webp", "assets/ic/velocidad.webp", "assets/ic/volumen.webp"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // red primero: siempre la versión más nueva, con copia para usar sin conexión
    e.respondWith(fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
  } else {
    // fuentes y librerías externas: caché primero
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; })));
  }
});
