# Meal Logger

A mobile-first PWA for logging meals and tracking daily macros against day-type
targets (rest / gym / short ride / long ride). Built for body-recomposition.

No build step — it's a single `index.html` using Preact + htm + Tailwind from a
CDN, with `localStorage` for persistence.

## Use it on your iPhone

1. Open the GitHub Pages URL in **Safari**.
2. Tap **Share → Add to Home Screen**.
3. Launch from the home-screen icon — it runs full-screen, offline-capable.

## Iterate loop (PC ⇄ iPhone)

```
edit index.html  →  git commit  →  git push  →  Pages redeploys (~1 min)
                                              →  refresh on iPhone
```

The service worker is **network-first for the HTML**, so a refresh always pulls
your latest changes (no stale-cache surprises). Bump `CACHE` in `sw.js` if you
ever need to force a hard refresh of cached assets.

## Run locally

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1 -Port 3000
# then open http://localhost:3000
```

## Files

| File            | Purpose                                              |
| --------------- | ---------------------------------------------------- |
| `index.html`    | The entire app (UI, data, logic)                     |
| `manifest.json` | PWA manifest (installable, standalone)               |
| `sw.js`         | Service worker (offline cache, network-first HTML)   |
| `serve.ps1`     | Local static dev server                              |
| `src/`          | Vite/React source (for a future Node-based build)    |
