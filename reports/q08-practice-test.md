# Q08 — Practice Modes DOM-Simulation QA

**Verdict: PASS — 12/12 checks passed.**

## Scope and method

Read-only runtime QA of the spelling, dictation, and shadowing flows in `app.js`, driven by a lightweight Node DOM simulator built from the controls in `index.html`. The harness evaluates the shipped `data.js` and `app.js`, dispatches user-like events, captures speech utterances, and reads progress from the simulated DOM and localStorage. Run with `node reports/q08-test.js`; no third-party packages are required.

Coverage: mode-specific prompts and controls; empty and normalized/case-insensitive answers; correct and incorrect scoring; duplicate-submit protection; answer withholding in dictation; simulated word/sentence speech; shadowing reveal and explicit completion; keyboard tab navigation; and scores after a fresh app boot. This does not certify layout, an actual browser accessibility tree, mobile speech playback, offline caching, or behavior outside these flows.

## Findings

No defects were reproduced in the exercised practice flows. Severity: N/A (no findings to rate). All checks passed.

## Check results

| Result | Check |
| --- | --- |
| PASS | Spelling shows the Chinese prompt and IPA, with typing enabled |
| PASS | An empty spelling answer shows guidance and does not count |
| PASS | Spelling accepts NFKC-normalized case and counts one correct answer |
| PASS | Dictation hides the answer until submission and speaks the selected word |
| PASS | A correct dictation answer reveals the word and updates its own tally |
| PASS | A wrong spelling answer counts as an attempt but not a correct answer |
| PASS | Shadowing presents a sentence, hides typing, and offers listen/reveal/complete controls |
| PASS | Shadowing listen plays the sentence without speech-recognition scoring |
| PASS | Shadowing reveal shows English once and does not itself count practice |
| PASS | Shadowing ignores answer-form submits and records only explicit completion |
| PASS | Practice tabs support arrow-key wraparound and update selected-tab state |
| PASS | Saved spelling, dictation, and shadowing scores survive a fresh app boot |

## Source references and read-only verification

- Mode setup, prompt/control visibility, and answer withholding: [app.js](../app.js#L229), [app.js](../app.js#L262), [index.html](../index.html#L74).
- Answer normalization, validation, feedback, and score recording: [app.js](../app.js#L277), [app.js](../app.js#L95).
- Dictation/shadowing listen, shadowing reveal/completion, and keyboard tabs: [app.js](../app.js#L326), [app.js](../app.js#L328), [app.js](../app.js#L336), [app.js](../app.js#L342).
- Scoring display controls: [index.html](../index.html#L86).

SHA-256 comparison across `index.html`, `style.css`, `app.js`, `data.js`, `sw.js`, `manifest.webmanifest` after the run: PASS — no app file changed.

