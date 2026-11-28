/* 内置课程：无需网络。音标以常见英式词典标注为主；设备朗读使用 en-US。 */
"use strict";
const PHONETICS = [
  {
    "id": "p01",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/iː/",
    "tip": "嘴角向两侧展开，舌前部抬高，声音拉长。",
    "examples": [
      {
        "en": "sheep",
        "ipa": "/ʃiːp/",
        "zh": "绵羊"
      },
      {
        "en": "tea",
        "ipa": "/tiː/",
        "zh": "茶"
      }
    ]
  },
  {
    "id": "p02",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/ɪ/",
    "tip": "嘴唇放松微张，舌前部抬起，发音短促。",
    "examples": [
      {
        "en": "sit",
        "ipa": "/sɪt/",
        "zh": "坐"
      },
      {
        "en": "fish",
        "ipa": "/fɪʃ/",
        "zh": "鱼"
      }
    ]
  },
  {
    "id": "p03",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/e/",
    "tip": "嘴微张，舌尖轻抵下齿，舌前部略抬起。",
    "examples": [
      {
        "en": "bed",
        "ipa": "/bed/",
        "zh": "床"
      },
      {
        "en": "pen",
        "ipa": "/pen/",
        "zh": "笔"
      }
    ]
  },
  {
    "id": "p04",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/æ/",
    "tip": "嘴张大，嘴角向两侧拉，舌位低，声音从口中发出。",
    "examples": [
      {
        "en": "cat",
        "ipa": "/kæt/",
        "zh": "猫"
      },
      {
        "en": "apple",
        "ipa": "/ˈæpl/",
        "zh": "苹果"
      }
    ]
  },
  {
    "id": "p05",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/ɑː/",
    "tip": "嘴张大，舌身放低并后缩，声音拉长。",
    "examples": [
      {
        "en": "car",
        "ipa": "/kɑː/",
        "zh": "汽车"
      },
      {
        "en": "father",
        "ipa": "/ˈfɑːðə/",
        "zh": "父亲"
      }
    ]
  },
  {
    "id": "p06",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/ɒ/",
    "tip": "嘴张开，双唇略圆，舌后部抬起，发音短。",
    "examples": [
      {
        "en": "dog",
        "ipa": "/dɒɡ/",
        "zh": "狗"
      },
      {
        "en": "hot",
        "ipa": "/hɒt/",
        "zh": "热的"
      }
    ]
  },
  {
    "id": "p07",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/ɔː/",
    "tip": "双唇收圆并略向前，舌后部抬起，声音拉长。",
    "examples": [
      {
        "en": "door",
        "ipa": "/dɔː/",
        "zh": "门"
      },
      {
        "en": "four",
        "ipa": "/fɔː/",
        "zh": "四"
      }
    ]
  },
  {
    "id": "p08",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/ʊ/",
    "tip": "双唇微圆但放松，舌后部抬起，发音短促。",
    "examples": [
      {
        "en": "book",
        "ipa": "/bʊk/",
        "zh": "书"
      },
      {
        "en": "foot",
        "ipa": "/fʊt/",
        "zh": "脚"
      }
    ]
  },
  {
    "id": "p09",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/uː/",
    "tip": "双唇收圆向前突出，舌后部抬高，声音拉长。",
    "examples": [
      {
        "en": "blue",
        "ipa": "/bluː/",
        "zh": "蓝色"
      },
      {
        "en": "food",
        "ipa": "/fuːd/",
        "zh": "食物"
      }
    ]
  },
  {
    "id": "p10",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/ʌ/",
    "tip": "嘴自然张开，双唇放松，舌身中后部略抬起，发音短。",
    "examples": [
      {
        "en": "cup",
        "ipa": "/kʌp/",
        "zh": "杯子"
      },
      {
        "en": "sun",
        "ipa": "/sʌn/",
        "zh": "太阳"
      }
    ]
  },
  {
    "id": "p11",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/ɜː/",
    "tip": "双唇放松微张，舌身居中，声音拉长。",
    "examples": [
      {
        "en": "bird",
        "ipa": "/bɜːd/",
        "zh": "鸟"
      },
      {
        "en": "girl",
        "ipa": "/ɡɜːl/",
        "zh": "女孩"
      }
    ]
  },
  {
    "id": "p12",
    "group": "元音",
    "kind": "单元音",
    "symbol": "/ə/",
    "tip": "嘴和舌头都放松，舌身居中，轻轻发出短音。",
    "examples": [
      {
        "en": "about",
        "ipa": "/əˈbaʊt/",
        "zh": "关于"
      },
      {
        "en": "teacher",
        "ipa": "/ˈtiːtʃə/",
        "zh": "老师"
      }
    ]
  },
  {
    "id": "p13",
    "group": "元音",
    "kind": "双元音",
    "symbol": "/eɪ/",
    "tip": "先发 /e/，再滑向 /ɪ/，嘴形由半开变小，前重后轻。",
    "examples": [
      {
        "en": "day",
        "ipa": "/deɪ/",
        "zh": "天"
      },
      {
        "en": "name",
        "ipa": "/neɪm/",
        "zh": "名字"
      }
    ]
  },
  {
    "id": "p14",
    "group": "元音",
    "kind": "双元音",
    "symbol": "/aɪ/",
    "tip": "嘴先张大，再滑向 /ɪ/，舌位逐渐抬高，前重后轻。",
    "examples": [
      {
        "en": "eye",
        "ipa": "/aɪ/",
        "zh": "眼睛"
      },
      {
        "en": "five",
        "ipa": "/faɪv/",
        "zh": "五"
      }
    ]
  },
  {
    "id": "p15",
    "group": "元音",
    "kind": "双元音",
    "symbol": "/ɔɪ/",
    "tip": "嘴唇先圆，再向两侧展开，声音滑向 /ɪ/。",
    "examples": [
      {
        "en": "boy",
        "ipa": "/bɔɪ/",
        "zh": "男孩"
      },
      {
        "en": "toy",
        "ipa": "/tɔɪ/",
        "zh": "玩具"
      }
    ]
  },
  {
    "id": "p16",
    "group": "元音",
    "kind": "双元音",
    "symbol": "/aʊ/",
    "tip": "嘴先张大，再逐渐收圆，声音滑向 /ʊ/。",
    "examples": [
      {
        "en": "cow",
        "ipa": "/kaʊ/",
        "zh": "奶牛"
      },
      {
        "en": "mouth",
        "ipa": "/maʊθ/",
        "zh": "嘴"
      }
    ]
  },
  {
    "id": "p17",
    "group": "元音",
    "kind": "双元音",
    "symbol": "/əʊ/",
    "tip": "嘴唇由放松微张逐渐收圆，声音滑向 /ʊ/。",
    "examples": [
      {
        "en": "go",
        "ipa": "/ɡəʊ/",
        "zh": "去"
      },
      {
        "en": "nose",
        "ipa": "/nəʊz/",
        "zh": "鼻子"
      }
    ]
  },
  {
    "id": "p18",
    "group": "元音",
    "kind": "双元音",
    "symbol": "/ɪə/",
    "tip": "先发 /ɪ/，再滑向轻短的 /ə/，嘴唇始终放松。",
    "examples": [
      {
        "en": "ear",
        "ipa": "/ɪə/",
        "zh": "耳朵"
      },
      {
        "en": "near",
        "ipa": "/nɪə/",
        "zh": "附近"
      }
    ]
  },
  {
    "id": "p19",
    "group": "元音",
    "kind": "双元音",
    "symbol": "/eə/",
    "tip": "先发 /e/，再滑向 /ə/，嘴由略开变得放松。",
    "examples": [
      {
        "en": "hair",
        "ipa": "/heə/",
        "zh": "头发"
      },
      {
        "en": "chair",
        "ipa": "/tʃeə/",
        "zh": "椅子"
      }
    ]
  },
  {
    "id": "p20",
    "group": "元音",
    "kind": "双元音",
    "symbol": "/ʊə/",
    "tip": "先把嘴唇略收圆发 /ʊ/，再放松滑向 /ə/。",
    "examples": [
      {
        "en": "tour",
        "ipa": "/tʊə/",
        "zh": "旅行"
      },
      {
        "en": "pure",
        "ipa": "/pjʊə/",
        "zh": "纯净的"
      }
    ]
  },
  {
    "id": "p21",
    "group": "辅音",
    "kind": "爆破音",
    "symbol": "/p/",
    "tip": "双唇闭紧，积住气流后突然张开；声带不振动。",
    "examples": [
      {
        "en": "pen",
        "ipa": "/pen/",
        "zh": "笔"
      },
      {
        "en": "pig",
        "ipa": "/pɪɡ/",
        "zh": "猪"
      }
    ]
  },
  {
    "id": "p22",
    "group": "辅音",
    "kind": "爆破音",
    "symbol": "/b/",
    "tip": "双唇闭紧后突然张开，发音时声带振动。",
    "examples": [
      {
        "en": "book",
        "ipa": "/bʊk/",
        "zh": "书"
      },
      {
        "en": "bag",
        "ipa": "/bæɡ/",
        "zh": "包"
      }
    ]
  },
  {
    "id": "p23",
    "group": "辅音",
    "kind": "爆破音",
    "symbol": "/t/",
    "tip": "舌尖抵住上齿龈，突然放开气流；声带不振动。",
    "examples": [
      {
        "en": "tea",
        "ipa": "/tiː/",
        "zh": "茶"
      },
      {
        "en": "ten",
        "ipa": "/ten/",
        "zh": "十"
      }
    ]
  },
  {
    "id": "p24",
    "group": "辅音",
    "kind": "爆破音",
    "symbol": "/d/",
    "tip": "舌尖抵上齿龈，再突然放开；声带振动。",
    "examples": [
      {
        "en": "dog",
        "ipa": "/dɒɡ/",
        "zh": "狗"
      },
      {
        "en": "day",
        "ipa": "/deɪ/",
        "zh": "天"
      }
    ]
  },
  {
    "id": "p25",
    "group": "辅音",
    "kind": "爆破音",
    "symbol": "/k/",
    "tip": "舌后部抵软腭，突然放开气流；声带不振动。",
    "examples": [
      {
        "en": "cat",
        "ipa": "/kæt/",
        "zh": "猫"
      },
      {
        "en": "key",
        "ipa": "/kiː/",
        "zh": "钥匙"
      }
    ]
  },
  {
    "id": "p26",
    "group": "辅音",
    "kind": "爆破音",
    "symbol": "/g/",
    "tip": "舌后部抵软腭后放开气流；声带振动。",
    "examples": [
      {
        "en": "go",
        "ipa": "/ɡəʊ/",
        "zh": "去"
      },
      {
        "en": "girl",
        "ipa": "/ɡɜːl/",
        "zh": "女孩"
      }
    ]
  },
  {
    "id": "p27",
    "group": "辅音",
    "kind": "摩擦音",
    "symbol": "/f/",
    "tip": "上齿轻触下唇，让气流从缝隙挤出；声带不振动。",
    "examples": [
      {
        "en": "fish",
        "ipa": "/fɪʃ/",
        "zh": "鱼"
      },
      {
        "en": "five",
        "ipa": "/faɪv/",
        "zh": "五"
      }
    ]
  },
  {
    "id": "p28",
    "group": "辅音",
    "kind": "摩擦音",
    "symbol": "/v/",
    "tip": "上齿轻触下唇，气流从缝隙通过；声带振动。",
    "examples": [
      {
        "en": "very",
        "ipa": "/ˈveri/",
        "zh": "很；非常"
      },
      {
        "en": "seven",
        "ipa": "/ˈsevn/",
        "zh": "七"
      }
    ]
  },
  {
    "id": "p29",
    "group": "辅音",
    "kind": "摩擦音",
    "symbol": "/θ/",
    "tip": "舌尖轻放在上下齿之间，轻轻吹气；声带不振动。",
    "examples": [
      {
        "en": "three",
        "ipa": "/θriː/",
        "zh": "三"
      },
      {
        "en": "tooth",
        "ipa": "/tuːθ/",
        "zh": "牙齿"
      }
    ]
  },
  {
    "id": "p30",
    "group": "辅音",
    "kind": "摩擦音",
    "symbol": "/ð/",
    "tip": "舌尖轻放在上下齿之间，送出气流；声带振动。",
    "examples": [
      {
        "en": "this",
        "ipa": "/ðɪs/",
        "zh": "这个"
      },
      {
        "en": "mother",
        "ipa": "/ˈmʌðə/",
        "zh": "母亲"
      }
    ]
  },
  {
    "id": "p31",
    "group": "辅音",
    "kind": "摩擦音",
    "symbol": "/s/",
    "tip": "上下齿接近，舌尖靠近上齿龈，气流从窄缝通过；声带不振动。",
    "examples": [
      {
        "en": "see",
        "ipa": "/siː/",
        "zh": "看见"
      },
      {
        "en": "rice",
        "ipa": "/raɪs/",
        "zh": "米饭"
      }
    ]
  },
  {
    "id": "p32",
    "group": "辅音",
    "kind": "摩擦音",
    "symbol": "/z/",
    "tip": "口形与 /s/ 相近，气流从窄缝通过；声带振动。",
    "examples": [
      {
        "en": "zoo",
        "ipa": "/zuː/",
        "zh": "动物园"
      },
      {
        "en": "nose",
        "ipa": "/nəʊz/",
        "zh": "鼻子"
      }
    ]
  },
  {
    "id": "p33",
    "group": "辅音",
    "kind": "摩擦音",
    "symbol": "/ʃ/",
    "tip": "双唇略向前，舌前部靠近齿龈后方，轻轻送气；声带不振动。",
    "examples": [
      {
        "en": "sheep",
        "ipa": "/ʃiːp/",
        "zh": "绵羊"
      },
      {
        "en": "shoe",
        "ipa": "/ʃuː/",
        "zh": "鞋"
      }
    ]
  },
  {
    "id": "p34",
    "group": "辅音",
    "kind": "摩擦音",
    "symbol": "/ʒ/",
    "tip": "口形与 /ʃ/ 相近，舌前部抬起，发音时声带振动。",
    "examples": [
      {
        "en": "television",
        "ipa": "/ˈtelɪvɪʒn/",
        "zh": "电视"
      },
      {
        "en": "vision",
        "ipa": "/ˈvɪʒn/",
        "zh": "视力"
      }
    ]
  },
  {
    "id": "p35",
    "group": "辅音",
    "kind": "破擦音",
    "symbol": "/tʃ/",
    "tip": "舌尖及舌前部先抵齿龈后方，再放开并摩擦送气；声带不振动。",
    "examples": [
      {
        "en": "chair",
        "ipa": "/tʃeə/",
        "zh": "椅子"
      },
      {
        "en": "chicken",
        "ipa": "/ˈtʃɪkɪn/",
        "zh": "鸡"
      }
    ]
  },
  {
    "id": "p36",
    "group": "辅音",
    "kind": "破擦音",
    "symbol": "/dʒ/",
    "tip": "舌尖及舌前部先抵齿龈后方，再放开摩擦；声带振动。",
    "examples": [
      {
        "en": "juice",
        "ipa": "/dʒuːs/",
        "zh": "果汁"
      },
      {
        "en": "orange",
        "ipa": "/ˈɒrɪndʒ/",
        "zh": "橙子"
      }
    ]
  },
  {
    "id": "p37",
    "group": "辅音",
    "kind": "鼻音",
    "symbol": "/m/",
    "tip": "双唇闭合，声带振动，让气流从鼻腔通过。",
    "examples": [
      {
        "en": "milk",
        "ipa": "/mɪlk/",
        "zh": "牛奶"
      },
      {
        "en": "mother",
        "ipa": "/ˈmʌðə/",
        "zh": "母亲"
      }
    ]
  },
  {
    "id": "p38",
    "group": "辅音",
    "kind": "鼻音",
    "symbol": "/n/",
    "tip": "舌尖抵上齿龈，双唇微张，声带振动，气流从鼻腔通过。",
    "examples": [
      {
        "en": "nine",
        "ipa": "/naɪn/",
        "zh": "九"
      },
      {
        "en": "nose",
        "ipa": "/nəʊz/",
        "zh": "鼻子"
      }
    ]
  },
  {
    "id": "p39",
    "group": "辅音",
    "kind": "鼻音",
    "symbol": "/ŋ/",
    "tip": "舌后部抵软腭，声带振动，气流走鼻腔；词尾不要另加 /g/。",
    "examples": [
      {
        "en": "sing",
        "ipa": "/sɪŋ/",
        "zh": "唱歌"
      },
      {
        "en": "long",
        "ipa": "/lɒŋ/",
        "zh": "长的"
      }
    ]
  },
  {
    "id": "p40",
    "group": "辅音",
    "kind": "近音与边音",
    "symbol": "/l/",
    "tip": "舌尖抵上齿龈，气流从舌头两侧通过，声带振动。",
    "examples": [
      {
        "en": "leg",
        "ipa": "/leɡ/",
        "zh": "腿"
      },
      {
        "en": "love",
        "ipa": "/lʌv/",
        "zh": "爱"
      }
    ]
  },
  {
    "id": "p41",
    "group": "辅音",
    "kind": "近音与边音",
    "symbol": "/r/",
    "tip": "舌尖靠近齿龈后方但不接触，双唇略圆，声带振动。",
    "examples": [
      {
        "en": "red",
        "ipa": "/red/",
        "zh": "红色"
      },
      {
        "en": "rice",
        "ipa": "/raɪs/",
        "zh": "米饭"
      }
    ]
  },
  {
    "id": "p42",
    "group": "辅音",
    "kind": "近音与边音",
    "symbol": "/w/",
    "tip": "双唇先收小圆，再迅速打开滑向后面的元音，声带振动。",
    "examples": [
      {
        "en": "water",
        "ipa": "/ˈwɔːtə/",
        "zh": "水"
      },
      {
        "en": "we",
        "ipa": "/wiː/",
        "zh": "我们"
      }
    ]
  },
  {
    "id": "p43",
    "group": "辅音",
    "kind": "近音与边音",
    "symbol": "/j/",
    "tip": "舌前部抬近硬腭，再迅速滑向后面的元音，声带振动。",
    "examples": [
      {
        "en": "yes",
        "ipa": "/jes/",
        "zh": "是的"
      },
      {
        "en": "yellow",
        "ipa": "/ˈjeləʊ/",
        "zh": "黄色"
      }
    ]
  },
  {
    "id": "p44",
    "group": "辅音",
    "kind": "摩擦音",
    "symbol": "/h/",
    "tip": "嘴自然张开，气流轻轻通过声门，像轻哈气；声带不振动。",
    "examples": [
      {
        "en": "hat",
        "ipa": "/hæt/",
        "zh": "帽子"
      },
      {
        "en": "hand",
        "ipa": "/hænd/",
        "zh": "手"
      }
    ]
  },
  {
    "id": "p45",
    "group": "辅音",
    "kind": "辅音组合",
    "symbol": "/tr/",
    "tip": "舌尖先抵齿龈发 /t/，紧接着滑向 /r/，两音之间不加元音。",
    "examples": [
      {
        "en": "tree",
        "ipa": "/triː/",
        "zh": "树"
      },
      {
        "en": "train",
        "ipa": "/treɪn/",
        "zh": "火车"
      }
    ]
  },
  {
    "id": "p46",
    "group": "辅音",
    "kind": "辅音组合",
    "symbol": "/dr/",
    "tip": "舌尖先抵齿龈发 /d/，紧接着滑向 /r/，两音之间不加元音。",
    "examples": [
      {
        "en": "drink",
        "ipa": "/drɪŋk/",
        "zh": "喝"
      },
      {
        "en": "dress",
        "ipa": "/dres/",
        "zh": "连衣裙"
      }
    ]
  },
  {
    "id": "p47",
    "group": "辅音",
    "kind": "辅音组合",
    "symbol": "/ts/",
    "tip": "舌尖先抵上齿龈发 /t/，紧接着摩擦发 /s/，不要加额外元音。",
    "examples": [
      {
        "en": "cats",
        "ipa": "/kæts/",
        "zh": "猫（复数）"
      },
      {
        "en": "hats",
        "ipa": "/hæts/",
        "zh": "帽子（复数）"
      }
    ]
  },
  {
    "id": "p48",
    "group": "辅音",
    "kind": "辅音组合",
    "symbol": "/dz/",
    "tip": "舌尖先抵上齿龈发 /d/，紧接着摩擦发 /z/，不要加额外元音。",
    "examples": [
      {
        "en": "beds",
        "ipa": "/bedz/",
        "zh": "床（复数）"
      },
      {
        "en": "hands",
        "ipa": "/hændz/",
        "zh": "手（复数）"
      }
    ]
  }
];

const WORDS = [
  {
    "id": "w001",
    "group": "数字",
    "en": "zero",
    "ipa": "/ˈzɪərəʊ/",
    "zh": "零",
    "example": "Zero apples.",
    "translation": "零个苹果。"
  },
  {
    "id": "w002",
    "group": "数字",
    "en": "one",
    "ipa": "/wʌn/",
    "zh": "一",
    "example": "I have one apple.",
    "translation": "我有一个苹果。"
  },
  {
    "id": "w003",
    "group": "数字",
    "en": "two",
    "ipa": "/tuː/",
    "zh": "二",
    "example": "I have two hands.",
    "translation": "我有两只手。"
  },
  {
    "id": "w004",
    "group": "数字",
    "en": "three",
    "ipa": "/θriː/",
    "zh": "三",
    "example": "I see three cats.",
    "translation": "我看见三只猫。"
  },
  {
    "id": "w005",
    "group": "数字",
    "en": "four",
    "ipa": "/fɔː/",
    "zh": "四",
    "example": "We have four chairs.",
    "translation": "我们有四把椅子。"
  },
  {
    "id": "w006",
    "group": "数字",
    "en": "five",
    "ipa": "/faɪv/",
    "zh": "五",
    "example": "I have five books.",
    "translation": "我有五本书。"
  },
  {
    "id": "w007",
    "group": "数字",
    "en": "six",
    "ipa": "/sɪks/",
    "zh": "六",
    "example": "There are six eggs.",
    "translation": "有六个鸡蛋。"
  },
  {
    "id": "w008",
    "group": "数字",
    "en": "seven",
    "ipa": "/ˈsevn/",
    "zh": "七",
    "example": "I am seven years old.",
    "translation": "我七岁了。"
  },
  {
    "id": "w009",
    "group": "数字",
    "en": "eight",
    "ipa": "/eɪt/",
    "zh": "八",
    "example": "I have eight pens.",
    "translation": "我有八支笔。"
  },
  {
    "id": "w010",
    "group": "数字",
    "en": "nine",
    "ipa": "/naɪn/",
    "zh": "九",
    "example": "There are nine birds.",
    "translation": "有九只鸟。"
  },
  {
    "id": "w011",
    "group": "数字",
    "en": "ten",
    "ipa": "/ten/",
    "zh": "十",
    "example": "I have ten fingers.",
    "translation": "我有十根手指。"
  },
  {
    "id": "w012",
    "group": "数字",
    "en": "eleven",
    "ipa": "/ɪˈlevn/",
    "zh": "十一",
    "example": "There are eleven students.",
    "translation": "有十一名学生。"
  },
  {
    "id": "w013",
    "group": "数字",
    "en": "twelve",
    "ipa": "/twelv/",
    "zh": "十二",
    "example": "There are twelve months in a year.",
    "translation": "一年有十二个月。"
  },
  {
    "id": "w014",
    "group": "数字",
    "en": "thirteen",
    "ipa": "/ˌθɜːˈtiːn/",
    "zh": "十三",
    "example": "She is thirteen years old.",
    "translation": "她十三岁了。"
  },
  {
    "id": "w015",
    "group": "数字",
    "en": "fourteen",
    "ipa": "/ˌfɔːˈtiːn/",
    "zh": "十四",
    "example": "I have fourteen cards.",
    "translation": "我有十四张卡片。"
  },
  {
    "id": "w016",
    "group": "数字",
    "en": "fifteen",
    "ipa": "/ˌfɪfˈtiːn/",
    "zh": "十五",
    "example": "There are fifteen desks.",
    "translation": "有十五张课桌。"
  },
  {
    "id": "w017",
    "group": "数字",
    "en": "sixteen",
    "ipa": "/ˌsɪksˈtiːn/",
    "zh": "十六",
    "example": "He is sixteen years old.",
    "translation": "他十六岁了。"
  },
  {
    "id": "w018",
    "group": "数字",
    "en": "seventeen",
    "ipa": "/ˌsevnˈtiːn/",
    "zh": "十七",
    "example": "There are seventeen books.",
    "translation": "有十七本书。"
  },
  {
    "id": "w019",
    "group": "数字",
    "en": "eighteen",
    "ipa": "/ˌeɪˈtiːn/",
    "zh": "十八",
    "example": "She is eighteen years old.",
    "translation": "她十八岁了。"
  },
  {
    "id": "w020",
    "group": "数字",
    "en": "nineteen",
    "ipa": "/ˌnaɪnˈtiːn/",
    "zh": "十九",
    "example": "There are nineteen apples.",
    "translation": "有十九个苹果。"
  },
  {
    "id": "w021",
    "group": "数字",
    "en": "twenty",
    "ipa": "/ˈtwenti/",
    "zh": "二十",
    "example": "I have twenty yuan.",
    "translation": "我有二十元。"
  },
  {
    "id": "w022",
    "group": "数字",
    "en": "hundred",
    "ipa": "/ˈhʌndrəd/",
    "zh": "百",
    "example": "One hundred is a big number.",
    "translation": "一百是一个大数字。"
  },
  {
    "id": "w023",
    "group": "颜色",
    "en": "red",
    "ipa": "/red/",
    "zh": "红色",
    "example": "The apple is red.",
    "translation": "这个苹果是红色的。"
  },
  {
    "id": "w024",
    "group": "颜色",
    "en": "blue",
    "ipa": "/bluː/",
    "zh": "蓝色",
    "example": "The sky is blue.",
    "translation": "天空是蓝色的。"
  },
  {
    "id": "w025",
    "group": "颜色",
    "en": "yellow",
    "ipa": "/ˈjeləʊ/",
    "zh": "黄色",
    "example": "The banana is yellow.",
    "translation": "这根香蕉是黄色的。"
  },
  {
    "id": "w026",
    "group": "颜色",
    "en": "green",
    "ipa": "/ɡriːn/",
    "zh": "绿色",
    "example": "The grass is green.",
    "translation": "草是绿色的。"
  },
  {
    "id": "w027",
    "group": "颜色",
    "en": "black",
    "ipa": "/blæk/",
    "zh": "黑色",
    "example": "My bag is black.",
    "translation": "我的包是黑色的。"
  },
  {
    "id": "w028",
    "group": "颜色",
    "en": "white",
    "ipa": "/waɪt/",
    "zh": "白色",
    "example": "The cup is white.",
    "translation": "这个杯子是白色的。"
  },
  {
    "id": "w029",
    "group": "颜色",
    "en": "pink",
    "ipa": "/pɪŋk/",
    "zh": "粉色",
    "example": "I like pink flowers.",
    "translation": "我喜欢粉色的花。"
  },
  {
    "id": "w030",
    "group": "颜色",
    "en": "purple",
    "ipa": "/ˈpɜːpl/",
    "zh": "紫色",
    "example": "Her hat is purple.",
    "translation": "她的帽子是紫色的。"
  },
  {
    "id": "w031",
    "group": "颜色",
    "en": "brown",
    "ipa": "/braʊn/",
    "zh": "棕色",
    "example": "The dog is brown.",
    "translation": "这只狗是棕色的。"
  },
  {
    "id": "w032",
    "group": "颜色",
    "en": "gray",
    "ipa": "/ɡreɪ/",
    "zh": "灰色",
    "example": "The cat is gray.",
    "translation": "这只猫是灰色的。"
  },
  {
    "id": "w033",
    "group": "颜色",
    "en": "gold",
    "ipa": "/ɡəʊld/",
    "zh": "金色",
    "example": "The ring is gold.",
    "translation": "这枚戒指是金色的。"
  },
  {
    "id": "w034",
    "group": "颜色",
    "en": "silver",
    "ipa": "/ˈsɪlvə/",
    "zh": "银色",
    "example": "The car is silver.",
    "translation": "这辆车是银色的。"
  },
  {
    "id": "w035",
    "group": "家庭",
    "en": "family",
    "ipa": "/ˈfæməli/",
    "zh": "家庭；家人",
    "example": "I love my family.",
    "translation": "我爱我的家人。"
  },
  {
    "id": "w036",
    "group": "家庭",
    "en": "mother",
    "ipa": "/ˈmʌðə/",
    "zh": "母亲",
    "example": "My mother is kind.",
    "translation": "我的妈妈很和善。"
  },
  {
    "id": "w037",
    "group": "家庭",
    "en": "father",
    "ipa": "/ˈfɑːðə/",
    "zh": "父亲",
    "example": "My father is at home.",
    "translation": "我的爸爸在家。"
  },
  {
    "id": "w038",
    "group": "家庭",
    "en": "parent",
    "ipa": "/ˈpeərənt/",
    "zh": "父亲或母亲",
    "example": "She is a parent.",
    "translation": "她是一位家长。"
  },
  {
    "id": "w039",
    "group": "家庭",
    "en": "sister",
    "ipa": "/ˈsɪstə/",
    "zh": "姐姐；妹妹（英语不区分长幼）",
    "example": "This is my sister.",
    "translation": "这是我姐姐。（也可指妹妹。）"
  },
  {
    "id": "w040",
    "group": "家庭",
    "en": "brother",
    "ipa": "/ˈbrʌðə/",
    "zh": "哥哥；弟弟（英语不区分长幼）",
    "example": "My brother is tall.",
    "translation": "我哥哥个子很高。（也可指弟弟。）"
  },
  {
    "id": "w041",
    "group": "家庭",
    "en": "grandmother",
    "ipa": "/ˈɡrænmʌðə/",
    "zh": "祖母；外祖母",
    "example": "My grandmother likes tea.",
    "translation": "我的奶奶喜欢茶。"
  },
  {
    "id": "w042",
    "group": "家庭",
    "en": "grandfather",
    "ipa": "/ˈɡrænfɑːðə/",
    "zh": "祖父；外祖父",
    "example": "My grandfather has a dog.",
    "translation": "我的爷爷有一只狗。"
  },
  {
    "id": "w043",
    "group": "家庭",
    "en": "aunt",
    "ipa": "/ɑːnt/",
    "zh": "姑母；姨母等",
    "example": "My aunt is a teacher.",
    "translation": "我的阿姨是一位老师。"
  },
  {
    "id": "w044",
    "group": "家庭",
    "en": "uncle",
    "ipa": "/ˈʌŋkl/",
    "zh": "叔伯；舅父等",
    "example": "My uncle has a car.",
    "translation": "我的叔叔有一辆车。"
  },
  {
    "id": "w045",
    "group": "家庭",
    "en": "cousin",
    "ipa": "/ˈkʌzn/",
    "zh": "堂兄弟姐妹；表兄弟姐妹",
    "example": "My cousin is ten.",
    "translation": "我的表亲十岁了。"
  },
  {
    "id": "w046",
    "group": "家庭",
    "en": "baby",
    "ipa": "/ˈbeɪbi/",
    "zh": "婴儿",
    "example": "The baby is sleeping.",
    "translation": "宝宝正在睡觉。"
  },
  {
    "id": "w047",
    "group": "家庭",
    "en": "child",
    "ipa": "/tʃaɪld/",
    "zh": "孩子",
    "example": "The child is happy.",
    "translation": "这个孩子很开心。"
  },
  {
    "id": "w048",
    "group": "家庭",
    "en": "son",
    "ipa": "/sʌn/",
    "zh": "儿子",
    "example": "Her son is a student.",
    "translation": "她的儿子是一名学生。"
  },
  {
    "id": "w049",
    "group": "家庭",
    "en": "daughter",
    "ipa": "/ˈdɔːtə/",
    "zh": "女儿",
    "example": "His daughter likes books.",
    "translation": "他的女儿喜欢书。"
  },
  {
    "id": "w050",
    "group": "家庭",
    "en": "husband",
    "ipa": "/ˈhʌzbənd/",
    "zh": "丈夫",
    "example": "Her husband can cook.",
    "translation": "她的丈夫会做饭。"
  },
  {
    "id": "w051",
    "group": "家庭",
    "en": "wife",
    "ipa": "/waɪf/",
    "zh": "妻子",
    "example": "His wife is a doctor.",
    "translation": "他的妻子是一名医生。"
  },
  {
    "id": "w052",
    "group": "家庭",
    "en": "friend",
    "ipa": "/frend/",
    "zh": "朋友",
    "example": "You are my friend.",
    "translation": "你是我的朋友。"
  },
  {
    "id": "w053",
    "group": "家庭",
    "en": "boy",
    "ipa": "/bɔɪ/",
    "zh": "男孩",
    "example": "The boy has a ball.",
    "translation": "这个男孩有一个球。"
  },
  {
    "id": "w054",
    "group": "家庭",
    "en": "girl",
    "ipa": "/ɡɜːl/",
    "zh": "女孩",
    "example": "The girl is reading.",
    "translation": "这个女孩正在读书。"
  },
  {
    "id": "w055",
    "group": "身体",
    "en": "head",
    "ipa": "/hed/",
    "zh": "头",
    "example": "This is my head.",
    "translation": "这是我的头。"
  },
  {
    "id": "w056",
    "group": "身体",
    "en": "hair",
    "ipa": "/heə/",
    "zh": "头发",
    "example": "My hair is black.",
    "translation": "我的头发是黑色的。"
  },
  {
    "id": "w057",
    "group": "身体",
    "en": "face",
    "ipa": "/feɪs/",
    "zh": "脸",
    "example": "Wash your face.",
    "translation": "洗洗你的脸。"
  },
  {
    "id": "w058",
    "group": "身体",
    "en": "eye",
    "ipa": "/aɪ/",
    "zh": "眼睛",
    "example": "My eye is red.",
    "translation": "我的眼睛红了。"
  },
  {
    "id": "w059",
    "group": "身体",
    "en": "ear",
    "ipa": "/ɪə/",
    "zh": "耳朵",
    "example": "My ear hurts.",
    "translation": "我的耳朵疼。"
  },
  {
    "id": "w060",
    "group": "身体",
    "en": "nose",
    "ipa": "/nəʊz/",
    "zh": "鼻子",
    "example": "This is my nose.",
    "translation": "这是我的鼻子。"
  },
  {
    "id": "w061",
    "group": "身体",
    "en": "mouth",
    "ipa": "/maʊθ/",
    "zh": "嘴",
    "example": "Open your mouth.",
    "translation": "张开你的嘴。"
  },
  {
    "id": "w062",
    "group": "身体",
    "en": "tooth",
    "ipa": "/tuːθ/",
    "zh": "牙齿",
    "example": "This is my tooth.",
    "translation": "这是我的牙齿。"
  },
  {
    "id": "w063",
    "group": "身体",
    "en": "tongue",
    "ipa": "/tʌŋ/",
    "zh": "舌头",
    "example": "This is my tongue.",
    "translation": "这是我的舌头。"
  },
  {
    "id": "w064",
    "group": "身体",
    "en": "neck",
    "ipa": "/nek/",
    "zh": "脖子",
    "example": "My neck hurts.",
    "translation": "我的脖子疼。"
  },
  {
    "id": "w065",
    "group": "身体",
    "en": "shoulder",
    "ipa": "/ˈʃəʊldə/",
    "zh": "肩膀",
    "example": "My bag is on my shoulder.",
    "translation": "我的包在肩膀上。"
  },
  {
    "id": "w066",
    "group": "身体",
    "en": "arm",
    "ipa": "/ɑːm/",
    "zh": "手臂",
    "example": "Raise your arm.",
    "translation": "抬起你的手臂。"
  },
  {
    "id": "w067",
    "group": "身体",
    "en": "hand",
    "ipa": "/hænd/",
    "zh": "手",
    "example": "Give me your hand.",
    "translation": "把你的手给我。"
  },
  {
    "id": "w068",
    "group": "身体",
    "en": "finger",
    "ipa": "/ˈfɪŋɡə/",
    "zh": "手指",
    "example": "This is my finger.",
    "translation": "这是我的手指。"
  },
  {
    "id": "w069",
    "group": "身体",
    "en": "leg",
    "ipa": "/leɡ/",
    "zh": "腿",
    "example": "My leg is strong.",
    "translation": "我的腿很强壮。"
  },
  {
    "id": "w070",
    "group": "身体",
    "en": "knee",
    "ipa": "/niː/",
    "zh": "膝盖",
    "example": "My knee hurts.",
    "translation": "我的膝盖疼。"
  },
  {
    "id": "w071",
    "group": "身体",
    "en": "foot",
    "ipa": "/fʊt/",
    "zh": "脚",
    "example": "My foot is small.",
    "translation": "我的脚很小。"
  },
  {
    "id": "w072",
    "group": "身体",
    "en": "toe",
    "ipa": "/təʊ/",
    "zh": "脚趾",
    "example": "My toe hurts.",
    "translation": "我的脚趾疼。"
  },
  {
    "id": "w073",
    "group": "身体",
    "en": "back",
    "ipa": "/bæk/",
    "zh": "背部",
    "example": "My back hurts.",
    "translation": "我的背疼。"
  },
  {
    "id": "w074",
    "group": "身体",
    "en": "stomach",
    "ipa": "/ˈstʌmək/",
    "zh": "胃；肚子",
    "example": "My stomach hurts.",
    "translation": "我的肚子疼。"
  },
  {
    "id": "w075",
    "group": "身体",
    "en": "heart",
    "ipa": "/hɑːt/",
    "zh": "心脏",
    "example": "This is my heart.",
    "translation": "这是我的心脏。"
  },
  {
    "id": "w076",
    "group": "身体",
    "en": "body",
    "ipa": "/ˈbɒdi/",
    "zh": "身体",
    "example": "This is my body.",
    "translation": "这是我的身体。"
  },
  {
    "id": "w077",
    "group": "食物",
    "en": "water",
    "ipa": "/ˈwɔːtə/",
    "zh": "水",
    "example": "I drink water.",
    "translation": "我喝水。"
  },
  {
    "id": "w078",
    "group": "食物",
    "en": "rice",
    "ipa": "/raɪs/",
    "zh": "米饭",
    "example": "I like rice.",
    "translation": "我喜欢米饭。"
  },
  {
    "id": "w079",
    "group": "食物",
    "en": "bread",
    "ipa": "/bred/",
    "zh": "面包",
    "example": "I eat bread for breakfast.",
    "translation": "我早餐吃面包。"
  },
  {
    "id": "w080",
    "group": "食物",
    "en": "milk",
    "ipa": "/mɪlk/",
    "zh": "牛奶",
    "example": "This is a glass of milk.",
    "translation": "这是一杯牛奶。"
  },
  {
    "id": "w081",
    "group": "食物",
    "en": "egg",
    "ipa": "/eɡ/",
    "zh": "鸡蛋",
    "example": "I want an egg.",
    "translation": "我想要一个鸡蛋。"
  },
  {
    "id": "w082",
    "group": "食物",
    "en": "apple",
    "ipa": "/ˈæpl/",
    "zh": "苹果",
    "example": "This apple is sweet.",
    "translation": "这个苹果很甜。"
  },
  {
    "id": "w083",
    "group": "食物",
    "en": "banana",
    "ipa": "/bəˈnɑːnə/",
    "zh": "香蕉",
    "example": "I eat a banana.",
    "translation": "我吃一根香蕉。"
  },
  {
    "id": "w084",
    "group": "食物",
    "en": "orange",
    "ipa": "/ˈɒrɪndʒ/",
    "zh": "橙子；橙色",
    "example": "I want an orange.",
    "translation": "我想要一个橙子。"
  },
  {
    "id": "w085",
    "group": "食物",
    "en": "grape",
    "ipa": "/ɡreɪp/",
    "zh": "葡萄",
    "example": "This grape is sweet.",
    "translation": "这颗葡萄很甜。"
  },
  {
    "id": "w086",
    "group": "食物",
    "en": "pear",
    "ipa": "/peə/",
    "zh": "梨",
    "example": "The pear is green.",
    "translation": "这个梨是绿色的。"
  },
  {
    "id": "w087",
    "group": "食物",
    "en": "peach",
    "ipa": "/piːtʃ/",
    "zh": "桃子",
    "example": "I like this peach.",
    "translation": "我喜欢这个桃子。"
  },
  {
    "id": "w088",
    "group": "食物",
    "en": "lemon",
    "ipa": "/ˈlemən/",
    "zh": "柠檬",
    "example": "The lemon is sour.",
    "translation": "这个柠檬很酸。"
  },
  {
    "id": "w089",
    "group": "食物",
    "en": "beef",
    "ipa": "/biːf/",
    "zh": "牛肉",
    "example": "I like beef.",
    "translation": "我喜欢牛肉。"
  },
  {
    "id": "w090",
    "group": "食物",
    "en": "pork",
    "ipa": "/pɔːk/",
    "zh": "猪肉",
    "example": "We have pork for dinner.",
    "translation": "我们晚餐吃猪肉。"
  },
  {
    "id": "w091",
    "group": "食物",
    "en": "chicken",
    "ipa": "/ˈtʃɪkɪn/",
    "zh": "鸡；鸡肉",
    "example": "I eat chicken and rice.",
    "translation": "我吃鸡肉和米饭。"
  },
  {
    "id": "w092",
    "group": "食物",
    "en": "fish",
    "ipa": "/fɪʃ/",
    "zh": "鱼；鱼肉",
    "example": "The fish is fresh.",
    "translation": "这条鱼很新鲜。"
  },
  {
    "id": "w093",
    "group": "食物",
    "en": "meat",
    "ipa": "/miːt/",
    "zh": "肉",
    "example": "Do you eat meat?",
    "translation": "你吃肉吗？"
  },
  {
    "id": "w094",
    "group": "食物",
    "en": "noodles",
    "ipa": "/ˈnuːdlz/",
    "zh": "面条",
    "example": "I like hot noodles.",
    "translation": "我喜欢热面条。"
  },
  {
    "id": "w095",
    "group": "食物",
    "en": "soup",
    "ipa": "/suːp/",
    "zh": "汤",
    "example": "The soup is hot.",
    "translation": "这碗汤很烫。"
  },
  {
    "id": "w096",
    "group": "食物",
    "en": "vegetable",
    "ipa": "/ˈvedʒtəbl/",
    "zh": "蔬菜",
    "example": "A carrot is a vegetable.",
    "translation": "胡萝卜是一种蔬菜。"
  },
  {
    "id": "w097",
    "group": "食物",
    "en": "carrot",
    "ipa": "/ˈkærət/",
    "zh": "胡萝卜",
    "example": "The carrot is orange.",
    "translation": "这根胡萝卜是橙色的。"
  },
  {
    "id": "w098",
    "group": "食物",
    "en": "potato",
    "ipa": "/pəˈteɪtəʊ/",
    "zh": "土豆",
    "example": "I have a potato.",
    "translation": "我有一个土豆。"
  },
  {
    "id": "w099",
    "group": "食物",
    "en": "tomato",
    "ipa": "/təˈmɑːtəʊ/",
    "zh": "番茄",
    "example": "The tomato is red.",
    "translation": "这个番茄是红色的。"
  },
  {
    "id": "w100",
    "group": "食物",
    "en": "corn",
    "ipa": "/kɔːn/",
    "zh": "玉米",
    "example": "I like corn.",
    "translation": "我喜欢玉米。"
  },
  {
    "id": "w101",
    "group": "食物",
    "en": "cake",
    "ipa": "/keɪk/",
    "zh": "蛋糕",
    "example": "This cake is for you.",
    "translation": "这个蛋糕是给你的。"
  },
  {
    "id": "w102",
    "group": "食物",
    "en": "cookie",
    "ipa": "/ˈkʊki/",
    "zh": "曲奇饼干",
    "example": "May I have a cookie?",
    "translation": "我可以吃一块曲奇饼干吗？"
  },
  {
    "id": "w103",
    "group": "食物",
    "en": "candy",
    "ipa": "/ˈkændi/",
    "zh": "糖果",
    "example": "This candy is sweet.",
    "translation": "这颗糖果很甜。"
  },
  {
    "id": "w104",
    "group": "食物",
    "en": "sugar",
    "ipa": "/ˈʃʊɡə/",
    "zh": "糖",
    "example": "I do not want sugar.",
    "translation": "我不想要糖。"
  },
  {
    "id": "w105",
    "group": "食物",
    "en": "salt",
    "ipa": "/sɔːlt/",
    "zh": "盐",
    "example": "Please pass the salt.",
    "translation": "请把盐递给我。"
  },
  {
    "id": "w106",
    "group": "食物",
    "en": "tea",
    "ipa": "/tiː/",
    "zh": "茶",
    "example": "I like hot tea.",
    "translation": "我喜欢热茶。"
  },
  {
    "id": "w107",
    "group": "食物",
    "en": "coffee",
    "ipa": "/ˈkɒfi/",
    "zh": "咖啡",
    "example": "This coffee is hot.",
    "translation": "这杯咖啡很烫。"
  },
  {
    "id": "w108",
    "group": "食物",
    "en": "juice",
    "ipa": "/dʒuːs/",
    "zh": "果汁",
    "example": "I want some juice.",
    "translation": "我想要一些果汁。"
  },
  {
    "id": "w109",
    "group": "食物",
    "en": "cheese",
    "ipa": "/tʃiːz/",
    "zh": "奶酪",
    "example": "I like bread and cheese.",
    "translation": "我喜欢面包和奶酪。"
  },
  {
    "id": "w110",
    "group": "食物",
    "en": "butter",
    "ipa": "/ˈbʌtə/",
    "zh": "黄油",
    "example": "Put butter on the bread.",
    "translation": "在面包上抹黄油。"
  },
  {
    "id": "w111",
    "group": "动物",
    "en": "cat",
    "ipa": "/kæt/",
    "zh": "猫",
    "example": "The cat is sleeping.",
    "translation": "这只猫正在睡觉。"
  },
  {
    "id": "w112",
    "group": "动物",
    "en": "dog",
    "ipa": "/dɒɡ/",
    "zh": "狗",
    "example": "The dog is friendly.",
    "translation": "这只狗很友好。"
  },
  {
    "id": "w113",
    "group": "动物",
    "en": "bird",
    "ipa": "/bɜːd/",
    "zh": "鸟",
    "example": "A bird is in the tree.",
    "translation": "一只鸟在树上。"
  },
  {
    "id": "w114",
    "group": "动物",
    "en": "duck",
    "ipa": "/dʌk/",
    "zh": "鸭子",
    "example": "The duck is in the water.",
    "translation": "这只鸭子在水里。"
  },
  {
    "id": "w115",
    "group": "动物",
    "en": "hen",
    "ipa": "/hen/",
    "zh": "母鸡",
    "example": "The hen has an egg.",
    "translation": "这只母鸡有一个蛋。"
  },
  {
    "id": "w116",
    "group": "动物",
    "en": "cow",
    "ipa": "/kaʊ/",
    "zh": "奶牛",
    "example": "The cow eats grass.",
    "translation": "这头奶牛吃草。"
  },
  {
    "id": "w117",
    "group": "动物",
    "en": "pig",
    "ipa": "/pɪɡ/",
    "zh": "猪",
    "example": "The pig is pink.",
    "translation": "这头猪是粉色的。"
  },
  {
    "id": "w118",
    "group": "动物",
    "en": "sheep",
    "ipa": "/ʃiːp/",
    "zh": "绵羊",
    "example": "The sheep is white.",
    "translation": "这只绵羊是白色的。"
  },
  {
    "id": "w119",
    "group": "动物",
    "en": "goat",
    "ipa": "/ɡəʊt/",
    "zh": "山羊",
    "example": "The goat is on the hill.",
    "translation": "这只山羊在山上。"
  },
  {
    "id": "w120",
    "group": "动物",
    "en": "horse",
    "ipa": "/hɔːs/",
    "zh": "马",
    "example": "The horse runs fast.",
    "translation": "这匹马跑得快。"
  },
  {
    "id": "w121",
    "group": "动物",
    "en": "rabbit",
    "ipa": "/ˈræbɪt/",
    "zh": "兔子",
    "example": "The rabbit has long ears.",
    "translation": "这只兔子有长耳朵。"
  },
  {
    "id": "w122",
    "group": "动物",
    "en": "mouse",
    "ipa": "/maʊs/",
    "zh": "老鼠",
    "example": "The mouse is small.",
    "translation": "这只老鼠很小。"
  },
  {
    "id": "w123",
    "group": "动物",
    "en": "monkey",
    "ipa": "/ˈmʌŋki/",
    "zh": "猴子",
    "example": "The monkey likes bananas.",
    "translation": "这只猴子喜欢香蕉。"
  },
  {
    "id": "w124",
    "group": "动物",
    "en": "tiger",
    "ipa": "/ˈtaɪɡə/",
    "zh": "老虎",
    "example": "The tiger is big.",
    "translation": "这只老虎很大。"
  },
  {
    "id": "w125",
    "group": "动物",
    "en": "lion",
    "ipa": "/ˈlaɪən/",
    "zh": "狮子",
    "example": "The lion is sleeping.",
    "translation": "这只狮子正在睡觉。"
  },
  {
    "id": "w126",
    "group": "动物",
    "en": "elephant",
    "ipa": "/ˈelɪfənt/",
    "zh": "大象",
    "example": "The elephant has big ears.",
    "translation": "这头大象有大耳朵。"
  },
  {
    "id": "w127",
    "group": "动物",
    "en": "panda",
    "ipa": "/ˈpændə/",
    "zh": "熊猫",
    "example": "The panda eats bamboo.",
    "translation": "这只熊猫吃竹子。"
  },
  {
    "id": "w128",
    "group": "动物",
    "en": "bear",
    "ipa": "/beə/",
    "zh": "熊",
    "example": "The bear is brown.",
    "translation": "这只熊是棕色的。"
  },
  {
    "id": "w129",
    "group": "动物",
    "en": "fox",
    "ipa": "/fɒks/",
    "zh": "狐狸",
    "example": "The fox has a long tail.",
    "translation": "这只狐狸有一条长尾巴。"
  },
  {
    "id": "w130",
    "group": "动物",
    "en": "wolf",
    "ipa": "/wʊlf/",
    "zh": "狼",
    "example": "The wolf is gray.",
    "translation": "这只狼是灰色的。"
  },
  {
    "id": "w131",
    "group": "动物",
    "en": "frog",
    "ipa": "/frɒɡ/",
    "zh": "青蛙",
    "example": "The frog is green.",
    "translation": "这只青蛙是绿色的。"
  },
  {
    "id": "w132",
    "group": "动物",
    "en": "snake",
    "ipa": "/sneɪk/",
    "zh": "蛇",
    "example": "The snake is long.",
    "translation": "这条蛇很长。"
  },
  {
    "id": "w133",
    "group": "动物",
    "en": "turtle",
    "ipa": "/ˈtɜːtl/",
    "zh": "龟",
    "example": "The turtle walks slowly.",
    "translation": "这只龟走得很慢。"
  },
  {
    "id": "w134",
    "group": "动物",
    "en": "bee",
    "ipa": "/biː/",
    "zh": "蜜蜂",
    "example": "The bee is on a flower.",
    "translation": "这只蜜蜂在一朵花上。"
  },
  {
    "id": "w135",
    "group": "日常用品",
    "en": "cup",
    "ipa": "/kʌp/",
    "zh": "杯子",
    "example": "This is my cup.",
    "translation": "这是我的杯子。"
  },
  {
    "id": "w136",
    "group": "日常用品",
    "en": "plate",
    "ipa": "/pleɪt/",
    "zh": "盘子",
    "example": "Put it on the plate.",
    "translation": "把它放在盘子上。"
  },
  {
    "id": "w137",
    "group": "日常用品",
    "en": "bowl",
    "ipa": "/bəʊl/",
    "zh": "碗",
    "example": "The bowl is white.",
    "translation": "这个碗是白色的。"
  },
  {
    "id": "w138",
    "group": "日常用品",
    "en": "spoon",
    "ipa": "/spuːn/",
    "zh": "勺子",
    "example": "I need a spoon.",
    "translation": "我需要一把勺子。"
  },
  {
    "id": "w139",
    "group": "日常用品",
    "en": "fork",
    "ipa": "/fɔːk/",
    "zh": "叉子",
    "example": "This is a fork.",
    "translation": "这是一把叉子。"
  },
  {
    "id": "w140",
    "group": "日常用品",
    "en": "knife",
    "ipa": "/naɪf/",
    "zh": "刀",
    "example": "The knife is sharp.",
    "translation": "这把刀很锋利。"
  },
  {
    "id": "w141",
    "group": "日常用品",
    "en": "bottle",
    "ipa": "/ˈbɒtl/",
    "zh": "瓶子",
    "example": "This bottle is full.",
    "translation": "这个瓶子是满的。"
  },
  {
    "id": "w142",
    "group": "日常用品",
    "en": "bag",
    "ipa": "/bæɡ/",
    "zh": "包",
    "example": "My bag is blue.",
    "translation": "我的包是蓝色的。"
  },
  {
    "id": "w143",
    "group": "日常用品",
    "en": "key",
    "ipa": "/kiː/",
    "zh": "钥匙",
    "example": "Where is my key?",
    "translation": "我的钥匙在哪里？"
  },
  {
    "id": "w144",
    "group": "日常用品",
    "en": "phone",
    "ipa": "/fəʊn/",
    "zh": "电话；手机",
    "example": "This is my phone.",
    "translation": "这是我的手机。"
  },
  {
    "id": "w145",
    "group": "日常用品",
    "en": "clock",
    "ipa": "/klɒk/",
    "zh": "钟",
    "example": "The clock is on the wall.",
    "translation": "钟在墙上。"
  },
  {
    "id": "w146",
    "group": "日常用品",
    "en": "watch",
    "ipa": "/wɒtʃ/",
    "zh": "手表",
    "example": "My watch is new.",
    "translation": "我的手表是新的。"
  },
  {
    "id": "w147",
    "group": "日常用品",
    "en": "bed",
    "ipa": "/bed/",
    "zh": "床",
    "example": "The bed is soft.",
    "translation": "这张床很软。"
  },
  {
    "id": "w148",
    "group": "日常用品",
    "en": "chair",
    "ipa": "/tʃeə/",
    "zh": "椅子",
    "example": "Please sit on the chair.",
    "translation": "请坐在椅子上。"
  },
  {
    "id": "w149",
    "group": "日常用品",
    "en": "table",
    "ipa": "/ˈteɪbl/",
    "zh": "桌子",
    "example": "The cup is on the table.",
    "translation": "杯子在桌子上。"
  },
  {
    "id": "w150",
    "group": "日常用品",
    "en": "door",
    "ipa": "/dɔː/",
    "zh": "门",
    "example": "Please close the door.",
    "translation": "请关门。"
  },
  {
    "id": "w151",
    "group": "日常用品",
    "en": "window",
    "ipa": "/ˈwɪndəʊ/",
    "zh": "窗户",
    "example": "Open the window, please.",
    "translation": "请打开窗户。"
  },
  {
    "id": "w152",
    "group": "日常用品",
    "en": "lamp",
    "ipa": "/læmp/",
    "zh": "灯",
    "example": "The lamp is on.",
    "translation": "灯开着。"
  },
  {
    "id": "w153",
    "group": "日常用品",
    "en": "soap",
    "ipa": "/səʊp/",
    "zh": "肥皂",
    "example": "Wash your hands with soap.",
    "translation": "用肥皂洗手。"
  },
  {
    "id": "w154",
    "group": "日常用品",
    "en": "towel",
    "ipa": "/ˈtaʊəl/",
    "zh": "毛巾",
    "example": "This towel is clean.",
    "translation": "这条毛巾很干净。"
  },
  {
    "id": "w155",
    "group": "日常用品",
    "en": "shirt",
    "ipa": "/ʃɜːt/",
    "zh": "衬衫",
    "example": "My shirt is white.",
    "translation": "我的衬衫是白色的。"
  },
  {
    "id": "w156",
    "group": "日常用品",
    "en": "shoes",
    "ipa": "/ʃuːz/",
    "zh": "鞋子",
    "example": "My shoes are black.",
    "translation": "我的鞋子是黑色的。"
  },
  {
    "id": "w157",
    "group": "日常用品",
    "en": "hat",
    "ipa": "/hæt/",
    "zh": "帽子",
    "example": "I like your hat.",
    "translation": "我喜欢你的帽子。"
  },
  {
    "id": "w158",
    "group": "日常用品",
    "en": "coat",
    "ipa": "/kəʊt/",
    "zh": "外套",
    "example": "Put on your coat.",
    "translation": "穿上你的外套。"
  },
  {
    "id": "w159",
    "group": "日常用品",
    "en": "umbrella",
    "ipa": "/ʌmˈbrelə/",
    "zh": "雨伞",
    "example": "I need an umbrella.",
    "translation": "我需要一把雨伞。"
  },
  {
    "id": "w160",
    "group": "日常用品",
    "en": "mirror",
    "ipa": "/ˈmɪrə/",
    "zh": "镜子",
    "example": "Look in the mirror.",
    "translation": "照照镜子。"
  },
  {
    "id": "w161",
    "group": "常用动作",
    "en": "be",
    "ipa": "/biː/",
    "zh": "是；成为",
    "example": "I want to be a teacher.",
    "translation": "我想成为一名老师。"
  },
  {
    "id": "w162",
    "group": "常用动作",
    "en": "have",
    "ipa": "/hæv/",
    "zh": "有",
    "example": "I have a book.",
    "translation": "我有一本书。"
  },
  {
    "id": "w163",
    "group": "常用动作",
    "en": "do",
    "ipa": "/duː/",
    "zh": "做",
    "example": "I do my homework.",
    "translation": "我做作业。"
  },
  {
    "id": "w164",
    "group": "常用动作",
    "en": "go",
    "ipa": "/ɡəʊ/",
    "zh": "去",
    "example": "I go to school.",
    "translation": "我去学校。"
  },
  {
    "id": "w165",
    "group": "常用动作",
    "en": "come",
    "ipa": "/kʌm/",
    "zh": "来",
    "example": "Come here, please.",
    "translation": "请到这里来。"
  },
  {
    "id": "w166",
    "group": "常用动作",
    "en": "eat",
    "ipa": "/iːt/",
    "zh": "吃",
    "example": "I eat an apple.",
    "translation": "我吃一个苹果。"
  },
  {
    "id": "w167",
    "group": "常用动作",
    "en": "drink",
    "ipa": "/drɪŋk/",
    "zh": "喝",
    "example": "I drink milk.",
    "translation": "我喝牛奶。"
  },
  {
    "id": "w168",
    "group": "常用动作",
    "en": "sleep",
    "ipa": "/sliːp/",
    "zh": "睡觉",
    "example": "I sleep at night.",
    "translation": "我在夜里睡觉。"
  },
  {
    "id": "w169",
    "group": "常用动作",
    "en": "wake",
    "ipa": "/weɪk/",
    "zh": "醒来",
    "example": "I wake up at seven.",
    "translation": "我七点醒来。"
  },
  {
    "id": "w170",
    "group": "常用动作",
    "en": "walk",
    "ipa": "/wɔːk/",
    "zh": "走路",
    "example": "We walk to school.",
    "translation": "我们走路去学校。"
  },
  {
    "id": "w171",
    "group": "常用动作",
    "en": "run",
    "ipa": "/rʌn/",
    "zh": "跑",
    "example": "I can run.",
    "translation": "我会跑步。"
  },
  {
    "id": "w172",
    "group": "常用动作",
    "en": "sit",
    "ipa": "/sɪt/",
    "zh": "坐",
    "example": "Please sit here.",
    "translation": "请坐在这里。"
  },
  {
    "id": "w173",
    "group": "常用动作",
    "en": "stand",
    "ipa": "/stænd/",
    "zh": "站",
    "example": "Please stand up.",
    "translation": "请站起来。"
  },
  {
    "id": "w174",
    "group": "常用动作",
    "en": "read",
    "ipa": "/riːd/",
    "zh": "读；阅读",
    "example": "I read a book.",
    "translation": "我读一本书。"
  },
  {
    "id": "w175",
    "group": "常用动作",
    "en": "write",
    "ipa": "/raɪt/",
    "zh": "写",
    "example": "Write your name, please.",
    "translation": "请写下你的名字。"
  },
  {
    "id": "w176",
    "group": "常用动作",
    "en": "listen",
    "ipa": "/ˈlɪsn/",
    "zh": "听",
    "example": "Listen to me, please.",
    "translation": "请听我说。"
  },
  {
    "id": "w177",
    "group": "常用动作",
    "en": "speak",
    "ipa": "/spiːk/",
    "zh": "说话",
    "example": "I speak Chinese.",
    "translation": "我说中文。"
  },
  {
    "id": "w178",
    "group": "常用动作",
    "en": "look",
    "ipa": "/lʊk/",
    "zh": "看",
    "example": "Look at the sky.",
    "translation": "看天空。"
  },
  {
    "id": "w179",
    "group": "常用动作",
    "en": "see",
    "ipa": "/siː/",
    "zh": "看见",
    "example": "I see a bird.",
    "translation": "我看见一只鸟。"
  },
  {
    "id": "w180",
    "group": "常用动作",
    "en": "like",
    "ipa": "/laɪk/",
    "zh": "喜欢",
    "example": "I like English.",
    "translation": "我喜欢英语。"
  },
  {
    "id": "w181",
    "group": "常用动作",
    "en": "love",
    "ipa": "/lʌv/",
    "zh": "爱",
    "example": "I love my mother.",
    "translation": "我爱我的妈妈。"
  },
  {
    "id": "w182",
    "group": "常用动作",
    "en": "want",
    "ipa": "/wɒnt/",
    "zh": "想要",
    "example": "I want some water.",
    "translation": "我想要一些水。"
  },
  {
    "id": "w183",
    "group": "常用动作",
    "en": "need",
    "ipa": "/niːd/",
    "zh": "需要",
    "example": "I need help.",
    "translation": "我需要帮助。"
  },
  {
    "id": "w184",
    "group": "常用动作",
    "en": "buy",
    "ipa": "/baɪ/",
    "zh": "买",
    "example": "I want to buy a book.",
    "translation": "我想买一本书。"
  },
  {
    "id": "w185",
    "group": "常用动作",
    "en": "give",
    "ipa": "/ɡɪv/",
    "zh": "给",
    "example": "Give me a pen, please.",
    "translation": "请给我一支笔。"
  },
  {
    "id": "w186",
    "group": "常用动作",
    "en": "take",
    "ipa": "/teɪk/",
    "zh": "拿；带走",
    "example": "Take your bag.",
    "translation": "带上你的包。"
  },
  {
    "id": "w187",
    "group": "常用动作",
    "en": "open",
    "ipa": "/ˈəʊpən/",
    "zh": "打开",
    "example": "Open your book.",
    "translation": "打开你的书。"
  },
  {
    "id": "w188",
    "group": "常用动作",
    "en": "close",
    "ipa": "/kləʊz/",
    "zh": "关闭",
    "example": "Close the window.",
    "translation": "关上窗户。"
  },
  {
    "id": "w189",
    "group": "常用动作",
    "en": "wash",
    "ipa": "/wɒʃ/",
    "zh": "洗",
    "example": "Wash your hands.",
    "translation": "洗洗你的手。"
  },
  {
    "id": "w190",
    "group": "常用动作",
    "en": "help",
    "ipa": "/help/",
    "zh": "帮助",
    "example": "Can you help me?",
    "translation": "你能帮助我吗？"
  },
  {
    "id": "w191",
    "group": "学校",
    "en": "school",
    "ipa": "/skuːl/",
    "zh": "学校",
    "example": "My school is near my home.",
    "translation": "我的学校离家很近。"
  },
  {
    "id": "w192",
    "group": "学校",
    "en": "teacher",
    "ipa": "/ˈtiːtʃə/",
    "zh": "老师",
    "example": "My teacher is kind.",
    "translation": "我的老师很和善。"
  },
  {
    "id": "w193",
    "group": "学校",
    "en": "student",
    "ipa": "/ˈstjuːdnt/",
    "zh": "学生",
    "example": "I am a student.",
    "translation": "我是一名学生。"
  },
  {
    "id": "w194",
    "group": "学校",
    "en": "classroom",
    "ipa": "/ˈklɑːsruːm/",
    "zh": "教室",
    "example": "Our classroom is big.",
    "translation": "我们的教室很大。"
  },
  {
    "id": "w195",
    "group": "学校",
    "en": "book",
    "ipa": "/bʊk/",
    "zh": "书",
    "example": "This is an English book.",
    "translation": "这是一本英语书。"
  },
  {
    "id": "w196",
    "group": "学校",
    "en": "pen",
    "ipa": "/pen/",
    "zh": "钢笔；笔",
    "example": "I have a blue pen.",
    "translation": "我有一支蓝色的笔。"
  },
  {
    "id": "w197",
    "group": "学校",
    "en": "pencil",
    "ipa": "/ˈpensl/",
    "zh": "铅笔",
    "example": "This is my pencil.",
    "translation": "这是我的铅笔。"
  },
  {
    "id": "w198",
    "group": "学校",
    "en": "eraser",
    "ipa": "/ɪˈreɪzə/",
    "zh": "橡皮",
    "example": "May I use your eraser?",
    "translation": "我可以用你的橡皮吗？"
  },
  {
    "id": "w199",
    "group": "学校",
    "en": "ruler",
    "ipa": "/ˈruːlə/",
    "zh": "尺子",
    "example": "My ruler is long.",
    "translation": "我的尺子很长。"
  },
  {
    "id": "w200",
    "group": "学校",
    "en": "desk",
    "ipa": "/desk/",
    "zh": "课桌；书桌",
    "example": "My book is on the desk.",
    "translation": "我的书在课桌上。"
  },
  {
    "id": "w201",
    "group": "学校",
    "en": "paper",
    "ipa": "/ˈpeɪpə/",
    "zh": "纸",
    "example": "I need some paper.",
    "translation": "我需要一些纸。"
  },
  {
    "id": "w202",
    "group": "学校",
    "en": "notebook",
    "ipa": "/ˈnəʊtbʊk/",
    "zh": "笔记本",
    "example": "Write in your notebook.",
    "translation": "写在你的笔记本上。"
  },
  {
    "id": "w203",
    "group": "学校",
    "en": "lesson",
    "ipa": "/ˈlesn/",
    "zh": "课",
    "example": "This lesson is easy.",
    "translation": "这节课很简单。"
  },
  {
    "id": "w204",
    "group": "学校",
    "en": "class",
    "ipa": "/klɑːs/",
    "zh": "班级；课",
    "example": "Our class is small.",
    "translation": "我们班人数少。"
  },
  {
    "id": "w205",
    "group": "学校",
    "en": "homework",
    "ipa": "/ˈhəʊmwɜːk/",
    "zh": "家庭作业",
    "example": "I do my homework at home.",
    "translation": "我在家做作业。"
  },
  {
    "id": "w206",
    "group": "学校",
    "en": "question",
    "ipa": "/ˈkwestʃən/",
    "zh": "问题",
    "example": "I have a question.",
    "translation": "我有一个问题。"
  },
  {
    "id": "w207",
    "group": "学校",
    "en": "answer",
    "ipa": "/ˈɑːnsə/",
    "zh": "答案；回答",
    "example": "I know the answer.",
    "translation": "我知道答案。"
  },
  {
    "id": "w208",
    "group": "学校",
    "en": "English",
    "ipa": "/ˈɪŋɡlɪʃ/",
    "zh": "英语",
    "example": "I am learning English.",
    "translation": "我正在学英语。"
  },
  {
    "id": "w209",
    "group": "学校",
    "en": "letter",
    "ipa": "/ˈletə/",
    "zh": "字母；信",
    "example": "A is a letter.",
    "translation": "A 是一个字母。"
  },
  {
    "id": "w210",
    "group": "学校",
    "en": "word",
    "ipa": "/wɜːd/",
    "zh": "单词",
    "example": "This word is easy.",
    "translation": "这个单词很简单。"
  },
  {
    "id": "w211",
    "group": "时间与天气",
    "en": "day",
    "ipa": "/deɪ/",
    "zh": "天；白天",
    "example": "Have a good day!",
    "translation": "祝你今天愉快！"
  },
  {
    "id": "w212",
    "group": "时间与天气",
    "en": "week",
    "ipa": "/wiːk/",
    "zh": "星期；周",
    "example": "There are seven days in a week.",
    "translation": "一周有七天。"
  },
  {
    "id": "w213",
    "group": "时间与天气",
    "en": "month",
    "ipa": "/mʌnθ/",
    "zh": "月",
    "example": "This month is cold.",
    "translation": "这个月很冷。"
  },
  {
    "id": "w214",
    "group": "时间与天气",
    "en": "year",
    "ipa": "/jɪə/",
    "zh": "年",
    "example": "A year has twelve months.",
    "translation": "一年有十二个月。"
  },
  {
    "id": "w215",
    "group": "时间与天气",
    "en": "today",
    "ipa": "/təˈdeɪ/",
    "zh": "今天",
    "example": "Today is a good day.",
    "translation": "今天是美好的一天。"
  },
  {
    "id": "w216",
    "group": "时间与天气",
    "en": "tomorrow",
    "ipa": "/təˈmɒrəʊ/",
    "zh": "明天",
    "example": "See you tomorrow.",
    "translation": "明天见。"
  },
  {
    "id": "w217",
    "group": "时间与天气",
    "en": "yesterday",
    "ipa": "/ˈjestədeɪ/",
    "zh": "昨天",
    "example": "Yesterday was sunny.",
    "translation": "昨天是晴天。"
  },
  {
    "id": "w218",
    "group": "时间与天气",
    "en": "morning",
    "ipa": "/ˈmɔːnɪŋ/",
    "zh": "早晨",
    "example": "I read in the morning.",
    "translation": "我在早晨读书。"
  },
  {
    "id": "w219",
    "group": "时间与天气",
    "en": "afternoon",
    "ipa": "/ˌɑːftəˈnuːn/",
    "zh": "下午",
    "example": "I play in the afternoon.",
    "translation": "我在下午玩耍。"
  },
  {
    "id": "w220",
    "group": "时间与天气",
    "en": "evening",
    "ipa": "/ˈiːvnɪŋ/",
    "zh": "傍晚；晚上",
    "example": "I read in the evening.",
    "translation": "我在晚上读书。"
  },
  {
    "id": "w221",
    "group": "时间与天气",
    "en": "night",
    "ipa": "/naɪt/",
    "zh": "夜晚",
    "example": "I sleep at night.",
    "translation": "我在夜里睡觉。"
  },
  {
    "id": "w222",
    "group": "时间与天气",
    "en": "hour",
    "ipa": "/ˈaʊə/",
    "zh": "小时",
    "example": "I read for an hour.",
    "translation": "我读一个小时的书。"
  },
  {
    "id": "w223",
    "group": "时间与天气",
    "en": "minute",
    "ipa": "/ˈmɪnɪt/",
    "zh": "分钟",
    "example": "Please wait a minute.",
    "translation": "请等一分钟。"
  },
  {
    "id": "w224",
    "group": "时间与天气",
    "en": "weather",
    "ipa": "/ˈweðə/",
    "zh": "天气",
    "example": "The weather is nice.",
    "translation": "天气很好。"
  },
  {
    "id": "w225",
    "group": "时间与天气",
    "en": "sunny",
    "ipa": "/ˈsʌni/",
    "zh": "晴朗的",
    "example": "It is sunny today.",
    "translation": "今天是晴天。"
  },
  {
    "id": "w226",
    "group": "时间与天气",
    "en": "rainy",
    "ipa": "/ˈreɪni/",
    "zh": "下雨的",
    "example": "It is rainy today.",
    "translation": "今天下雨。"
  },
  {
    "id": "w227",
    "group": "时间与天气",
    "en": "cloudy",
    "ipa": "/ˈklaʊdi/",
    "zh": "多云的",
    "example": "It is cloudy today.",
    "translation": "今天多云。"
  },
  {
    "id": "w228",
    "group": "时间与天气",
    "en": "windy",
    "ipa": "/ˈwɪndi/",
    "zh": "有风的",
    "example": "It is windy today.",
    "translation": "今天有风。"
  },
  {
    "id": "w229",
    "group": "时间与天气",
    "en": "hot",
    "ipa": "/hɒt/",
    "zh": "热的",
    "example": "It is hot today.",
    "translation": "今天很热。"
  },
  {
    "id": "w230",
    "group": "时间与天气",
    "en": "cold",
    "ipa": "/kəʊld/",
    "zh": "冷的",
    "example": "It is cold today.",
    "translation": "今天很冷。"
  },
  {
    "id": "w231",
    "group": "方位",
    "en": "left",
    "ipa": "/left/",
    "zh": "左边",
    "example": "Turn left, please.",
    "translation": "请向左转。"
  },
  {
    "id": "w232",
    "group": "方位",
    "en": "right",
    "ipa": "/raɪt/",
    "zh": "右边；正确的",
    "example": "Turn right, please.",
    "translation": "请向右转。"
  },
  {
    "id": "w233",
    "group": "方位",
    "en": "up",
    "ipa": "/ʌp/",
    "zh": "向上",
    "example": "Look up.",
    "translation": "向上看。"
  },
  {
    "id": "w234",
    "group": "方位",
    "en": "down",
    "ipa": "/daʊn/",
    "zh": "向下",
    "example": "Look down.",
    "translation": "向下看。"
  },
  {
    "id": "w235",
    "group": "方位",
    "en": "in",
    "ipa": "/ɪn/",
    "zh": "在……里面",
    "example": "The key is in the bag.",
    "translation": "钥匙在包里。"
  },
  {
    "id": "w236",
    "group": "方位",
    "en": "on",
    "ipa": "/ɒn/",
    "zh": "在……上面",
    "example": "The book is on the table.",
    "translation": "书在桌子上。"
  },
  {
    "id": "w237",
    "group": "方位",
    "en": "under",
    "ipa": "/ˈʌndə/",
    "zh": "在……下面",
    "example": "The cat is under the chair.",
    "translation": "猫在椅子下面。"
  },
  {
    "id": "w238",
    "group": "方位",
    "en": "near",
    "ipa": "/nɪə/",
    "zh": "在……附近",
    "example": "My home is near the school.",
    "translation": "我家在学校附近。"
  },
  {
    "id": "w239",
    "group": "方位",
    "en": "here",
    "ipa": "/hɪə/",
    "zh": "这里",
    "example": "Please come here.",
    "translation": "请到这里来。"
  },
  {
    "id": "w240",
    "group": "方位",
    "en": "there",
    "ipa": "/ðeə/",
    "zh": "那里",
    "example": "The bus stop is there.",
    "translation": "公交车站在那里。"
  }
];

const SENTENCES = [
  {
    "id": "s01",
    "group": "问候",
    "en": "Hello!",
    "zh": "你好！"
  },
  {
    "id": "s02",
    "group": "问候",
    "en": "Good morning!",
    "zh": "早上好！"
  },
  {
    "id": "s03",
    "group": "问候",
    "en": "Good afternoon!",
    "zh": "下午好！"
  },
  {
    "id": "s04",
    "group": "问候",
    "en": "Good evening!",
    "zh": "晚上好！"
  },
  {
    "id": "s05",
    "group": "问候",
    "en": "Good night!",
    "zh": "晚安！"
  },
  {
    "id": "s06",
    "group": "问候",
    "en": "How are you?",
    "zh": "你好吗？"
  },
  {
    "id": "s07",
    "group": "问候",
    "en": "I am fine, thank you.",
    "zh": "我很好，谢谢你。"
  },
  {
    "id": "s08",
    "group": "问候",
    "en": "Nice to meet you.",
    "zh": "很高兴认识你。"
  },
  {
    "id": "s09",
    "group": "问候",
    "en": "See you tomorrow.",
    "zh": "明天见。"
  },
  {
    "id": "s57",
    "group": "礼貌与沟通",
    "en": "Excuse me.",
    "zh": "打扰一下。"
  },
  {
    "id": "s58",
    "group": "礼貌与沟通",
    "en": "I do not understand.",
    "zh": "我不明白。"
  },
  {
    "id": "s17",
    "group": "礼貌与沟通",
    "en": "Please speak slowly.",
    "zh": "请说慢一点。"
  },
  {
    "id": "s59",
    "group": "礼貌与沟通",
    "en": "Could you say that again, please?",
    "zh": "请再说一遍好吗？"
  },
  {
    "id": "s10",
    "group": "自我介绍",
    "en": "My name is Li Ming.",
    "zh": "我叫李明。"
  },
  {
    "id": "s11",
    "group": "自我介绍",
    "en": "What is your name?",
    "zh": "你叫什么名字？"
  },
  {
    "id": "s12",
    "group": "自我介绍",
    "en": "I am from China.",
    "zh": "我来自中国。"
  },
  {
    "id": "s13",
    "group": "自我介绍",
    "en": "Where are you from?",
    "zh": "你来自哪里？"
  },
  {
    "id": "s14",
    "group": "自我介绍",
    "en": "I am a student.",
    "zh": "我是一名学生。"
  },
  {
    "id": "s15",
    "group": "自我介绍",
    "en": "I am learning English.",
    "zh": "我正在学英语。"
  },
  {
    "id": "s16",
    "group": "自我介绍",
    "en": "I speak a little English.",
    "zh": "我会说一点英语。"
  },
  {
    "id": "s26",
    "group": "购物",
    "en": "I need a bag, please.",
    "zh": "请给我一个袋子。"
  },
  {
    "id": "s18",
    "group": "购物",
    "en": "How much is this?",
    "zh": "这个多少钱？"
  },
  {
    "id": "s19",
    "group": "购物",
    "en": "I would like this one.",
    "zh": "我想要这一个。"
  },
  {
    "id": "s20",
    "group": "购物",
    "en": "Do you have a smaller one?",
    "zh": "有小一点的吗？",
    "note": "进阶表达：small / big 是小 / 大，smaller / bigger 是更小 / 更大；one 代指前面说过的东西。可先整句听读。"
  },
  {
    "id": "s21",
    "group": "购物",
    "en": "Do you have a bigger one?",
    "zh": "有大一点的吗？",
    "note": "进阶表达：small / big 是小 / 大，smaller / bigger 是更小 / 更大；one 代指前面说过的东西。可先整句听读。"
  },
  {
    "id": "s22",
    "group": "购物",
    "en": "Can I try it on?",
    "zh": "我可以试穿吗？",
    "note": "进阶表达：try it on 表示试穿它。先学 I need…（我需要……），再把这句当作请求整句记忆。"
  },
  {
    "id": "s23",
    "group": "购物",
    "en": "It is too expensive.",
    "zh": "太贵了。"
  },
  {
    "id": "s24",
    "group": "购物",
    "en": "Can I pay by card?",
    "zh": "我可以刷卡吗？"
  },
  {
    "id": "s25",
    "group": "购物",
    "en": "I am just looking, thank you.",
    "zh": "我只是看看，谢谢。"
  },
  {
    "id": "s27",
    "group": "吃饭",
    "en": "I am hungry.",
    "zh": "我饿了。"
  },
  {
    "id": "s28",
    "group": "吃饭",
    "en": "I am thirsty.",
    "zh": "我渴了。"
  },
  {
    "id": "s29",
    "group": "吃饭",
    "en": "May I see the menu, please?",
    "zh": "请给我看看菜单好吗？"
  },
  {
    "id": "s30",
    "group": "吃饭",
    "en": "I would like some water.",
    "zh": "我想要一些水。"
  },
  {
    "id": "s31",
    "group": "吃饭",
    "en": "I would like some rice.",
    "zh": "我想要一些米饭。"
  },
  {
    "id": "s32",
    "group": "吃饭",
    "en": "No sugar, please.",
    "zh": "请不要加糖。"
  },
  {
    "id": "s33",
    "group": "吃饭",
    "en": "This is delicious.",
    "zh": "这个很好吃。"
  },
  {
    "id": "s34",
    "group": "健康安全（选学）",
    "en": "I am allergic to peanuts.",
    "zh": "我对花生过敏。",
    "note": "选学词块：allergic to 表示“对……过敏”，peanuts 是“花生”。先理解这几个词，再听读整句。"
  },
  {
    "id": "s35",
    "group": "吃饭",
    "en": "May I have the bill, please?",
    "zh": "请帮我结账好吗？"
  },
  {
    "id": "s36",
    "group": "问路",
    "en": "Excuse me, where is the bathroom?",
    "zh": "打扰一下，洗手间在哪里？"
  },
  {
    "id": "s37",
    "group": "问路",
    "en": "Where is the bus stop?",
    "zh": "公交车站在哪里？"
  },
  {
    "id": "s38",
    "group": "问路",
    "en": "How can I get to the station?",
    "zh": "去车站怎么走？"
  },
  {
    "id": "s39",
    "group": "问路",
    "en": "Go straight ahead.",
    "zh": "一直往前走。"
  },
  {
    "id": "s40",
    "group": "问路",
    "en": "Turn left.",
    "zh": "向左转。"
  },
  {
    "id": "s41",
    "group": "问路",
    "en": "Turn right.",
    "zh": "向右转。"
  },
  {
    "id": "s42",
    "group": "问路",
    "en": "Is it far from here?",
    "zh": "离这里远吗？"
  },
  {
    "id": "s43",
    "group": "问路",
    "en": "It is next to the bank.",
    "zh": "它在银行旁边。"
  },
  {
    "id": "s44",
    "group": "问路",
    "en": "Can you show me on the map?",
    "zh": "你能在地图上指给我看吗？"
  },
  {
    "id": "s45",
    "group": "时间日期",
    "en": "What time is it?",
    "zh": "现在几点了？"
  },
  {
    "id": "s46",
    "group": "时间日期",
    "en": "It is eight o'clock.",
    "zh": "现在是八点。"
  },
  {
    "id": "s47",
    "group": "时间日期",
    "en": "What day is it today?",
    "zh": "今天是星期几？"
  },
  {
    "id": "s48",
    "group": "时间日期",
    "en": "Today is Monday.",
    "zh": "今天是星期一。",
    "note": "先到语法页学习“星期与日期”及数字课程的月份、序数词，再尝试替换成自己的日期。"
  },
  {
    "id": "s49",
    "group": "时间日期",
    "en": "What is the date today?",
    "zh": "今天是几月几号？"
  },
  {
    "id": "s50",
    "group": "时间日期",
    "en": "It is June first.",
    "zh": "今天是六月一日。",
    "note": "先到语法页学习“星期与日期”及数字课程的月份、序数词，再尝试替换成自己的日期。"
  },
  {
    "id": "s51",
    "group": "时间日期",
    "en": "When is your birthday?",
    "zh": "你的生日是什么时候？",
    "note": "先到语法页学习“星期与日期”及数字课程的月份、序数词，再尝试替换成自己的日期。"
  },
  {
    "id": "s52",
    "group": "时间日期",
    "en": "See you at nine.",
    "zh": "九点见。"
  },
  {
    "id": "s53",
    "group": "感谢道歉",
    "en": "Thank you very much.",
    "zh": "非常感谢你。"
  },
  {
    "id": "s54",
    "group": "感谢道歉",
    "en": "You are welcome.",
    "zh": "不客气。"
  },
  {
    "id": "s55",
    "group": "感谢道歉",
    "en": "Sorry, I am late.",
    "zh": "对不起，我迟到了。"
  },
  {
    "id": "s56",
    "group": "感谢道歉",
    "en": "That is okay.",
    "zh": "没关系。"
  },
  {
    "id": "s60",
    "group": "感谢道歉",
    "en": "Thank you for your help.",
    "zh": "谢谢你的帮助。"
  }
];
