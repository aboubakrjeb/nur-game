/* Nūr service worker: lets the game open and play offline once it has been opened online.
   - The page itself (index.html) is fetched from the network first, so players always get the latest version
     when they are online, and the saved copy when they are offline.
   - Scripts, fonts and icons are served from the saved copy and refreshed in the background.
     index.html loads them with ?v=N, so a new release always fetches the new files.
   - Supabase (accounts, saves, feedback) is never cached.
   Change SW_VERSION only when this file's logic changes; game releases do not need it. */
const SW_VERSION = 'nur-sw-1';
const SHELL = SW_VERSION + '-shell';
const RUNTIME = SW_VERSION + '-runtime';
const CORE = ['./', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'icon-maskable-192.png', 'icon-maskable-512.png', 'fonts/baloo-bhaijaan-2-arabic.woff2'];
const CDN = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

// Same-origin files that index.html links to (scripts with ?v=N, fonts, icons).
const assetsOf = html => {
  const out = new Set();
  for (const m of html.matchAll(/\b(?:src|href)=["']([^"'#]+)["']/g)) {
    const u = new URL(m[1], self.registration.scope);
    if (u.origin === location.origin && /\.(js|css|woff2|png|svg|webmanifest)$/.test(u.pathname)) out.add(u.href);
  }
  return [...out];
};

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const shell = await caches.open(SHELL);
    await shell.addAll(CORE);
    const page = await shell.match('./');
    if (page) {
      const runtime = await caches.open(RUNTIME);
      await Promise.all(assetsOf(await page.text()).map(u => runtime.add(u).catch(() => {})));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== SHELL && k !== RUNTIME) await caches.delete(k);
    await self.clients.claim();
  })());
});

// Keep one copy per file: drop older ?v= versions of the same path.
const putLatest = async (cache, req, res) => {
  const u = new URL(req.url);
  if (u.origin === location.origin && u.search) {
    for (const old of await cache.keys()) {
      const o = new URL(old.url);
      if (o.pathname === u.pathname && o.search !== u.search) await cache.delete(old);
    }
  }
  await cache.put(req, res);
};

const pageFirst = async req => {
  const shell = await caches.open(SHELL);
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 5000);
    const res = await fetch(req, { signal: ctl.signal });
    clearTimeout(t);
    if (res.ok) {
      shell.put('./', res.clone());
      // Save the files this version of the page needs, so it also works offline next time.
      res.clone().text().then(async html => {
        const runtime = await caches.open(RUNTIME);
        for (const u of assetsOf(html)) if (!(await runtime.match(u))) {
          try { const r = await fetch(u); if (r.ok) await putLatest(runtime, new Request(u), r); } catch (e) {}
        }
      });
    }
    return res;
  } catch (e) {
    return (await shell.match('./')) || (await shell.match(req)) || Response.error();
  }
};

const savedFirst = async (e, req) => {
  const runtime = await caches.open(RUNTIME);
  const hit = (await runtime.match(req)) || (await caches.match(req));
  const net = fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') putLatest(runtime, req, res.clone());
    return res;
  }).catch(() => hit || Response.error());
  if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
  return net;
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (req.mode === 'navigate' && u.origin === location.origin) return e.respondWith(pageFirst(req));
  if (u.origin === location.origin) {
    if (u.pathname.endsWith('/sw.js')) return;
    return e.respondWith(savedFirst(e, req));
  }
  if (CDN.includes(u.hostname)) return e.respondWith(savedFirst(e, req));
  // Everything else (Supabase and any other service) goes straight to the network.
});
