/* Service worker: يشغّل البرنامج أوفلاين (v15) */
const CACHE = 'mahalati-v15';
const ASSETS = ['./', './index.html', './style.css', './app.bundle.js', './manifest.webmanifest', './icon.svg'];

/* نسخة نظيفة: ما نسمحش بتخزين رد محوَّل (redirect) لأنه بيكسر التنقّل بـ ERR_FAILED */
async function clean(res) {
  if (!res || !res.ok || res.redirected || res.type === 'opaqueredirect') return null;
  const body = await res.clone().blob();
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const a of ASSETS) {
      try {
        const r = await fetch(a, { cache: 'reload', redirect: 'follow' });
        const s = await clean(r);
        if (s) await c.put(a, s);
      } catch (err) {}
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* التنقّل: الشبكة الأول، والكاش لو مفيش نت */
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const r = await fetch(req, { redirect: 'follow' });
        const s = await clean(r);
        if (s) { const c = await caches.open(CACHE); await c.put('./index.html', s.clone()); return s; }
        return r;
      } catch (err) {
        const hit = await caches.match('./index.html', { ignoreSearch: true });
        if (hit) return hit;
        return new Response('<h1>أوفلاين</h1>', { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
    })());
    return;
  }

  /* باقي الملفات: الكاش الأول + تحديث في الخلفية */
  e.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) {
      fetch(req).then(async (res) => { const s = await clean(res); if (s) { const c = await caches.open(CACHE); c.put(req, s); } }).catch(() => {});
      return hit;
    }
    try {
      const res = await fetch(req);
      const s = await clean(res);
      if (s) { const c = await caches.open(CACHE); c.put(req, s); }
      return res;
    } catch (err) {
      const fb = await caches.match('./index.html', { ignoreSearch: true });
      if (fb) return fb;
      return new Response('', { status: 504 });
    }
  })());
});
