// CUHK MED Study Hub — Lightweight Offline Service Worker
const CACHE_NAME = 'cuhk-med-v32b';
const CORE_SHELL = [
  '/',
  '/manifest.webmanifest',
  '/shared/css/tokens.css',
  '/shared/css/shell.css',
  '/shared/css/study.css',
  '/shared/css/article.css',
  '/shared/css/path.css',
  '/shared/css/body3d.css',
  '/shared/js/shell.js',
  '/shared/js/settings.js',
  '/shared/js/registry.js',
  '/shared/js/format.js',
  '/shared/js/split-note.js', '/shared/js/course-map.js',
  '/shared/js/fsrs.js',
  '/shared/js/recall.js',
  '/shared/js/article.js',
  '/shared/js/reader.js',
  '/shared/js/lesson-format.js',
  '/shared/js/lesson-view.js',
  '/shared/js/body3d.js',
  '/shared/js/body-views.js',
  '/shared/js/model-kit.js',
  '/shared/js/pathways.js',
  '/shared/js/slides.js',
  '/slides/index.js',
  '/shared/css/slides.css',
  '/shared/js/pdf-export.js',
  '/medu1110/js/section-3d.js',
  '/medu1110/js/tour.js',
  '/medu1110/js/motion.js', '/medu1110/js/sims.js', '/medu1110/js/journeys.js', '/medu1110/data/routes.js', '/medu1110/js/joints.js', '/shared/js/roots.js', '/shared/js/type-drill.js', '/shared/js/terms.js', '/shared/js/match-pairs.js',
  '/medu1110/js/voice.js',
  '/medu1110/data/tours.js',
  '/shared/js/hooks.js',
  '/shared/js/path.js',
  '/shared/js/quick-check.js',
  '/shared/js/mindmap.js',
  '/shared/js/mindmaps.js',
  '/shared/js/lecture-bridges.js',
  '/shared/js/explorables.js',
  '/shared/js/explorables-more.js',
  '/shared/js/search.js',
  '/shared/js/hub.js',
  '/shared/js/icons.js',
  '/shared/js/theme.js',
  '/shared/js/learn-mode.js',
  '/shared/js/bio-bridge.js',
  '/shared/js/practice-deck.js',
  '/shared/assets/cuhk-med-favicon.svg',
  '/shared/assets/cuhk-med-logo.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(CORE_SHELL.map(path => cache.add(path))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Spoken clips play straight from the network: the browser asks for them in pieces, which cannot be cached here
  if (url.pathname.endsWith('.m4a')) return;

  // Network-first for HTML navigation so fresh deploys show up immediately
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then(m => m || caches.match('/')))
    );
    return;
  }

  // Stale-while-revalidate for JS/CSS/JSON/images (skip caching huge .glb eagerly, cache on demand)
  event.respondWith(
    caches.match(req).then(cached => {
      const fetchPromise = fetch(req)
        .then(res => {
          if (res && res.ok && !url.pathname.endsWith('.glb')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
