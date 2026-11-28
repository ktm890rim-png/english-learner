const GRAMMAR_2 = [
  {
    title: "一般过去时：肯定句",
    explain: "一般过去时说过去已经发生的事，常和 yesterday（昨天）、last week（上周）等词一起用。规则动词通常在词尾加 -ed，如 play → played；有些常用动词变化不规则，要单独记，如 go → went、eat → ate。",
    examples: [
      { en: "I walked to the hotel yesterday.", zh: "我昨天步行去了酒店。" },
      { en: "We visited the museum last week.", zh: "我们上周参观了博物馆。" },
      { en: "She went to the airport.", zh: "她去了机场。" },
      { en: "He ate breakfast at seven.", zh: "他七点吃了早餐。" }
    ],
    practice: [
      { q: "把 I play football yesterday. 改正确。", answer: "I played football yesterday." },
      { q: "把 We go to the station last night. 改正确。", answer: "We went to the station last night." },
      { q: "用英文说：她昨天看了地图。", answer: "She looked at the map yesterday." }
    ]
  },
  {
    title: "一般过去时：否定句",
    explain: "过去时的否定句用 did not（缩写 didn't）+ 动词原形。did 已经表示过去，所以后面的动词要用原形：didn't go，不说 didn't went。",
    examples: [
      { en: "I did not take a taxi.", zh: "我没有坐出租车。" },
      { en: "He didn't eat the fish.", zh: "他没有吃鱼。" },
      { en: "They did not visit the beach.", zh: "他们没有去海滩。" },
      { en: "We didn't stay at that hotel.", zh: "我们没有住在那家酒店。" }
    ],
    practice: [
      { q: "把 She called me. 改成否定句。", answer: "She did not call me. / She didn't call me." },
      { q: "把 I went by bus. 改成否定句。", answer: "I did not go by bus. / I didn't go by bus." },
      { q: "用英文说：他们昨天没有买票。", answer: "They did not buy tickets yesterday. / They didn't buy tickets yesterday." }
    ]
  },
  {
    title: "一般过去时：疑问句",
    explain: "询问过去发生的事，把 Did 放在句首，再接主语和动词原形。回答可用 Yes, 主语 did. 或 No, 主语 didn't. 特殊疑问词放在 Did 前面。",
    examples: [
      { en: "Did you see the bus?", zh: "你看见那辆公交车了吗？" },
      { en: "Did she call the hotel?", zh: "她给酒店打电话了吗？" },
      { en: "Where did they eat lunch?", zh: "他们在哪里吃的午饭？" },
      { en: "Yes, we did.", zh: "是的，我们去了。" }
    ],
    practice: [
      { q: "把 You visited the museum. 改成一般疑问句。", answer: "Did you visit the museum?" },
      { q: "回答：Did he take the train?（是的。）", answer: "Yes, he did." },
      { q: "用英文问：你们昨晚住在哪里？", answer: "Where did you stay last night?" }
    ]
  },
  {
    title: "一般将来时：will",
    explain: "will + 动词原形可以说将来会发生的事，也常用于当下作出的决定或主动提出帮忙。will 后面的动词用原形；否定式是 will not（won't），疑问句把 Will 放在句首。",
    examples: [
      { en: "I will call you tomorrow.", zh: "我明天会给你打电话。" },
      { en: "We will take the bus.", zh: "我们将乘坐公交车。" },
      { en: "I will help you with your bag.", zh: "我来帮你拿包。" },
      { en: "Will it rain tomorrow?", zh: "明天会下雨吗？" }
    ],
    practice: [
      { q: "用 will 补全：I ___ (ask) the driver.（我会问司机。）", answer: "I will ask the driver." },
      { q: "把 She will come today. 改成否定句。", answer: "She will not come today. / She won't come today." },
      { q: "用英文说：我们明天会去机场。", answer: "We will go to the airport tomorrow." }
    ]
  },
  {
    title: "一般将来时：be going to",
    explain: "be going to + 动词原形常用来表达已经计划好的事，或根据眼前迹象判断将要发生的事。be 要随主语变化：I am、you/we/they are、he/she/it is。",
    examples: [
      { en: "I am going to visit London next year.", zh: "我计划明年去伦敦。" },
      { en: "She is going to buy a train ticket.", zh: "她打算买一张火车票。" },
      { en: "They are going to stay here tonight.", zh: "他们打算今晚住在这里。" },
      { en: "Look at the clouds. It is going to rain.", zh: "看那些云。天要下雨了。" }
    ],
    practice: [
      { q: "补全：We ___ going to see the city.（我们打算去看看这座城市。）", answer: "We are going to see the city." },
      { q: "补全：He ___ going to take a taxi.（他打算坐出租车。）", answer: "He is going to take a taxi." },
      { q: "用英文说：我打算明天订房间。", answer: "I am going to book a room tomorrow." }
    ]
  },
  {
    title: "will 和 be going to 的简单区别",
    explain: "两种形式都能谈将来。已经有计划时，常用 be going to；临时决定或主动帮忙时，常用 will。根据眼前迹象预测时，也常用 be going to。先学会这两种常见用法即可。",
    examples: [
      { en: "I am going to fly to Canada next year.", zh: "我计划明年坐飞机去加拿大。" },
      { en: "The phone is ringing. I will answer it.", zh: "电话响了。我来接。" },
      { en: "We are going to visit the old town tomorrow.", zh: "我们计划明天参观老城区。" },
      { en: "I will carry your bag.", zh: "我来帮你拿包。" }
    ],
    practice: [
      { q: "选择 will 或 be going to：I have a plan. I ___ stay at this hotel.（我已经有计划。）", answer: "I am going to stay at this hotel." },
      { q: "选择 will 或 be going to：The door is open. I ___ close it.（我现在决定去关门。）", answer: "I will close it." },
      { q: "用 be going to 说：他们计划下周坐火车。", answer: "They are going to take the train next week." }
    ]
  }
];
