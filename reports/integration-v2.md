# Content integration v2

Implemented in the existing static PWA with Chinese labels, the existing card/paper/orange visual style, local data scripts, and the original localStorage keys.

## Integrated content

| Destination | Result |
| --- | --- |
| 单词 | 684 entries across 23 themes: 240 original + all 340 extra word records + 86 number-lesson words + 18 foundation words. Existing and extra IDs remain available to the learned-word map. |
| 句子 | 605 entries across 22 groups: 60 original + all 440 extra sentences + 80 phrases + 25 editable introduction templates. Phrase scenes and template slot guidance are displayed. Filled introductions have a speech button. |
| 语法 | 29 lessons: all 18 supplied GRAMMAR lessons, all 8 number lessons, and 3 beginner bridge lessons. Chinese explanations, bilingual speakable examples, number vocabulary, and supplied practice questions are rendered. Checking supports case, punctuation, common contractions, Chinese annotations in answer data, alternative answers, and both gaps and completed sentences. |
| 对话 | All 20 DIALOGUES plus both model dialogues, 22 scenes total. Scene selector, speaker labels, bilingual lines, replacement notes, and individual line playback. |
| 音标 | Original 48-card chart plus all 30 minimal pairs, with separate word/example playback, IPA, translations, and comparison guidance. |
| 练习 | Existing spelling, dictation, shadowing, scoring, keyboard tabs, and saved scores retained. Added learned/starter/theme/full-library scope, supported shadowing, unscored answer help and same-item retry. Templates are excluded from random shadowing. |

All 26 `content/*.js` files are loaded once, after `data.js` and before `content-loader.js` and `app.js`. All 35 app asset paths are precached under the exact cache name `english-learner-v2`.

## QA findings addressed in touched files

- Q00: Preserved iOS voice selection without filtering `localService`, language-only speech fallback, and direct word/example tap playback. Added the same speech entry points for new content.
- Q01: Corrected all five ASCII IPA vowel-length marks to `ː`.
- Q02: Corrected the hen possession translation, sibling wording with age clarification, and both homework translations.
- Q03: Added Web Locks around read/modify/write operations on the unchanged v1 progress keys. Browsers without Web Locks receive single-window guidance. Speech setup exceptions are contained and reported. Added text backup/restore with validation and merge behavior.
- Q04/Q06: Distinguished cached lessons from device-dependent voice availability; added persistent speech status, test/stop controls, offline voice guidance, and an explicit airplane-mode retest instruction. No remote app resources or dependencies were introduced.
- Q05: Kept the requested exact v2 cache name and restricted legacy-cache removal to known older names whose stored URLs all belong to this deployment scope. Sibling or mixed-scope caches are retained. Added a short Apple home-screen title. Optional new icon assets were outside this integration.
- Q06: Increased essential mobile navigation, guidance, labels and controls; corrected the flagged placeholder/footer contrast and editable-field borders; added answer help/retry and aligned the primary entry with the sound introduction.
- Q07: Native speech is invoked synchronously from the playback handler, including when `getVoices()` is empty. Kept the iOS voice hotfix, added storage-context guidance and backup/restore, and accounted for horizontal safe-area insets.
- Q09: Added letters/sounds, pronoun/be/article/frame and weekday/date foundations; placed a small foundation word set first; simplified the cited difficult headword examples and marked examples as optional listening extensions. Practice now defaults to learned words or five starter items. Communication repair is an early group, simpler shopping requests come first, and comparative/try-on/allergy/date material has support notes or optional labels.
- Integration-specific: Offline readiness waits for the worker currently installing to activate, rather than accepting an older active worker as proof that v2 has finished caching.

## Verification

- `node --check`: passed for all 34 JavaScript files, including every created/modified file and every supplied content file.
- `node tests/integration-test.js`: 16 checks passed (14 synchronous content/UI checks, plus installation-readiness and concurrent-progress checks).
- `node tests/practice-test.js`: all 12 original Q08 practice assertions passed against the integrated script list. The original QA report/harness were preserved; the adapted test writes its generated report to `/tmp/english-learner-q08-practice-test.md`.
- `node tests/offline-test.js`: mocked install/cache/fetch/activate checks passed for all 35 precached asset paths, query variants, offline navigation fallback, request scoping, safe cache cleanup, and explicit missing-asset responses.
- Data audit: all word/sentence IDs are unique; all required text fields are present; all extra records retain map entries; every content file is loaded and precached.
- HTML structural audit: IDs are unique, labels/ARIA control references resolve, all seven navigation destinations exist, and scripts are local.
- `git diff --check`: passed.

These are Node/DOM-simulation/static checks, not a physical-device certification. Browser rendering could not run because the supplied Chromium requires an unavailable Hatch domain policy; local HTTP sockets are also denied in this environment. iPhone/Android layout, installed-app lifecycle, and audible offline speech still require device testing. Speech depends on the device's installed voice package; the app does not bundle recordings or promise that an unprepared device can speak offline.

## Files changed or added by this integration

Modified:
- `index.html`
- `app.js`
- `data.js`
- `style.css`
- `sw.js`

Added:
- `content-loader.js`
- `content/foundations.js`
- `tests/integration-test.js`
- `tests/practice-test.js`
- `tests/offline-test.js`
- `reports/integration-v2.md`

The supplied content scripts, original QA reports/harness, and `fleet/` files were not rewritten.
