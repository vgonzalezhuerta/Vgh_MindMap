// Sube VERSION en cada cambio de la app, aquí y en index.html (tienen que coincidir): si difieren, la app ofrece «Actualizar».
const VERSION = 'mindmap-v22';
// Caché aparte para el editor de diagramas: es grande y solo cambia cuando se actualiza draw.io.
const DRAWIO = 'mindmap-drawio-33.0.7';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icono-fuente.svg', 'icono-192.png', 'icono-512.png', 'icono-maskable-512.png'];

// La app solo cambia de versión cuando el usuario pulsa «Actualizar». No basta con no llamar a skipWaiting(): el navegador
// activa solo el service worker que espera en cuanto se cierra la app. Por eso se apunta aquí la versión elegida y se sirve
// siempre la caché de esa, aunque ya haya otra más nueva descargada.
const MARCA = 'mindmap-elegida';
async function lee() { const r = await (await caches.open(MARCA)).match('elegida'); return r ? r.text() : null; }
async function elige(v) { await (await caches.open(MARCA)).put('elegida', new Response(v)); }
async function elegida() { const v = await lee(); return v && await caches.has(v) ? v : VERSION; }

// Lo que otra app comparte con MindMap (manifest: share_target) llega aquí como un POST que no sale del dispositivo: se deja en esta
// caché y la app lo enseña para aceptarlo o descartarlo.
const ENTRADA = 'mindmap-entrada';
async function recibe(req) {
  const c = await caches.open(ENTRADA), t = Date.now(); let i = 0;
  const mete = x => { const id = `${t}-${i}`; return c.put(new URL('entrada/' + id, self.registration.scope), new Response(JSON.stringify({ id, cuando: t + i++ / 1000, ...x }))); };
  try {
    const d = await req.formData(), fs = d.getAll('archivos').filter(f => typeof f !== 'string' && f.size);
    for (const f of fs) {
      let txt = null; if (f.size <= 5e6) try { txt = new TextDecoder('utf-8', { fatal: true }).decode(await f.arrayBuffer()); } catch (e) { }
      await mete(txt === null || txt.includes('\0') ? { error: `«${f.name}» no es una nota de texto: no se ha recibido.` } : { txt, archivo: f.name });
    }
    const txt = d.get('texto') || d.get('enlace') || ''; if (!fs.length) await mete(txt.trim() ? { txt, archivo: '' } : { error: 'No ha llegado ningún texto. En Claude, copia la respuesta y usa + → «Traer de Claude».' });
  } catch (e) { await mete({ error: 'No se pudo recibir lo compartido: ' + e.message }); }
  return Response.redirect(new URL('./#recibido', self.registration.scope).href, 303);
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    await (await caches.open(VERSION)).addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
    if (!await lee()) await elige(VERSION); // primera instalación
  })());
});

// Solo borra sus propias cachés: en GitHub Pages el origen se comparte con otras apps.
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const v = await elegida(), deja = [MARCA, ENTRADA, VERSION, v];
    await Promise.all((await caches.keys()).filter(k => k.startsWith('mindmap-') && !deja.includes(k) && k !== DRAWIO).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Caché primero, y solo la de la versión elegida: lo publicado después no entra por aquí. La red queda para lo que falte.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method === 'POST' && req.url === new URL('recibe', self.registration.scope).href) return e.respondWith(recibe(req));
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
