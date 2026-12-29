// Internet nélkül is megnyitja a játékot. Az index.html-t mindig a hálózatról próbálja először,
// így az új változat magától megérkezik. Ha betűt vagy ikont cserélsz, írd át a verziót.
const TAR = 'belvaros-1';
const FAJLOK = ['./', 'index.html', 'manifest.webmanifest', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png',
  'baloo-2-latin-700.woff2', 'baloo-2-latin-800.woff2', 'baloo-2-latin-ext-700.woff2', 'baloo-2-latin-ext-800.woff2',
  'nunito-latin.woff2', 'nunito-latin-ext.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(TAR).then(c => c.addAll(FAJLOK)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('belvaros-') && n !== TAR).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

const halozat = async keres => {
  const c = await caches.open(TAR);
  const mentett = await c.match('index.html');
  const friss = fetch(keres, { cache: 'no-cache' }).then(v => {
    if (v.ok) c.put('index.html', v.clone());
    return v;
  });
  if (!mentett) return friss;
  const var3 = new Promise(r => setTimeout(() => r(mentett), 3000));
  return Promise.race([friss.then(v => v.ok ? v : mentett).catch(() => mentett), var3]);
};

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.respondWith(halozat(e.request));
  else e.respondWith(caches.match(e.request).then(v => v || fetch(e.request)));
});
