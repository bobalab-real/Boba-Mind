/* Boba Mind - ISSUE 03：你的靈魂是什麼天氣？完整題庫、10 種結果與手繪 SVG 插圖 */
window.BobaWeatherData = (function () {
  const INK = "#433229";

  function imgTag(id, alt) {
    return `<img class="bread-art-img" src="/assets/weather/${id}.png" alt="${alt}手繪水彩插畫" decoding="async" />`;
  }

  const svgs = {
    "hero": imgTag("hero", "天氣靈魂觀測站"),
    "loading": imgTag("loading", "觀測靈魂微氣候中"),
    "afternoon-thunderstorm": imgTag("afternoon-thunderstorm", "午後雷陣雨"),
    "misty-mountain": imgTag("misty-mountain", "微涼起霧山區"),
    "sunny-then-change": imgTag("sunny-then-change", "午後暖陽但隨時變天"),
    "spring-drizzle": imgTag("spring-drizzle", "綿綿春雨"),
    "crisp-autumn": imgTag("crisp-autumn", "秋高氣爽"),
    "before-typhoon": imgTag("before-typhoon", "颱風前夕"),
    "coastal-clear-sky": imgTag("coastal-clear-sky", "海邊晴空"),
    "winter-sunshine": imgTag("winter-sunshine", "冬日暖陽"),
    "evening-afterglow": imgTag("evening-afterglow", "傍晚火燒雲"),
    "dawn-frost": imgTag("dawn-frost", "凌晨薄霜")
  };

  const questions = [
    {
      id: 1,
      question: "週五下班突遇暴雨又沒帶傘，站在騎樓時會？",
      options: [
        { key: "A", text: "放空聽雨聲，順便滑十分鐘手機", scores: { emotion: 20, radar: 10 }, bobaMood: "melt", bobaReply: "順便聽雨放空也不錯，小波霸陪你躲雨 ☔" },
        { key: "B", text: "早料到了，包包裡一直都有傘", scores: { order: 30, radar: 15 }, bobaMood: "cool", bobaReply: "隨時有備案的超穩大人，太靠譜了吧 ✨" },
        { key: "C", text: "雖然很煩躁，但淋雨跑回家很爽", scores: { impulse: 30, energy: 10 }, bobaMood: "hype", bobaReply: "在雨裡衝鋒太有戲啦！回家要擦乾喔 💨" },
        { key: "D", text: "傳訊息問附近朋友誰也正在躲雨", scores: { energy: 30, emotion: 10 }, bobaMood: "cozy", bobaReply: "下雨立刻召喚群友，隨時都想找伴好溫暖 ♡" }
      ]
    },
    {
      id: 2,
      question: "剛結束一場熱鬧聚會回到家，你通常會：",
      options: [
        { key: "A", text: "瞬間斷電躺上床，誰都不想回", scores: { energy: -10, impulse: 15, radar: 15 }, bobaMood: "melt", bobaReply: "社交電量 0% 關機！趕快撲上被窩充電 🪫" },
        { key: "B", text: "精神超好！再打給閨蜜聊剛才", scores: { energy: 30, emotion: 15 }, bobaMood: "hype", bobaReply: "續攤熱線啟動～體內發電機電力滿格呢 ⚡" },
        { key: "C", text: "卸妝洗澡照表操課，準時睡覺", scores: { order: 30 }, bobaMood: "cool", bobaReply: "超自律收操流程！連皮膚都會感謝你 ✨" },
        { key: "D", text: "情緒突然湧上，想聽歌覺得孤單", scores: { emotion: 30, radar: 15 }, bobaMood: "shy", bobaReply: "熱鬧過後特別敏感齁…我就在這安靜陪你 🎧" }
      ]
    },
    {
      id: 3,
      question: "走進氣氛有點僵的會議或群組，你的雷達：",
      options: [
        { key: "A", text: "一秒察覺誰跟誰不對盤，靜看戲", scores: { radar: 30, order: 10 }, bobaMood: "cool", bobaReply: "人形測謊雷達滴滴作響中，看透不說破 📡" },
        { key: "B", text: "主動講個笑話，想把氣氛救回來", scores: { energy: 30, emotion: 10 }, bobaMood: "hype", bobaReply: "哪裡冷場哪裡有你！溫暖小太陽救場王 ☀️" },
        { key: "C", text: "不管誰在生氣，只看幾點能散會", scores: { order: 25, impulse: 10 }, bobaMood: "melt", bobaReply: "準時下課才是真理！時間到準時登出 🕰️" },
        { key: "D", text: "被低氣壓悶到呼吸不順，好想逃", scores: { emotion: 25, radar: 25 }, bobaMood: "dizzy", bobaReply: "共情天線收太多負能量了啦，快快深呼吸 🌬️" }
      ]
    },
    {
      id: 4,
      question: "週末一整天零行程又沒人找你，你的感受？",
      options: [
        { key: "A", text: "天堂！終於可以安靜泡茶看書", scores: { order: 15, radar: 15, energy: -10 }, bobaMood: "cozy", bobaReply: "安靜獨處才是最高級享受，一起喝杯茶 🍵" },
        { key: "B", text: "完全坐不住，馬上揪人出門逛逛", scores: { energy: 30, impulse: 20 }, bobaMood: "hype", bobaReply: "出門曬太陽去！今天也精力滿滿呢 🌻" },
        { key: "C", text: "滑著限動看別人熱鬧，莫名感傷", scores: { emotion: 30 }, bobaMood: "shy", bobaReply: "放下手機吧～自己在家放空也很珍貴呀 ♡" },
        { key: "D", text: "照計畫把房間收完再去運動", scores: { order: 30, energy: 10 }, bobaMood: "cool", bobaReply: "房間發光心情也亮了！好有秩序感 ✨" }
      ]
    },
    {
      id: 5,
      question: "委屈累積到臨界點時，你比較常用哪種宣洩？",
      options: [
        { key: "A", text: "躲起來大哭罵完，十分鐘後沒事", scores: { impulse: 30, emotion: 20 }, bobaMood: "dizzy", bobaReply: "像雷陣雨豪爽哭完馬上放晴，超真實 ⚡" },
        { key: "B", text: "一個人去散步吹風，冷靜消化完", scores: { order: 25, energy: -10 }, bobaMood: "cool", bobaReply: "吹吹微風把壞心情吹散，好溫柔的自我消化 🍃" },
        { key: "C", text: "表面不講，整晚反覆重播是不是我的錯", scores: { radar: 30, emotion: 25 }, bobaMood: "shy", bobaReply: "別總是檢討自己了啦，小波霸站你這邊 🫂" },
        { key: "D", text: "找信任的朋友邊吃炸物邊大吐苦水", scores: { energy: 25, emotion: 20 }, bobaMood: "hype", bobaReply: "鹹酥雞加吐槽才是宇宙最強療癒組合 🍗" }
      ]
    },
    {
      id: 6,
      question: "搭捷運或高鐵看窗外倒退的風景，常在想：",
      options: [
        { key: "A", text: "腦內自動配樂，把日常活成電影", scores: { emotion: 30, radar: 10 }, bobaMood: "shy", bobaReply: "這幕配樂響起！你天生就是主角浪漫體質 🎬" },
        { key: "B", text: "盤算下車要買什麼和明日的行程", scores: { order: 30 }, bobaMood: "cool", bobaReply: "腦內待辦清單自動排隊好整齊，效率滿分 📋" },
        { key: "C", text: "放空發呆，感覺跟世界隔了層霧", scores: { radar: 25, energy: -5 }, bobaMood: "melt", bobaReply: "啟動靈魂省電結界！偶爾放空超重要 🌫️" },
        { key: "D", text: "突然好想買張車票直接衝去海邊", scores: { impulse: 30, energy: 20 }, bobaMood: "hype", bobaReply: "說走就走的自由空氣～帶上小波霸一起看海 🌊" }
      ]
    },
    {
      id: 7,
      question: "朋友臨時改約把原本計畫打亂，第一秒反應？",
      options: [
        { key: "A", text: "其實有點煩，最討厭臨時打亂計畫", scores: { order: 25, radar: 15 }, bobaMood: "dizzy", bobaReply: "行程表亂掉確實會皺眉…默默幫你順氣 😮‍💨" },
        { key: "B", text: "「沒關係呀，剛好去吃另一家！」", scores: { impulse: 20, energy: 20 }, bobaMood: "hype", bobaReply: "隨遇而安轉場王！說不定另一家更好吃 🍜" },
        { key: "C", text: "暗自鬆了口氣，正好留在家躺平", scores: { energy: -10, emotion: 15 }, bobaMood: "melt", bobaReply: "賺到一趟意外被窩假期！幸福感瞬間拉滿 🛋️" },
        { key: "D", text: "忍不住猜想他是不是其實討厭我", scores: { radar: 30, emotion: 20 }, bobaMood: "shy", bobaReply: "高敏感小雷達關掉關掉！對方只是忙而已啦 ♡" }
      ]
    },
    {
      id: 8,
      question: "朋友遇到低潮哭著來找你，你通常扮演的角色？",
      options: [
        { key: "A", text: "安靜陪他坐著遞熱茶，穩穩撐住", scores: { order: 20, emotion: 20 }, bobaMood: "cozy", bobaReply: "有你在就覺得好安心，你是朋友的冬日暖陽 ☀️" },
        { key: "B", text: "聽著自己也泛淚，比他還要心疼", scores: { emotion: 30, radar: 10 }, bobaMood: "shy", bobaReply: "心好軟好溫柔，記得也替自己留一面紙巾 🥺" },
        { key: "C", text: "馬上幫忙列好解決對策並點醒他", scores: { order: 30 }, bobaMood: "cool", bobaReply: "超帥軍師上線！幫好友直接梳理出出口 🧭" },
        { key: "D", text: "帶去夜市吃好吃的或唱歌轉移心情", scores: { energy: 30, impulse: 20 }, bobaMood: "hype", bobaReply: "美食與歌聲最強救援隊！這朋友交得太值了 🎤" }
      ]
    },
    {
      id: 9,
      question: "你最容易在什麼瞬間突然覺得「心情大好」？",
      options: [
        { key: "A", text: "傍晚看見粉紫色晚霞，瞬間被療癒", scores: { emotion: 30 }, bobaMood: "shy", bobaReply: "天空替你放粉橘晚霞了！浪漫雷達接滿格 🌇" },
        { key: "B", text: "待辦清單全部劃掉，桌面乾淨發亮", scores: { order: 30 }, bobaMood: "cool", bobaReply: "整齊控最高潮！心情一秒像秋高氣爽藍天 ✨" },
        { key: "C", text: "被約去沒去過的小店或海邊吹風", scores: { energy: 25, impulse: 25 }, bobaMood: "hype", bobaReply: "新奇探索模式 ON！今天適合喝清爽氣泡飲 🫧" },
        { key: "D", text: "半夜家人都睡了，只剩我跟一杯熱飲", scores: { radar: 20, energy: -10 }, bobaMood: "melt", bobaReply: "深夜獨處微霜時刻，最清靜也最真實呢 🌙" }
      ]
    },
    {
      id: 10,
      question: "對於明天的重要報告或約會，你的心態是？",
      options: [
        { key: "A", text: "先在腦海演練所有最壞狀況一遍", scores: { radar: 30, order: 15 }, bobaMood: "dizzy", bobaReply: "彩排五百次太認真了！你一定會順順利利 💪" },
        { key: "B", text: "船到橋頭自然直，睡飽明天再說", scores: { impulse: 25, energy: 15 }, bobaMood: "melt", bobaReply: "先睡飽就是最佳戰術！豁達心情一百分 😴" },
        { key: "C", text: "照節奏準備齊全，時間到穩穩上場", scores: { order: 30 }, bobaMood: "cool", bobaReply: "每步踩得穩穩噹噹，讓人看了就超放心 ✨" },
        { key: "D", text: "期待大於緊張，已經在想明天穿搭", scores: { emotion: 25, energy: 20 }, bobaMood: "hype", bobaReply: "心裡正飄著愉悅音符！明天絕對亮閃閃 🎀" }
      ]
    },
    {
      id: 11,
      question: "大家對你的初印象，常跟私下差最多哪裡？",
      options: [
        { key: "A", text: "以為我很酷高冷，其實心超軟的", scores: { order: 20, energy: -10, emotion: 15 }, bobaMood: "shy", bobaReply: "反差萌太戳人！熟了才會看到這顆柔軟的心 ♡" },
        { key: "B", text: "以為我很外向開朗，其實很怕吵", scores: { energy: 20, radar: 20, impulse: 15 }, bobaMood: "melt", bobaReply: "台上小太陽、台下需靜音，辛苦這顆電池了 🔋" },
        { key: "C", text: "以為我很隨和，其實很有原則底線", scores: { order: 25, radar: 15 }, bobaMood: "cool", bobaReply: "溫柔又有自己一條線，清醒感超級迷人 ✨" },
        { key: "D", text: "以為我好文靜，熟了才知道超瘋", scores: { impulse: 30, emotion: 15 }, bobaMood: "hype", bobaReply: "靜音解鎖後變身喜劇人！好想跟熟後的你玩 🤪" }
      ]
    },
    {
      id: 12,
      question: "如果能選個地方放空充電三小時，最想去哪？",
      options: [
        { key: "A", text: "起微霧的安靜森林步道或高山上", scores: { radar: 25, energy: -10 }, bobaMood: "cozy", bobaReply: "準備感應你的山嵐雲氣！結果馬上飄來囉 🌲" },
        { key: "B", text: "陽光閃閃發亮、海風吹過的沙灘", scores: { energy: 30, impulse: 20 }, bobaMood: "hype", bobaReply: "海風和晴空都在等你！天氣身分證快揭曉了 🌊" },
        { key: "C", text: "採光極佳的極簡咖啡廳角落看書", scores: { order: 30 }, bobaMood: "cool", bobaReply: "安靜透亮的角落，幫你對準今天的靈魂天色 ☕" },
        { key: "D", text: "能看見整片橘紅色夕陽的天台座", scores: { emotion: 30, energy: 15 }, bobaMood: "shy", bobaReply: "橘粉晚霞正在染上畫紙～靈魂天氣馬上出現 🌇" }
      ]
    }
  ];

  const results = [
    {
      id: "afternoon-thunderstorm",
      serial: "NO. 01",
      name: "午後雷陣雨",
      subtitle: "悶久一次宣洩、雨過天晴超快的率性派",
      quote: "「平常安靜，情緒到臨界點會瞬間宣洩、雨過天晴超快。」",
      keywords: ["真性情閃電", "不記隔夜仇", "瞬間放晴"],
      description:
        "你平常看起來乖乖安靜、好像什麼都能忍，其實內心氣壓一直默默在累積！一旦被不合理的事或白目言行踩到臨界點，你就會像台北夏天的午後雷陣雨一樣「轟隆」劈下來，講話又快又狠毫不留情。但奇妙的是，只要讓你宣洩完這十五分鐘，你的天空立刻放晴，甚至連自己剛剛氣什麼都快忘了。",
      styleDrink: "透氣亞麻白襯衫＋冰搖檸檬美式",
      compatibleWeather: "海邊晴空（兩個人都直爽不記仇，相處超痛快）",
      soulTip: "不用一直憋到閃電打雷，平常覺得怪就輕輕說出來吧。",
      idealVector: { energy: 85, emotion: 110, radar: 75, order: 45, impulse: 175 }
    },
    {
      id: "misty-mountain",
      serial: "NO. 02",
      name: "微涼起霧山區",
      subtitle: "自帶結界感、靠獨處把世界看清的直覺系",
      quote: "「自帶結界感、直覺很準，需要獨處才能把思緒看清楚。」",
      keywords: ["神秘薄霧", "直覺準到爆", "獨處蓄電"],
      description:
        "走進人太多的場合，你很快就會啟動一層淡淡的薄霧保護自己。你話不多，但觀察力敏銳到像內建攝影機，誰真心誰敷衍往往看一眼就心裡有數。對你而言，一個人散步、聽雨或發呆不是孤單，而是把雜訊濾乾淨的必要儀式——只有安靜下來，你才看得見自己真正想要的方向。",
      styleDrink: "莫蘭迪灰針織開襟衫＋熱烏龍鮮奶茶",
      compatibleWeather: "凌晨薄霜（安靜又有默契，不說話也不會尷尬）",
      soulTip: "你的直覺很少出錯，累的時候就放心回到自己的山區吧。",
      idealVector: { energy: -10, emotion: 95, radar: 175, order: 105, impulse: 65 }
    },
    {
      id: "sunny-then-change",
      serial: "NO. 03",
      name: "午後暖陽但隨時變天",
      subtitle: "營業時像小太陽、收工立刻關機的社牛I人",
      quote: "「社交電力強、像小太陽，收工後需要立刻關機充電。」",
      keywords: ["外向型內向", "氣氛小太陽", "下班秒關機"],
      description:
        "白天在公司或朋友聚會裡，你簡直是閃閃發亮的小太陽——會接梗、會照顧冷落的人、拍照笑得比誰都燦爛。但只有最親近的人才知道，你的電量只要一掉到 10% 就會瞬間變天！一回到家脫下外套，你整個人立刻靜音癱平、誰傳訊息都想明天再回，這就是標準的「外向型內向靈魂」。",
      styleDrink: "奶油黃短版外套＋微糖冰拿鐵",
      compatibleWeather: "冬日暖陽（在你電力歸零時，默默給你穩穩抱抱）",
      soulTip: "不必每次都當照顧氣氛的人，偶爾放晴給自己就好。",
      idealVector: { energy: 145, emotion: 85, radar: 105, order: 55, impulse: 105 }
    },
    {
      id: "spring-drizzle",
      serial: "NO. 04",
      name: "綿綿春雨",
      subtitle: "溫柔耐聽、總把別人情緒淋在身上的共情系",
      quote: "「溫柔耐聽、共情力高，容易把別人的心情也淋在自己身上。」",
      keywords: ["極致共情", "溫柔治癒", "容易被感染"],
      description:
        "你的靈魂像三月裡細細柔柔的春雨，不會刺傷任何人，反而總是在大家不知不覺時滋潤身邊每個朋友的心。你聽得出別人沒說出口的委屈，看劇會跟著哭、朋友失戀你比他還難受。只是你太容易把別人的低氣壓也吸進自己雲層裡了，記得撐起一把界線小傘，好好照顧自己的晴天。",
      styleDrink: "霧粉色軟糯雪紡洋裝＋熱玫瑰花果茶",
      compatibleWeather: "傍晚火燒雲（兩個浪漫又感性的靈魂超懂彼此眼淚）",
      soulTip: "溫柔留給值得的人，別人的烏雲不需要全都替他下。",
      idealVector: { energy: 65, emotion: 185, radar: 115, order: 60, impulse: 55 }
    },
    {
      id: "crisp-autumn",
      serial: "NO. 05",
      name: "秋高氣爽",
      subtitle: "討厭拖泥帶水、懂得替生活留白的清醒派",
      quote: "「理性清醒、討厭拖泥帶水，懂得替自己留白。」",
      keywords: ["高氣壓清醒", "生活秩序感", "俐落留白"],
      description:
        "在一堆容易內耗跟情緒化的人群裡，你簡直就是十月清晨那陣剛剛好的秋風！你看事情條理清晰、極度討厭沒有意義的瞎忙與情緒勒索，該斷捨離的人事物絕不拖延。看似有一點理性到冷靜，其實是因為你比誰都清楚：把時間留給喜歡的事與重要的人，生活才會這麼清爽舒服。",
      styleDrink: "燕麥色西裝外套＋無糖冰美式",
      compatibleWeather: "冬日暖陽（同樣穩定可靠，談話跟相處都超有質感）",
      soulTip: "偶爾容許一點小失控與不完美，也會遇到意外驚喜喔。",
      idealVector: { energy: 75, emotion: 45, radar: 75, order: 195, impulse: 40 }
    },
    {
      id: "before-typhoon",
      serial: "NO. 06",
      name: "颱風前夕",
      subtitle: "提前感知空氣變化、內建高敏警報系統",
      quote: "「敏銳度超高、總是提前感知變化，內心自帶警報系統。」",
      keywords: ["高敏警報器", "未雨綢繆", "神經緊繃系"],
      description:
        "你的第六感敏銳到簡直像中央氣象署！在風雨還沒真的掉下來之前，你早就從一句語氣停頓、一個奇怪眼神察覺到不對勁。也因為天線拉得太長，你常在睡前替還沒發生的事預演十種結局，把心搞得緊繃又悶熱。但正因為這份警覺，每次團隊真的出大事時，往往都是你最快穩住局勢！",
      styleDrink: "卡其風衣＋熱洋甘菊舒壓茶",
      compatibleWeather: "秋高氣爽（對方清醒穩定的氣場最能幫你把警報關靜音）",
      soulTip: "警報響起時先深呼吸三秒，不是每朵烏雲都會變成颱風。",
      idealVector: { energy: 55, emotion: 125, radar: 180, order: 75, impulse: 95 }
    },
    {
      id: "coastal-clear-sky",
      serial: "NO. 07",
      name: "海邊晴空",
      subtitle: "最怕被僵化規則綁住的自由海風派",
      quote: "「自由隨性、熱愛新鮮感，最怕被僵化規則綁住。」",
      keywords: ["海風系自由", "說走就走", "熱愛新鮮感"],
      description:
        "你的靈魂裡住著太平洋的海風！不喜歡照本宣科、受不了每天重複一模一樣的表格人生，只要聽到「我們現在去海邊看日落吧」眼神馬上亮起來。你的快樂很純粹，也總能把身邊悶悶的朋友一起拉進陽光裡。雖然常被吐槽三分鐘熱度，但人生本來就是拿來體驗各種新風景的呀！",
      styleDrink: "牛仔寬褲配帆布鞋＋海鹽氣泡西西里咖啡",
      compatibleWeather: "午後雷陣雨（兩個不拖泥帶水又率性的自由旅伴）",
      soulTip: "自由奔跑的同時，偶爾留一兩個固定錨點會讓你更踏實。",
      idealVector: { energy: 175, emotion: 75, radar: 55, order: 40, impulse: 160 }
    },
    {
      id: "winter-sunshine",
      serial: "NO. 08",
      name: "冬日暖陽",
      subtitle: "慢熱卻是朋友低潮時最想靠緊的避風港",
      quote: "「慢熱但極度可靠，是朋友遇到低潮時最想靠近的人。」",
      keywords: ["極度可靠", "剛剛好的暖", "慢熟定心丸"],
      description:
        "你不會在第一眼就搶走全場焦點，也沒有誇張的情緒起伏，但你就像寒流來襲時那道剛剛好曬在背上的冬日暖陽。朋友失意、迷茫或不知所措時，第一個想打電話的人永遠是你。你的溫柔帶著分寸與實力，不講空洞安慰，而是用實際陪伴與一句誠懇的話，讓身邊的人瞬間安心下來。",
      styleDrink: "焦糖奶茶色大衣＋熱焙茶拿鐵",
      compatibleWeather: "午後暖陽但隨時變天（剛好溫柔接住對方沒電的時刻）",
      soulTip: "當別人的避風港之餘，也要記得替自己留一份熱飲喔。",
      idealVector: { energy: 75, emotion: 140, radar: 65, order: 165, impulse: 15 }
    },
    {
      id: "evening-afterglow",
      serial: "NO. 09",
      name: "傍晚火燒雲",
      subtitle: "把平凡日常活成浪漫電影的戲劇感靈魂",
      quote: "「浪漫多感、腦內小劇場豐富，容易把日常活成電影。」",
      keywords: ["天生浪漫派", "電影濾鏡腦", "審美敏感度"],
      description:
        "在別人眼裡只是一趟普通的公車通勤，在你眼裡卻能因為車窗上一抹橘粉色的晚霞、耳機剛播到副歌的一秒，瞬間變成青春電影的經典鏡頭！你對顏色、音樂與文字極度敏銳，內心小劇場豐富到可以自己寫劇本。雖然偶爾情緒起伏像夕陽一樣絢爛又短暫，但你的世界從來不無聊。",
      styleDrink: "乾燥玫瑰百褶長裙＋莓果氣泡飲",
      compatibleWeather: "綿綿春雨（一起聊電影聊心事到半夜都不想睡的靈魂拍檔）",
      soulTip: "把那些腦內小劇場寫下來或拍下來，它們都是你的魔法。",
      idealVector: { energy: 105, emotion: 175, radar: 105, order: 45, impulse: 85 }
    },
    {
      id: "dawn-frost",
      serial: "NO. 10",
      name: "凌晨薄霜",
      subtitle: "外表冷靜克制，其實超珍惜少數懂你的人",
      quote: "「外表冷靜克制、獨當一面，其實很珍惜少數真正懂你的人。」",
      keywords: ["外冷內摯", "高度自律", "少數人限定"],
      description:
        "清晨五點的天空安靜得像沒人打擾的圖書館，正是你的靈魂寫照。你不喜歡無效社交、討厭被情緒牽著鼻子走，大多數困難都能自己一個人咬牙搞定，看起來獨立又有點高冷。但其實只要被你放進心裡成為「少數真正懂我的人」，你會默默對他超級好、長情又護短，像薄霜底下藏著的一點暖意。",
      styleDrink: "深可可高領針織＋熱黑芝麻鮮奶",
      compatibleWeather: "微涼起霧山區（懂得彼此留白與沉默溫度的深交組合）",
      soulTip: "偶爾讓身邊信任的人幫你分擔一點重量，不需要凡事自己扛。",
      idealVector: { energy: -5, emotion: 70, radar: 125, order: 180, impulse: 45 }
    }
  ];

  const config = {
    quizKey: "weather",
    quizTitle: "你的靈魂是什麼天氣？",
    questionsPerRun: 12,
    dimensions: ["energy", "emotion", "radar", "order", "impulse"],
    statMeta: [
      { key: "energy", label: "太陽電力", color: "#E6BA67", min: -30, max: 195 },
      { key: "emotion", label: "感性濕度", color: "#D88C8E", min: 0, max: 210 },
      { key: "radar", label: "直覺雷達", color: "#9C89B8", min: 0, max: 210 },
      { key: "order", label: "清爽氣壓", color: "#8FA776", min: 0, max: 210 },
      { key: "impulse", label: "陣風跳脫", color: "#7FA1BE", min: 0, max: 205 }
    ],
    questions: questions,
    results: results,
    getSvg: (id) => svgs[id] || svgs.hero,
    issueLabel: "BOBA MIND · ISSUE 03",
    kickerText: "你的靈魂天氣是——",
    boxALabel: "🧥 今日穿搭／飲品",
    boxBLabel: "🌤️ 最合拍的天氣",
    boxAKey: "styleDrink",
    boxBKey: "compatibleWeather",
    tipKey: "soulTip",
    filePrefix: "bobamind-weather",
    canonicalUrl: "https://bobamind.com/weather-soul-test",
    footerDomainLabel: "bobamind.com/weather-soul-test · Boba Mind 療癒系人格誌",
    loadingSteps: [
      { title: "正在觀測你的情緒氣壓...", sub: "感應你今天的太陽電力與直覺雷達" },
      { title: "雲層與微風漸漸成形中...", sub: "比對 10 種台灣日常微氣候人格" },
      { title: "今日氣象報告完成！", sub: "幫你搭好專屬的穿搭與飲品處方" }
    ],
    getStageLabel: (num) => {
      if (num <= 3) return "觀測站開機・感受今日風向";
      if (num <= 6) return "記錄雲層變化與心理溫度";
      if (num <= 9) return "計算氣壓與感性濕度中";
      return "氣象報告即將出爐";
    },
    buildSocialText: (item, url) => {
      const kws = item.keywords.map((k) => `#${k}`).join(" ");
      return [
        `🌤️ 我在 Boba Mind 測出我的靈魂天氣是【${item.name}】！`,
        item.quote,
        kws,
        `🧥 今日處方：${item.styleDrink}`,
        `🤝 合拍天氣：${item.compatibleWeather}`,
        `測測看你的靈魂是什麼天氣 👉 ${url}`,
        "#BobaMind #靈魂天氣測評"
      ].join("\n");
    },
    buildLinkCopyText: (item) => `我在 Boba Mind 測出我的靈魂天氣是「${item.name}」`
  };

  return { config, svgs };
})();
