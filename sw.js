self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // 네트워크 요청을 그대로 통과시킴 (최신 데이터 유지)
  event.respondWith(fetch(event.request));
});