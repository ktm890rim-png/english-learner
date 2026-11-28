# Q06 — UX review: older, absolute-beginner Chinese-speaking learner

**Verdict: FAIL** — the current app has useful foundations, but essential mobile guidance is too small and the initial practice flow assumes knowledge that a first-time learner does not yet have.

Review date: 2026-11-29 (workspace date). Scope: `index.html`, `style.css`, `app.js`, `data.js`, `sw.js`, and `manifest.webmanifest`. This is a read-only review of the application; only this report was written.

## Method and limits

- Inspected all six scoped files for typography, target sizes, color combinations, navigation, Chinese instructions, speech feedback, and offline onboarding. `style.css` is compacted into nine physical lines; references therefore include selector names to identify exact rules.
- Ran `node --check` on `app.js`, `data.js`, and `sw.js`: all passed. Evaluated the local lesson data: 48 phonetics, 240 words, 60 sentences, 11 word themes; no missing Chinese word meanings, word-example translations, or sentence translations.
- Exercised the initial spelling flow with the app's actual functions in a minimal DOM/storage stub. Confirmed that a question is selected from all 240 words, playback is hidden in spelling mode, the answer starts hidden, and submitting an empty answer leaves it hidden. This verifies program state, not rendered usability.
- Calculated contrast from CSS hexadecimal colors using linearized sRGB relative luminance. Ratios below describe authored colors, not measurements of screenshots. The inactive navigation result assumes its almost-opaque surface is rendered over the paper background; compositing can change the exact value slightly.
- Review targets: essential instructions and navigation should be comfortably readable at roughly 18 px or larger for this audience; important controls should preferably be at least 48 × 48 CSS px, with 44 × 44 used as the minimum review target; small text should reach 4.5:1 contrast and essential control boundaries should be readily distinguishable (3:1 review target). These are explicit review criteria, not a claim of a complete accessibility conformance audit.
- Browser validation was attempted. Starting a local HTTP server failed with `listen EPERM`; the Chromium debugging-pipe attempt ended with `ECONNRESET`. No rendered screenshots, measured element rectangles, device speech, touch interaction, screen-reader session, 200% zoom, or real offline installation was verified. Layout and target-size conclusions below are source-based. No build configuration/package manifest exists in the reviewed app root; this is a static PWA, so there was no application build step to run.

## Category verdicts

| Category | Verdict | Basis |
| --- | --- | --- |
| Font sizes | **FAIL** | Essential mobile labels and setup guidance are reduced to 11–13 px; several task instructions remain 14–16 px. |
| Tap targets | **PASS — source inspection only** | Most controls have 48–49 px minimum height; learned toggle is explicitly 48 × 48 px; navigation has 58 px minimum height. Chips override to 45 px and word audio actions to 46 px, above the minimum review target but below the preferred size. Rendered width/overlap remain unverified. |
| Contrast | **FAIL** | Search-placeholder and footer text fall below the small-text review target; form boundaries are very faint. Primary reading text and primary buttons have good contrast. |
| Navigation clarity / beginner journey | **FAIL** | Persistent destinations are clear, but the first-step advice conflicts with the main CTA, and practice neither follows the learner's selected theme nor limits itself to learned words. |
| Chinese labeling | **PASS with qualifications** | Main destinations, actions, feedback, meanings, and translations are in Chinese. Technical offline-recovery language and inconsistent first-step instructions need improvement. |

## Findings

### UX-01 — HIGH — Important mobile text is deliberately made smaller

**References:** `style.css:2` (`.connection`, `.nav-item`, `.offline-note .small`, `.learn-text`, `.practice-help`); `style.css:5` (`@media(max-width:760px)`); `style.css:6` (`@media(max-width:540px)`); `style.css:7` (`@media(max-width:359px)`); `index.html:49-50,89`.

**Evidence:** On screens at most 760 px wide, connection status becomes **11 px**, bottom navigation **12 px**, the first-visit guide **13 px**, and installation/storage instructions **12 px**. The learned-state caption remains **13 px**. At most 540 px, practice-summary labels are **11 px**. At most 359 px, module descriptions shrink to **11 px**. The 18 px body default does not protect these explicit overrides.

**Impact / reproduction:** Open on a narrow phone and read the first-use path, offline setup, and bottom navigation. An older reader must decipher the smallest text precisely where they need help choosing an action. This is a source-confirmed size issue; clipping and actual readability were not visually tested.

**Recommendation:** Keep essential Chinese navigation and instructions at least around 18 px, use 20 px where practical, and allow labels to wrap. Reserve smaller type for genuinely optional decoration. Validate the five views at 320/375 px and at 200% text enlargement before acceptance.

### UX-02 — HIGH — Practice starts with the entire course, including words never learned

**References:** `app.js:59-69,225-233,262-270,425-431`; `data.js:918-3080` (240-word bank); `index.html:74` (initially selected spelling tab).

**Evidence:** `newExercise()` chooses `randomItem(WORDS, ...)` for spelling and dictation. It does not use `learned`, the current word theme, or a beginner subset. Initial mode is `spelling`; the initial exercise is created at startup. The only selection constraint is avoiding an immediate repeat.

**Impact / reproduction:** With fresh storage, go directly from 首页 to 练习. A learner who knows no English can be asked to spell any of 240 words. Learning five words first does not restrict the exercise to those words. There is no small lesson boundary or indication that the question may be new material.

**Recommendation:** Offer a clear Chinese starting choice such as “练习刚学的单词” and a small starter set when no words have been learned. Introduce listening or recognition before unsupported spelling. Make “全部单词随机练习” an explicit later choice.

### UX-03 — MEDIUM — A stuck learner must guess before seeing the answer, then cannot retry the same question

**References:** `app.js:242-255,272-296,327`; `index.html:79-83`.

**Evidence:** Spelling hides the listening button and answer. The reveal button is reserved for sentence shadowing. Empty submission only says “先输入一个单词，再检查吧。”; it does not reveal help. A nonempty submission reveals the answer, records an attempt, and disables the input and check button. “下一个词” generates a new question; no same-question retry exists.

**Impact / reproduction:** In spelling, encounter a word you do not know. There is no “不会，先看答案” path. After a mistake, the text encourages another reading, but the learner cannot correct and resubmit that same item. Skipping exists, but it does not teach the missing word.

**Recommendation:** Add an unscored “不会，先学这个词” action with Chinese meaning, English, and playback. Offer “再试一次” after feedback, with clear rules for counting attempts.

### UX-04 — MEDIUM — Some small text misses the review contrast target

**References:** `style.css:1-2` (`input::placeholder`, `.page-foot`, base palette); `index.html:51,62`.

| Text / role | Foreground | Background | Calculated ratio | Result |
| --- | --- | --- | --- | --- |
| Main body text | `#302d28` | `#faf8f3` | 12.92:1 | PASS |
| Muted text on paper | `#726b60` | `#faf8f3` | 4.96:1 | PASS |
| Primary-button text | `#ffffff` | `#b74b24` | 5.19:1 | PASS |
| Inactive navigation, opaque-surface approximation | `#7a7368` | `#fffefa` | 4.65:1 | PASS, limited margin |
| Search placeholder, 16–17 px | `#80796e` | `#fffefa` | **4.27:1** | FAIL |
| Footer encouragement, 13 px | `#8a8275` | `#faf8f3` | **3.58:1** | FAIL |

**Impact / reproduction:** The search example (“输入英语或中文，如 apple / 苹果”) is helpful to a novice, but lighter than the small-text target. The footer is optional and lower impact, yet its small size compounds the contrast issue. The primary palette itself is not broadly failing.

**Recommendation:** Darken these specific text colors and enlarge instructional text. Preserve the successful dark body text and orange primary-button combination.

### UX-05 — MEDIUM — Search and answer fields have weak visual boundaries

**References:** `style.css:1-2` (`--paper`, `--surface`, `input,select`, `.secondary`); `index.html:62,80`.

**Evidence:** Input/select borders are `#d9d0c2`, only **1.51:1** against their `#fffefa` fill and **1.44:1** against page paper. Secondary-button borders are `#ddd4c7`, **1.45:1** against their fill. Labels are present and readable, but the almost-white field surface differs very little from its surroundings.

**Impact / reproduction:** Locate where to tap to search or enter an answer before focusing the control. A low-vision novice may see the label and example without recognizing the input boundary. Focus styling helps after selection, not before it. Secondary-button text still identifies actions, so the border ratio alone is not treated as a blanket button accessibility failure.

**Recommendation:** Strengthen editable-field borders to an easily visible contrast, keep persistent labels, and verify unfocused, focused, and disabled states visually.

### UX-06 — MEDIUM — “Ready offline” does not establish that offline pronunciation works

**References:** `index.html:50`; `app.js:119-156,362-405`; `sw.js:3,7-15`; `style.css:5` (`.connection`, `.offline-note .small`).

**Evidence:** Offline readiness is based on an active service worker. Cached files contain the application and lessons, not a bundled voice. Voice selection accepts available English voices without establishing offline availability; if none is listed, it tries the system default with `lang="en-US"`. The home page says “发音用手机自带语音，离线可用。” and separately instructs the learner to install an English offline voice pack. Actual voice errors produce a toast rather than a persistent setup state.

**Impact / reproduction:** A user may read “已就绪 · 可离线” as applying to the whole learning experience, disconnect, and discover that listening fails. This is a capability-disclosure gap, not a demonstrated failure on every device. The setup instruction exists, but becomes 12 px on mobile and gives no guided test or device-specific route.

**Recommendation:** Distinguish “课程已可离线” from speech readiness. Provide a prominent Chinese “先测试英语发音” step and an explicit instruction to test again after disconnecting. Keep voice-setup help reachable from lesson and practice views. Do not assume a voice's metadata alone reliably proves offline support.

### UX-07 — MEDIUM — Audio actions offer no visible playing state or stop control

**References:** `app.js:112-156,176,188,201,307-313,326`; `index.html:79`.

**Evidence:** Speech is queued at rate `0.85`, but playback state never updates a visible label, spinner, or pressed state. There is no exposed pause/stop action. A subsequent `speak()` cancels existing speech; voice enumeration can wait up to 1,200 ms. Error messages appear in a toast that disappears after 6.5 seconds (`app.js:15-19`).

**Impact / reproduction:** Tap a sentence while the device is loading its voices or speaking. A novice cannot tell whether the tap registered, and repeated taps cancel and restart speech. A reader who misses the temporary error has no persistent explanation. Device latency and audio behavior remain untested.

**Recommendation:** Show Chinese states such as “正在准备发音…” and “正在朗读，点此停止”, restoring the original action after completion. Keep actionable setup errors visible until dismissed or resolved. Consider a clearly labeled slower replay option.

### UX-08 — MEDIUM — The first-step instructions and primary action send the learner in different directions

**References:** `index.html:39,44-49,61`; `app.js:204-222`.

**Evidence:** The first-use guide says “先听音标 → 选 5 个单词 → 读一句日常用语 → 做一次练习”, but the most prominent home CTA is “开始学单词”. Four numbered module cards present another choice. Neither route provides an actual five-word session, a step indicator, or a next-step action continuing that sequence. Changing views scrolls to the top and focuses the heading, which helps orientation, but does not restore the previous reading position on return.

**Impact / reproduction:** On the first visit, follow the large start button and then look for the promised five-word sequence and transition to a sentence. These are instructions the user must organize themselves. Returning through navigation also requires finding a previous place in a long list.

**Recommendation:** Align the main CTA and first-use guidance around one explicit starting step, then provide a bounded sequence with Chinese “下一步” actions. Preserve the five persistent destinations for independent browsing; consider retaining each view's reading position.

### UX-09 — LOW — Recovery messages expose technical terms without a beginner-level next action

**References:** `app.js:21-24,134-156,369-373`; `index.html:37,50,54,61,68,73,91`.

**Evidence:** Main tasks are labeled in Chinese, but exceptional states use “HTTPS / 本机服务”, “localhost”, “网站存储”, “无痕模式”, and “JavaScript”. English uppercase section eyebrows are decorative and redundant with Chinese headings, so they do not independently block navigation.

**Impact / reproduction:** Open via a local HTML file or encounter storage/speech restrictions. A complete beginner may understand that something is wrong without knowing what to do next. The local-file case is conditional and should not be confused with a failure of a normally hosted PWA.

**Recommendation:** Lead with a plain Chinese action (“请从原来的网页链接打开”, “请在普通浏览模式打开”, “先测试手机的英语朗读”), with technical explanation secondary. Keep decorative English subordinate to readable Chinese instructions.

## Strengths to retain

- Persistent navigation uses icons plus Chinese text: 首页 / 音标 / 单词 / 句子 / 练习. The active destination has `aria-current`, a colored background, and increased weight (`index.html:89`; `app.js:204-222`; `style.css:2`).
- Semantic headings, visible form labels, a skip link, focused destination headings, and practice-tab keyboard handling are present (`index.html:30,35-36,62,74-81`; `app.js:217-221,342-352`). These are source-level strengths, not a screen-reader test result.
- English words are large (30 px on phones at most 540 px wide), word meanings are 18 px, sentence translations become 17 px, and small-screen phonetic symbols reach 38 px. Cards and Chinese meanings reduce reliance on symbols alone (`style.css:2,6`; `app.js:176,188,201`).
- Learned toggle is 48 × 48 px with `aria-pressed` and a Chinese accessible label explaining reversal; word audio actions have explicit Chinese text (`app.js:188`; `style.css:2`). Chips are 45 px high, audio actions have a 46 px minimum, ordinary controls generally start at 48 px, and navigation has a 58 px minimum. Raising the 45/46 px exceptions to 48 px would improve comfort; no sub-44 px target is established by these declared rules.
- Search accepts Chinese or English; both word meanings and example translations are included. All 240 word entries and 60 sentences have the checked Chinese fields (`index.html:62`; `app.js:180-188`; `data.js:918-3443`).
- Feedback is encouraging and textual, not solely red/green. Case-insensitive and normalized answer handling reduces input mistakes (`app.js:277-296`).
- Browser zoom is not explicitly disabled; reduced-motion preferences are handled (`index.html:5`; `style.css:8`). Actual zoom/reflow remains unverified.
- Install metadata is localized, service-worker failures have Chinese recovery messages, and the app explains device-local progress and data deletion (`manifest.webmanifest:3-10`; `sw.js:39`; `index.html:50`; `app.js:402-405`).

## Acceptance priorities

1. Resolve UX-01 and UX-02 before calling the app ready for an older absolute beginner.
2. Give stuck learners a direct learning/help path (UX-03), fix the identified contrast and field-boundary issues (UX-04/05), and make audio/setup state understandable (UX-06/07).
3. Align the first-use path and simplify recovery wording (UX-08/09).
4. Perform a browser/device acceptance pass: all five views at 320 and 375 CSS px, 200% text enlargement, actual control bounding boxes, touch use with an older novice, and online-to-offline listening on iPhone Safari and Android Chrome. Check fixed-navigation overlap, long Chinese labels, focus order, spoken status messages, and return-position behavior. These checks are pending and are not reported as passed.

**Final verdict: FAIL for the specified audience.** The source confirms readability and beginner-flow barriers. This does not mean the whole application is nonfunctional; it means the requested user group should not be signed off without the changes and device validation above.
