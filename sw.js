// 네트워크 우선(HTTP 캐시 우회 재검증) + 오프라인 시 캐시 폴백 서비스 워커
const CACHE_NAME = 'us-etf-pulse-v44';

self.addEventListener('install', () => {
  // 구버전 HTTP 캐시가 그대로 박제되지 않도록 즉시 활성화
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  if (url.pathname.includes('/api/')) {
    event.respondWith(fetch(event.request));
    return;
  }

  // GitHub Pages 10분 HTTP 캐시를 우회해 항상 최신 CSS/JS/HTML을 재검증
  const fetchPromise = url.origin === self.location.origin
    ? fetch(event.request.url, { cache: 'no-cache', credentials: 'same-origin' })
    : fetch(event.request);

  event.respondWith(
    fetchPromise
      .then((response) => {
        if (response && response.ok && url.origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
