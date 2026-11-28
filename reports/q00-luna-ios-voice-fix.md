# Luna hotfix note (2026-11-29): iOS no-sound bug — MUST preserve in integration

Bug: speak() produced NO sound on iPhone. Cause: getLocalEnglishVoice() filtered
voices by `voice.localService === true`. iOS WebKit reports localService=false
for every voice including built-in ones, so the filter returned null and speak()
refused with a toast.

Fix applied to app.js (already pushed live as cache english-learner-v1.1):
- getEnglishVoice(): any en voice regardless of localService, prefer en-US.
- If no voice is listed, speak anyway with lang="en-US" and no explicit voice.
- Never refuse to speak for voice-list reasons.

INTEGRATION RULE: keep this behavior. Do not reintroduce a localService filter
or a "no local voice -> no speak" branch.

# Luna hotfix 2 (2026-11-29): tap-the-word-to-speak — MUST preserve
Sophia's requirement: on the 单词 tab, tapping the big English word itself speaks
the word; tapping the English example sentence speaks the sentence. Implemented
via data-tap-speak / data-tap-type on .word-en and the example <p>, plus a
document click listener that is NOT limited to <button> elements.
INTEGRATION RULE: keep tap-to-speak on word cards (and apply the same pattern to
any new word/sentence lists you add: whole card or the English text speaks).
