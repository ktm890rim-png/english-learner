const INTRO_TEMPLATES = [
  {
    "en": "My name is ___.",
    "zh": "我叫___。",
    "slots": [
      "你的姓名，用拼音填写，如 Li Ming"
    ]
  },
  {
    "en": "My full name is ___.",
    "zh": "我的全名是___。",
    "slots": [
      "你的完整姓名，按护照上的拼音填写"
    ]
  },
  {
    "en": "My first name is ___.",
    "zh": "我的名是___。",
    "slots": [
      "你的名，不包括姓，如 Ming"
    ]
  },
  {
    "en": "My last name is ___.",
    "zh": "我的姓是___。",
    "slots": [
      "你的姓，如 Li"
    ]
  },
  {
    "en": "You can call me ___.",
    "zh": "你可以叫我___。",
    "slots": [
      "你希望别人怎么称呼你，如 Ming"
    ]
  },
  {
    "en": "I am from ___.",
    "zh": "我来自___。",
    "slots": [
      "国家名称，如 China（中国）"
    ]
  },
  {
    "en": "I live in ___.",
    "zh": "我住在___。",
    "slots": [
      "居住的城市，如 Beijing（北京）"
    ]
  },
  {
    "en": "My home is in ___.",
    "zh": "我的家在___。",
    "slots": [
      "家所在的城市，如 Shanghai（上海）"
    ]
  },
  {
    "en": "I am ___.",
    "zh": "我是___人。",
    "slots": [
      "表示国籍的词，如 Chinese（中国人）"
    ]
  },
  {
    "en": "I speak ___.",
    "zh": "我说___。",
    "slots": [
      "语言名称，如 Chinese（中文）"
    ]
  },
  {
    "en": "I am a ___.",
    "zh": "我是一名___。",
    "slots": [
      "辅音音素开头的职业，如 teacher（老师）；不要再加 a"
    ]
  },
  {
    "en": "I am an ___.",
    "zh": "我是一名___。",
    "slots": [
      "元音音素开头的职业，如 office worker（办公室职员）；不要再加 an"
    ]
  },
  {
    "en": "I work at ___.",
    "zh": "我在___工作。",
    "slots": [
      "工作单位，如 a school（一所学校）；普通单数名词前要带 a 或 an"
    ]
  },
  {
    "en": "I work in ___.",
    "zh": "我在___工作。",
    "slots": [
      "工作所在的城市，如 Beijing（北京）"
    ]
  },
  {
    "en": "My job is to ___.",
    "zh": "我的工作是___。",
    "slots": [
      "用动词原形开头的工作内容，如 teach English（教英语）"
    ]
  },
  {
    "en": "I am here for ___.",
    "zh": "我来这里是为了___。",
    "slots": [
      "来访目的，如 a holiday（度假）或 business（商务）"
    ]
  },
  {
    "en": "I am here to ___.",
    "zh": "我来这里是为了___。",
    "slots": [
      "用动词原形开头的来访目的，如 visit my family（探望家人）"
    ]
  },
  {
    "en": "I want to visit ___.",
    "zh": "我想参观或游览___。",
    "slots": [
      "想游览的地方，如 London（伦敦）"
    ]
  },
  {
    "en": "I am here for ___ days.",
    "zh": "我在这里待___天。",
    "slots": [
      "停留天数，用大于一的英文数字，如 seven（七）；一天要说 one day"
    ]
  },
  {
    "en": "I am staying at ___.",
    "zh": "我住在___。",
    "slots": [
      "酒店名称，如 the Park Hotel（公园酒店）"
    ]
  },
  {
    "en": "This is my ___.",
    "zh": "这是我的___。",
    "slots": [
      "家人称谓，如 mother（妈妈）或 father（爸爸）"
    ]
  },
  {
    "en": "My mother's name is ___.",
    "zh": "我妈妈叫___。",
    "slots": [
      "妈妈的姓名，用拼音填写，如 Wang Li"
    ]
  },
  {
    "en": "My father's name is ___.",
    "zh": "我爸爸叫___。",
    "slots": [
      "爸爸的姓名，用拼音填写，如 Li Jun"
    ]
  },
  {
    "en": "I have ___ children.",
    "zh": "我有___个孩子。",
    "slots": [
      "孩子人数，用大于一的英文数字，如 two（二）；一个孩子要说 one child"
    ]
  },
  {
    "en": "I am here with my ___.",
    "zh": "我和我的___一起来这里。",
    "slots": [
      "同行家人，如 wife（妻子）、husband（丈夫）或 family（家人）"
    ]
  }
];
