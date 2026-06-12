// Bump this version on each deploy you want to force-refresh.
// Changing the string makes the browser see a "new" SW, re-run install,
// and the activate handler below purges every older cache.
const CACHE = 'meallog-v2'

// Paths are relative to the SW's own location, so this works whether the app
// is served from the domain root or a GitHub Pages subpath (/repo-name/).
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
]

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      // Don't let one missing asset (e.g. an icon) fail the whole install.
      .then(c => Promise.allSettled(PRECACHE.map(url => c.add(url))))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return

  const url = e.request.url

  // 1. App HTML / navigations → NETWORK-FIRST.
  //    This is what lets your edits show up when iterating: we always try the
  //    live network copy and only fall back to cache when offline.
  if (e.request.mode === 'navigate' || e.request.destination === 'document') {
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const clone = res.clone()
          caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {})
          return res
        })
        .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
    )
    return
  }

  // 2. CDN deps (Preact, htm, Tailwind) → NETWORK-FIRST with cache fallback,
  //    so the app still loads offline once they've been fetched at least once.
  if (url.includes('esm.sh') || url.includes('cdn.tailwindcss.com')) {
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const clone = res.clone()
          caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {})
          return res
        })
        .catch(() => caches.match(e.request))
    )
    return
  }

  // 3. Everything else same-origin (icons, manifest) → CACHE-FIRST for speed.
  if (url.startsWith(self.location.origin)) {
    e.respondWith(
      caches.match(e.request).then(cached =>
        cached || fetch(e.request).then(res => {
          const clone = res.clone()
          caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {})
          return res
        })
      )
    )
  }
})
