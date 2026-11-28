# Q05 — PWA installability review

**Verdict: PASS for the static installability configuration of a single GitHub Pages project deployment, with the nonblocking findings below.** This is not a claim that an actual browser offered installation or that an installed iOS app was tested. No install-blocking manifest or subpath defect was found in the reviewed source.

Reviewed: 2026-11-29. Scope: `index.html`, `style.css`, `app.js`, `data.js`, `sw.js`, `manifest.webmanifest`, and the two referenced PNG icons. Review only; no app file was modified.

## Findings

### Q05-01 — Medium, conditional: cache storage is not isolated by deployment scope

**Evidence:** `sw.js:2` uses the fixed cache name `english-learner-v1.1`; `sw.js:10-14` deletes every other cache whose name starts with `english-learner-`. The request guard at `sw.js:20` restricts intercepted URLs, but does not restrict this cache cleanup.

**Impact:** Cache Storage is shared by origin. If another English Learner deployment/version lives under a different path on the same `*.github.io` origin, activation can delete that deployment's offline resources. Same-version copies also share a cache, coupling their lifecycle. This does not prevent initial installation of the single reviewed deployment; it is an offline reliability risk when copies coexist.

**Reproduction:** A Node VM loaded the actual worker with registration scope `https://example.github.io/english-learner/`. After seeding a separate cache named `english-learner-sibling-v9`, executing its activate handler deleted that cache. Separately, the fetch handler correctly ignored a sibling URL, demonstrating that request scoping does not fix cleanup isolation.

**Recommendation:** Include the registration scope in the cache namespace and delete only obsolete caches belonging to that exact scope. Keep a controlled migration plan for existing shared cache names.

### Q05-02 — Low: no maskable icon is supplied

**Evidence:** `manifest.webmanifest:14-16` supplies only `purpose: "any"` entries, at 192×192 and 512×512. Both PNGs decode at those exact dimensions. Visual inspection of `icon-512.png` shows rounded transparent outer corners and artwork designed as an already shaped tile.

**Impact:** Platforms using adaptive icon masks lack a dedicated maskable asset; presentation may be padded or otherwise less polished. This is not a baseline installability failure, and the existing `any` declarations are accurate.

**Recommendation:** Add a separate square, opaque maskable asset, with essential artwork within its central safe zone, and declare it with `purpose: "maskable"`. Do not simply label the current artwork maskable without checking its crop.

### Q05-03 — Low: no explicit iOS home-screen title

**Evidence:** The head at `index.html:3-17` includes `apple-mobile-web-app-capable=yes` and `apple-mobile-web-app-status-bar-style=default` at lines 8-9, but no `apple-mobile-web-app-title`. Its document title at `index.html:10` is `英语从零开始 · 每天学一点`; manifest naming is present at `manifest.webmanifest:3-4`.

**Impact:** There is no explicit Apple-specific short title, leaving the suggested home-screen name to browser/platform fallback behavior. A long fallback could be truncated. This does not block Add to Home Screen.

**Recommendation:** Set an explicit short Apple title consistent with the chosen app name, such as `学英语`, and check the suggested label on an actual iPhone.

### Q05-04 — Low: Apple touch icon reuses a transparent 192px asset

**Evidence:** `index.html:12` points `apple-touch-icon` to `./icon-192.png` without a sizes attribute. Pillow decoded that image as 192×192 RGBA and measured alpha range 0–255, including fully transparent outer corners. The 512px icon has the same alpha range.

**Impact:** A touch icon is provided, so this is not a missing-icon install blocker. Transparent, already rounded artwork makes the final platform-composited background/corners less predictable. A dedicated 180×180 opaque Apple asset would make iPhone presentation easier to control. Neither the absence of a 180px file nor the missing sizes attribute alone establishes an installation failure.

**Recommendation:** Supply an opaque square Apple touch icon, preferably with an explicit `sizes="180x180"` declaration for a 180px asset, and let iOS apply its own outer mask. Confirm the result on-device.

## Passed checks

| Area | Result and evidence |
| --- | --- |
| Manifest linkage and parsing | PASS: `index.html:13` links the relative manifest; JSON parses successfully. No HTML base element changes relative URL resolution. |
| Identity and presentation | PASS: explicit relative `id`, full and short names, description, language, direction, standalone display, and category appear in `manifest.webmanifest:2-13`. HTML language agrees at `index.html:2`. No screenshot or shortcut is necessary to resolve the basic configuration reviewed here; richer install UI was not certified. |
| Icon sizes, types and paths | PASS: `manifest.webmanifest:15-16` declares local PNGs with `any` purpose at 192×192 and 512×512. Actual files decode as PNG at the declared dimensions. Icon URLs stay under the deployment path. See the optional presentation findings above. |
| Theme and launch background | PASS: manifest theme `#b74b24` (`manifest.webmanifest:12`) matches the HTML theme meta (`index.html:6`) and CSS `--orange` (`style.css:1`). Manifest background `#faf8f3` (`manifest.webmanifest:11`) matches CSS `--paper` (`style.css:1`) used by body (`style.css:2`). The Apple status-bar value `default` is valid; it is not a custom hex color setting. |
| iOS standalone support | PASS: capable/status-bar tags and a touch icon are present (`index.html:8-12`); viewport includes `viewport-fit=cover` (`index.html:5`). Bottom navigation and toast spacing use `safe-area-inset-bottom` (`style.css:2`). This does not certify all device orientations or notch layouts. |
| Install guidance | PASS: visible iPhone Safari Share/Add to Home Screen guidance exists at `index.html:50`; the custom install button starts hidden. `app.js:408-421` reveals it on `beforeinstallprompt`, calls the saved prompt on click, and hides it after installation. iOS guidance does not depend on that event firing. |
| Secure-context handling | PASS in source: `app.js:369-376` checks service-worker availability/secure context and explains HTTPS or localhost when unavailable. Actual deployed HTTPS was not checked. |
| Worker registration and scope | PASS: registration uses `./sw.js` with scope `./` (`app.js:376`). Worker scope stays within its own directory; no root-scope header override is needed for this layout. Fetch interception excludes other origins, methods and sibling paths (`sw.js:17-25`). Cache lifecycle caveat: Q05-01. |
| Offline launch resources | PASS in mocked lifecycle execution: precache includes directory entry, start document, CSS, scripts/data, manifest and both icons (`sw.js:3-8`). All referenced files exist and are nonempty. Cached start document and query-string variant returned 200 with networking disabled; navigation fallback uses scope-relative index (`sw.js:5, 23-39`). |
| Routing | PASS for existing navigation: views use URL fragments (`app.js:205,303`), preserving the document directory and worker scope. Arbitrary server-side deep routes are not promised. The offline navigation fallback is exercised only after a fetch rejection; it is not a GitHub Pages 404 rewrite. |

## GitHub Pages subpath resolution

Assumed production shape: `https://<owner>.github.io/english-learner/`, with all reviewed files published together at that directory. The origin shown below is a test value, not a verified deployment address. URL assertions used the platform `URL` implementation.

| Setting | Source | Resolved URL |
| --- | --- | --- |
| Manifest | `index.html:13` | `https://example.github.io/english-learner/manifest.webmanifest` |
| App ID | `manifest.webmanifest:2` | `https://example.github.io/english-learner/` |
| Start URL | `manifest.webmanifest:8` | `https://example.github.io/english-learner/index.html` |
| Navigation scope | `manifest.webmanifest:9` | `https://example.github.io/english-learner/` |
| Worker script | `app.js:376` | `https://example.github.io/english-learner/sw.js` |
| Worker scope | `app.js:376` | `https://example.github.io/english-learner/` |
| Icons | `manifest.webmanifest:15-16` | `https://example.github.io/english-learner/icon-192.png` and `.../icon-512.png` |

The start URL is same-origin and inside both manifest and worker scopes. Relative stylesheet, script and icon links at `index.html:11-16` remain under the project directory. Worker precache paths and fallback are also relative. These settings do not incorrectly launch the origin root and do not hard-code the repository name, so another project-directory name works with the same file layout. Entry via a slashless `/english-learner` depends on the host redirecting to `/english-learner/`; that live redirect was not tested.

## Verification performed and limits

- `node --check app.js`, `node --check data.js`, and `node --check sw.js`: all exited successfully.
- JSON parsing, HTML head inspection, local resource existence, real PNG decoding/dimensions/alpha, and visual inspection of the 512px icon completed.
- Node assertions confirmed manifest URL resolution, containment of the start URL, and app identity under the project subpath.
- A Node VM executed the actual worker's install, activate and fetch handlers against mocked Cache Storage/network APIs. Ten offline requests returned nonempty 200 responses: directory entry, index, index with a query, stylesheet, app script, data script, manifest, both icons, and an unknown navigation path falling back to index. Sibling-path interception was rejected. Q05-01 was reproduced. These are deterministic handler checks, not an actual browser service-worker installation.
- A local HTTP smoke test was attempted, but the sandbox denied socket creation with `PermissionError: [Errno 1] Operation not permitted`. No HTTP status or MIME-type verification succeeded; file existence must not be mistaken for a live HTTP check.
- No Chromium executable, Playwright or Puppeteer was available in the checked environment. No Android install prompt, actual iOS Add to Home Screen, installed standalone launch, real browser offline relaunch, deployed manifest MIME type, or production HTTPS/redirect check was performed.
- This is a plain static app with no `package.json` or declared build command. No app build artifacts or dependencies were generated. The requested report was created directly.

Before a release-level sign-off, use the actual HTTPS GitHub Pages URL to check manifest/icon responses and worker activation, install in a supported browser, then relaunch offline. On iPhone, inspect the suggested title, rendered icon and standalone chrome. The static PASS above does not substitute for those unavailable device/deployment checks.
