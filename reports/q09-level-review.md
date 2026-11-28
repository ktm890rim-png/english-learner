# Q09 — Beginner difficulty and ordering review

**Verdict: FAIL** — The app advertises the right broad route (phonetics → words → sentences), but its content is a themed reference collection rather than a reliably scaffolded course for a zero beginner. Missing foundations, difficult early examples, and unrestricted random practice break the progression. Most everyday headwords and many sentence chunks are suitable for A1; the failure is not that all content is too advanced.

**Review date:** 2026-11-29 (UTC).
**Scope:** Static, read-only QA of `index.html`, `style.css`, `app.js`, `data.js`, `sw.js`, and `manifest.webmanifest`, focused on content difficulty, prerequisite order, and grouping. All 48 phonetic cards (96 example occurrences), 240 word cards and examples, and 60 sentence cards were inspected. No app file was edited. Browser rendering, voice quality, and installation were not tested in this review.
**Level rubric:** Editorial judgment for an independent Chinese-speaking learner starting from zero. “A1 with support” includes useful memorized everyday phrases; it does not imply that the learner can independently generate the grammar. “Extension” means unsuitable as an unexplained core target at this stage, not a certified CEFR classification. No authoritative word-by-word CEFR inventory is asserted here. Severity: High = breaks the core progression; Medium = substantial localized difficulty/grouping issue; Low = clarity or discoverability issue.

## Observed order

- **Phonetics:** 12 monophthongs → 8 diphthongs → 28 consonant/combination cards (`data.js:3-916`). Grouping by sound type is coherent as a reference chart, but it is not a graded blending sequence.
- **Words:** 数字 (22) → 颜色 (12) → 家庭 (20) → 身体 (22) → 食物 (34) → 动物 (24) → 日常用品 (26) → 常用动作 (30) → 学校 (20) → 时间与天气 (20) → 方位 (10), in `data.js:918-3079`.
- **Sentences:** 问候 (9) → 自我介绍 (8) → 购物 (9) → 吃饭 (9) → 问路 (9) → 时间日期 (8) → 感谢道歉 (8), in `data.js:3081-3442`.
- `app.js:172-202` renders these array/group orders without a difficulty sort. The numbered home modules and first-use guide state the intended route (`index.html:44-49`).

## Findings

### Q09-01 — High: Essential language foundations arrive late or have no dedicated teaching item

**Evidence:** The first word is `zero`, followed by the number block (`data.js:920-1116`). `be` and `have` first appear as headwords at w161/w162 (`data.js:2360-2375`), after 160 other words. `be` is taught with “I want to be a teacher,” not a starter explanation of **I am / you are / it is**. Across the full WORDS array (`data.js:918-3079`), there are no standalone entries for I, you, my, am, is, are, yes, no, please, good, or name. Some occur incidentally in examples or phonetic cards; that does not provide a reusable explanation. `letter` appears only at w209 (`data.js:2792-2798`); there is no alphabet/letter-name or basic sound-to-spelling lesson in the curriculum.

**Impact:** A learner starting without English literacy or sentence foundations cannot infer the core machinery of the examples from the taught words. Numerically ordered numbers do not establish a general language learning order.

**Recommendation:** Add an introductory bridge for letters versus sounds, basic pronouns, am/is/are, articles, and a few reusable frames. Introduce `I have…`, `This is…`, and `I like…` alongside the first concrete nouns. An alphabet recap can be optional for learners already familiar with Latin letters; do not require mastery of the full phonetic chart first.

### Q09-02 — High: Early word examples substantially outrun their headwords and prerequisites

**Evidence:**

| Item | Reference | Difficulty jump |
|---|---|---|
| w001 zero | `data.js:920-926` | “The score is zero.” introduces an abstract sports/test sense plus an unexplained article/copula frame on the first card. |
| w002 one | `data.js:929-935` | “I have one apple.” uses `have` taught at w162 and `apple` at w082 (`data.js:1649-1655`). |
| w007 six | `data.js:974-980` | “There are six eggs.” introduces existential **there are** and plural nouns before these patterns are explained. |
| w013 twelve | `data.js:1028-1034` | “There are twelve months in a year.” adds months/year, plurals and a prepositional phrase during the opening number block; month/year headwords arrive at w213/w214 (`data.js:2828-2843`). |
| w062 tooth | `data.js:1469-1475` | “I have a loose tooth.” adds an unsupported adjective/sense that is harder than naming a body part. |
| w075 heart / w076 body | `data.js:1586-1601` | “My heart beats fast.” and “Exercise is good for your body.” add less concrete vocabulary and richer grammar than neighboring naming examples. |

`app.js:188` displays every example directly on its word card, with no simpler versus extension distinction.

**Impact:** Reading a supposedly simple word card can require more knowledge than the learner has acquired. These are mainly sequencing/support problems; ordinary plurals or “there are” are not inherently above A1.

**Recommendation:** Start with short recycled frames and familiar nouns; introduce one new pattern at a time. Keep richer examples as clearly marked optional listening material. For `tooth`, for example, a possessive/naming frame is a simpler first exposure than `loose tooth`.

### Q09-03 — High: Practice discards the learning order entirely

**Evidence:** `app.js:225-233` selects randomly from **all WORDS** for spelling/dictation and **all SENTENCES** for shadowing; it only avoids immediately repeating the preceding item. Selection does not consult `learned`, the chosen topic, or a beginner stage. `app.js:250-255` asks learners to spell from Chinese/IPA or follow a sentence with English initially hidden. `app.js:421-430` initializes filters, renders the lists and calls `newExercise()` at startup.

**Impact:** The first exercise can be `shoulder`, `vegetable`, `seventeen`, or s34 “I am allergic to peanuts,” regardless of whether the learner studied any of them. The first-use advice to choose five words then practise (`index.html:49`) is not supported by the exercise pool.

**Recommendation:** Offer a small starter pool or practice from recently studied/selected words, with a clear fallback for an empty learned set. Keep full-library random practice as an explicit option. For first encounters with sentences, show the English during supported listen-and-repeat before introducing hidden-text recall.

### Q09-04 — Medium: The phonetic chart needs a starter route and extension labels

**Evidence:** p01 already gives `sheep` before the /ʃ/ card p33 (`data.js:5-20`, `data.js:613-629`); all 20 vowel cards precede consonants. p20 teaches /ʊə/ through `tour` and `pure` (`data.js:366-381`), and p34 includes `vision` (`data.js:632-647`). The last four cards are /tr/, /dr/, /ts/, /dz/ combinations (`data.js:841-915`). `index.html:55-57` explains length marks and acknowledges combinations and the British-notation/American-voice difference, but does not supply a small first lesson or blending practice.

**Impact:** The chart is usable for lookup/listening, but a novice cannot follow it as a cumulative decoding course. `pure` and `vision` are poor unmarked vocabulary-learning targets for a first A1 pass; their presence as sound exemplars alone does not make the chart wrong.

**Recommendation:** Identify a short starter set of common vowels and consonants with familiar example words, then combine them into short words. Label less beginner-friendly exemplars and clusters as later/reference material. Preserve the existing explanation that four entries are combinations; their grouping is already disclosed.

### Q09-05 — Medium: Shopping jumps to extension grammar before simpler requests

**Evidence:** s20/s21 “Do you have a smaller/bigger one?” (`data.js:3197-3206`) require do-support, comparatives, and substitute `one`; neither small/big nor their comparatives is a headword in WORDS. s22 “Can I try it on?” (`data.js:3209-3212`) adds a separable phrasal verb. All precede the simpler s26 “I need a bag, please” (`data.js:3233-3236`).

**Impact:** These are useful travel phrases, but the comparative questions are extension candidates for an unsupported A1 core. Learners need either chunk-based support or a later lesson. `would like`, `Can I…?`, and `May I…?` are not automatically failures: they can be reasonable A1 formulaic requests.

**Recommendation:** Put “I need…”, “How much…?” and a supported request frame first; establish big/small before bigger/smaller. Mark comparative substitution and `try … on` as extensions or give a short explanation and examples.

### Q09-06 — Medium: Allergy language is unmarked specialist extension content

**Evidence:** s34 “I am allergic to peanuts.” sits among ordinary food requests and comments (`data.js:3275-3290`). Neither `allergic` nor `peanut(s)` has a dedicated WORDS card (`data.js:918-3079`), and there is no health/emergency grouping.

**Impact:** The fixed **allergic to** collocation and specific allergen introduce a large lexical jump. This is useful safety language, but too specialized for an unexplained general zero-beginner core target. It is topically related to eating, so its current placement is not intrinsically incorrect.

**Recommendation:** Retain as an optional health/safety phrase with explicit word meanings and a replaceable allergen slot, or introduce those prerequisites before making it core practice.

### Q09-07 — Medium: Communication-repair sentences are grouped as thanks/apologies and delayed

**Evidence:** s58 “I do not understand” and s59 “Could you say that again, please?” are in 感谢道歉 (`data.js:3425-3434`), almost at the end. s17 “Please speak slowly” is instead in 自我介绍 (`data.js:3179-3182`). Basic “Excuse me” appears as its own card at s57 (`data.js:3419-3422`) after it has already been used in the bathroom question s36 (`data.js:3293-3296`).

**Impact:** The most useful tools for controlling a beginner conversation are scattered and difficult to find by topic. `Could you say…?` can be learned as a supported repair chunk; its modal is not alone a reason to exclude it from A1.

**Recommendation:** Introduce a compact “politeness and learning help” set early: please, thank you, sorry, excuse me, I do not understand, please speak slowly, and please repeat. Keep self-introduction focused on identity/origin and retain cross-references if useful.

### Q09-08 — Medium: Date sentences have no supporting weekday, month-name or ordinal set

**Evidence:** s48 “Today is Monday,” s50 “It is June first,” and s51 “When is your birthday?” (`data.js:3365-3386`). WORDS teaches generic day/week/month/year (`data.js:2810-2843`) and cardinal numbers zero–twenty/hundred (`data.js:920-1116`), but contains no weekday names, named months, ordinals, or birthday headword.

**Impact:** These particular sentence chunks can be memorized, but the learner cannot transfer them to their own birthday or another date using the preceding curriculum. This is missing A1 support, not evidence that calendar language itself is above A1.

**Recommendation:** Add a short named-days/months/ordinal bridge before dates; distinguish “What day…?” from “What is the date…?”. Alternatively identify the existing cards as fixed examples and postpone productive date practice.

### Q09-09 — Low: A few word categories hide important distinctions

**Evidence:** `friend`, `boy`, `girl` are placed in 家庭 (`data.js:1379-1403`), although they describe relationships/people beyond relatives. `be` is under 常用动作 (`data.js:2360-2366`), though it expresses identity/state here. `right` gives both “右边” and “正确的” under 方位 (`data.js:2999-3005`); `letter` gives “字母；信” in 学校 while its example only teaches alphabet-letter (`data.js:2792-2798`).

**Impact:** Minor semantic overload and imprecise navigation. Most topic assignments are otherwise sensible; food/drinks together and household/clothing together are acceptable broad beginner groups.

**Recommendation:** Use “family and people” / “common verbs” labels where appropriate; teach the direction sense of right and alphabet sense of letter first, marking extra senses as later. These are editorial suggestions, not app edits made by this review.

### Q09-10 — Low: The primary start button bypasses the advertised first step

**Evidence:** `index.html:39` sends “开始学单词” directly to words, while `index.html:44-49` labels phonetics as module 01 and explicitly recommends starting there.

**Impact:** A first-time learner following the most prominent action skips the advertised sound introduction. Open navigation is useful and does not require forced locks, but the recommended route is inconsistent.

**Recommendation:** Make the primary first-visit action match the guided route, or explicitly offer “start with sounds” and “already know the sounds” entry choices.

## What passes

- The intended three-stage route is visibly stated, and array order is preserved in study views.
- Most headwords are concrete everyday beginner vocabulary; food, family, familiar objects, common verbs and simple location terms are appropriate topics.
- Greetings and basic self-introduction start the sentence collection appropriately (`data.js:3083-3164`). Examples such as “Hello,” “My name is…,” “I am a student,” “I am hungry,” “Turn left,” and “Turn right” are reasonable beginner chunks.
- Chinese meanings, example translations, pronunciation tips and repeatable playback provide useful support (`app.js:172-202,307-313`).
- The four consonant combinations and accent convention are expressly identified (`index.html:57`); this review does not incorrectly flag them as undisclosed phoneme misclassification.

## Suggested content sequence for a follow-up change

1. Short letters/sounds orientation and a few common sound contrasts; retain the full phonetic chart for reference.
2. Tiny reusable frames plus concrete objects: I/you, am/is/are, this, my, a/an; `This is…`, `I have…`, `I like…`. Start numbers with a small usable set rather than requiring the entire number block.
3. Greetings, identity, politeness and communication repair; pair each with familiar words.
4. Everyday actions, family/people, food, objects, basic adjectives and locations; recycle previously introduced patterns in examples.
5. Supported everyday requests, time/calendar prerequisites, then shopping and directions. Label comparative substitution, less familiar phonetic exemplars and specialist health phrases as extensions.
6. Practice the learner's chosen/studied subset before offering unrestricted mixed recall.

These are recommendations only. No content reorder or app modification was performed.

## Verification and release decision

- Parsed all three data arrays and checked their counts/group order: **48 phonetic cards, 240 words, 60 sentences; 11 word groups and 7 sentence groups**.
- Checked headword coverage against the prerequisite examples above; absence refers to dedicated WORDS entries, not necessarily every incidental occurrence elsewhere.
- Traced list rendering, view navigation and exercise selection directly in `app.js`.
- `node --check data.js`, `node --check app.js`, and `node --check sw.js` completed successfully. These checks establish JavaScript syntax only, not teaching quality.
- No package/build manifest exists in this static PWA directory; no build step or browser execution is claimed.
- SHA-256 comparison against the pre-report baseline confirmed all six scoped app files unchanged after writing this report.

**Final verdict: FAIL for a self-guided zero-beginner progression.** Findings: **3 High, 5 Medium, 2 Low**. Address Q09-01 through Q09-03 first; then support or label extension material and repair the topic/prerequisite gaps. The collection can serve as an A1-oriented reference with guidance, but does not yet reliably teach phonetics → words → sentences from zero.
