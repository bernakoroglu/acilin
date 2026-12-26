// Çevrimdışı açılış için uygulama dosyalarını saklar. Yeni sürüm yüklediğinizde SURUM'u bir artırın.
const SURUM = 'yks-v17';
const DOSYALAR = ['./', 'index.html', 'styles.css', 'app.js', 'config.js', 'vendor/supabase.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png','icons/logo.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== SURUM).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r => { const c = r.clone(); caches.open(SURUM).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request,{ignoreSearch:true}).then(r => r || caches.match('index.html'))));
});
