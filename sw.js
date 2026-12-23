// Sube VERSION en cada cambio de la app, aquí y en index.html (tienen que coincidir): si difieren, la app ofrece «Actualizar».
const VERSION = 'mindmap-v14';
// Caché aparte para el editor de diagramas: es grande y solo cambia cuando se actualiza draw.io.
const DRAWIO = 'mindmap-drawio-33.0.7';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icono-fuente.svg', 'icono-192.png', 'icono-512.png', 'icono-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

// En GitHub Pages todas las apps del usuario comparten origen: solo se borran las cachés propias.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mindmap-') && k !== VERSION && k !== DRAWIO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Red primero (preguntando siempre al servidor, sin la caché de 10 minutos de GitHub Pages) y caché si no hay conexión.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.url.startsWith(new URL('drawio/', self.registration.scope).href)) { // caché primero
    e.respondWith(caches.open(DRAWIO).then(async c => {
      const r = await c.match(req, { ignoreSearch: true }); if (r) return r;
      const n = await fetch(req); if (n.ok) e.waitUntil(c.put(req.url.split('?')[0], n.clone()).catch(() => { })); return n;
    }));
    return;
  }
  e.respondWith(
    fetch(req.url, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put(req, copy))); }
      return res;
    }).catch(async () => {
      const c = await caches.open(VERSION);
      return (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' && (await c.match('index.html'))) || Response.error();
    })
  );
});

self.addEventListener('message', e => {
  if (e.data === 'version' && e.ports[0]) e.ports[0].postMessage(VERSION);
});
