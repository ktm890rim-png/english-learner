# Q02 — Chinese translation QA

Date: 2026-11-29 (UTC)

**Verdict: FAIL — one Medium meaning error and three Low naturalness findings (five vocabulary entries affected).** The 60 standalone sentence translations pass this linguistic review.

## Scope and method

Read-only linguistic review of `data.js` in the offline English-learning PWA. Reviewed all **240 WORDS glosses**, all **240 associated example translations**, and all **60 SENTENCES translations** for meaning, ordinary Mandarin usage, and consistency with the English. The auditable sample below records **70 vocabulary entries** spanning every vocabulary group, including all affected entries, plus **60 standalone sentences**; this exceeds the requested 60 words / 30 sentences. Sample selection uses six evenly spaced entries per vocabulary group, supplemented by affected entries. This is a purposive coverage sample, not a statistical estimate of defect prevalence.

Severity: High = seriously misleading or dangerous meaning; Medium = substantive meaning change; Low = understandable but unnatural learner-facing wording. Verdict rule: any unresolved Medium/High error fails; Low findings should also be polished. No High findings.

`app.js:188` renders word glosses and example translations directly; `app.js:201` renders standalone sentence translations directly. Thus the findings are visible learning content. No browser execution, build, offline-cache behavior, IPA, or pronunciation quality is certified by this translation review. Phonetic-example glosses in PHONETICS are outside the counted vocabulary sample.

## Findings and proposed fixes

| ID | Severity | Location / entry | Existing pair | Issue and concrete proposed Chinese fix |
| --- | --- | --- | --- | --- |
| Q02-01 | Medium | [data.js:1952](../data.js#L1952), w115 example (English at line 1951) | “The hen has an egg.” → “这只母鸡下了一个蛋。” | Adds a completed egg-laying action. “Has” expresses possession here; it does not state that the hen laid the egg. Replace the Chinese with **“这只母鸡有一个蛋。”** Retain the existing English for this proposed translation correction. |
| Q02-02 | Low | [data.js:1266](../data.js#L1266) and [data.js:1268](../data.js#L1268), w039 | sister → “姐妹”; “This is my sister.” → “这是我的姐妹。” | “姐妹” is a valid collective dictionary gloss, but this singular family introduction sounds unnatural and can suggest a collective or figurative sisterhood. Prefer gloss **“姐姐；妹妹”** and example **“这是我姐姐。”** Explain in teaching notes that **“这是我妹妹。”** is equally valid: English does not specify relative age. |
| Q02-03 | Low | [data.js:1277](../data.js#L1277), w040 (gloss at line 1275) | “My brother is tall.” → “我的兄弟个子高。” | Understandable, but “我的兄弟” sounds formal, collective, or like a close male friend in this beginner family context. Prefer **“我哥哥个子很高。”** **“我弟弟个子很高。”** is equally valid because English leaves age unspecified. Optional gloss clarification: “哥哥；弟弟”; the existing “兄弟” gloss is not itself a mistranslation. |
| Q02-04 | Low | [data.js:2384](../data.js#L2384), w163; [data.js:2762](../data.js#L2762), w205 | “I do my homework.” → “我做我的家庭作业。”; “I do my homework at home.” → “我在家做家庭作业。” | Literal possessive repetition in the first and repetitive “在家…家庭…” wording in the second make ordinary Mandarin stilted. Replace with **“我做作业。”** and **“我在家做作业。”** respectively. Mandarin naturally infers whose homework is meant. The dictionary gloss homework → “家庭作业” remains acceptable. |

These are proposed corrections only; no application data was edited. The Low findings concern teaching polish, not assertions that the current strings are incomprehensible.

## Acceptable choices checked

- Color-group “gold → 金色” and “silver → 银色” are valid in their group context; missing unrelated dictionary senses is not a defect.
- “grandmother/grandfather” translated as 奶奶/爷爷 in examples is a permissible specific realization of English that leaves maternal/paternal lineage unspecified. Other valid realizations are 外婆/外公. Likewise, selecting an older or younger sibling in a revised example requires acknowledging the English ambiguity.
- s26 “I need a bag, please.” → “请给我一个袋子。” and s35 “May I have the bill, please?” → “请帮我结账好吗？” are idiomatic functional translations in their shopping/restaurant contexts.
- s34 retains the critical allergy meaning: “I am allergic to peanuts.” → “我对花生过敏。”
- s47 correctly asks for the weekday; s49 correctly asks for the calendar date. Polite omissions and idiomatic Chinese wording are not treated as errors simply because they are not literal.

## Recorded word sample

Every row checks both the gloss and the associated example translation. “PASS” means no issue identified in this review, not exhaustive dictionary-sense coverage. A finding ID marks a row requiring attention.

| Entry | Group | Gloss reference | English → Chinese gloss | English example → Chinese translation | Result |
| --- | --- | --- | --- | --- | --- |
| w001 | 数字 | [data.js:924](../data.js#L924) | zero → 零 | The score is zero. → 分数是零。 ([data.js:926](../data.js#L926)) | PASS |
| w005 | 数字 | [data.js:960](../data.js#L960) | four → 四 | We have four chairs. → 我们有四把椅子。 ([data.js:962](../data.js#L962)) | PASS |
| w009 | 数字 | [data.js:996](../data.js#L996) | eight → 八 | I have eight pens. → 我有八支笔。 ([data.js:998](../data.js#L998)) | PASS |
| w014 | 数字 | [data.js:1041](../data.js#L1041) | thirteen → 十三 | She is thirteen years old. → 她十三岁了。 ([data.js:1043](../data.js#L1043)) | PASS |
| w018 | 数字 | [data.js:1077](../data.js#L1077) | seventeen → 十七 | There are seventeen books. → 有十七本书。 ([data.js:1079](../data.js#L1079)) | PASS |
| w022 | 数字 | [data.js:1113](../data.js#L1113) | hundred → 百 | One hundred is a big number. → 一百是一个大数字。 ([data.js:1115](../data.js#L1115)) | PASS |
| w023 | 颜色 | [data.js:1122](../data.js#L1122) | red → 红色 | The apple is red. → 这个苹果是红色的。 ([data.js:1124](../data.js#L1124)) | PASS |
| w025 | 颜色 | [data.js:1140](../data.js#L1140) | yellow → 黄色 | The banana is yellow. → 这根香蕉是黄色的。 ([data.js:1142](../data.js#L1142)) | PASS |
| w027 | 颜色 | [data.js:1158](../data.js#L1158) | black → 黑色 | My bag is black. → 我的包是黑色的。 ([data.js:1160](../data.js#L1160)) | PASS |
| w030 | 颜色 | [data.js:1185](../data.js#L1185) | purple → 紫色 | Her hat is purple. → 她的帽子是紫色的。 ([data.js:1187](../data.js#L1187)) | PASS |
| w032 | 颜色 | [data.js:1203](../data.js#L1203) | gray → 灰色 | The cat is gray. → 这只猫是灰色的。 ([data.js:1205](../data.js#L1205)) | PASS |
| w034 | 颜色 | [data.js:1221](../data.js#L1221) | silver → 银色 | The car is silver. → 这辆车是银色的。 ([data.js:1223](../data.js#L1223)) | PASS |
| w035 | 家庭 | [data.js:1230](../data.js#L1230) | family → 家庭；家人 | I love my family. → 我爱我的家人。 ([data.js:1232](../data.js#L1232)) | PASS |
| w039 | 家庭 | [data.js:1266](../data.js#L1266) | sister → 姐妹 | This is my sister. → 这是我的姐妹。 ([data.js:1268](../data.js#L1268)) | Q02-02 |
| w040 | 家庭 | [data.js:1275](../data.js#L1275) | brother → 兄弟 | My brother is tall. → 我的兄弟个子高。 ([data.js:1277](../data.js#L1277)) | Q02-03 |
| w043 | 家庭 | [data.js:1302](../data.js#L1302) | aunt → 姑母；姨母等 | My aunt is a teacher. → 我的阿姨是一位老师。 ([data.js:1304](../data.js#L1304)) | PASS |
| w046 | 家庭 | [data.js:1329](../data.js#L1329) | baby → 婴儿 | The baby is sleeping. → 宝宝正在睡觉。 ([data.js:1331](../data.js#L1331)) | PASS |
| w050 | 家庭 | [data.js:1365](../data.js#L1365) | husband → 丈夫 | Her husband can cook. → 她的丈夫会做饭。 ([data.js:1367](../data.js#L1367)) | PASS |
| w054 | 家庭 | [data.js:1401](../data.js#L1401) | girl → 女孩 | The girl is reading. → 这个女孩正在读书。 ([data.js:1403](../data.js#L1403)) | PASS |
| w055 | 身体 | [data.js:1410](../data.js#L1410) | head → 头 | This is my head. → 这是我的头。 ([data.js:1412](../data.js#L1412)) | PASS |
| w059 | 身体 | [data.js:1446](../data.js#L1446) | ear → 耳朵 | My ear hurts. → 我的耳朵疼。 ([data.js:1448](../data.js#L1448)) | PASS |
| w063 | 身体 | [data.js:1482](../data.js#L1482) | tongue → 舌头 | This is my tongue. → 这是我的舌头。 ([data.js:1484](../data.js#L1484)) | PASS |
| w068 | 身体 | [data.js:1527](../data.js#L1527) | finger → 手指 | This is my finger. → 这是我的手指。 ([data.js:1529](../data.js#L1529)) | PASS |
| w072 | 身体 | [data.js:1563](../data.js#L1563) | toe → 脚趾 | My toe hurts. → 我的脚趾疼。 ([data.js:1565](../data.js#L1565)) | PASS |
| w076 | 身体 | [data.js:1599](../data.js#L1599) | body → 身体 | Exercise is good for your body. → 运动对你的身体有好处。 ([data.js:1601](../data.js#L1601)) | PASS |
| w077 | 食物 | [data.js:1608](../data.js#L1608) | water → 水 | I drink water. → 我喝水。 ([data.js:1610](../data.js#L1610)) | PASS |
| w084 | 食物 | [data.js:1671](../data.js#L1671) | orange → 橙子；橙色 | I want an orange. → 我想要一个橙子。 ([data.js:1673](../data.js#L1673)) | PASS |
| w090 | 食物 | [data.js:1725](../data.js#L1725) | pork → 猪肉 | We have pork for dinner. → 我们晚餐吃猪肉。 ([data.js:1727](../data.js#L1727)) | PASS |
| w097 | 食物 | [data.js:1788](../data.js#L1788) | carrot → 胡萝卜 | The carrot is orange. → 这根胡萝卜是橙色的。 ([data.js:1790](../data.js#L1790)) | PASS |
| w103 | 食物 | [data.js:1842](../data.js#L1842) | candy → 糖果 | This candy is sweet. → 这颗糖果很甜。 ([data.js:1844](../data.js#L1844)) | PASS |
| w110 | 食物 | [data.js:1905](../data.js#L1905) | butter → 黄油 | Put butter on the bread. → 在面包上抹黄油。 ([data.js:1907](../data.js#L1907)) | PASS |
| w111 | 动物 | [data.js:1914](../data.js#L1914) | cat → 猫 | The cat is sleeping. → 这只猫正在睡觉。 ([data.js:1916](../data.js#L1916)) | PASS |
| w115 | 动物 | [data.js:1950](../data.js#L1950) | hen → 母鸡 | The hen has an egg. → 这只母鸡下了一个蛋。 ([data.js:1952](../data.js#L1952)) | Q02-01 |
| w116 | 动物 | [data.js:1959](../data.js#L1959) | cow → 奶牛 | The cow eats grass. → 这头奶牛吃草。 ([data.js:1961](../data.js#L1961)) | PASS |
| w120 | 动物 | [data.js:1995](../data.js#L1995) | horse → 马 | The horse runs fast. → 这匹马跑得快。 ([data.js:1997](../data.js#L1997)) | PASS |
| w125 | 动物 | [data.js:2040](../data.js#L2040) | lion → 狮子 | The lion is sleeping. → 这只狮子正在睡觉。 ([data.js:2042](../data.js#L2042)) | PASS |
| w129 | 动物 | [data.js:2076](../data.js#L2076) | fox → 狐狸 | The fox has a long tail. → 这只狐狸有一条长尾巴。 ([data.js:2078](../data.js#L2078)) | PASS |
| w134 | 动物 | [data.js:2121](../data.js#L2121) | bee → 蜜蜂 | The bee is on a flower. → 这只蜜蜂在一朵花上。 ([data.js:2123](../data.js#L2123)) | PASS |
| w135 | 日常用品 | [data.js:2130](../data.js#L2130) | cup → 杯子 | This is my cup. → 这是我的杯子。 ([data.js:2132](../data.js#L2132)) | PASS |
| w140 | 日常用品 | [data.js:2175](../data.js#L2175) | knife → 刀 | The knife is sharp. → 这把刀很锋利。 ([data.js:2177](../data.js#L2177)) | PASS |
| w145 | 日常用品 | [data.js:2220](../data.js#L2220) | clock → 钟 | The clock is on the wall. → 钟在墙上。 ([data.js:2222](../data.js#L2222)) | PASS |
| w150 | 日常用品 | [data.js:2265](../data.js#L2265) | door → 门 | Please close the door. → 请关门。 ([data.js:2267](../data.js#L2267)) | PASS |
| w155 | 日常用品 | [data.js:2310](../data.js#L2310) | shirt → 衬衫 | My shirt is white. → 我的衬衫是白色的。 ([data.js:2312](../data.js#L2312)) | PASS |
| w160 | 日常用品 | [data.js:2355](../data.js#L2355) | mirror → 镜子 | Look in the mirror. → 照照镜子。 ([data.js:2357](../data.js#L2357)) | PASS |
| w161 | 常用动作 | [data.js:2364](../data.js#L2364) | be → 是；成为 | I want to be a teacher. → 我想成为一名老师。 ([data.js:2366](../data.js#L2366)) | PASS |
| w163 | 常用动作 | [data.js:2382](../data.js#L2382) | do → 做 | I do my homework. → 我做我的家庭作业。 ([data.js:2384](../data.js#L2384)) | Q02-04 |
| w167 | 常用动作 | [data.js:2418](../data.js#L2418) | drink → 喝 | I drink milk. → 我喝牛奶。 ([data.js:2420](../data.js#L2420)) | PASS |
| w173 | 常用动作 | [data.js:2472](../data.js#L2472) | stand → 站 | Please stand up. → 请站起来。 ([data.js:2474](../data.js#L2474)) | PASS |
| w178 | 常用动作 | [data.js:2517](../data.js#L2517) | look → 看 | Look at the sky. → 看天空。 ([data.js:2519](../data.js#L2519)) | PASS |
| w184 | 常用动作 | [data.js:2571](../data.js#L2571) | buy → 买 | I want to buy a book. → 我想买一本书。 ([data.js:2573](../data.js#L2573)) | PASS |
| w190 | 常用动作 | [data.js:2625](../data.js#L2625) | help → 帮助 | Can you help me? → 你能帮助我吗？ ([data.js:2627](../data.js#L2627)) | PASS |
| w191 | 学校 | [data.js:2634](../data.js#L2634) | school → 学校 | My school is near my home. → 我的学校离家很近。 ([data.js:2636](../data.js#L2636)) | PASS |
| w195 | 学校 | [data.js:2670](../data.js#L2670) | book → 书 | This is an English book. → 这是一本英语书。 ([data.js:2672](../data.js#L2672)) | PASS |
| w199 | 学校 | [data.js:2706](../data.js#L2706) | ruler → 尺子 | My ruler is long. → 我的尺子很长。 ([data.js:2708](../data.js#L2708)) | PASS |
| w202 | 学校 | [data.js:2733](../data.js#L2733) | notebook → 笔记本 | Write in your notebook. → 写在你的笔记本上。 ([data.js:2735](../data.js#L2735)) | PASS |
| w205 | 学校 | [data.js:2760](../data.js#L2760) | homework → 家庭作业 | I do my homework at home. → 我在家做家庭作业。 ([data.js:2762](../data.js#L2762)) | Q02-04 |
| w206 | 学校 | [data.js:2769](../data.js#L2769) | question → 问题 | I have a question. → 我有一个问题。 ([data.js:2771](../data.js#L2771)) | PASS |
| w210 | 学校 | [data.js:2805](../data.js#L2805) | word → 单词 | This word is easy. → 这个单词很简单。 ([data.js:2807](../data.js#L2807)) | PASS |
| w211 | 时间与天气 | [data.js:2814](../data.js#L2814) | day → 天；白天 | Have a good day! → 祝你今天愉快！ ([data.js:2816](../data.js#L2816)) | PASS |
| w215 | 时间与天气 | [data.js:2850](../data.js#L2850) | today → 今天 | Today is a good day. → 今天是美好的一天。 ([data.js:2852](../data.js#L2852)) | PASS |
| w219 | 时间与天气 | [data.js:2886](../data.js#L2886) | afternoon → 下午 | I play in the afternoon. → 我在下午玩耍。 ([data.js:2888](../data.js#L2888)) | PASS |
| w222 | 时间与天气 | [data.js:2913](../data.js#L2913) | hour → 小时 | I read for an hour. → 我读一个小时的书。 ([data.js:2915](../data.js#L2915)) | PASS |
| w226 | 时间与天气 | [data.js:2949](../data.js#L2949) | rainy → 下雨的 | It is rainy today. → 今天下雨。 ([data.js:2951](../data.js#L2951)) | PASS |
| w230 | 时间与天气 | [data.js:2985](../data.js#L2985) | cold → 冷的 | It is cold today. → 今天很冷。 ([data.js:2987](../data.js#L2987)) | PASS |
| w231 | 方位 | [data.js:2994](../data.js#L2994) | left → 左边 | Turn left, please. → 请向左转。 ([data.js:2996](../data.js#L2996)) | PASS |
| w233 | 方位 | [data.js:3012](../data.js#L3012) | up → 向上 | Look up. → 向上看。 ([data.js:3014](../data.js#L3014)) | PASS |
| w235 | 方位 | [data.js:3030](../data.js#L3030) | in → 在……里面 | The key is in the bag. → 钥匙在包里。 ([data.js:3032](../data.js#L3032)) | PASS |
| w236 | 方位 | [data.js:3039](../data.js#L3039) | on → 在……上面 | The book is on the table. → 书在桌子上。 ([data.js:3041](../data.js#L3041)) | PASS |
| w238 | 方位 | [data.js:3057](../data.js#L3057) | near → 在……附近 | My home is near the school. → 我家在学校附近。 ([data.js:3059](../data.js#L3059)) | PASS |
| w240 | 方位 | [data.js:3075](../data.js#L3075) | there → 那里 | The bus stop is there. → 公交车站在那里。 ([data.js:3077](../data.js#L3077)) | PASS |

## Standalone sentence audit — all 60

All 60 retain the intended meaning and are acceptable Mandarin in their stated scenario. No mandatory sentence correction identified.

| Entry | Group | Chinese reference | English | Existing Chinese | Result |
| --- | --- | --- | --- | --- | --- |
| s01 | 问候 | [data.js:3086](../data.js#L3086) | Hello! | 你好！ | PASS |
| s02 | 问候 | [data.js:3092](../data.js#L3092) | Good morning! | 早上好！ | PASS |
| s03 | 问候 | [data.js:3098](../data.js#L3098) | Good afternoon! | 下午好！ | PASS |
| s04 | 问候 | [data.js:3104](../data.js#L3104) | Good evening! | 晚上好！ | PASS |
| s05 | 问候 | [data.js:3110](../data.js#L3110) | Good night! | 晚安！ | PASS |
| s06 | 问候 | [data.js:3116](../data.js#L3116) | How are you? | 你好吗？ | PASS |
| s07 | 问候 | [data.js:3122](../data.js#L3122) | I am fine, thank you. | 我很好，谢谢你。 | PASS |
| s08 | 问候 | [data.js:3128](../data.js#L3128) | Nice to meet you. | 很高兴认识你。 | PASS |
| s09 | 问候 | [data.js:3134](../data.js#L3134) | See you tomorrow. | 明天见。 | PASS |
| s10 | 自我介绍 | [data.js:3140](../data.js#L3140) | My name is Li Ming. | 我叫李明。 | PASS |
| s11 | 自我介绍 | [data.js:3146](../data.js#L3146) | What is your name? | 你叫什么名字？ | PASS |
| s12 | 自我介绍 | [data.js:3152](../data.js#L3152) | I am from China. | 我来自中国。 | PASS |
| s13 | 自我介绍 | [data.js:3158](../data.js#L3158) | Where are you from? | 你来自哪里？ | PASS |
| s14 | 自我介绍 | [data.js:3164](../data.js#L3164) | I am a student. | 我是一名学生。 | PASS |
| s15 | 自我介绍 | [data.js:3170](../data.js#L3170) | I am learning English. | 我正在学英语。 | PASS |
| s16 | 自我介绍 | [data.js:3176](../data.js#L3176) | I speak a little English. | 我会说一点英语。 | PASS |
| s17 | 自我介绍 | [data.js:3182](../data.js#L3182) | Please speak slowly. | 请说慢一点。 | PASS |
| s18 | 购物 | [data.js:3188](../data.js#L3188) | How much is this? | 这个多少钱？ | PASS |
| s19 | 购物 | [data.js:3194](../data.js#L3194) | I would like this one. | 我想要这一个。 | PASS |
| s20 | 购物 | [data.js:3200](../data.js#L3200) | Do you have a smaller one? | 有小一点的吗？ | PASS |
| s21 | 购物 | [data.js:3206](../data.js#L3206) | Do you have a bigger one? | 有大一点的吗？ | PASS |
| s22 | 购物 | [data.js:3212](../data.js#L3212) | Can I try it on? | 我可以试穿吗？ | PASS |
| s23 | 购物 | [data.js:3218](../data.js#L3218) | It is too expensive. | 太贵了。 | PASS |
| s24 | 购物 | [data.js:3224](../data.js#L3224) | Can I pay by card? | 我可以刷卡吗？ | PASS |
| s25 | 购物 | [data.js:3230](../data.js#L3230) | I am just looking, thank you. | 我只是看看，谢谢。 | PASS |
| s26 | 购物 | [data.js:3236](../data.js#L3236) | I need a bag, please. | 请给我一个袋子。 | PASS |
| s27 | 吃饭 | [data.js:3242](../data.js#L3242) | I am hungry. | 我饿了。 | PASS |
| s28 | 吃饭 | [data.js:3248](../data.js#L3248) | I am thirsty. | 我渴了。 | PASS |
| s29 | 吃饭 | [data.js:3254](../data.js#L3254) | May I see the menu, please? | 请给我看看菜单好吗？ | PASS |
| s30 | 吃饭 | [data.js:3260](../data.js#L3260) | I would like some water. | 我想要一些水。 | PASS |
| s31 | 吃饭 | [data.js:3266](../data.js#L3266) | I would like some rice. | 我想要一些米饭。 | PASS |
| s32 | 吃饭 | [data.js:3272](../data.js#L3272) | No sugar, please. | 请不要加糖。 | PASS |
| s33 | 吃饭 | [data.js:3278](../data.js#L3278) | This is delicious. | 这个很好吃。 | PASS |
| s34 | 吃饭 | [data.js:3284](../data.js#L3284) | I am allergic to peanuts. | 我对花生过敏。 | PASS |
| s35 | 吃饭 | [data.js:3290](../data.js#L3290) | May I have the bill, please? | 请帮我结账好吗？ | PASS |
| s36 | 问路 | [data.js:3296](../data.js#L3296) | Excuse me, where is the bathroom? | 打扰一下，洗手间在哪里？ | PASS |
| s37 | 问路 | [data.js:3302](../data.js#L3302) | Where is the bus stop? | 公交车站在哪里？ | PASS |
| s38 | 问路 | [data.js:3308](../data.js#L3308) | How can I get to the station? | 去车站怎么走？ | PASS |
| s39 | 问路 | [data.js:3314](../data.js#L3314) | Go straight ahead. | 一直往前走。 | PASS |
| s40 | 问路 | [data.js:3320](../data.js#L3320) | Turn left. | 向左转。 | PASS |
| s41 | 问路 | [data.js:3326](../data.js#L3326) | Turn right. | 向右转。 | PASS |
| s42 | 问路 | [data.js:3332](../data.js#L3332) | Is it far from here? | 离这里远吗？ | PASS |
| s43 | 问路 | [data.js:3338](../data.js#L3338) | It is next to the bank. | 它在银行旁边。 | PASS |
| s44 | 问路 | [data.js:3344](../data.js#L3344) | Can you show me on the map? | 你能在地图上指给我看吗？ | PASS |
| s45 | 时间日期 | [data.js:3350](../data.js#L3350) | What time is it? | 现在几点了？ | PASS |
| s46 | 时间日期 | [data.js:3356](../data.js#L3356) | It is eight o'clock. | 现在是八点。 | PASS |
| s47 | 时间日期 | [data.js:3362](../data.js#L3362) | What day is it today? | 今天是星期几？ | PASS |
| s48 | 时间日期 | [data.js:3368](../data.js#L3368) | Today is Monday. | 今天是星期一。 | PASS |
| s49 | 时间日期 | [data.js:3374](../data.js#L3374) | What is the date today? | 今天是几月几号？ | PASS |
| s50 | 时间日期 | [data.js:3380](../data.js#L3380) | It is June first. | 今天是六月一日。 | PASS |
| s51 | 时间日期 | [data.js:3386](../data.js#L3386) | When is your birthday? | 你的生日是什么时候？ | PASS |
| s52 | 时间日期 | [data.js:3392](../data.js#L3392) | See you at nine. | 九点见。 | PASS |
| s53 | 感谢道歉 | [data.js:3398](../data.js#L3398) | Thank you very much. | 非常感谢你。 | PASS |
| s54 | 感谢道歉 | [data.js:3404](../data.js#L3404) | You are welcome. | 不客气。 | PASS |
| s55 | 感谢道歉 | [data.js:3410](../data.js#L3410) | Sorry, I am late. | 对不起，我迟到了。 | PASS |
| s56 | 感谢道歉 | [data.js:3416](../data.js#L3416) | That is okay. | 没关系。 | PASS |
| s57 | 感谢道歉 | [data.js:3422](../data.js#L3422) | Excuse me. | 打扰一下。 | PASS |
| s58 | 感谢道歉 | [data.js:3428](../data.js#L3428) | I do not understand. | 我不明白。 | PASS |
| s59 | 感谢道歉 | [data.js:3434](../data.js#L3434) | Could you say that again, please? | 请再说一遍好吗？ | PASS |
| s60 | 感谢道歉 | [data.js:3440](../data.js#L3440) | Thank you for your help. | 谢谢你的帮助。 | PASS |

## Coverage and read-only verification

| Vocabulary group | Full entries reviewed | Recorded sample |
| --- | ---: | ---: |
| 数字 | 22 | 6 |
| 颜色 | 12 | 6 |
| 家庭 | 20 | 7 |
| 身体 | 22 | 6 |
| 食物 | 34 | 6 |
| 动物 | 24 | 7 |
| 日常用品 | 26 | 6 |
| 常用动作 | 30 | 7 |
| 学校 | 20 | 7 |
| 时间与天气 | 20 | 6 |
| 方位 | 10 | 6 |
| **Total** | **240** | **70** |

No application file was modified. SHA-256 digests of `index.html`, `style.css`, `app.js`, `data.js`, `sw.js`, and `manifest.webmanifest` were captured before report creation and compared after writing. Source references and sample counts were checked against the current `data.js`. The sole task deliverable is `reports/q02-translation-check.md`.

Acceptance requires correcting Q02-01 and reviewing the three Low findings. The verdict covers translation quality only, not overall PWA readiness.
