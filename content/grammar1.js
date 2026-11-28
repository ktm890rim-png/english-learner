const GRAMMAR_1 = [
  {
    title: "人称代词：谁在做事？",
    explain: "人称代词用来代替人的名字或事物。I 是“我”，you 是“你／你们”，he 是“他”，she 是“她”，it 是“它”，we 是“我们”，they 是“他们／她们／它们”。说一个人或一个东西时用 he、she 或 it；说多个人或多个东西时常用 they。",
    examples: [
      { en: "I am from China.", zh: "我来自中国。" },
      { en: "She is my friend.", zh: "她是我的朋友。" },
      { en: "They are here.", zh: "他们在这里。" }
    ],
    practice: [
      { q: "用英语说：我是李明。", answer: "I am Li Ming.（我叫李明。）" },
      { q: "用英语说：他是我的朋友。", answer: "He is my friend.（他是我的朋友。）" },
      { q: "用英语说：我们在这里。", answer: "We are here.（我们在这里。）" }
    ]
  },
  {
    title: "be 动词：am、is、are",
    explain: "am、is、are 都是 be 动词，可以表示“是”或“在”，也可以放在形容词前表示状态。记住搭配：I 用 am；he、she、it 和一个人的名字用 is；you、we、they 用 are。句子里通常不能漏掉 be 动词。",
    examples: [
      { en: "I am happy.", zh: "我很开心。" },
      { en: "The room is small.", zh: "房间很小。" },
      { en: "We are at the hotel.", zh: "我们在酒店。" }
    ],
    practice: [
      { q: "填空：I ___ ready.（我准备好了。）", answer: "am" },
      { q: "填空：The bus ___ here.（公交车在这里。）", answer: "is" },
      { q: "填空：You ___ very kind.（你很友善。）", answer: "are" }
    ]
  },
  {
    title: "be 动词的否定句",
    explain: "想说“不是”或“不在”，在 am、is、are 后面加 not。句子顺序是：人或东西 + be 动词 + not + 其他内容。is not 常写成 isn't，are not 常写成 aren't；初学时写全也完全正确。",
    examples: [
      { en: "I am not tired.", zh: "我不累。" },
      { en: "He is not at home.", zh: "他不在家。" },
      { en: "They are not busy.", zh: "他们不忙。" }
    ],
    practice: [
      { q: "把句子改成否定句：I am cold.（我觉得冷。）", answer: "I am not cold.（我不觉得冷。）" },
      { q: "把句子改成否定句：She is a doctor.（她是一名医生。）", answer: "She is not a doctor.（她不是医生。）" },
      { q: "把句子改成否定句：We are late.（我们迟到了。）", answer: "We are not late.（我们没有迟到。）" }
    ]
  },
  {
    title: "be 动词的一般疑问句",
    explain: "用 be 动词提问时，把 am、is 或 are 放到句子最前面，句尾加问号。回答时常用 Yes 或 No，再说人称代词和 be 动词：Yes, I am.（是的。）No, he isn't.（不，他不是。）注意：回答时用代词，不重复名字。",
    examples: [
      { en: "Are you ready? Yes, I am.", zh: "你准备好了吗？是的，我准备好了。" },
      { en: "Is this your bag? No, it is not.", zh: "这是你的包吗？不，它不是。" },
      { en: "Are they at the station? Yes, they are.", zh: "他们在车站吗？是的，他们在。" }
    ],
    practice: [
      { q: "把句子改成疑问句：You are a student.（你是学生。）", answer: "Are you a student?（你是学生吗？）" },
      { q: "回答：Is she here?（她在这里吗？）是的。", answer: "Yes, she is.（是的，她在这里。）" },
      { q: "回答：Are we late?（我们迟到了吗？）不。", answer: "No, we are not.（不，我们没有迟到。）" }
    ]
  },
  {
    title: "一般现在时：说日常习惯",
    explain: "一般现在时常用来说习惯、日常安排或经常发生的事。肯定句的基本顺序是：谁 + 动词 + 其他内容。I、you、we、they 后用动词原形；he、she、it 或一个人的名字后，动词通常加 s：I work.（我工作。）She works.（她工作。）",
    examples: [
      { en: "I walk to work.", zh: "我步行去上班。" },
      { en: "We eat breakfast at seven.", zh: "我们七点吃早餐。" },
      { en: "He speaks English.", zh: "他说英语。" }
    ],
    practice: [
      { q: "填入正确形式：I ___ (like) tea.（我喜欢茶。）", answer: "like" },
      { q: "填入正确形式：She ___ (work) here.（她在这里工作。）", answer: "works" },
      { q: "填入正确形式：They ___ (live) in a hotel.（他们住在酒店。）", answer: "live" }
    ]
  },
  {
    title: "一般现在时：do、does 帮忙提问和否定",
    explain: "一般现在时要提问时，把 do 或 does 放在句首：I、you、we、they 用 do；he、she、it 用 does。否定句用 do not 或 does not。用了 does 或 does not 后，后面的动词要用原形，不加 s：Does he work? He does not work. 注意，行为动词的问句不要用 am、is、are。",
    examples: [
      { en: "Do you need help?", zh: "你需要帮助吗？" },
      { en: "She does not eat meat.", zh: "她不吃肉。" },
      { en: "Does he live here? No, he does not.", zh: "他住在这里吗？不，他不住在这里。" }
    ],
    practice: [
      { q: "把句子改成否定句：I like coffee.（我喜欢咖啡。）", answer: "I do not like coffee.（我不喜欢咖啡。）" },
      { q: "填空：___ she speak English?（她说英语吗？）", answer: "Does" },
      { q: "把句子改成疑问句：They work here.（他们在这里工作。）", answer: "Do they work here?（他们在这里工作吗？）" }
    ]
  }
];
