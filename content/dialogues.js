const DIALOGUES = [
  {
    "scene": "机场：出示护照",
    "lines": [
      {
        "speaker": "工作人员",
        "en": "Your passport, please.",
        "zh": "请出示您的护照。"
      },
      {
        "speaker": "旅客",
        "en": "Here you are.",
        "zh": "给您。"
      },
      {
        "speaker": "工作人员",
        "en": "Do you have a bag?",
        "zh": "您有包吗？"
      },
      {
        "speaker": "旅客",
        "en": "Yes, I have one bag.",
        "zh": "有，我有一个包。"
      }
    ]
  },
  {
    "scene": "机场：寻找登机口",
    "lines": [
      {
        "speaker": "旅客",
        "en": "Excuse me. Where is gate ten?",
        "zh": "打扰一下，十号登机口在哪里？"
      },
      {
        "speaker": "工作人员",
        "en": "Go straight. It is on your left.",
        "zh": "直走，就在您的左边。"
      },
      {
        "speaker": "旅客",
        "en": "Is it far?",
        "zh": "远吗？"
      },
      {
        "speaker": "工作人员",
        "en": "No. It is near the shop.",
        "zh": "不远，就在商店附近。"
      }
    ]
  },
  {
    "scene": "机场：寻找行李",
    "lines": [
      {
        "speaker": "旅客",
        "en": "I cannot find my bag.",
        "zh": "我找不到我的包了。"
      },
      {
        "speaker": "工作人员",
        "en": "What color is it?",
        "zh": "它是什么颜色的？"
      },
      {
        "speaker": "旅客",
        "en": "It is black and small.",
        "zh": "它是黑色的，很小。"
      },
      {
        "speaker": "工作人员",
        "en": "Is this your bag?",
        "zh": "这是您的包吗？"
      }
    ]
  },
  {
    "scene": "机场：寻找洗手间",
    "lines": [
      {
        "speaker": "旅客",
        "en": "Excuse me. Where is the toilet?",
        "zh": "打扰一下，洗手间在哪里？"
      },
      {
        "speaker": "工作人员",
        "en": "It is next to the cafe.",
        "zh": "就在咖啡馆旁边。"
      },
      {
        "speaker": "旅客",
        "en": "Thank you for your help.",
        "zh": "谢谢您的帮助。"
      },
      {
        "speaker": "工作人员",
        "en": "You are welcome.",
        "zh": "不客气。"
      }
    ]
  },
  {
    "scene": "酒店：办理入住",
    "lines": [
      {
        "speaker": "前台",
        "en": "Hello. What is your name?",
        "zh": "您好，请问您叫什么名字？"
      },
      {
        "speaker": "旅客",
        "en": "My name is Li.",
        "zh": "我姓李。"
      },
      {
        "speaker": "前台",
        "en": "Your room is number six. Here is your key.",
        "zh": "您的房间是六号房，这是您的钥匙。"
      },
      {
        "speaker": "旅客",
        "en": "Thank you.",
        "zh": "谢谢。"
      }
    ]
  },
  {
    "scene": "酒店：询问早餐",
    "lines": [
      {
        "speaker": "旅客",
        "en": "What time is breakfast?",
        "zh": "早餐是几点？"
      },
      {
        "speaker": "前台",
        "en": "From seven to ten.",
        "zh": "从七点到十点。"
      },
      {
        "speaker": "旅客",
        "en": "Where is it?",
        "zh": "在哪里吃？"
      },
      {
        "speaker": "前台",
        "en": "In the restaurant on this floor.",
        "zh": "在这一层的餐厅里。"
      }
    ]
  },
  {
    "scene": "酒店：索要毛巾",
    "lines": [
      {
        "speaker": "旅客",
        "en": "Can I have a towel, please?",
        "zh": "请给我一条毛巾，好吗？"
      },
      {
        "speaker": "前台",
        "en": "Yes. What is your room number?",
        "zh": "可以，您的房间号是多少？"
      },
      {
        "speaker": "旅客",
        "en": "Room six.",
        "zh": "六号房。"
      },
      {
        "speaker": "前台",
        "en": "I can bring one now.",
        "zh": "我现在可以送一条过去。"
      }
    ]
  },
  {
    "scene": "酒店：办理退房",
    "lines": [
      {
        "speaker": "旅客",
        "en": "I want to check out, please.",
        "zh": "我想退房。"
      },
      {
        "speaker": "前台",
        "en": "May I have your key, please?",
        "zh": "请把钥匙给我，好吗？"
      },
      {
        "speaker": "旅客",
        "en": "Here you are. Can I leave my bag here?",
        "zh": "给您，我可以把包寄存在这里吗？"
      },
      {
        "speaker": "前台",
        "en": "Yes, you can.",
        "zh": "可以。"
      }
    ]
  },
  {
    "scene": "餐厅：寻找座位",
    "lines": [
      {
        "speaker": "服务员",
        "en": "Hello. A table for two?",
        "zh": "您好，两位吗？"
      },
      {
        "speaker": "旅客",
        "en": "Yes, please.",
        "zh": "是的，麻烦您了。"
      },
      {
        "speaker": "服务员",
        "en": "Please sit here.",
        "zh": "请坐这里。"
      },
      {
        "speaker": "旅客",
        "en": "Can we have a menu, please?",
        "zh": "请给我们一份菜单，好吗？"
      }
    ]
  },
  {
    "scene": "餐厅：点餐和饮料",
    "lines": [
      {
        "speaker": "服务员",
        "en": "What would you like?",
        "zh": "您想要点什么？"
      },
      {
        "speaker": "旅客",
        "en": "Rice and chicken, please.",
        "zh": "请给我米饭和鸡肉。"
      },
      {
        "speaker": "服务员",
        "en": "Would you like a drink?",
        "zh": "您想喝点什么吗？"
      },
      {
        "speaker": "旅客",
        "en": "Water, please. No ice.",
        "zh": "请给我水，不加冰。"
      }
    ]
  },
  {
    "scene": "餐厅：结账",
    "lines": [
      {
        "speaker": "旅客",
        "en": "Can I have the bill, please?",
        "zh": "请给我账单，好吗？"
      },
      {
        "speaker": "服务员",
        "en": "Yes. It is ten dollars.",
        "zh": "好的，一共十美元。"
      },
      {
        "speaker": "旅客",
        "en": "Can I pay by card?",
        "zh": "我可以刷卡付款吗？"
      },
      {
        "speaker": "服务员",
        "en": "Yes, you can.",
        "zh": "可以。"
      }
    ]
  },
  {
    "scene": "出租车：前往酒店",
    "lines": [
      {
        "speaker": "司机",
        "en": "Where would you like to go?",
        "zh": "您想去哪里？"
      },
      {
        "speaker": "旅客",
        "en": "To this hotel, please.",
        "zh": "请去这家酒店。"
      },
      {
        "speaker": "司机",
        "en": "Can I see the address?",
        "zh": "我可以看一下地址吗？"
      },
      {
        "speaker": "旅客",
        "en": "Yes. Here it is on my phone.",
        "zh": "可以，就在我的手机上。"
      }
    ]
  },
  {
    "scene": "出租车：询问车费",
    "lines": [
      {
        "speaker": "旅客",
        "en": "How much is it to the airport?",
        "zh": "去机场要多少钱？"
      },
      {
        "speaker": "司机",
        "en": "About twenty dollars.",
        "zh": "大约二十美元。"
      },
      {
        "speaker": "旅客",
        "en": "How long does it take?",
        "zh": "需要多长时间？"
      },
      {
        "speaker": "司机",
        "en": "About thirty minutes.",
        "zh": "大约三十分钟。"
      }
    ]
  },
  {
    "scene": "出租车：停车付款",
    "lines": [
      {
        "speaker": "旅客",
        "en": "Please stop here.",
        "zh": "请在这里停车。"
      },
      {
        "speaker": "司机",
        "en": "Sure. It is eight dollars.",
        "zh": "好的，车费是八美元。"
      },
      {
        "speaker": "旅客",
        "en": "Here you are. Thank you.",
        "zh": "给您，谢谢。"
      },
      {
        "speaker": "司机",
        "en": "Thank you. Have a good day.",
        "zh": "谢谢，祝您今天愉快。"
      }
    ]
  },
  {
    "scene": "商店：询问价格",
    "lines": [
      {
        "speaker": "旅客",
        "en": "How much is this bag?",
        "zh": "这个包多少钱？"
      },
      {
        "speaker": "店员",
        "en": "It is fifteen dollars.",
        "zh": "十五美元。"
      },
      {
        "speaker": "旅客",
        "en": "Do you have a small one?",
        "zh": "你们有小一点的吗？"
      },
      {
        "speaker": "店员",
        "en": "Yes. This one is ten dollars.",
        "zh": "有，这个十美元。"
      }
    ]
  },
  {
    "scene": "商店：试穿衣服",
    "lines": [
      {
        "speaker": "旅客",
        "en": "Can I try this on?",
        "zh": "我可以试穿这件吗？"
      },
      {
        "speaker": "店员",
        "en": "Yes. What size do you need?",
        "zh": "可以，您需要什么尺码？"
      },
      {
        "speaker": "旅客",
        "en": "Small, please.",
        "zh": "请给我小号。"
      },
      {
        "speaker": "店员",
        "en": "Here you are. You can try it on here.",
        "zh": "给您，您可以在这里试穿。"
      }
    ]
  },
  {
    "scene": "商店：购买饮用水",
    "lines": [
      {
        "speaker": "旅客",
        "en": "Do you have water?",
        "zh": "你们有水吗？"
      },
      {
        "speaker": "店员",
        "en": "Yes. It is two dollars.",
        "zh": "有，两美元。"
      },
      {
        "speaker": "旅客",
        "en": "One bottle, please.",
        "zh": "请给我一瓶。"
      },
      {
        "speaker": "店员",
        "en": "Here you are.",
        "zh": "给您。"
      }
    ]
  },
  {
    "scene": "医院：寻求帮助",
    "lines": [
      {
        "speaker": "旅客",
        "en": "I need a doctor, please.",
        "zh": "我需要看医生。"
      },
      {
        "speaker": "接待员",
        "en": "What is your name?",
        "zh": "您叫什么名字？"
      },
      {
        "speaker": "旅客",
        "en": "My name is Li.",
        "zh": "我姓李。"
      },
      {
        "speaker": "接待员",
        "en": "Please sit here. I will get help.",
        "zh": "请坐这里，我去找人帮忙。"
      }
    ]
  },
  {
    "scene": "医院：描述不适",
    "lines": [
      {
        "speaker": "医生",
        "en": "Where does it hurt?",
        "zh": "您哪里疼？"
      },
      {
        "speaker": "旅客",
        "en": "My head hurts.",
        "zh": "我头疼。"
      },
      {
        "speaker": "医生",
        "en": "Do you feel sick?",
        "zh": "您觉得恶心吗？"
      },
      {
        "speaker": "旅客",
        "en": "Yes, I do.",
        "zh": "是的。"
      }
    ]
  },
  {
    "scene": "医院：请求语言帮助",
    "lines": [
      {
        "speaker": "旅客",
        "en": "I do not understand.",
        "zh": "我听不懂。"
      },
      {
        "speaker": "接待员",
        "en": "Do you speak English?",
        "zh": "您会说英语吗？"
      },
      {
        "speaker": "旅客",
        "en": "Only a little. Can someone speak Chinese?",
        "zh": "只会一点点，有人会说中文吗？"
      },
      {
        "speaker": "接待员",
        "en": "I will ask for you.",
        "zh": "我帮您问一下。"
      }
    ]
  }
];
