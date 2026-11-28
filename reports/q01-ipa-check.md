# Q01 IPA Accuracy Check

**Verdict: FAIL (minor IPA notation corrections required)**

## Scope and method

Reviewed `data.js` only. The sample includes all 96 example transcriptions across the 48 `PHONETICS` records, plus 60 `WORDS` records sampled at four-record intervals (`w001`, `w005`, ... `w237`), for 156 entries total. Compared the transcriptions with standard broad British IPA conventions and checked UK/US distinctions against Cambridge Dictionary's pronunciation-symbol guide and relevant word entries. The dataset comment at `data.js:1` identifies British dictionary transcription as its basis; the app's US device voice does not make British IPA entries erroneous.

## Findings

- **Low — non-IPA vowel-length notation in chart symbols** (`data.js:8`, `data.js:84`, `data.js:122`, `data.js:160`, `data.js:198`). The `PHONETICS.symbol` values use ASCII colon (`:`) for vowel length, unlike IPA's length mark (`ː`) used throughout the corresponding example transcriptions. Correct respectively to `/iː/`, `/ɑː/`, `/ɔː/`, `/uː/`, and `/ɜː/`. This is a notation inconsistency rather than a pronunciation error, but these are displayed as IPA symbols and should use IPA characters.

No pronunciation errors were found in the 156 sampled word/example entries. British-only vowels such as `/ɒ/`, `/əʊ/`, `/ɪə/`, `/eə/`, and `/ʊə/` are appropriate for the stated British transcription basis; American alternatives differ for several words and should not be substituted into these UK entries.

## References

- Cambridge Dictionary, pronunciation symbols: https://dictionary.cambridge.org/help/phonetics
- Cambridge Dictionary, student (UK `/ˈstjuː.d ə nt/`, US `/ˈstuː.d ə nt/`): https://dictionary.cambridge.org/pronunciation/english/student
- Cambridge Dictionary, vegetable: https://dictionary.cambridge.org/dictionary/english/vegetable

## Other requested files

`index.html`, `style.css`, `app.js`, `sw.js`, and `manifest.webmanifest` were not changed or reviewed for IPA correctness; this check was scoped to pronunciation data in `data.js`.
