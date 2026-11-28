"use strict";
const EXTRA_WORDS_FOUNDATIONS = [
  {
    "id": "foundation-01",
    "group": "起步词",
    "en": "I",
    "ipa": "/aɪ/",
    "zh": "我",
    "example": "I am Li Ming.",
    "translation": "我叫李明。"
  },
  {
    "id": "foundation-02",
    "group": "起步词",
    "en": "you",
    "ipa": "/juː/",
    "zh": "你；你们",
    "example": "You are my friend.",
    "translation": "你是我的朋友。"
  },
  {
    "id": "foundation-03",
    "group": "起步词",
    "en": "my",
    "ipa": "/maɪ/",
    "zh": "我的",
    "example": "This is my bag.",
    "translation": "这是我的包。"
  },
  {
    "id": "foundation-04",
    "group": "起步词",
    "en": "yes",
    "ipa": "/jes/",
    "zh": "是的；好的",
    "example": "Yes, please.",
    "translation": "好的，谢谢。"
  },
  {
    "id": "foundation-05",
    "group": "起步词",
    "en": "no",
    "ipa": "/nəʊ/",
    "zh": "不；不是",
    "example": "No, thank you.",
    "translation": "不用了，谢谢。"
  },
  {
    "id": "foundation-06",
    "group": "起步词",
    "en": "am",
    "ipa": "/æm/",
    "zh": "是；在（与 I 搭配）",
    "example": "I am here.",
    "translation": "我在这里。"
  },
  {
    "id": "foundation-07",
    "group": "起步词",
    "en": "is",
    "ipa": "/ɪz/",
    "zh": "是；在（与 he、she、it 等搭配）",
    "example": "It is a bag.",
    "translation": "它是一个包。"
  },
  {
    "id": "foundation-08",
    "group": "起步词",
    "en": "are",
    "ipa": "/ɑː/",
    "zh": "是；在（与 you、we、they 搭配）",
    "example": "You are here.",
    "translation": "你在这里。"
  },
  {
    "id": "foundation-09",
    "group": "起步词",
    "en": "please",
    "ipa": "/pliːz/",
    "zh": "请",
    "example": "Please sit down.",
    "translation": "请坐下。"
  },
  {
    "id": "foundation-10",
    "group": "起步词",
    "en": "good",
    "ipa": "/ɡʊd/",
    "zh": "好的",
    "example": "This is good.",
    "translation": "这个很好。"
  },
  {
    "id": "foundation-11",
    "group": "起步词",
    "en": "name",
    "ipa": "/neɪm/",
    "zh": "名字",
    "example": "My name is Li Ming.",
    "translation": "我叫李明。"
  },
  {
    "id": "foundation-12",
    "group": "起步词",
    "en": "this",
    "ipa": "/ðɪs/",
    "zh": "这；这个",
    "example": "This is my cup.",
    "translation": "这是我的杯子。"
  },
  {
    "id": "foundation-13",
    "group": "起步词",
    "en": "a",
    "ipa": "/ə/",
    "zh": "一；一个（辅音音素前）",
    "example": "This is a book.",
    "translation": "这是一本书。"
  },
  {
    "id": "foundation-14",
    "group": "起步词",
    "en": "an",
    "ipa": "/ən/",
    "zh": "一；一个（元音音素前）",
    "example": "This is an apple.",
    "translation": "这是一个苹果。"
  },
  {
    "id": "foundation-15",
    "group": "起步词",
    "en": "have",
    "ipa": "/hæv/",
    "zh": "有",
    "example": "I have a bag.",
    "translation": "我有一个包。"
  },
  {
    "id": "foundation-16",
    "group": "起步词",
    "en": "like",
    "ipa": "/laɪk/",
    "zh": "喜欢",
    "example": "I like tea.",
    "translation": "我喜欢茶。"
  },
  {
    "id": "foundation-17",
    "group": "起步词",
    "en": "big",
    "ipa": "/bɪɡ/",
    "zh": "大的",
    "example": "This bag is big.",
    "translation": "这个包很大。"
  },
  {
    "id": "foundation-18",
    "group": "起步词",
    "en": "small",
    "ipa": "/smɔːl/",
    "zh": "小的",
    "example": "This bag is small.",
    "translation": "这个包很小。"
  }
];
const GRAMMAR_FOUNDATIONS = [
  {
    "title": "起步：字母与声音",
    "explain": "英语有 26 个字母。字母名称用于拼姓名，音标用于标记词里的声音；同一个字母在不同词中可能发不同的音。先分组听字母名称，再去音标页听 /ɪ/ 与 /iː/ 等对比，不必先背完整张音标表。把音连起来：/s/ + /ɪ/ + /t/ → sit（坐）。",
    "examples": [
      {
        "en": "A, B, C, D, E, F, G.",
        "zh": "字母 A 到 G。"
      },
      {
        "en": "H, I, J, K, L, M, N.",
        "zh": "字母 H 到 N。"
      },
      {
        "en": "O, P, Q, R, S, T.",
        "zh": "字母 O 到 T。"
      },
      {
        "en": "U, V, W, X, Y, Z.",
        "zh": "字母 U 到 Z。"
      },
      {
        "en": "Sit.",
        "zh": "坐：先听 /s/，接 /ɪ/，最后 /t/。"
      }
    ],
    "practice": [
      {
        "q": "写出小写字母 a 的大写形式。",
        "answer": "A"
      }
    ]
  },
  {
    "title": "起步：a / an 与三个常用句型",
    "explain": "先认识“起步词”主题里的 I（我）、you（你）、my（我的）以及 am / is / are。a / an 表示一个：辅音音素前用 a，元音音素前用 an。先跟读 This is…（这是……）、I have…（我有……）、I like…（我喜欢……）。每次只换一个词。例句中若有新词，先看中文并听读，不必立即拼写。",
    "examples": [
      {
        "en": "This is a bag.",
        "zh": "这是一个包。"
      },
      {
        "en": "This is an apple.",
        "zh": "这是一个苹果。"
      },
      {
        "en": "I have a cup.",
        "zh": "我有一个杯子。"
      },
      {
        "en": "I like tea.",
        "zh": "我喜欢茶。"
      }
    ],
    "practice": [
      {
        "q": "填空：This is ___ apple.",
        "answer": "an"
      },
      {
        "q": "用英语说：我有一个包。",
        "answer": "I have a bag."
      }
    ]
  },
  {
    "title": "起步：星期与日期",
    "explain": "先听熟星期，再学数字课程的月份和序数词。What day is it? 问星期几；What is the date? 问几月几日。日期中的 first、second 等是序数词；例如 June first 是 6 月 1 日。",
    "examples": [
      {
        "en": "Monday, Tuesday, Wednesday.",
        "zh": "星期一、星期二、星期三。"
      },
      {
        "en": "Thursday, Friday, Saturday, Sunday.",
        "zh": "星期四、星期五、星期六、星期日。"
      },
      {
        "en": "What day is it? It is Monday.",
        "zh": "星期几？星期一。"
      },
      {
        "en": "What is the date? It is June first.",
        "zh": "几月几日？6 月 1 日。"
      }
    ],
    "practice": [
      {
        "q": "填空：星期一是 ___。",
        "answer": "Monday"
      }
    ]
  }
];
