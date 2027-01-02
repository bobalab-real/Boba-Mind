/* Boba Mind - ISSUE 02：你的曖昧像哪一種甜湯？完整題庫、10 種結果與手繪 SVG 插圖 */
window.BobaSweetSoupData = (function () {
  const INK = "#433229";

  function imgTag(id, alt) {
    return `<img class="bread-art-img" src="/assets/sweet-soup/${id}.png" alt="${alt}手繪水彩插畫" decoding="async" />`;
  }

  const svgs = {
    "hero": imgTag("hero", "暖心甜湯碗"),
    "loading": imgTag("loading", "熬煮曖昧甜湯中"),
    "taro-grass-jelly": imgTag("taro-grass-jelly", "芋圓仙草"),
    "hot-grass-jelly": imgTag("hot-grass-jelly", "燒仙草"),
    "tofu-pudding-boba": imgTag("tofu-pudding-boba", "豆花加粉圓"),
    "red-bean-tangyuan": imgTag("red-bean-tangyuan", "紅豆湯圓"),
    "peanut-soup": imgTag("peanut-soup", "花生仁湯"),
    "mango-pomelo-sago": imgTag("mango-pomelo-sago", "楊枝甘露"),
    "mung-bean-suan": imgTag("mung-bean-suan", "綠豆蒜"),
    "ginger-sweet-potato": imgTag("ginger-sweet-potato", "薑汁地瓜湯"),
    "snow-fungus-lotus": imgTag("snow-fungus-lotus", "銀耳蓮子湯"),
    "aiyu-lemon": imgTag("aiyu-lemon", "愛玉檸檬")
  };

  const questions = [
    {
      id: 1,
      question: "曖昧對象傳訊說「今天好累喔」，你會怎麼回？",
      options: [
        { key: "A", text: "「我在這，想聽你說說怎麼了」", scores: { sweet: 25, heat: 15 }, bobaMood: "shy", bobaReply: "超會接住別人的情緒，心都暖化了 ♡" },
        { key: "B", text: "「要我順路帶杯熱飲去找你嗎？」", scores: { heat: 30, sweet: 15 }, bobaMood: "hype", bobaReply: "順路送熱飲簡直犯規！這球太直太香啦 🧋" },
        { key: "C", text: "先回可愛貼圖試探他回不回", scores: { pull: 25, guard: 10 }, bobaMood: "cool", bobaReply: "用貼圖丟個水花探路，進可攻退可守 ✨" },
        { key: "D", text: "「辛苦了，早點休息明天再聊」", scores: { clarity: 25, guard: 15 }, bobaMood: "melt", bobaReply: "體貼又不打擾的分寸感，剛剛好微甜～" }
      ]
    },
    {
      id: 2,
      question: "發了一則限動，其實只是想看對方會不會來回：",
      options: [
        { key: "A", text: "每十分鐘檢查他看過了沒", scores: { sweet: 25, pull: 15 }, bobaMood: "shy", bobaReply: "偷看觀看名單被我發現了喔，心跳加速中 💓" },
        { key: "B", text: "他沒回我也不說，裝作沒這事", scores: { guard: 25, clarity: 10 }, bobaMood: "melt", bobaReply: "表面平靜如水，心裡其實小小記上一筆對吧～" },
        { key: "C", text: "乾脆直接把限動轉發給他開聊", scores: { heat: 25, pull: 10 }, bobaMood: "hype", bobaReply: "不賭運氣直接出擊！小波霸幫你拍拍手 👏" },
        { key: "D", text: "沒回就算了，原本就一切隨緣", scores: { clarity: 30 }, bobaMood: "cool", bobaReply: "佛系等緣分最自在，省下好多內耗電量 ☁️" }
      ]
    },
    {
      id: 3,
      question: "對方突然消失五小時才回訊息，你第一反應？",
      options: [
        { key: "A", text: "故意晚三小時再回，不能認輸", scores: { pull: 30, guard: 15 }, bobaMood: "cool", bobaReply: "曖昧拉扯大賽開幕！看誰先憋不住氣 😼" },
        { key: "B", text: "心裡微微一涼，默默收回期待", scores: { guard: 25, clarity: 15 }, bobaMood: "melt", bobaReply: "冷掉一咪咪了齁…快來抱抱小波霸回溫 🫂" },
        { key: "C", text: "看到訊息超開心，馬上秒接話", scores: { sweet: 30 }, bobaMood: "shy", bobaReply: "嘴角藏不住啦！這份坦率好可愛 ♡" },
        { key: "D", text: "開玩笑問：「剛剛去拯救世界？」", scores: { heat: 25, pull: 15 }, bobaMood: "hype", bobaReply: "幽默丟球又顯得很在意，高情商大師 ✨" }
      ]
    },
    {
      id: 4,
      question: "單獨並肩散步過馬路，他的手臂不小心碰到你：",
      options: [
        { key: "A", text: "心跳漏拍，假裝沒事悄悄靠近", scores: { sweet: 25, guard: 10 }, bobaMood: "shy", bobaReply: "哇啊臉頰紅通通了！肩膀距離偷偷歸零 💞" },
        { key: "B", text: "嘴上說借過，心裡在偷放煙火", scores: { guard: 25, heat: 15 }, bobaMood: "dizzy", bobaReply: "外面酷酷說借過，裡面煙火炸滿天 🎆" },
        { key: "C", text: "順勢牽住手腕：「車多要牽好」", scores: { heat: 30, sweet: 15 }, bobaMood: "hype", bobaReply: "哎呀這太浪漫了吧！小波霸都要尖叫了 🔥" },
        { key: "D", text: "自然拉開半步距離保持禮貌", scores: { clarity: 30, guard: 10 }, bobaMood: "cool", bobaReply: "邊界感守護者！確認關係前絕不亂暈 🛡️" }
      ]
    },
    {
      id: 5,
      question: "他遞來一匙點心問你要不要吃一口，你的反應？",
      options: [
        { key: "A", text: "直接湊過去吃，還大方誇好吃", scores: { heat: 25, sweet: 20 }, bobaMood: "hype", bobaReply: "甜蜜暴擊！點心有沒有比你們甜呀 😋" },
        { key: "B", text: "有點害羞，拿自己的小湯匙挖", scores: { sweet: 20, guard: 20 }, bobaMood: "shy", bobaReply: "既想吃又害羞的小心機，可愛到融化 🥄" },
        { key: "C", text: "笑問：「這算間接接吻嗎？」", scores: { pull: 30, heat: 15 }, bobaMood: "cool", bobaReply: "這句撩到滿點！對方耳朵大概瞬間紅透 😏" },
        { key: "D", text: "「不用啦，我自己單點一碗吃」", scores: { clarity: 25, guard: 15 }, bobaMood: "melt", bobaReply: "自己的甜湯自己點！清醒派獨立萬歲 🥣" }
      ]
    },
    {
      id: 6,
      question: "發現他跟其他異性朋友互動似乎太熱絡，你會？",
      options: [
        { key: "A", text: "表面微笑不說，心裡悄悄降溫", scores: { guard: 30, clarity: 15 }, bobaMood: "melt", bobaReply: "甜湯要結冰了…別自己悶著難過捏 🧊" },
        { key: "B", text: "直接開口問：「你們認識很久嗎」", scores: { heat: 25, clarity: 20 }, bobaMood: "cool", bobaReply: "有疑惑當場問清楚，不內耗給一百分！" },
        { key: "C", text: "立刻發和自己朋友出遊的限動", scores: { pull: 30 }, bobaMood: "hype", bobaReply: "老娘（or我）也超搶手！這波反將一軍 ✨" },
        { key: "D", text: "心情悶悶的，想等他主動解釋", scores: { sweet: 25, guard: 10 }, bobaMood: "dizzy", bobaReply: "小腦袋開始轉個不停…抱緊小波霸深呼吸 🫧" }
      ]
    },
    {
      id: 7,
      question: "朋友起鬨問「你們是不是快在一起了？」，你回：",
      options: [
        { key: "A", text: "嘴硬秒否認：「只是普通朋友」", scores: { guard: 30, pull: 10 }, bobaMood: "cool", bobaReply: "嘴上死鴨子，心裡是不是在偷笑啊～ 🤭" },
        { key: "B", text: "臉紅笑而不語，悄悄期待成真", scores: { sweet: 30 }, bobaMood: "shy", bobaReply: "笑而不語是最甜的默認！祝福成真 🌸" },
        { key: "C", text: "大方挑眉回：「看他表現囉～」", scores: { pull: 25, heat: 20 }, bobaMood: "hype", bobaReply: "主導權穩穩抓在手裡，氣場超強大 ✨" },
        { key: "D", text: "冷靜說：「還沒確定不急貼標籤」", scores: { clarity: 30 }, bobaMood: "melt", bobaReply: "成熟穩重的感情觀，適合慢慢看清楚 🍵" }
      ]
    },
    {
      id: 8,
      question: "曖昧期間剛好遇上對方生日，你會怎麼準備？",
      options: [
        { key: "A", text: "偷偷買下他曾提過的心動小物", scores: { sweet: 25, guard: 15 }, bobaMood: "shy", bobaReply: "把隨口的話記這麼牢！這份心意超加分 🎁" },
        { key: "B", text: "約吃頓好料，順便寫卡片告白", scores: { heat: 30, sweet: 20 }, bobaMood: "hype", bobaReply: "誠意煮沸直球告白！祝你們甜湯開鍋 💌" },
        { key: "C", text: "送一個有點曖昧又好笑的禮物", scores: { pull: 25, heat: 15 }, bobaMood: "cool", bobaReply: "送禮兼丟梗讓人記一整週，招數很靈耶 😄" },
        { key: "D", text: "簡單請杯飲料，不想讓人有壓力", scores: { clarity: 25, guard: 15 }, bobaMood: "cozy", bobaReply: "微糖貼心不踩壓力線，剛剛好的紳士淑女風 🧋" }
      ]
    },
    {
      id: 9,
      question: "半夜十一點半他傳：「睡了嗎？出來吃宵夜嗎」",
      options: [
        { key: "A", text: "「等我十分鐘！馬上下樓找你」", scores: { heat: 30, sweet: 15 }, bobaMood: "hype", bobaReply: "熱血滿點衝出門！半夜甜湯最浪漫了 🌙" },
        { key: "B", text: "嘴說都幾點了，人已經在換衣", scores: { guard: 25, sweet: 20 }, bobaMood: "shy", bobaReply: "身體比嘴巴誠實一百倍，可愛到不行～ 🧥" },
        { key: "C", text: "「你親自來接我再考慮看看～」", scores: { pull: 30, heat: 10 }, bobaMood: "cool", bobaReply: "嬌俏小推拉！考驗他的行動力夠不夠 🚗" },
        { key: "D", text: "「太晚了啦，改天約早午餐吧」", scores: { clarity: 30 }, bobaMood: "melt", bobaReply: "睡飽優先！真正的喜歡才不挑半夜試探 🛏️" }
      ]
    },
    {
      id: 10,
      question: "要是對方突然忽冷忽熱一整週，你最終會？",
      options: [
        { key: "A", text: "瞬間結凍封心，沒溫度我就走", scores: { guard: 25, clarity: 25 }, bobaMood: "cool", bobaReply: "及時止損帥呆了！你值得一直溫熱的人 ✨" },
        { key: "B", text: "受不了直接攤牌問清楚他心意", scores: { heat: 25, clarity: 25 }, bobaMood: "hype", bobaReply: "痛快直球不拖泥帶水！給你一個勇氣抱 🫶" },
        { key: "C", text: "跟著一起冷，看誰先忍不住找誰", scores: { pull: 30, guard: 15 }, bobaMood: "dizzy", bobaReply: "這場冰塊耐力賽好揪心啊…別餓壞自己 🧊" },
        { key: "D", text: "忍不住胡思亂想哪裡做不好", scores: { sweet: 30 }, bobaMood: "shy", bobaReply: "不是你的錯喔！來捏捏小波霸忘掉煩惱 🫧" }
      ]
    },
    {
      id: 11,
      question: "你覺得最心動的曖昧互動節奏比較接近哪一種？",
      options: [
        { key: "A", text: "每天睡前聊日常的溫熱陪伴", scores: { sweet: 30, clarity: 10 }, bobaMood: "shy", bobaReply: "像溫熱花生仁湯陪到睡著，好幸福～ 🥜" },
        { key: "B", text: "帶一點眼神火花與嘴砲拉扯感", scores: { pull: 30, heat: 15 }, bobaMood: "hype", bobaReply: "火花四射！每天聊天都像看甜蜜喜劇 ⚡" },
        { key: "C", text: "平時保有空間，見面時再心動", scores: { clarity: 25, guard: 15 }, bobaMood: "cool", bobaReply: "各留呼吸空間又不失驚喜，大人感十足 🌿" },
        { key: "D", text: "喜歡就直球相待，不太想拖戲", scores: { heat: 30, clarity: 15 }, bobaMood: "hype", bobaReply: "乾脆爽朗最省力！喜歡就直接加滿糖 🍋" }
      ]
    },
    {
      id: 12,
      question: "鼓起勇氣想讓關係往前邁一步時，你的風格？",
      options: [
        { key: "A", text: "把滿滿真心熬成熱湯直接端上", scores: { heat: 30, sweet: 25 }, bobaMood: "shy", bobaReply: "熬得透亮又暖心的一碗！就要準備揭曉甜湯囉 🥣" },
        { key: "B", text: "丟顆半開玩笑的球，等他接住", scores: { pull: 25, guard: 15 }, bobaMood: "cool", bobaReply: "這顆球旋轉得好漂亮～看他怎麼接招 🎯" },
        { key: "C", text: "默默對他更好，等他自己察覺", scores: { guard: 25, sweet: 20 }, bobaMood: "cozy", bobaReply: "藏在日常小貼心裡的愛，慢熬卻最濃郁 ♡" },
        { key: "D", text: "確認彼此適合就直接乾脆開口", scores: { clarity: 30, heat: 15 }, bobaMood: "hype", bobaReply: "清醒又勇敢的一步！準備看你的甜湯真相 ✨" }
      ]
    }
  ];

  const results = [
    {
      id: "taro-grass-jelly",
      serial: "NO. 01",
      name: "芋圓仙草",
      subtitle: "慢熱卻越嚼越香的細節控",
      quote: "「慢熱但越嚼越香，曖昧期會默默記住對方每個細節。」",
      keywords: ["細節記憶王", "Q彈慢熱", "外淡內甜"],
      description:
        "你就像一碗料多紮實的芋圓仙草，一開始看起來安安靜靜、甜度不算高，不會一上來就對誰熱情猛衝。但只要進入你的曖昧雷達，你就會偷偷把對方不吃香菜、喜歡幾分糖、下班常搭哪班車全部記在心底！你的喜歡不是瞬間沸騰型，而是越相處越有嚼勁，讓人不知不覺就上癮。",
      bestPair: "豆花加粉圓（步調柔和又真誠，兩個人相處完全沒壓力）",
      pitfall: "楊枝甘露（對方節奏太快太愛推拉，會讓你心累）",
      tip: "偶爾可以把偷偷記住的小貼心直接表現出來，對方會超心動。",
      idealVector: { heat: 65, sweet: 155, pull: 60, guard: 125, clarity: 90 }
    },
    {
      id: "hot-grass-jelly",
      serial: "NO. 02",
      name: "燒仙草",
      subtitle: "給滿安全感但也極度怕冷場",
      quote: "「溫度剛剛好、很有安全感，但冷掉會瞬間結塊。」",
      keywords: ["溫度感控", "冷掉就結塊", "安全感系"],
      description:
        "你在曖昧裡就像剛盛起來的燒仙草，溫度剛好的時候濃郁又暖心，會讓對方覺得跟你聊天超有安全感。但你的心非常怕冷——只要對方開始敷衍、已讀太久或忽冷忽熱，你的防備心就會像冷掉的燒仙草一樣瞬間結成一塊硬凍，從此鎖緊心門頭也不回！",
      bestPair: "花生仁湯（穩定恆溫的溫柔，讓你永遠不用擔心冷掉）",
      pitfall: "綠豆蒜（兩個都很能憋情緒，最後會一起僵在原地）",
      tip: "在感覺快冷掉之前，先給對方一點點真誠的訊號確認看看。",
      idealVector: { heat: 115, sweet: 55, pull: 45, guard: 155, clarity: 125 }
    },
    {
      id: "tofu-pudding-boba",
      serial: "NO. 03",
      name: "豆花加粉圓",
      subtitle: "微糖好相處的柔順派代表",
      quote: "「甜度克制、好相處，最怕遇到忽冷忽熱的已讀亂回。」",
      keywords: ["剛剛好的甜", "好相處體質", "拒絕內耗"],
      description:
        "你的曖昧氣場就像一碗傳統豆花加粉圓，沒有過份濃烈的壓迫感，聊起天來自然又舒服，很快就能讓對方卸下心防。你對感情很真誠但不喜歡無理取鬧，唯一的罩門就是遇到沒有誠意、只會已讀亂回或把你當備胎的人——只要察覺不對等，你就會默默把這碗甜湯收走。",
      bestPair: "芋圓仙草（真誠慢熱的雙向奔赴，越聊越舒服）",
      pitfall: "紅豆湯圓（有時對方太濃烈直衝，會讓你一時不知道怎麼接）",
      tip: "不需要為了配合別人調淡自己的需求，想見面就直接約吧。",
      idealVector: { heat: 75, sweet: 125, pull: 35, guard: 65, clarity: 170 }
    },
    {
      id: "red-bean-tangyuan",
      serial: "NO. 04",
      name: "紅豆湯圓",
      subtitle: "把心意熬到最濃再端出的直球派",
      quote: "「濃烈直球派，喜歡把心意煮透再一次端出來。」",
      keywords: ["炙熱直球", "心意不藏私", "滿分浪漫"],
      description:
        "一旦心動了，你根本藏不住喜歡！你就像滾燙又飽滿的紅豆湯圓，曖昧期眼神都在發亮，想見面就會說想見面、想對對方好就會毫不保留地付出。你討厭猜來猜去的迂迴戰術，寧願把真心熬得又甜又濃一次端到對方面前，談一場乾脆又熱烈的戀愛。",
      bestPair: "薑汁地瓜湯（你的熱烈剛好融化他的傲嬌小防線）",
      pitfall: "銀耳蓮子湯（對方太冷靜慢熟，可能讓你覺得像踢到鐵板）",
      tip: "給滿熱度的同時，也留一點點呼吸空間讓對方消化這份甜。",
      idealVector: { heat: 185, sweet: 175, pull: 35, guard: 35, clarity: 60 }
    },
    {
      id: "peanut-soup",
      serial: "NO. 05",
      name: "花生仁湯",
      subtitle: "細水長流型的溫柔陪伴戀人",
      quote: "「細水長流、越聊越安心，屬於溫柔陪伴型戀人。」",
      keywords: ["溫柔陪伴", "細水長流", "治癒系依戀"],
      description:
        "你不會用刺激的套路讓人心跳亂跳，但你像熬得綿密細緻的花生仁湯，總是在對方最累、最需要的時候安靜出現。你的曖昧期幾乎等於熱戀期前傳，每天早安晚安、傾聽對方抱怨，在日復一日的溫柔裡把喜歡滲進生活。和你在一起，不用演戲也不用害怕被丟下。",
      bestPair: "燒仙草（你溫柔穩定的陪伴，剛好接住對方怕冷的心）",
      pitfall: "愛玉檸檬（太快決定去留的節奏會讓你覺得不夠踏實）",
      tip: "溫柔歸溫柔，也別忘了偶爾製造一點小小曖昧暗示喔。",
      idealVector: { heat: 70, sweet: 195, pull: 30, guard: 50, clarity: 115 }
    },
    {
      id: "mango-pomelo-sago",
      serial: "NO. 06",
      name: "楊枝甘露",
      subtitle: "自帶微酸微甜拉扯感的魅力玩家",
      quote: "「魅力強、節奏明快，曖昧期自帶微酸微甜的拉扯感。」",
      keywords: ["氛圍製造機", "推拉高手", "自帶光芒"],
      description:
        "你就是曖昧市場裡最讓人移不開視線的楊枝甘露！有芒果的甜、葡萄柚的微酸，還有西米露的跳動驚喜。你很懂得接梗、開玩笑與製造粉紅泡泡，幾句輕鬆的互動就能把對方撩得心癢癢。你享受曖昧期的微醺張力，但同時也有自己的節奏，絕不會為誰亂了陣腳。",
      bestPair: "愛玉檸檬（勢均力敵的爽朗過招，互動火花滿點）",
      pitfall: "芋圓仙草（對方太內斂，可能跟不上你的節奏）",
      tip: "拉扯很有趣，但遇到真正喜歡的人記得適時多丟一點定心丸。",
      idealVector: { heat: 145, sweet: 85, pull: 180, guard: 55, clarity: 70 }
    },
    {
      id: "mung-bean-suan",
      serial: "NO. 07",
      name: "綠豆蒜",
      subtitle: "外表低調卻內心滾燙的悶騷派",
      quote: "「外表低調、內心滾燙，喜歡藏起情緒等對方主動發現。」",
      keywords: ["深藏熱度", "極致悶騷", "被動等靠近"],
      description:
        "很多人剛認識你會以為你對感情超淡定，其實你就像那碗表面看起來不起眼、湯匙挖下去卻燙到嚇人的綠豆蒜！你對喜歡的人心裡早就小劇場演了八百集，卻因為拉不下臉或害怕受傷，故意裝作若無其事，甚至用一點小反話測試對方到底有沒有在乎你。",
      bestPair: "紅豆湯圓（需要一個夠主動的直球選手把你這鍋熱湯攪開）",
      pitfall: "燒仙草（兩個人都在等對方先跨出一步，容易錯過）",
      tip: "再不給一點暗示，對方真的會以為你對他沒興趣啦！",
      idealVector: { heat: 95, sweet: 65, pull: 145, guard: 165, clarity: 50 }
    },
    {
      id: "ginger-sweet-potato",
      serial: "NO. 08",
      name: "薑汁地瓜湯",
      subtitle: "嘴硬心軟、越熟越暖的小傲嬌",
      quote: "「嘴硬心軟、有點小傲嬌，越熟越能感受到你的體貼。」",
      keywords: ["嘴硬心軟", "傲嬌反差萌", "暖心護短"],
      description:
        "帶點微微薑辣味的你，面對喜歡的人總是忍不住嘴硬兩句：「誰管你啊」「隨便你啦」，其實下一秒早就替對方把事情悄悄安排妥當！你的地瓜內餡甜得很紮實，只是習慣先用一層小傲嬌保護自己。只要對方讀懂你那句吐槽背後的在乎，就會被你暖到離不開。",
      bestPair: "紅豆湯圓（不怕你的小刺，反而覺得你傲嬌起來超可愛）",
      pitfall: "銀耳蓮子湯（太講求客氣邊界的相處，會讓你更縮回去）",
      tip: "想撒嬌或吃醋的時候，試著把語氣放軟一成試試看！",
      idealVector: { heat: 120, sweet: 125, pull: 95, guard: 145, clarity: 40 }
    },
    {
      id: "snow-fungus-lotus",
      serial: "NO. 09",
      name: "銀耳蓮子湯",
      subtitle: "寧缺勿濫的清醒高標準派",
      quote: "「清醒優雅、邊界感清晰，寧缺勿濫的高標準派。」",
      keywords: ["清醒邊界", "寧缺勿濫", "優雅慢審"],
      description:
        "你就像一盅清透溫潤的銀耳蓮子湯，不管曖昧對象再怎麼會講甜言蜜語，你的腦袋裡永遠有一把清醒的尺。你非常注重相處的禮貌、情緒價值與三觀契合度，不會因為寂寞就隨便將就。看似高冷挑剔，其實只是把溫柔留給真正經得起時間檢驗的人。",
      bestPair: "豆花加粉圓（真誠透明、尊重彼此節奏的舒服關係）",
      pitfall: "楊枝甘露（過多試探與花俏話術會直接被你扣分）",
      tip: "心動偶爾是不講道理的，遇到很真誠的人不妨給一次破例的機會。",
      idealVector: { heat: 50, sweet: 65, pull: 45, guard: 145, clarity: 185 }
    },
    {
      id: "aiyu-lemon",
      serial: "NO. 10",
      name: "愛玉檸檬",
      subtitle: "喜歡就清爽靠近、不合立刻退場",
      quote: "「直覺敏銳、去留果斷，喜歡就清爽靠近、不適合立刻退場。」",
      keywords: ["清爽果斷", "直覺超準", "不拖泥帶水"],
      description:
        "在曖昧裡你最痛恨的就是拖戲與內耗！就像冰涼透亮的愛玉檸檬一樣，酸甜爽口不黏牙。喜歡一個人時你會大方釋出善意、乾脆約見面；但如果發現對方態度敷衍或價值觀不合，你的下船速度比高鐵還快。和你曖昧從不用猜謎，清清楚楚最迷人。",
      bestPair: "楊枝甘露（清爽又直接的雙向互動，談起戀愛超有活力）",
      pitfall: "綠豆蒜（太會憋著不說的類型會讓你很快就想放棄）",
      tip: "有時慢熱的人只是需要多一點時間暖機，可以稍微多等半拍。",
      idealVector: { heat: 145, sweet: 45, pull: 75, guard: 55, clarity: 175 }
    }
  ];

  const config = {
    quizKey: "sweet-soup",
    quizTitle: "你的曖昧像哪一種甜湯？",
    questionsPerRun: 12,
    dimensions: ["heat", "sweet", "pull", "guard", "clarity"],
    statMeta: [
      { key: "heat", label: "滾燙直球", color: "#D88C8E", min: 0, max: 210 },
      { key: "sweet", label: "甜膩依戀", color: "#E6BA67", min: 0, max: 210 },
      { key: "pull", label: "曖昧拉扯", color: "#C6A4CB", min: 0, max: 210 },
      { key: "guard", label: "防備結界", color: "#9C7B65", min: 0, max: 210 },
      { key: "clarity", label: "清醒邊界", color: "#8FA776", min: 0, max: 210 }
    ],
    questions: questions,
    results: results,
    getSvg: (id) => svgs[id] || svgs.hero,
    issueLabel: "BOBA MIND · ISSUE 02",
    kickerText: "你的曖昧就像這碗——",
    boxALabel: "🍯 最佳搭配",
    boxBLabel: "⚡ 容易踩雷",
    boxAKey: "bestPair",
    boxBKey: "pitfall",
    tipKey: "tip",
    filePrefix: "bobamind-soup",
    canonicalUrl: "https://bobamind.com/sweet-soup-test",
    footerDomainLabel: "bobamind.com/sweet-soup-test · Boba Mind 療癒系人格誌",
    loadingSteps: [
      { title: "正在細火慢熬這碗心意...", sub: "測量你的含糖量與試探濃度" },
      { title: "加入配料確認曖昧溫度...", sub: "看看會不會冷掉結塊還是滾燙出鍋" },
      { title: "甜湯上桌！正在盛進小瓷碗", sub: "你的專屬曖昧人設卡馬上揭曉" }
    ],
    getStageLabel: (num) => {
      if (num <= 3) return "準備小鍋・試探今天的溫度";
      if (num <= 6) return "加入配料・觀察曖昧節奏";
      if (num <= 9) return "文火慢煮・看看甜度與拉扯感";
      return "最後攪拌・準備盛碗上桌";
    },
    getHighlights: (item, scores, calcPct) => {
      const sweetPct = calcPct(scores.sweet || 0, { min: 0, max: 210 });
      const pullPct = calcPct(scores.pull || 0, { min: 0, max: 210 });
      return [
        { label: "🍯 甜度指數", value: `${sweetPct}%` },
        { label: "🫧 拉扯指數", value: `${pullPct}%` }
      ];
    },
    buildSocialText: (item, url, scores, calcPct) => {
      const sweetPct = calcPct((scores && scores.sweet) || 0, { min: 0, max: 210 });
      const pullPct = calcPct((scores && scores.pull) || 0, { min: 0, max: 210 });
      const kws = item.keywords.map((k) => `#${k}`).join(" ");
      return [
        `🥣 我在 Boba Mind 測出我的曖昧像【${item.name}】！`,
        item.quote,
        `甜度 ${sweetPct}%・拉扯度 ${pullPct}%｜${kws}`,
        `🍯 最佳搭配：${item.bestPair}`,
        `⚡ 踩雷對象：${item.pitfall}`,
        `來測測你的曖昧是哪碗甜湯 👉 ${url}`,
        "#BobaMind #甜湯曖昧測評"
      ].join("\n");
    },
    buildLinkCopyText: (item) => `我在 Boba Mind 測出我的曖昧像「${item.name}」`
  };

  return { config, svgs };
})();
