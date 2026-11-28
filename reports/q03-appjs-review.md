# `app.js` code review

**Verdict: FAIL** — two edge-case bugs remain: concurrent tabs can overwrite progress, and speech API setup errors bypass the visible failure handling.

## Findings

### [P2] Concurrent tabs can lose saved progress — `app.js:96-105`, `app.js:314-318`

Both score recording and learned-word toggling use a read-modify-write sequence against `localStorage`. Each individual storage call is synchronous, but the full sequence is not atomic across tabs. If two tabs read the same stored value before either writes, the later write can erase the earlier update. For example, marking different words learned in two tabs can leave only one mark persisted; concurrent practice submissions can similarly lose an attempt. Re-reading before the update (the comment at line 96) narrows stale reads but does not prevent this interleaving.

**Recommendation:** coordinate writes across tabs or store mergeable updates; otherwise, make the single-tab persistence limitation explicit.

### [P3] Speech setup failures bypass the fallback toast — `app.js:114-142`, `app.js:149-156`

The `try`/`catch` only surrounds `speechSynthesis.speak()`. `stopSpeech()` calls `cancel()` before that block, and `getEnglishVoice()` calls `getVoices()` and event-listener methods outside it. If an available but incomplete browser implementation throws from one of those calls, `speak()` rejects; the click handlers do not await or catch that promise, so speech silently fails apart from an unhandled rejection instead of showing the app's failure message.

**Recommendation:** include cancellation and voice discovery in the guarded path, and return `false` with the existing toast when setup fails.

## Checks that passed

- `node --check app.js` passes.
- All literal `$("…")` element references in `app.js` resolve to IDs in `index.html`.
- The bundled data has 48 phonetics, 240 words, and 60 sentences with no duplicate IDs, so the current fixed exercise banks are non-empty.
- Static review found no practice-mode state transition error: submission is guarded against duplicate scoring, dictation reveals the word only after submission, and shadowing records separately.
- Speech voice selection correctly avoids filtering on `localService`, prefers an English US voice when available, and still attempts speech with `lang="en-US"` when no voice is listed.

These were static checks; browser interaction and multi-tab timing were not exercised.
