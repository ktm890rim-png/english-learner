"use strict";
/* Classic deferred scripts run in order, including from the offline cache.
   Keep original IDs: saved learned marks continue to refer to the same words. */
const CONTENT_SOURCES = Object.freeze({ EXTRA_WORDS_FOUNDATIONS, EXTRA_SENTENCES_AIRPORT, EXTRA_SENTENCES_BANK, EXTRA_SENTENCES_BORDER, EXTRA_SENTENCES_EMERGENCY, EXTRA_SENTENCES_FOOD, EXTRA_SENTENCES_HOTEL, EXTRA_SENTENCES_LIVING, EXTRA_SENTENCES_MEDICAL, EXTRA_SENTENCES_SHOPPING, EXTRA_SENTENCES_SOCIAL, EXTRA_SENTENCES_TRANSPORT, EXTRA_WORDS_FOOD, EXTRA_WORDS_HEALTH, EXTRA_WORDS_LIFE, EXTRA_WORDS_TRAVEL });
WORDS.unshift(...EXTRA_WORDS_FOUNDATIONS);
for (const [name, entries] of Object.entries(CONTENT_SOURCES)) {
  if (name === "EXTRA_WORDS_FOUNDATIONS") continue;
  (name.startsWith("EXTRA_WORDS_") ? WORDS : SENTENCES).push(...entries);
}
WORDS.push(...NUMBER_LESSONS.flatMap((lesson) => lesson.words || []));
SENTENCES.push(
  ...PHRASES.map((phrase, i) => ({ ...phrase, id: `phrase-${i + 1}`, group: "常用短语", kind: "phrase" })),
  ...INTRO_TEMPLATES.map((template, i) => ({ ...template, id: `intro-${i + 1}`, group: "自我介绍模板", kind: "template" }))
);
const LESSONS = [
  ...GRAMMAR_FOUNDATIONS.map((lesson) => ({ ...lesson, group: "零基础起步" })),
  ...GRAMMAR_1.map((lesson) => ({ ...lesson, group: "语法入门" })),
  ...GRAMMAR_2.map((lesson) => ({ ...lesson, group: "过去与将来" })),
  ...GRAMMAR_3.map((lesson) => ({ ...lesson, group: "问句与介词" })),
  ...NUMBER_LESSONS.map((lesson) => ({ ...lesson, group: "数字与生活" }))
];
const ALL_DIALOGUES = [...DIALOGUES, DIALOGUE_CHECKIN, ...DIALOGUE_DIRECTIONS];
