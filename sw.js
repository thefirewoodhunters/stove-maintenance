// 薪ストーブ管理 - iOS更新・キャッシュ制御
const VERSION = 'stove-maintenance-v20261202-fix1';
self.addEventListener('install', event => { self.skipWaiting(); });
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(fetch(req, {cache:'no-store'}).then(response => {
    if (response && response.ok) { const copy=response.clone(); caches.open(VERSION).then(cache=>cache.put(req,copy)); }
    return response;
  }).catch(() => caches.match(req)));
});
