# iOS Safari compatibility QA

Date: 2026-11-29  
**Verdict: FAIL — iOS release readiness.** The cold-start speech path does not preserve a synchronous user-gesture call to `speechSynthesis.speak()`. Home-screen progress durability and landscape safe areas also have gaps. This is a source review with targeted Node mocks, **not an observed failure on a physical iPhone**.

## Scope and method

Reviewed `index.html`, `style.css`, `app.js`, `data.js`, `sw.js`, and `manifest.webmanifest`. No app files modified. This is a static site with no package/build configuration; validation consisted of JavaScript parsing, manifest parsing, checking all eight precache paths exist, and executing extracted speech/storage functions in Node VM mocks. These checks do not emulate WebKit's speech permission policy, installed-app storage, audio output, or viewport layout.

## Findings

### IOS-01 — HIGH — First playback can lose the required user gesture

**References:** `app.js:119–129`, `app.js:134–155`; playback handlers at `app.js:307–313`, `app.js:321`, `app.js:326`.

When `getVoices()` is empty, `getEnglishVoice()` waits for `voiceschanged` or a 1,200 ms timeout. `speak()` awaits that result before calling the native speech API. Although the initial handler is a tap, the eventual native call occurs in a later task. iOS WebKit versions/contexts that require speech to start within the user gesture can reject or fail to start this first utterance. There is no synchronous initial speech call to establish permission. The loaded-voice path only crosses a promise microtask; the demonstrable task delay concerns the empty-list path.

**Evidence:** A mock returning an English voice with `localService: false` reached native `speak()` during the original simulated tap task. A mock returning an empty list made no native speech call until the timer was fired in a later task; it then used the language-only fallback. This proves scheduling, not actual Safari rejection. If a device never exposes voices/events, subsequent taps repeat the delay.

**Reproduce on device:** Fresh-load Safari and a newly launched home-screen app, tap a word immediately, and repeat after voice enumeration settles. Verify audible output and speech error events; include a device/context whose initial voice list is empty.

**Recommendation:** Enumerate/cache voices independently of playback, listen for changes, and issue native speech synchronously from the tap using the cached English voice or the existing `en-US` fallback. Preserve the fix that accepts voices regardless of `localService`.

### IOS-02 — MEDIUM — Home-screen progress has no recovery path or explicit storage-boundary guidance

**References:** `app.js:4`, `app.js:27–57`, `app.js:95–105`, `app.js:314–317`, `index.html:50`.

All durable progress lives in two localStorage keys. Missing keys silently become empty progress; there is no export/import, backup, or migration mechanism. The UI warns about clearing website data, but does not explain that Safari and an installed home-screen app can use separate storage contexts depending on iOS version/install behavior. Progress learned in Safari must not be assumed to appear in the installed app. Removal/reinstallation, site-data deletion, or platform storage eviction can also leave the app with no recoverable progress.

This is a durability/communication gap, **not evidence that ordinary home-screen app termination clears localStorage**. Synchronous writes on each change are appropriate for iOS suspension, and caught storage exceptions allow continued learning. A persistence API, where available, would not guarantee data survival or bridge separate storage contexts.

**Reproduce on device:** Mark a word and complete an exercise in Safari; install and launch from the home screen; compare both contexts. Within the installed app, repeat after force-quit, reboot, and airplane-mode launch. Separately test removal/reinstallation and website-data deletion, recording iOS version and observed results.

**Recommendation:** Explain the possible Safari/installed-app boundary before installation and offer progress export/import. Avoid promising permanent storage or automatic transfer. Treat storage persistence as device validation, not a guaranteed property of localStorage.

### IOS-03 — MEDIUM — Landscape display cutouts are not accounted for

**References:** `index.html:5`, `style.css:2`, `style.css:4–7`.

The viewport opts into `viewport-fit=cover`. Bottom navigation and toast use `safe-area-inset-bottom`, but header, main content, navigation, and toast positioning do not account for `safe-area-inset-left` or `safe-area-inset-right`. Their fixed horizontal margins/padding can be smaller than the safe areas of a landscape iPhone with a cutout. Content and outer navigation controls can enter the unsafe region in standalone mode.

**Reproduce on device:** Launch the installed app on a notched/Dynamic Island iPhone, rotate both landscape directions, and check the header, first/last navigation items, cards, and toast against the cutout. Also check portrait status-bar spacing; top-inset behavior was not measured here.

**Recommendation:** Include horizontal safe-area insets in the outer layout and fixed controls, then verify both orientations on device. Keep the existing bottom inset support.

## Checks that pass at source/mock level

| Area | Result and evidence |
| --- | --- |
| iOS voice selection | PASS: English voices are selected without filtering `localService`; `en-US` preferred, any English voice next, language-only fallback last (`app.js:109–132`, `app.js:143–145`). The existing hotfix is preserved. |
| Voice loading timeout | PASS for bounded waiting: listener removal, timeout cleanup, and a retry of enumeration exist (`app.js:123–129`). Gesture safety still fails IOS-01. |
| Tap-driven playback | PASS for entry points: speech is requested by playback buttons; exercise creation does not auto-play (`app.js:229–260`, `app.js:299–326`). |
| Speech lifetime and cancellation | PASS: active utterance retained; generation check suppresses a pending request after cancellation; navigation/exercise changes and backgrounding cancel speech (`app.js:112–118`, `app.js:142–156`, `app.js:207`, `app.js:230`, `app.js:360`). Pending cancellation passed the mock check. |
| Speech errors | PASS for supported error paths: unsupported API, native exceptions, and non-cancellation errors show feedback (`app.js:134–156`). Returning `true` means queued, not audible playback; there is no start watchdog. |
| iOS installation affordance | PASS: Safari Share → Add to Home Screen guidance is visible without `beforeinstallprompt`; Chromium install UI is optional (`index.html:50`, `app.js:408–421`). |
| Standalone metadata and routing | PASS: Apple capability/icon metadata exists; manifest uses `standalone` with matching relative start URL/scope; navigation uses in-page hashes (`index.html:8–13`, `index.html:89`, `manifest.webmanifest:8–16`, `app.js:204–223`). |
| Offline app shell | PASS at source level: all required scripts/styles/data/icons/manifest are precached; activation claims clients; offline navigation has an index fallback (`sw.js:2–14`, `sw.js:26–39`). All eight listed paths exist. HTTPS/localhost is required and explained (`app.js:369–373`). |
| Local progress error handling | PASS: storage reads/writes and malformed JSON are caught; IDs and score values are validated (`app.js:21–57`). Throwing read/write mocks produced a warning without an uncaught exception. Writes occur at the learning action, without relying on unload events. |
| Static validation | PASS: `app.js`, `data.js`, and `sw.js` parse; manifest JSON parses and declares standalone display. |

## Remaining device checks and limits

- **Offline voice availability:** The cached shell does not contain speech audio (`sw.js:3`); output depends on installed system voices. `localService` must not be used to reject iOS voices. Voice enumeration alone cannot certify offline playback. `index.html:50` correctly instructs users to install an English offline voice, but shell “ready” status (`app.js:395–397`) certifies neither the voice package nor audible speech. Test word, sentence, dictation, and shadowing playback in airplane mode after a cold launch.
- **Standalone lifecycle:** Check interruption by lock screen, app switching, and a phone call; then verify the next explicit playback tap works. Background cancellation exists, but real WebKit resume/audio behavior was not exercised.
- **Installed-app cache/storage:** Validate a fresh home-screen launch offline after online setup; do not assume an installation shares Safari's already primed cache or progress. Check the app's ready indicator in the installed context before disconnecting.
- **Software keyboard:** Test dictation with the keyboard visible and after dismissal, including reachability of submit/next controls and fixed bottom navigation. No physical viewport/keyboard validation was available.

The FAIL verdict is based on the source-level speech scheduling risk and the concrete readiness gaps above. It does not claim every iOS version fails, nor that the Node checks establish full Safari compatibility.
