# Q04 Offline PWA Review

Review date: 2026-11-29  
Scope: `index.html`, `style.css`, `app.js`, `data.js`, `sw.js`, and `manifest.webmanifest`.

## Verdict: FAIL for a guarantee that every learning feature works offline

The app shell and lesson content are covered by the service-worker cache, and the reviewed files contain no external font, image, or script dependencies. Speech playback is device-provided and the code cannot ensure that the selected voice is available without a network connection. Text lessons, navigation, quizzes, and locally stored progress remain usable if speech playback fails.

This is a static review; I did not run the app in a browser with network access disabled.

## Findings

1. **PASS — Required static assets are precached. Severity: none.** `index.html:11-16` references the favicon/touch icon, manifest, stylesheet, and both scripts. `sw.js:3-8` precaches those files plus the root document and both manifest icons. The referenced icon files exist in the project. The SVG icons are inline in `index.html:19-29`, and lesson data is bundled in `data.js` rather than fetched separately.

2. **PASS — Cache-first handling and offline navigation fallback are appropriate. Severity: none.** `sw.js:17-25` limits handling to same-origin GET requests within the service-worker scope and normalizes query/hash variants. `sw.js:26-33` serves a cache hit first and only stores successful responses for listed app assets. On a navigation cache miss with the network unavailable, `sw.js:34-39` serves the cached `index.html`. Installation uses `cache.addAll` (`sw.js:7-9`), so a missing required precache asset prevents the worker from activating instead of reporting a partial install as ready.

3. **PASS — No remote static-resource dependency was found. Severity: none.** `index.html:11-16` uses relative local references; the stylesheet uses a system-font stack (`style.css:2`) and contains no remote font import or URL; icons are inline SVG or the two locally cached PNGs. The lesson content is embedded in `data.js`. The only network fetch in the reviewed app is the service worker's cache-miss fallback (`sw.js:30-33`).

4. **CONDITIONAL FAIL — Offline speech playback depends on the device voice provider. Severity: P2 (medium).** `app.js:119-132` picks an `en-US` voice or the first listed English voice without verifying offline availability. `app.js:143-156` submits speech to the browser's `speechSynthesis` service; some device voice providers require network access, and an unavailable voice raises an error handled at `app.js:150-152`. The app itself documents the need to install an offline English voice pack (`index.html:50`), but the “ready · can work offline” state only reflects service-worker activation (`app.js:395-397`), not speech availability. Consequently, pronunciation, dictation playback, and sentence shadowing audio may fail offline even after the app cache is ready.

## Verification notes

- All eight paths in `APP_FILES` exist in the project.
- Searched the reviewed files for external URLs, CSS `url()`/`@import`, and runtime network APIs. No remote app asset reference was found; `fetch()` is only used for the service-worker cache-miss fallback.
