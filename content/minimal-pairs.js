const MINIMAL_PAIRS = [
  {
    a: { en: "ship", ipa: "/ʃɪp/", zh: "船", example: "The ship is big.", translation: "这艘船很大。" },
    b: { en: "sheep", ipa: "/ʃiːp/", zh: "绵羊", example: "The sheep is white.", translation: "这只绵羊是白色的。" },
    tip: "ship 的元音短而放松 /ɪ/；sheep 的 /iː/ 更长，嘴角向两边拉。"
  },
  {
    a: { en: "live", ipa: "/lɪv/", zh: "居住；活着", example: "I live in China.", translation: "我住在中国。" },
    b: { en: "leave", ipa: "/liːv/", zh: "离开", example: "We leave at eight.", translation: "我们八点离开。" },
    tip: "live 用短 /ɪ/；leave 用长 /iː/，不要把两个词都读成‘里夫’。"
  },
  {
    a: { en: "sit", ipa: "/sɪt/", zh: "坐", example: "Please sit here.", translation: "请坐这里。" },
    b: { en: "seat", ipa: "/siːt/", zh: "座位", example: "This seat is free.", translation: "这个座位是空的。" },
    tip: "sit 的 /ɪ/ 短；seat 的 /iː/ 长。seat 中的元音要拉长。"
  },
  {
    a: { en: "fill", ipa: "/fɪl/", zh: "装满；填满", example: "Fill the cup with water.", translation: "把杯子装满水。" },
    b: { en: "feel", ipa: "/fiːl/", zh: "感觉", example: "I feel happy.", translation: "我感觉很开心。" },
    tip: "fill 的 /ɪ/ 短；feel 的 /iː/ 长，嘴角向两边展开。"
  },
  {
    a: { en: "light", ipa: "/laɪt/", zh: "灯；光；轻的", example: "Turn on the light.", translation: "打开灯。" },
    b: { en: "right", ipa: "/raɪt/", zh: "右边；正确的", example: "Turn right, please.", translation: "请向右转。" },
    tip: "light 以舌尖靠前的 /l/ 开头；right 以舌头不碰上齿龈的 /r/ 开头。"
  },
  {
    a: { en: "long", ipa: "/lɒŋ/", zh: "长的", example: "The road is long.", translation: "这条路很长。" },
    b: { en: "wrong", ipa: "/rɒŋ/", zh: "错误的", example: "This answer is wrong.", translation: "这个答案是错的。" },
    tip: "long 用舌尖碰上齿龈的 /l/；wrong 用舌头卷起但不碰到的 /r/。"
  },
  {
    a: { en: "rice", ipa: "/raɪs/", zh: "米饭", example: "I would like some rice.", translation: "我想要一些米饭。" },
    b: { en: "lice", ipa: "/laɪs/", zh: "虱子", example: "The child has lice.", translation: "这个孩子有虱子。" },
    tip: "rice 开头是卷舌 /r/；lice 开头是舌尖接触上齿龈的 /l/。"
  },
  {
    a: { en: "very", ipa: "/ˈveri/", zh: "很；非常", example: "The soup is very hot.", translation: "汤非常热。" },
    b: { en: "berry", ipa: "/ˈberi/", zh: "浆果", example: "This berry is sweet.", translation: "这个浆果很甜。" },
    tip: "very 的 /v/ 要让上齿碰下唇并振动；berry 的 /b/ 要双唇闭合后爆破。"
  },
  {
    a: { en: "vest", ipa: "/vest/", zh: "背心", example: "He wears a blue vest.", translation: "他穿着一件蓝色背心。" },
    b: { en: "best", ipa: "/best/", zh: "最好的", example: "This is the best way.", translation: "这是最好的方法。" },
    tip: "vest 的 /v/ 是摩擦音；best 的 /b/ 是双唇爆破音。"
  },
  {
    a: { en: "fan", ipa: "/fæn/", zh: "风扇；迷", example: "The fan is on.", translation: "风扇开着。" },
    b: { en: "van", ipa: "/væn/", zh: "面包车", example: "The van is outside.", translation: "面包车在外面。" },
    tip: "fan 的 /f/ 不振动；van 的 /v/ 要振动，且上齿碰下唇。"
  },
  {
    a: { en: "think", ipa: "/θɪŋk/", zh: "想；认为", example: "I think it is good.", translation: "我认为这很好。" },
    b: { en: "sink", ipa: "/sɪŋk/", zh: "水槽；下沉", example: "The cup is in the sink.", translation: "杯子在水槽里。" },
    tip: "think 的 /θ/ 要把舌尖放在上下齿之间；sink 的 /s/ 舌尖不伸出。"
  },
  {
    a: { en: "three", ipa: "/θriː/", zh: "三", example: "I have three bags.", translation: "我有三个包。" },
    b: { en: "tree", ipa: "/triː/", zh: "树", example: "The tree is tall.", translation: "这棵树很高。" },
    tip: "three 以舌齿音 /θ/ 开头；tree 以 /t/ 开头，舌尖先抵上齿龈。"
  },
  {
    a: { en: "thank", ipa: "/θæŋk/", zh: "感谢", example: "I thank you for your help.", translation: "我感谢你的帮助。" },
    b: { en: "tank", ipa: "/tæŋk/", zh: "坦克；箱", example: "The tank is green.", translation: "这辆坦克是绿色的。" },
    tip: "thank 的舌尖要伸到齿间；tank 的 /t/ 舌尖在上齿龈后。"
  },
  {
    a: { en: "play", ipa: "/pleɪ/", zh: "玩；演奏", example: "Children play outside.", translation: "孩子们在外面玩。" },
    b: { en: "pray", ipa: "/preɪ/", zh: "祈祷", example: "They pray at night.", translation: "他们在晚上祈祷。" },
    tip: "play 的 /l/ 要碰上齿龈；pray 的 /r/ 舌头不碰任何地方。"
  },
  {
    a: { en: "please", ipa: "/pliːz/", zh: "请", example: "Please open the door.", translation: "请打开门。" },
    b: { en: "freeze", ipa: "/friːz/", zh: "冻结；结冰", example: "Water can freeze.", translation: "水会结冰。" },
    tip: "please 中是 /l/；freeze 中是 /r/。注意舌尖的位置不同。"
  },
  {
    a: { en: "cheap", ipa: "/tʃiːp/", zh: "便宜的", example: "This bag is cheap.", translation: "这个包很便宜。" },
    b: { en: "jeep", ipa: "/dʒiːp/", zh: "吉普车", example: "The jeep is new.", translation: "这辆吉普车是新的。" },
    tip: "cheap 的 /tʃ/ 不振动；jeep 的 /dʒ/ 振动。两个音都先闭塞再摩擦。"
  },
  {
    a: { en: "sheep", ipa: "/ʃiːp/", zh: "绵羊", example: "I see a sheep.", translation: "我看见一只绵羊。" },
    b: { en: "cheap", ipa: "/tʃiːp/", zh: "便宜的", example: "The shoes are cheap.", translation: "这双鞋很便宜。" },
    tip: "sheep 以持续摩擦的 /ʃ/ 开头；cheap 以短促的 /tʃ/ 开头。"
  },
  {
    a: { en: "ship", ipa: "/ʃɪp/", zh: "船", example: "The ship is at the port.", translation: "船在港口。" },
    b: { en: "chip", ipa: "/tʃɪp/", zh: "薯片；芯片", example: "I like potato chips.", translation: "我喜欢薯片。" },
    tip: "ship 的开头是长摩擦音 /ʃ/；chip 的开头是短促的 /tʃ/。"
  },
  {
    a: { en: "see", ipa: "/siː/", zh: "看见", example: "I can see the bus.", translation: "我能看见公交车。" },
    b: { en: "she", ipa: "/ʃiː/", zh: "她", example: "She is my friend.", translation: "她是我的朋友。" },
    tip: "see 的 /s/ 舌尖靠近上齿；she 的 /ʃ/ 双唇略圆并向前。"
  },
  {
    a: { en: "sip", ipa: "/sɪp/", zh: "小口喝", example: "Sip the hot tea.", translation: "小口喝热茶。" },
    b: { en: "ship", ipa: "/ʃɪp/", zh: "船", example: "The ship is far away.", translation: "船在很远的地方。" },
    tip: "sip 的 /s/ 声音细；ship 的 /ʃ/ 声音更厚，嘴唇略向前。"
  },
  {
    a: { en: "zoo", ipa: "/zuː/", zh: "动物园", example: "We go to the zoo.", translation: "我们去动物园。" },
    b: { en: "Sue", ipa: "/suː/", zh: "苏（人名）", example: "Sue is my friend.", translation: "苏是我的朋友。" },
    tip: "zoo 的 /z/ 要振动；Sue 的 /s/ 不振动。"
  },
  {
    a: { en: "fan", ipa: "/fæn/", zh: "风扇；迷", example: "I am a fan of music.", translation: "我是音乐迷。" },
    b: { en: "fun", ipa: "/fʌn/", zh: "有趣；乐趣", example: "The game is fun.", translation: "这个游戏很有趣。" },
    tip: "fan 用前元音 /æ/，嘴张大；fun 用中元音 /ʌ/，嘴形更放松。"
  },
  {
    a: { en: "bed", ipa: "/bed/", zh: "床", example: "The baby is in bed.", translation: "宝宝在床上。" },
    b: { en: "bad", ipa: "/bæd/", zh: "坏的；糟糕的", example: "The weather is bad.", translation: "天气很糟糕。" },
    tip: "bed 的 /e/ 嘴张得较小；bad 的 /æ/ 嘴张得更大。"
  },
  {
    a: { en: "men", ipa: "/men/", zh: "男人们", example: "The men are here.", translation: "那些男人在这里。" },
    b: { en: "man", ipa: "/mæn/", zh: "男人", example: "That man is kind.", translation: "那个男人很友善。" },
    tip: "men 用短 /e/；man 用更开口的 /æ/。"
  },
  {
    a: { en: "cap", ipa: "/kæp/", zh: "帽子", example: "I wear a cap.", translation: "我戴一顶帽子。" },
    b: { en: "cup", ipa: "/kʌp/", zh: "杯子", example: "The cup is on the table.", translation: "杯子在桌子上。" },
    tip: "cap 的 /æ/ 嘴张大；cup 的 /ʌ/ 嘴自然放松。"
  },
  {
    a: { en: "hat", ipa: "/hæt/", zh: "帽子", example: "My hat is black.", translation: "我的帽子是黑色的。" },
    b: { en: "hot", ipa: "/hɒt/", zh: "热的", example: "The tea is hot.", translation: "茶很热。" },
    tip: "hat 的 /æ/ 嘴扁而张大；hot 的 /ɒ/ 双唇略圆。"
  },
  {
    a: { en: "full", ipa: "/fʊl/", zh: "满的", example: "The bag is full.", translation: "包是满的。" },
    b: { en: "fool", ipa: "/fuːl/", zh: "傻瓜", example: "Do not be a fool.", translation: "不要当傻瓜。" },
    tip: "full 的 /ʊ/ 短而放松；fool 的 /uː/ 长，双唇更圆。"
  },
  {
    a: { en: "pull", ipa: "/pʊl/", zh: "拉", example: "Pull the door.", translation: "拉门。" },
    b: { en: "pool", ipa: "/puːl/", zh: "游泳池", example: "The pool is clean.", translation: "游泳池很干净。" },
    tip: "pull 的 /ʊ/ 短；pool 的 /uː/ 长，嘴唇向前收圆。"
  },
  {
    a: { en: "cut", ipa: "/kʌt/", zh: "切；割", example: "Cut the apple.", translation: "切苹果。" },
    b: { en: "cart", ipa: "/kɑːt/", zh: "手推车", example: "Put the bags in the cart.", translation: "把包放进手推车。" },
    tip: "cut 的 /ʌ/ 短而居中；cart 的 /ɑː/ 张大嘴并拉长。"
  },
  {
    a: { en: "walk", ipa: "/wɔːk/", zh: "走路", example: "I walk to school.", translation: "我走路去学校。" },
    b: { en: "work", ipa: "/wɜːk/", zh: "工作", example: "I work in a shop.", translation: "我在商店工作。" },
    tip: "walk 的元音 /ɔː/ 双唇圆；work 的 /ɜː/ 嘴唇放松，舌头居中。"
  },
];
