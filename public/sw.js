const CACHE_VERSION = 'v20260527';

self.addEventListener('install', function(e) {
  console.log('[Service Worker] Install', CACHE_VERSION);
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.map(function(key) {
          console.log('[Service Worker] Deleting cache:', key);
          return caches.delete(key);
        })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function(event) {
  // ネットワークリクエストを処理するための空のリスナー
  // アプリ化の条件を満たすために必要です
});
