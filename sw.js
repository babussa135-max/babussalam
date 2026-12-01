/* অফলাইন + দ্রুত লোডের সার্ভিস ওয়ার্কার
   index.html বদলালে VER বাড়ানো লাগে না (নিজে থেকেই আপডেট হয়)।
   শুধু এই sw.js বা ফাইল তালিকা (SHELL) বদলালে VER বাড়ান। */
const VER = 'bs-v5'; // নতুন রুটিনের জন্য ক্যাশ নতুন করা হলো
const SHELL = [
  './', 'index.html', 'config.js', 'manifest.webmanifest',
  'logo.jpg', 'splash.jpg', 'director.jpg', 'favicon.ico', 'favicon.png',
  'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VER).then(c =>
      // একটি ফাইল না থাকলেও বাকিগুলো ক্যাশ হবে
      Promise.all(SHELL.map(u => c.add(u).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return; // ডাটাবেজ (POST) সরাসরি নেটওয়ার্কে যাবে

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return;

  // পেজ খোলা: ক্যাশ থেকে সাথে সাথে; পেছনে নতুন কপি এনে বদলালে পেজকে জানানো হয়; অফলাইনে ক্যাশ
  if (req.mode === 'navigate') {
    e.respondWith(
      caches.open(VER).then(async c => {
        const hit = await c.match('index.html');
        const net = fetch('index.html', { cache: 'no-cache' }).then(async r => {
          if (r && r.ok) {
            const fresh = await r.clone().text();
            const old = hit ? await hit.clone().text() : null;
            await c.put('index.html', r.clone());
            if (old !== null && old !== fresh) {
              const cs = await self.clients.matchAll();
              cs.forEach(x => x.postMessage({ type: 'upd' }));
            }
          }
          return r;
        }).catch(() => hit);
        if (hit) { e.waitUntil(net); return hit; }
        return net;
      })
    );
    return;
  }

  // বাকি সব (ছবি, ফন্ট, config.js...): ক্যাশ আগে, পেছনে আপডেট
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(r => {
        if (r && (r.ok || r.type === 'opaque')) {
          const copy = r.clone();
          caches.open(VER).then(c => c.put(req, copy));
        }
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
