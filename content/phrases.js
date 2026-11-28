const PHRASES = [
  {
    "en": "Good morning!",
    "zh": "早上好！",
    "scene": "问候：早上见面"
  },
  {
    "en": "Good evening!",
    "zh": "晚上好！",
    "scene": "问候：晚上见面"
  },
  {
    "en": "How are you?",
    "zh": "你好吗？",
    "scene": "问候：询问近况"
  },
  {
    "en": "I'm fine, thanks.",
    "zh": "我很好，谢谢。",
    "scene": "问候：回答近况"
  },
  {
    "en": "Nice to meet you.",
    "zh": "很高兴认识你。",
    "scene": "问候：初次见面"
  },
  {
    "en": "See you later.",
    "zh": "回头见。",
    "scene": "告别：稍后再见"
  },
  {
    "en": "Have a good day!",
    "zh": "祝你今天愉快！",
    "scene": "告别：白天道别"
  },
  {
    "en": "Good night!",
    "zh": "晚安！",
    "scene": "告别：睡前道别"
  },
  {
    "en": "Excuse me.",
    "zh": "打扰一下。",
    "scene": "礼貌：开口询问或借过"
  },
  {
    "en": "Thank you very much.",
    "zh": "非常感谢。",
    "scene": "礼貌：表达感谢"
  },
  {
    "en": "You're welcome.",
    "zh": "不客气。",
    "scene": "礼貌：回应感谢"
  },
  {
    "en": "I'm sorry.",
    "zh": "对不起。",
    "scene": "礼貌：表达歉意"
  },
  {
    "en": "That's OK.",
    "zh": "没关系。",
    "scene": "礼貌：回应道歉"
  },
  {
    "en": "Yes, please.",
    "zh": "好的，麻烦你了。",
    "scene": "礼貌：接受对方提供的东西"
  },
  {
    "en": "No, thank you.",
    "zh": "不用了，谢谢。",
    "scene": "礼貌：婉拒对方提供的东西"
  },
  {
    "en": "After you.",
    "zh": "你先请。",
    "scene": "礼貌：让对方先走"
  },
  {
    "en": "Of course.",
    "zh": "当然可以。",
    "scene": "回应：同意请求"
  },
  {
    "en": "No problem.",
    "zh": "没问题。",
    "scene": "回应：答应帮忙"
  },
  {
    "en": "That sounds good.",
    "zh": "听起来不错。",
    "scene": "回应：赞同建议"
  },
  {
    "en": "That's right.",
    "zh": "对，就是这样。",
    "scene": "回应：确认对方说得对"
  },
  {
    "en": "I think so.",
    "zh": "我想是的。",
    "scene": "回应：不完全确定时表示赞同"
  },
  {
    "en": "I don't think so.",
    "zh": "我想不是。",
    "scene": "回应：不完全确定时表示否定"
  },
  {
    "en": "I'm not sure.",
    "zh": "我不太确定。",
    "scene": "回应：无法确定答案"
  },
  {
    "en": "I don't know.",
    "zh": "我不知道。",
    "scene": "回应：不知道答案"
  },
  {
    "en": "I don't understand.",
    "zh": "我不明白。",
    "scene": "沟通：没有听懂"
  },
  {
    "en": "Please speak slowly.",
    "zh": "请说慢一点。",
    "scene": "沟通：对方说得太快"
  },
  {
    "en": "Please say that again.",
    "zh": "请再说一遍。",
    "scene": "沟通：请求重复"
  },
  {
    "en": "What does this mean?",
    "zh": "这是什么意思？",
    "scene": "沟通：询问所指内容的意思"
  },
  {
    "en": "How do you say this?",
    "zh": "这个怎么说？",
    "scene": "沟通：指着东西询问说法"
  },
  {
    "en": "Please write it down.",
    "zh": "请把它写下来。",
    "scene": "沟通：请对方写下信息"
  },
  {
    "en": "I speak a little English.",
    "zh": "我会说一点英语。",
    "scene": "沟通：说明英语水平"
  },
  {
    "en": "Do you speak Chinese?",
    "zh": "你会说中文吗？",
    "scene": "沟通：寻找中文帮助"
  },
  {
    "en": "Just a moment, please.",
    "zh": "请稍等一下。",
    "scene": "交谈：请对方稍等"
  },
  {
    "en": "Let me see.",
    "zh": "让我看看。",
    "scene": "交谈：查看东西或思考"
  },
  {
    "en": "Here you are.",
    "zh": "给你。",
    "scene": "交谈：把东西递给对方"
  },
  {
    "en": "This one, please.",
    "zh": "请给我这个。",
    "scene": "交谈：指着东西作选择"
  },
  {
    "en": "That one, please.",
    "zh": "请给我那个。",
    "scene": "交谈：选择较远的东西"
  },
  {
    "en": "Like this?",
    "zh": "像这样吗？",
    "scene": "交谈：确认做法"
  },
  {
    "en": "Is this OK?",
    "zh": "这样可以吗？",
    "scene": "交谈：请求确认"
  },
  {
    "en": "That's all, thank you.",
    "zh": "就这些，谢谢。",
    "scene": "交谈：表示不再需要其他东西"
  },
  {
    "en": "Can you help me?",
    "zh": "你能帮帮我吗？",
    "scene": "求助：请求帮助"
  },
  {
    "en": "I need some help.",
    "zh": "我需要一些帮助。",
    "scene": "求助：说明需要帮助"
  },
  {
    "en": "Can I sit here?",
    "zh": "我可以坐这里吗？",
    "scene": "请求：询问能否入座"
  },
  {
    "en": "Can I use this?",
    "zh": "我可以用这个吗？",
    "scene": "请求：借用眼前的东西"
  },
  {
    "en": "Can I have some water?",
    "zh": "可以给我一些水吗？",
    "scene": "请求：要一些水"
  },
  {
    "en": "Can you show me?",
    "zh": "你能指给我看吗？",
    "scene": "请求：请对方指示或示范"
  },
  {
    "en": "Is it free?",
    "zh": "这是免费的吗？",
    "scene": "询问：确认是否收费"
  },
  {
    "en": "What time is it?",
    "zh": "现在几点了？",
    "scene": "询问：问时间"
  },
  {
    "en": "A table for two, please.",
    "zh": "请安排一张两人桌。",
    "scene": "餐厅：两个人用餐"
  },
  {
    "en": "The menu, please.",
    "zh": "请给我菜单。",
    "scene": "餐厅：索要菜单"
  },
  {
    "en": "I'd like some rice, please.",
    "zh": "我想要一些米饭，谢谢。",
    "scene": "餐厅：点米饭"
  },
  {
    "en": "No ice, please.",
    "zh": "请不要加冰。",
    "scene": "餐厅：点饮料时说明要求"
  },
  {
    "en": "No sugar, please.",
    "zh": "请不要加糖。",
    "scene": "餐厅：点饮料时说明要求"
  },
  {
    "en": "Is this hot?",
    "zh": "这个烫吗？",
    "scene": "餐厅：询问食物或饮料的温度"
  },
  {
    "en": "To go, please.",
    "zh": "请打包带走。",
    "scene": "餐厅：选择外带"
  },
  {
    "en": "The bill, please.",
    "zh": "请结账。",
    "scene": "餐厅：用餐后结账"
  },
  {
    "en": "How much is this?",
    "zh": "这个多少钱？",
    "scene": "购物：询问价格"
  },
  {
    "en": "I'm just looking, thanks.",
    "zh": "我只是看看，谢谢。",
    "scene": "购物：回应店员招呼"
  },
  {
    "en": "Can I try it on?",
    "zh": "我可以试穿吗？",
    "scene": "购物：试穿衣服"
  },
  {
    "en": "Do you have a smaller one?",
    "zh": "有小一点的吗？",
    "scene": "购物：询问较小的尺码"
  },
  {
    "en": "Do you have a bigger one?",
    "zh": "有大一点的吗？",
    "scene": "购物：询问较大的尺码"
  },
  {
    "en": "I'll take it.",
    "zh": "我要买这个。",
    "scene": "购物：决定购买"
  },
  {
    "en": "Can I pay by card?",
    "zh": "我可以刷卡吗？",
    "scene": "购物：询问付款方式"
  },
  {
    "en": "A bag, please.",
    "zh": "请给我一个袋子。",
    "scene": "购物：索要购物袋"
  },
  {
    "en": "Where is the toilet?",
    "zh": "洗手间在哪里？",
    "scene": "问路：找洗手间"
  },
  {
    "en": "Where is the bus stop?",
    "zh": "公交车站在哪里？",
    "scene": "问路：找公交车站"
  },
  {
    "en": "Is it near here?",
    "zh": "它在这附近吗？",
    "scene": "问路：确认距离"
  },
  {
    "en": "On the left.",
    "zh": "在左边。",
    "scene": "问路：说明位置"
  },
  {
    "en": "On the right.",
    "zh": "在右边。",
    "scene": "问路：说明位置"
  },
  {
    "en": "Go straight.",
    "zh": "一直往前走。",
    "scene": "问路：指示方向"
  },
  {
    "en": "Does this bus go to the station?",
    "zh": "这辆公交车去车站吗？",
    "scene": "交通：确认公交车方向"
  },
  {
    "en": "Please stop here.",
    "zh": "请在这里停车。",
    "scene": "交通：乘出租车时告知停车位置"
  },
  {
    "en": "I have a room here.",
    "zh": "我在这里有一间房。",
    "scene": "酒店：向前台说明自己是住客"
  },
  {
    "en": "Can I check in?",
    "zh": "我可以办理入住吗？",
    "scene": "酒店：办理入住"
  },
  {
    "en": "Here is my passport.",
    "zh": "这是我的护照。",
    "scene": "酒店：递交护照"
  },
  {
    "en": "What time is breakfast?",
    "zh": "早餐是几点？",
    "scene": "酒店：询问早餐时间"
  },
  {
    "en": "Where is my room?",
    "zh": "我的房间在哪里？",
    "scene": "酒店：寻找房间"
  },
  {
    "en": "The key does not work.",
    "zh": "钥匙打不开门。",
    "scene": "酒店：钥匙无法使用"
  },
  {
    "en": "I need a towel, please.",
    "zh": "请给我一条毛巾。",
    "scene": "酒店：索要毛巾"
  },
  {
    "en": "Can I check out?",
    "zh": "我可以办理退房吗？",
    "scene": "酒店：办理退房"
  }
];
