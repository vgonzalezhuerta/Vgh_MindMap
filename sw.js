// Sube VERSION en cada cambio de la app, aquí y en index.html (tienen que coincidir): si difieren, la app ofrece «Actualizar».
const VERSION = 'mindmap-v24';
// Caché aparte para el editor de diagramas: es grande y solo cambia cuando se actualiza draw.io.
const DRAWIO = 'mindmap-drawio-33.0.7';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icono-fuente.svg', 'icono-192.png', 'icono-512.png', 'icono-maskable-512.png'];

// La app solo cambia de versión cuando el usuario pulsa «Actualizar». No basta con no llamar a skipWaiting(): el navegador
// activa solo el service worker que espera en cuanto se cierra la app. Por eso se apunta aquí la versión elegida y se sirve
// siempre la caché de esa, aunque ya haya otra más nueva descargada.
const MARCA = 'mindmap-elegida';
async function lee() { const r = await (await caches.open(MARCA)).match('elegida'); return r ? r.text() : null; }
async function elige(v) { await (await caches.open(MARCA)).put('elegida', new Response(v)); }
// Lo que otra app comparte con esta espera aquí, dentro del dispositivo, hasta que la app lo guarda como nota o se descarta.
const COMPARTIDO = 'mindmap-compartido';
async function elegida() { const v = await lee(); return v && await caches.has(v) ? v : VERSION; }

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    await (await caches.open(VERSION)).addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
    if (!await lee()) await elige(VERSION); // primera instalación
  })());
});

// Solo borra sus propias cachés: en GitHub Pages el origen se comparte con otras apps.
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const v = await elegida(), deja = [MARCA, COMPARTIDO, VERSION, v];
    await Promise.all((await caches.keys()).filter(k => k.startsWith('mindmap-') && !deja.includes(k) && k !== DRAWIO).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Compartir llega como un envío (POST) a «compartir». Se atiende siempre aquí y nunca se pasa a la red, tampoco si falla.
async function recibe(req) {
  const va = h => Response.redirect(new URL('./' + h, self.registration.scope).href, 303);
  try {
    const d = await req.formData(), t = k => String(d.get(k) || '').trim(), l = [];
    for (const f of d.getAll('archivos')) if (typeof f !== 'string') l.push(/\.(md|markdown|txt)$/i.test(f.name) || /^text\//.test(f.type) ? { archivo: f.name, texto: await f.text() } : { archivo: f.name, malo: true });
    if (!l.length) { const x = t('texto'), u = t('url'), texto = [x, x.includes(u) ? '' : u].filter(Boolean).join('\n\n'); if (texto || t('titulo')) l.push({ titulo: t('titulo'), texto }); }
    const c = await caches.open(COMPARTIDO), ya = Date.now();
    for (let i = 0; i < l.length; i++) await c.put(`compartido/${ya}-${String(i).padStart(4, '0')}`, new Response(JSON.stringify(l[i])));
    return va(l.length ? '' : '#compartir=vacio');
  } catch (x) { return va('#compartir=error'); }
}

// Caché primero, y solo la de la versión elegida: lo publicado después no entra por aquí. La red queda para lo que falte.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method === 'POST' && req.url.split(/[?#]/)[0] === new URL('compartir', self.registration.scope).href) return e.respondWith(recibe(req));
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.url.startsWith(new URL('drawio/', self.registration.scope).href)) {
    e.respondWith(caches.open(DRAWIO).then(async c => {
      const r = await c.match(req, { ignoreSearch: true }); if (r) return r;
      const n = await fetch(req); if (n.ok) e.waitUntil(c.put(req.url.split('?')[0], n.clone()).catch(() => { })); return n;
    }));
    return;
  }
  e.respondWith((async () => {
    const v = await elegida(), c = await caches.open(v), r = await c.match(req, { ignoreSearch: true });
    if (r) return r;
    try {
      const n = await fetch(req);
      if (n.ok && v === VERSION) await c.put(req, n.clone());
      return n;
    } catch (x) { return (req.mode === 'navigate' && await c.match('index.html')) || Response.error(); }
  })());
});

self.addEventListener('message', e => {
  const di = x => { if (e.ports[0]) e.ports[0].postMessage(x); };
  if (e.data === 'estado') e.waitUntil(elegida().then(v => di({ activa: v, lista: VERSION })));
  if (e.data === 'actualiza') e.waitUntil(elige(VERSION).then(() => self.skipWaiting()).then(() => di(true)));
});
