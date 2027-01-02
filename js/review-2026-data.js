/* Boba Mind - 2026 跨年限定《2026 年度人生檢討報告》30 題大題庫、16 種稱號（含 SSR）與手繪 SVG */
window.BobaReview2026Data = (function () {
  const INK = "#433229";

  function imgTag(id, alt) {
    return `<img class="bread-art-img" src="/assets/review-2026/${id}.png" alt="${alt}手繪水彩插畫" decoding="async" />`;
  }

  const svgs = {
    "hero": imgTag("hero", "2026 年度人生檢討報告"),
    "mvp-sloth": imgTag("mvp-sloth", "年度擺爛 MVP"),
    "night-poet": imgTag("night-poet", "深夜內耗詩人"),
    "delivery-vip": imgTag("delivery-vip", "外送平台 VIP"),
    "high-energy-master": imgTag("high-energy-master", "高能量存活大師"),
    "beef-noodle-4am": imgTag("beef-noodle-4am", "凌晨 4 點牛肉麵候選人"),
    "year-still-blur": imgTag("year-still-blur", "2026 還沒喊順口就結束了"),
    "nonsense-reply": imgTag("nonsense-reply", "已讀亂回特派員"),
    "vanish-pro": imgTag("vanish-pro", "人間蒸發專業戶"),
    "pure-love-scarred": imgTag("pure-love-scarred", "純愛戰士（傷痕累累版）"),
    "fermenting-bread": imgTag("fermenting-bread", "佛系發酵中麵包"),
    "revenge-night-champ": imgTag("revenge-night-champ", "報復性熬夜冠軍"),
    "shopping-victim": imgTag("shopping-victim", "衝動網購受害者"),
    "calm-facade": imgTag("calm-facade", "表面穩重系大人"),
    "sticker-master": imgTag("sticker-master", "貼圖敷衍宗師"),
    "quilt-guardian": imgTag("quilt-guardian", "週末被窩守護神"),
    "survivor-ssr": imgTag("survivor-ssr", "2026 倖存者（SSR）")
  };

  const questionBank = [
    // 1. 口頭禪
    {
      id: 1,
      category: "口頭禪",
      question: "2026 年最常脫口而出的一句口頭禪是？",
      options: [
        { key: "A", text: "「算了啦」說完繼續躺平", feedback: "把這句刻成 2026 墓誌銘（誤）大概能直接省一半力氣 🛋️", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["mvp_sloth", "fermenting"] },
        { key: "B", text: "「蛋雕！這個真的先不要」", feedback: "該丟該放棄的都能一句蛋雕，這算另類果斷喔 ✨", scores: { sloth: 2, anxiety: 1, delivery: 1, shyness: 1, energy: 5, romance: 0 }, tags: ["high_energy"] },
        { key: "C", text: "「我剛剛是不是講錯話了？」", feedback: "嘴上說沒事，回家在腦內回放 4K 檢討會兩小時 🌙", scores: { sloth: 1, anxiety: 5, delivery: 1, shyness: 4, energy: 1, romance: 1 }, tags: ["night_poet"] },
        { key: "D", text: "「不管了！先點杯飲料壓驚」", feedback: "有事就用手搖跟甜食消災，非常標準的台灣解決方案 🧋", scores: { sloth: 2, anxiety: 2, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["delivery_vip"] }
      ]
    },
    {
      id: 2,
      category: "口頭禪",
      question: "聽到超荒謬的消息時，聊天室第一句會回什麼？",
      options: [
        { key: "A", text: "先回「笑死」再丟張梗圖", feedback: "只要我丟出梗圖的速度夠快，沒人發現我在敷衍 🤡", scores: { sloth: 3, anxiety: 0, delivery: 1, shyness: 2, energy: 3, romance: 0 }, tags: ["nonsense_reply"] },
        { key: "B", text: "傳一張貓咪點頭貼圖結束對話", feedback: "靠貓咪貼圖走遍天下，省電效率高達 99% 🐱", scores: { sloth: 4, anxiety: 0, delivery: 0, shyness: 4, energy: 1, romance: 0 }, tags: ["sticker_master"] },
        { key: "C", text: "認真打兩百字幫對方分析", feedback: "你的情緒價值永遠滿格送出，記得留點電量給自己呀 🍜", scores: { sloth: 0, anxiety: 3, delivery: 1, shyness: 0, energy: 4, romance: 3 }, tags: ["beef_noodle"] },
        { key: "D", text: "在心裡吐槽完卻忘記按送出", feedback: "腦內已聊天五百回合，實際視窗一片荒蕪 👻", scores: { sloth: 3, anxiety: 2, delivery: 0, shyness: 5, energy: 1, romance: 0 }, tags: ["vanish_pro"] }
      ]
    },
    {
      id: 3,
      category: "口頭禪",
      question: "別人問你「最近還好嗎？」，心裡真實的回答是？",
      options: [
        { key: "A", text: "微笑說很好，轉頭猛喝冰美式", feedback: "表面影帝影后級演技，內心尖叫分貝早已破表 ☕", scores: { sloth: 1, anxiety: 4, delivery: 1, shyness: 2, energy: 3, romance: 0 }, tags: ["calm_facade"] },
        { key: "B", text: "「還有在呼吸就算活著了吧」", feedback: "能把「有呼吸」列為年度 KPI 也是真誠到有點好笑 🫧", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["mvp_sloth"] },
        { key: "C", text: "「撐過這週我就無敵了啦！」", feedback: "雖然每週都在講同一句，但你還真的就這樣撐過整年 💛", scores: { sloth: 1, anxiety: 2, delivery: 1, shyness: 0, energy: 5, romance: 0 }, tags: ["high_energy", "ssr_spark"] },
        { key: "D", text: "「好想回家睡覺」每天默念十遍", feedback: "靈魂已準時打卡下班，只剩軀殼在配合演出 🛏️", scores: { sloth: 4, anxiety: 2, delivery: 1, shyness: 3, energy: 1, romance: 0 }, tags: ["quilt_guardian", "year_blur"] }
      ]
    },

    // 2. 存款流向
    {
      id: 4,
      category: "存款流向",
      question: "2026 年帳單裡，佔比最神祕的一筆支出是？",
      options: [
        { key: "A", text: "外送運費加上每天一杯手搖", feedback: "這不叫亂花錢，這叫每天幫自己買一點繼續奮鬥的續命水 🧋", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 2, energy: 1, romance: 0 }, tags: ["delivery_vip"] },
        { key: "B", text: "半夜網購為了湊免運買的小廢物", feedback: "夜深人靜的時候，購物車真的會自動長出神奇療癒力 🛍️", scores: { sloth: 2, anxiety: 3, delivery: 5, shyness: 1, energy: 1, romance: 0 }, tags: ["shopping_victim"] },
        { key: "C", text: "請朋友或曖昧對象吃吃喝喝", feedback: "錢沒有不見，只是換成別人的快樂……明年記得疼自己！🥺", scores: { sloth: 0, anxiety: 2, delivery: 2, shyness: 0, energy: 3, romance: 5 }, tags: ["pure_love", "beef_noodle"] },
        { key: "D", text: "居然意外存下一筆緊急預備金", feedback: "在一堆漲價與誘惑裡居然能守住荷包，2026 大勝利 ✨", scores: { sloth: 0, anxiety: 1, delivery: 0, shyness: 1, energy: 5, romance: 0 }, tags: ["high_energy"] }
      ]
    },
    {
      id: 5,
      category: "存款流向",
      question: "領完薪水後的隔週，戶頭最常上演什麼劇情？",
      options: [
        { key: "A", text: "月初像石油大亨，月底吃友善時光", feedback: "短短十天體驗從皇帝到超商乞丐（誤）的極限三溫暖 💸", scores: { sloth: 2, anxiety: 3, delivery: 4, shyness: 1, energy: 2, romance: 0 }, tags: ["shopping_victim", "ssr_spark"] },
        { key: "B", text: "繳完固定開銷，只為喜歡的事付錢", feedback: "表面精算打平，心裡其實一直在為喜歡的小事付錢 ✨", scores: { sloth: 1, anxiety: 2, delivery: 3, shyness: 1, energy: 4, romance: 1 }, tags: ["calm_facade"] },
        { key: "C", text: "週末都宅在家，省錢全靠懶得出門", feedback: "終極社恐兼被窩防守省錢大法，不出門零消費！🛡️", scores: { sloth: 4, anxiety: 1, delivery: 1, shyness: 5, energy: 2, romance: 0 }, tags: ["quilt_guardian", "vanish_pro"] },
        { key: "D", text: "認真記帳分配預算，完全沒透支", feedback: "高度自律又有韌性，完全沒在開玩笑的生存大師 💪", scores: { sloth: 0, anxiety: 1, delivery: 0, shyness: 1, energy: 5, romance: 0 }, tags: ["high_energy"] }
      ]
    },
    {
      id: 6,
      category: "存款流向",
      question: "手滑下單買小廢物的時候，心裡給自己的理由是？",
      options: [
        { key: "A", text: "「工作這麼苦，算精神賠償費」", feedback: "2026 的療癒稅繳得很準時喔，精神健康無價（吧）📦", scores: { sloth: 2, anxiety: 2, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["shopping_victim"] },
        { key: "B", text: "就算很少用，擺在桌上看著也開心", feedback: "使用次數 1 次，放在桌上帶來的好心情 365 天 🎀", scores: { sloth: 3, anxiety: 2, delivery: 3, shyness: 2, energy: 2, romance: 1 }, tags: ["year_blur", "fermenting"] },
        { key: "C", text: "先放購物車一個月，冷靜後全刪除", feedback: "懂得延遲滿足的狠人，連網拍演算法都拐不到你 🧾", scores: { sloth: 0, anxiety: 2, delivery: 1, shyness: 1, energy: 5, romance: 0 }, tags: ["calm_facade", "high_energy"] },
        { key: "D", text: "為了省六十元運費多買了兩百元", feedback: "為了省 60 元運費多花 390 元，經典台灣數學謎題 😂", scores: { sloth: 2, anxiety: 2, delivery: 5, shyness: 1, energy: 1, romance: 0 }, tags: ["delivery_vip", "shopping_victim"] }
      ]
    },

    // 3. 熬夜與早睡
    {
      id: 7,
      category: "熬夜與早睡",
      question: "明明許願十一點要睡，結果十一點半你還在：",
      options: [
        { key: "A", text: "滑短影音一路停不下來到兩點", feedback: "深夜兩點才覺得這一天終於真正屬於自己，冠軍頒給你 🏆", scores: { sloth: 3, anxiety: 2, delivery: 2, shyness: 2, energy: 2, romance: 0 }, tags: ["night_champ"] },
        { key: "B", text: "閉上眼卻開始回想五年前的糗事", feedback: "4K 超高畫質睡前黑歷史播放器準時開播，抱抱你 🫂", scores: { sloth: 1, anxiety: 5, delivery: 0, shyness: 3, energy: 1, romance: 1 }, tags: ["night_poet"] },
        { key: "C", text: "乖乖鑽進棉被裡三分鐘秒睡著", feedback: "2026 最令人羨慕超能力：準時睡覺不拖泥帶水！🌙", scores: { sloth: 2, anxiety: 0, delivery: 0, shyness: 2, energy: 5, romance: 0 }, tags: ["high_energy"] },
        { key: "D", text: "邊等某人的晚安邊滑到手機砸臉", feedback: "手機砸臉的痛都沒有期待落空的酸痛（拍拍肩）🥹", scores: { sloth: 2, anxiety: 3, delivery: 1, shyness: 1, energy: 1, romance: 5 }, tags: ["pure_love"] }
      ]
    },
    {
      id: 8,
      category: "熬夜與早睡",
      question: "半夜一點半肚子有點餓又睡不著，你通常怎麼做？",
      options: [
        { key: "A", text: "在床上翻兩圈就閉眼撐到天亮", feedback: "靠省電待機撐過消夜攻擊，棉被守護力滿點 🛏️", scores: { sloth: 5, anxiety: 1, delivery: 0, shyness: 3, energy: 1, romance: 0 }, tags: ["quilt_guardian", "fermenting"] },
        { key: "B", text: "點鹹酥雞配無糖綠茶假裝沒負擔", feedback: "無糖綠就是你的心靈免死金牌，外送 VIP 實至名歸 🍟", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["delivery_vip", "night_champ"] },
        { key: "C", text: "朋友臨時揪吃宵夜居然直接出門", feedback: "凌晨四點牛肉麵永遠少不了你的身影，太夠義氣了 🍜", scores: { sloth: 0, anxiety: 2, delivery: 2, shyness: 0, energy: 4, romance: 3 }, tags: ["beef_noodle"] },
        { key: "D", text: "喝口溫水想到明天要上班趕緊睡", feedback: "超強大人自制力，請把這份穩重分一點給大家吧 ☕", scores: { sloth: 0, anxiety: 1, delivery: 0, shyness: 1, energy: 5, romance: 0 }, tags: ["calm_facade"] }
      ]
    },
    {
      id: 9,
      category: "熬夜與早睡",
      question: "星期天晚上想到明天要上班上課，你幾點會睡著？",
      options: [
        { key: "A", text: "捨不得放假結束，一路拖到兩點半", feedback: "越要面對現實越不想睡著，結果週一早上靈魂還在去年 😵", scores: { sloth: 3, anxiety: 3, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["night_champ", "year_blur"] },
        { key: "B", text: "在床上翻來覆去焦慮明天的待辦", feedback: "身體還沒出門上班，精神已經在加班了啦 🕯️", scores: { sloth: 1, anxiety: 5, delivery: 0, shyness: 2, energy: 2, romance: 0 }, tags: ["night_poet"] },
        { key: "C", text: "下午先小睡補眠，晚上還整理房間", feedback: "能在混亂裡自己調回節奏，真的有兩把刷子 ✨", scores: { sloth: 1, anxiety: 1, delivery: 1, shyness: 2, energy: 5, romance: 0 }, tags: ["high_energy"] },
        { key: "D", text: "從週五一路斷斷續續睡到週一早", feedback: "週末都在穩穩發酵中，難怪皮膚氣色還撐得住 🥐", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 4, energy: 1, romance: 0 }, tags: ["fermenting", "mvp_sloth"] }
      ]
    },

    // 4. 回訊息習慣
    {
      id: 10,
      category: "回訊息習慣",
      question: "通訊軟體未讀紅點破 99+ 時，你的處理原則是？",
      options: [
        { key: "A", text: "永遠開著勿擾，看心情和緣分再回", feedback: "人間蒸發界的隱形冠軍，能找到你的人真是不簡單 🔋", scores: { sloth: 3, anxiety: 1, delivery: 0, shyness: 5, energy: 1, romance: 0 }, tags: ["vanish_pro"] },
        { key: "B", text: "只回重要正事，其他全靠貼圖收尾", feedback: "一隻胖貓圖就能終結一串麻煩對話，大師請收我為徒 🐱", scores: { sloth: 3, anxiety: 0, delivery: 1, shyness: 4, energy: 2, romance: 0 }, tags: ["sticker_master"] },
        { key: "C", text: "超怕漏回失禮，洗完澡立刻衝出回", feedback: "對別人的訊息超有責任感，記得別太委屈自己喘口氣 💙", scores: { sloth: 0, anxiety: 4, delivery: 1, shyness: 1, energy: 3, romance: 3 }, tags: ["beef_noodle", "calm_facade"] },
        { key: "D", text: "不管對方多認真，先用幹話反回他", feedback: "只要回得夠離奇，別人反而猜不透你到底有沒有生氣 😂", scores: { sloth: 2, anxiety: 1, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["nonsense_reply"] }
      ]
    },
    {
      id: 11,
      category: "回訊息習慣",
      question: "朋友突然傳了 45 秒的長語音過來，你當下的反應是？",
      options: [
        { key: "A", text: "先不點開，等有心理準備再戴耳機", feedback: "看到語音秒數破 30 秒，社恐雷達直接響起警報 🚨", scores: { sloth: 2, anxiety: 3, delivery: 0, shyness: 5, energy: 1, romance: 0 }, tags: ["vanish_pro"] },
        { key: "B", text: "語音轉文字常翻車，順著錯字亂回", feedback: "把語音轉錯的荒謬字當真繼續接話，幽默感天選之人 🤣", scores: { sloth: 3, anxiety: 0, delivery: 1, shyness: 2, energy: 3, romance: 0 }, tags: ["nonsense_reply"] },
        { key: "C", text: "開兩倍速聽完馬上也用語音回覆", feedback: "電量還很充沛！這種朋友相處起來超爽快 ✨", scores: { sloth: 0, anxiety: 1, delivery: 1, shyness: 0, energy: 5, romance: 1 }, tags: ["high_energy"] },
        { key: "D", text: "先聽前三秒就傳張「收到👍」貼圖", feedback: "不點破又不失禮貌的敷衍天花板，貼圖之神在此 🙏", scores: { sloth: 4, anxiety: 1, delivery: 0, shyness: 4, energy: 2, romance: 0 }, tags: ["sticker_master"] }
      ]
    },
    {
      id: 12,
      category: "回訊息習慣",
      question: "不小心已讀了別人忘記回，三天後突然想起來：",
      options: [
        { key: "A", text: "慌張寫四行真心道歉才敢按送出", feedback: "半夜三點還在為忘記回訊內耗，你真的太善良了 🥺", scores: { sloth: 1, anxiety: 5, delivery: 0, shyness: 3, energy: 1, romance: 1 }, tags: ["night_poet"] },
        { key: "B", text: "假裝失憶沒事，丟貓圖重開話題", feedback: "只要我假裝失憶得夠自然，前情提要就不存在 🐈", scores: { sloth: 3, anxiety: 1, delivery: 1, shyness: 2, energy: 3, romance: 0 }, tags: ["sticker_master", "year_blur"] },
        { key: "C", text: "都拖三天了太尷尬，乾脆直接失蹤", feedback: "從已讀忘記變成正式人間蒸發，沒事下次見面再聊 🌫️", scores: { sloth: 5, anxiety: 1, delivery: 0, shyness: 5, energy: 0, romance: 0 }, tags: ["vanish_pro", "mvp_sloth"] },
        { key: "D", text: "誠實說前陣子太忙，現在好好補回", feedback: "真誠不拖泥帶水的處理方式，意外穩重滿分喔 👏", scores: { sloth: 0, anxiety: 1, delivery: 0, shyness: 1, energy: 5, romance: 0 }, tags: ["calm_facade"] }
      ]
    },

    // 5. 想蛋雕的惡習
    {
      id: 13,
      category: "想蛋雕的惡習",
      question: "趁著年底大掃除，最想把哪個壞習慣直接丟掉？",
      options: [
        { key: "A", text: "別人的破事卻讓自己免費內耗半天", feedback: "2026 把情緒價值批發出去太多了，明年請先留一半給自己 🍜", scores: { sloth: 0, anxiety: 5, delivery: 0, shyness: 2, energy: 2, romance: 3 }, tags: ["beef_noodle", "night_poet"] },
        { key: "B", text: "睡前一直滑手機滑到後悔熬夜", feedback: "報復性熬夜選手年終心聲大合唱：手機真的很香但眼圈好黑 🦉", scores: { sloth: 3, anxiety: 2, delivery: 2, shyness: 2, energy: 1, romance: 0 }, tags: ["night_champ"] },
        { key: "C", text: "壓力大就瘋狂叫外送或下單網購", feedback: "一邊收包裹開心一邊看對帳單心痛，經典療癒稅輪迴 📦", scores: { sloth: 2, anxiety: 3, delivery: 5, shyness: 1, energy: 1, romance: 0 }, tags: ["shopping_victim", "delivery_vip"] },
        { key: "D", text: "立了一堆 Flag 結果還躺在原地", feedback: "立了 18 次要早睡運動學英文，唯一完整達成：繼續呼吸 🛋️", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["mvp_sloth", "fermenting"] }
      ]
    },
    {
      id: 14,
      category: "想蛋雕的惡習",
      question: "發誓「明天開始要改掉熬夜與拖延！」的隔天通常會：",
      options: [
        { key: "A", text: "算了再等一天，先在床上發酵一下", feedback: "明天永遠在明天，穩穩發酵的人生最省氣力了 🥐", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 3, energy: 1, romance: 0 }, tags: ["fermenting", "quilt_guardian"] },
        { key: "B", text: "忍了兩天，第三天立刻點爆炸雞", feedback: "兩天也算贏了兩天！至少下午茶是真的香噴噴 🧋", scores: { sloth: 2, anxiety: 2, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["delivery_vip"] },
        { key: "C", text: "表面穩重照表做，內心其實快崩潰", feedback: "外表超靠譜但內心早就在尖叫，辛苦了表面大人 🥺", scores: { sloth: 0, anxiety: 4, delivery: 1, shyness: 2, energy: 4, romance: 0 }, tags: ["calm_facade"] },
        { key: "D", text: "雖然有破功過，但確實變好一點點", feedback: "沒有追求滿分卻也默默升級了，這就是倖存者的強大 ✨", scores: { sloth: 2, anxiety: 2, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["ssr_spark"] }
      ]
    },
    {
      id: 15,
      category: "想蛋雕的惡習",
      question: "面對遲早得處理的麻煩雜事，你通常都怎麼面對？",
      options: [
        { key: "A", text: "壓在死線前兩小時爆發超能力搞定", feedback: "平常悠哉發酵、死線前兩小時腎上腺素全開的存活傳說 ⚡", scores: { sloth: 3, anxiety: 2, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["ssr_spark", "year_blur"] },
        { key: "B", text: "希望拖到最後問題就奇蹟自己消失", feedback: "只要我拖得夠久，問題本身說不定會先累倒（請小心勿模仿）🤣", scores: { sloth: 5, anxiety: 0, delivery: 1, shyness: 3, energy: 1, romance: 0 }, tags: ["mvp_sloth"] },
        { key: "C", text: "十分鐘能做完的事，我煩惱了兩週", feedback: "事情本身只要 10 分鐘，你的內耗卻花了整整兩週 🌀", scores: { sloth: 2, anxiety: 5, delivery: 0, shyness: 2, energy: 1, romance: 0 }, tags: ["night_poet"] },
        { key: "D", text: "一口氣解決完，馬上點好料犒賞", feedback: "做完馬上犒賞自己，這種正向循環很可以延續到 2027 🎉", scores: { sloth: 0, anxiety: 1, delivery: 3, shyness: 0, energy: 5, romance: 0 }, tags: ["high_energy"] }
      ]
    },

    // 6. 感情／曖昧狀態
    {
      id: 16,
      category: "感情／曖昧狀態",
      question: "如果為 2026 的感情心動史下個小標題，會是哪一句？",
      options: [
        { key: "A", text: "熬夜陪聊給盡真心，卻收到好人卡", feedback: "純愛戰士（傷痕累累版）報到！2027 祝你遇見雙向奔赴 ❤️‍🩹", scores: { sloth: 0, anxiety: 3, delivery: 1, shyness: 1, energy: 2, romance: 5 }, tags: ["pure_love"] },
        { key: "B", text: "整年最長情的對象是手機和棉被", feedback: "棉被不會已讀不回也不會劈腿，完美伴侶無誤 🛌", scores: { sloth: 4, anxiety: 0, delivery: 2, shyness: 4, energy: 2, romance: 0 }, tags: ["quilt_guardian", "fermenting"] },
        { key: "C", text: "差點暈船還好理智幫我喊了停", feedback: "及時踩煞車保護心臟，這一年戀愛防護力給過喔 🛡️", scores: { sloth: 1, anxiety: 2, delivery: 1, shyness: 2, energy: 4, romance: 2 }, tags: ["ssr_spark", "calm_facade"] },
        { key: "D", text: "幫別人分析超準，自己遇到就當機", feedback: "標準凌晨四點首席愛情軍師，自己的局卻還要重看攻略 😂", scores: { sloth: 1, anxiety: 3, delivery: 1, shyness: 1, energy: 3, romance: 4 }, tags: ["beef_noodle"] }
      ]
    },
    {
      id: 17,
      category: "感情／曖昧狀態",
      question: "曖昧突然沒下文、或發現對方冷掉的時候你會：",
      options: [
        { key: "A", text: "嘴上說沒事，晚上聽情歌難過一週", feedback: "純愛濾鏡開到極致，還好今年這些心碎你都挺過來了 🎧", scores: { sloth: 1, anxiety: 4, delivery: 1, shyness: 2, energy: 1, romance: 5 }, tags: ["pure_love", "night_poet"] },
        { key: "B", text: "馬上買好吃的跟小廢物幫自己補血", feedback: "失落什麼的先用一頓好吃的墊胃，心情立刻回血 40% 🍰", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 1, energy: 3, romance: 2 }, tags: ["delivery_vip", "shopping_victim"] },
        { key: "C", text: "笑著講個冷笑話，瀟灑關掉視窗", feedback: "笑著鬧著就把門關上了，誰也沒猜透你其實有點在意 🃏", scores: { sloth: 2, anxiety: 1, delivery: 1, shyness: 2, energy: 3, romance: 2 }, tags: ["nonsense_reply", "sticker_master"] },
        { key: "D", text: "懶得再重新聊起，交給宇宙安排", feedback: "把戀愛交給宇宙自動排程，你只負責安穩躺平 🥐", scores: { sloth: 5, anxiety: 0, delivery: 1, shyness: 4, energy: 2, romance: 0 }, tags: ["fermenting", "mvp_sloth"] }
      ]
    },
    {
      id: 18,
      category: "感情／曖昧狀態",
      question: "今年你為「某個人」做過最有畫面感的一件傻事是？",
      options: [
        { key: "A", text: "短短五個字的訊息改了十次草稿", feedback: "這年頭為了五個字寫十篇草稿，絕對是純愛級心動訊號 💌", scores: { sloth: 0, anxiety: 4, delivery: 0, shyness: 3, energy: 2, romance: 5 }, tags: ["pure_love"] },
        { key: "B", text: "睏到不行還硬撐陪聊到凌晨四點", feedback: "情緒價值給到滿出來，明年也記得被這樣溫柔接住喔 🍜", scores: { sloth: 0, anxiety: 2, delivery: 1, shyness: 0, energy: 3, romance: 5 }, tags: ["beef_noodle", "pure_love"] },
        { key: "C", text: "雖然有心動，但沒打亂自己作息", feedback: "保有心動能力又能顧好自己日常，超健康的平衡！🌿", scores: { sloth: 1, anxiety: 1, delivery: 1, shyness: 1, energy: 5, romance: 3 }, tags: ["high_energy"] },
        { key: "D", text: "誰也沒搶走過我每天的黃金睡眠", feedback: "保護了完整睡眠品質與內在平靜，堪稱年度最明智投資 🛌", scores: { sloth: 4, anxiety: 0, delivery: 1, shyness: 4, energy: 2, romance: 0 }, tags: ["quilt_guardian", "vanish_pro"] }
      ]
    },

    // 7. 社交電量
    {
      id: 19,
      category: "社交電量",
      question: "今年參加多人聚會時，大概撐幾分鐘電量就會見紅？",
      options: [
        { key: "A", text: "出門穿鞋的那一刻就已經想回家", feedback: "社交電量出廠預設 2%，週末被窩才是永久充電座 🪫", scores: { sloth: 4, anxiety: 2, delivery: 1, shyness: 5, energy: 0, romance: 0 }, tags: ["vanish_pro", "quilt_guardian"] },
        { key: "B", text: "笑著聊一小時後就在偷看幾點撤", feedback: "全靠專業成人禮貌撐場，一上捷運／進家門秒變省電模式 😮‍💨", scores: { sloth: 1, anxiety: 3, delivery: 1, shyness: 3, energy: 3, romance: 0 }, tags: ["calm_facade"] },
        { key: "C", text: "遇到對頻的朋友越聊越嗨超充電", feedback: "能替自己挑到會幫你充電的好朋友，超幸福的耶 💖", scores: { sloth: 0, anxiety: 1, delivery: 2, shyness: 0, energy: 5, romance: 2 }, tags: ["high_energy", "beef_noodle"] },
        { key: "D", text: "靠亂講冷笑話撐全場，回家秒躺平", feedback: "全場尷尬終結者，但回家也是直接癱在床上發酵 🥐", scores: { sloth: 2, anxiety: 1, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["nonsense_reply"] }
      ]
    },
    {
      id: 20,
      category: "社交電量",
      question: "週末兩天完全沒踏出大門半步，心裡的感覺是？",
      options: [
        { key: "A", text: "超爽！只要不出門鳥事就找不上我", feedback: "週末被窩最高防禦結界啟動！外人請勿擅闖領地 🛡️", scores: { sloth: 5, anxiety: 0, delivery: 3, shyness: 5, energy: 1, romance: 0 }, tags: ["quilt_guardian"] },
        { key: "B", text: "先爽一下，週日晚上又開始愧疚", feedback: "明明已經很累了，休假休息一下還會愧疚，明年不准這樣囉！🫂", scores: { sloth: 3, anxiety: 5, delivery: 2, shyness: 3, energy: 1, romance: 0 }, tags: ["night_poet", "fermenting"] },
        { key: "C", text: "點好外送再拆網購包裹像在度假", feedback: "不用人擠人就能把外送與網購快樂拉滿，居家 VIP 體驗 🧋", scores: { sloth: 3, anxiety: 0, delivery: 5, shyness: 3, energy: 2, romance: 0 }, tags: ["delivery_vip", "shopping_victim"] },
        { key: "D", text: "順手洗衣服整理好房間，滿電迎週一", feedback: "連在家都能安靜回血到滿格，超級會照顧自己 🌿", scores: { sloth: 1, anxiety: 0, delivery: 1, shyness: 2, energy: 5, romance: 0 }, tags: ["high_energy"] }
      ]
    },
    {
      id: 21,
      category: "社交電量",
      question: "已經換上睡衣後朋友突然約出門，你還會出門嗎？",
      options: [
        { key: "A", text: "不可能，只要脫掉外出服就等於打烊", feedback: "一旦換上寬鬆睡衣，全台灣沒人請得動你出門 😂", scores: { sloth: 5, anxiety: 0, delivery: 1, shyness: 5, energy: 1, romance: 0 }, tags: ["quilt_guardian", "vanish_pro"] },
        { key: "B", text: "嘴上說累，五分鐘後已經在找襪子", feedback: "重情重義又有點心軟，總會在朋友需要時出現 🍜", scores: { sloth: 1, anxiety: 2, delivery: 1, shyness: 1, energy: 4, romance: 3 }, tags: ["beef_noodle"] },
        { key: "C", text: "傳一張哭哭貓貼圖說「下次一定」", feedback: "用最溫柔的貓咪貼圖完成最堅定的拒絕，高手過招 🐱", scores: { sloth: 4, anxiety: 0, delivery: 1, shyness: 4, energy: 2, romance: 0 }, tags: ["sticker_master"] },
        { key: "D", text: "說走就走！出門才會有好玩回憶", feedback: "永遠保有說走就走的能量火花，這份活力超迷人 ✨", scores: { sloth: 0, anxiety: 1, delivery: 2, shyness: 0, energy: 5, romance: 2 }, tags: ["high_energy"] }
      ]
    },

    // 8. 上班／上課摸魚
    {
      id: 22,
      category: "上班／上課摸魚",
      question: "2026 年在桌前假裝認真的經典摸魚技能是？",
      options: [
        { key: "A", text: "表情超嚴肅盯螢幕，其實在選下午茶", feedback: "眼神越嚴肅、點單越精準，這叫雙核多工手搖系統 🧋", scores: { sloth: 3, anxiety: 1, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["delivery_vip"] },
        { key: "B", text: "表面冷靜狂點頭，心裡其實想尖叫", feedback: "表面穩重、內心尖叫系大人代表！演技值得頒獎 🏆", scores: { sloth: 1, anxiety: 4, delivery: 1, shyness: 2, energy: 3, romance: 0 }, tags: ["calm_facade"] },
        { key: "C", text: "開私窗跟戰友狂丟迷因憋笑到內傷", feedback: "只要憋笑沒笑出聲就不算摸魚，還順便續了半天命 😂", scores: { sloth: 2, anxiety: 0, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["nonsense_reply"] },
        { key: "D", text: "下午三點準時靈魂登出開始放空", feedback: "人在位子上、靈魂還在去年某個星期日放假 ☁️", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 3, energy: 1, romance: 0 }, tags: ["year_blur", "mvp_sloth"] }
      ]
    },
    {
      id: 23,
      category: "上班／上課摸魚",
      question: "遇到「五分鐘能講完卻開一小時」的會議時，你會：",
      options: [
        { key: "A", text: "悄悄切分頁順便把購物車加滿", feedback: "開會時間長短直接正比你的網購清車清單長度 🛍️", scores: { sloth: 3, anxiety: 1, delivery: 5, shyness: 2, energy: 2, romance: 0 }, tags: ["shopping_victim"] },
        { key: "B", text: "全程微笑點頭說好，其實早就放空", feedback: "貼圖式真人回話大法：「好喔」「收到」「完全認同」🐱", scores: { sloth: 3, anxiety: 1, delivery: 0, shyness: 3, energy: 2, romance: 0 }, tags: ["year_blur", "sticker_master"] },
        { key: "C", text: "邊聽邊拆出重點，順手整理待辦", feedback: "抗壓與整理能力超強，在混亂職場裡難得靠譜 ✨", scores: { sloth: 0, anxiety: 2, delivery: 0, shyness: 0, energy: 5, romance: 0 }, tags: ["high_energy"] },
        { key: "D", text: "越聽越焦慮待辦做不完又要加班", feedback: "會議還沒開完，下班焦慮已經先佔滿半顆腦袋 🌀", scores: { sloth: 1, anxiety: 5, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["night_poet"] }
      ]
    },
    {
      id: 24,
      category: "上班／上課摸魚",
      question: "如果 2026 的忙碌日常是一首歌，聽起來最像：",
      options: [
        { key: "A", text: "佛系純音樂，配沙發穩定呼吸發酵", feedback: "世界再捲你也穩穩照自己的時差慢慢發酵 🍞", scores: { sloth: 5, anxiety: 0, delivery: 1, shyness: 3, energy: 2, romance: 0 }, tags: ["fermenting", "mvp_sloth"] },
        { key: "B", text: "凌晨兩點才突然開機的夜店電音", feedback: "夜深人靜才開機的標準報復性熬夜電音體質 🌙", scores: { sloth: 3, anxiety: 2, delivery: 2, shyness: 2, energy: 2, romance: 0 }, tags: ["night_champ"] },
        { key: "C", text: "雖然雜音一堆，還是唱成熱血主題曲", feedback: "鳥事一堆、波折不斷，結果你真的活蹦亂跳撐到歲末了 👑", scores: { sloth: 1, anxiety: 3, delivery: 1, shyness: 1, energy: 5, romance: 0 }, tags: ["ssr_spark", "high_energy"] },
        { key: "D", text: "外送門鈴叮咚聲，全年單曲循環", feedback: "只要門鈴響起或管理室來電，今日最悅耳樂章立刻奏響 🔔", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 2, energy: 2, romance: 0 }, tags: ["delivery_vip"] }
      ]
    },

    // 9. 外送與飲食
    {
      id: 25,
      category: "外送與飲食",
      question: "累一整天完全不知道要吃什麼時，你最後的防線是？",
      options: [
        { key: "A", text: "點手搖配炸物，熱量的事明天再說", feedback: "靠外送與手搖維持生活平靜，外送平台感謝您全年照顧 🥤", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 2, energy: 2, romance: 0 }, tags: ["delivery_vip"] },
        { key: "B", text: "滑菜單一小時後，還是去泡一碗麵", feedback: "看菜單看了三千家，終究懶到回防自家茶水間 🥖", scores: { sloth: 5, anxiety: 1, delivery: 1, shyness: 3, energy: 1, romance: 0 }, tags: ["fermenting", "mvp_sloth"] },
        { key: "C", text: "簡單燙青菜煮湯，幫自己顧一餐", feedback: "偶爾能煮碗熱湯顧好腸胃，你已經比很多人厲害囉 🌿", scores: { sloth: 0, anxiety: 1, delivery: 0, shyness: 1, energy: 5, romance: 0 }, tags: ["high_energy"] },
        { key: "D", text: "找戰友去吃宵夜熱湯順便大吐苦水", feedback: "有熱湯又有傾訴對象，食物是順便、療癒談心才是主餐 🍜", scores: { sloth: 1, anxiety: 2, delivery: 2, shyness: 0, energy: 3, romance: 3 }, tags: ["beef_noodle"] }
      ]
    },
    {
      id: 26,
      category: "外送與飲食",
      question: "外送員送錯餐點，或是奶茶做錯甜度的時候你會：",
      options: [
        { key: "A", text: "懶得退換聯絡，摸摸鼻子喝下去", feedback: "連這點小委屈都懶得生氣，隨和擺爛等級已入化境 😂", scores: { sloth: 5, anxiety: 0, delivery: 3, shyness: 4, energy: 1, romance: 0 }, tags: ["mvp_sloth", "vanish_pro", "sticker_master"] },
        { key: "B", text: "拍照找文字客服快速申請補救券", feedback: "冷靜留證據＋快速解決問題，標準進階存活手段 ✨", scores: { sloth: 0, anxiety: 1, delivery: 3, shyness: 1, energy: 5, romance: 0 }, tags: ["calm_facade"] },
        { key: "C", text: "懷疑自己是不是備註沒寫好悶半天", feedback: "明明不是你的錯還偷偷自責或悶半天，拍拍你 🥹", scores: { sloth: 1, anxiety: 5, delivery: 3, shyness: 3, energy: 1, romance: 0 }, tags: ["night_poet"] },
        { key: "D", text: "拍下來發限動笑這是隱藏版口味", feedback: "不管多荒謬都要先拿出來開玩笑變搞笑題材！🤣", scores: { sloth: 2, anxiety: 0, delivery: 4, shyness: 0, energy: 4, romance: 0 }, tags: ["nonsense_reply"] }
      ]
    },
    {
      id: 27,
      category: "外送與飲食",
      question: "如果只能選一杯陪你撐過整年的靈魂飲品，你會選誰？",
      options: [
        { key: "A", text: "下午三點的珍奶，沒喝就沒有靈魂", feedback: "珍奶不是飲料，是社畜合法且必要的水泥（精神支柱）🧋", scores: { sloth: 2, anxiety: 1, delivery: 5, shyness: 1, energy: 2, romance: 0 }, tags: ["delivery_vip"] },
        { key: "B", text: "大杯冰美式！靠它幫我維持住清醒", feedback: "美式支撐著你的穩重外殼，辛苦撐場整年了 ☕", scores: { sloth: 0, anxiety: 3, delivery: 2, shyness: 1, energy: 4, romance: 0 }, tags: ["calm_facade", "high_energy"] },
        { key: "C", text: "半夜超商買一罐熱豆漿或玉米濃湯", feedback: "陪你在凌晨時分慢慢冷靜下來的微小溫暖 🌙", scores: { sloth: 2, anxiety: 3, delivery: 1, shyness: 3, energy: 2, romance: 2 }, tags: ["night_champ", "pure_love"] },
        { key: "D", text: "懶得出門買飲料，默默喝整年開水", feedback: "連手搖都懶得出門拿的被窩與沙發終極信徒 🛌", scores: { sloth: 5, anxiety: 0, delivery: 0, shyness: 5, energy: 2, romance: 0 }, tags: ["quilt_guardian", "fermenting"] }
      ]
    },

    // 10. 跨年與 2027 期望
    {
      id: 28,
      category: "跨年與2027期望",
      question: "日曆就快要翻到 2027 了，你對這一年的感想是？",
      options: [
        { key: "A", text: "我 2026 都還沒喊順口怎麼就過完了！", feedback: "感覺上週才剛過完去年，怎麼又要倒數跨年了啦 ⏳", scores: { sloth: 3, anxiety: 2, delivery: 1, shyness: 1, energy: 2, romance: 0 }, tags: ["year_blur"] },
        { key: "B", text: "經歷這麼多荒謬鳥事竟然平安活下來！", feedback: "穿過各種莫名其妙關卡竟然穩穩活下來，你絕對是 SSR 級奇蹟 ✨", scores: { sloth: 1, anxiety: 2, delivery: 1, shyness: 1, energy: 5, romance: 0 }, tags: ["ssr_spark"] },
        { key: "C", text: "跨年夜只想裹被配鹹酥雞待在家裡", feedback: "把跨年過成史上最舒服被窩守護派對，懂過生活 🛋️", scores: { sloth: 4, anxiety: 0, delivery: 4, shyness: 5, energy: 1, romance: 0 }, tags: ["quilt_guardian", "delivery_vip"] },
        { key: "D", text: "雖然對未來有點緊張，還是許了小願望", feedback: "帶著一點忐忑也還是準備好往前走一步，抱抱溫柔的你 💛", scores: { sloth: 1, anxiety: 4, delivery: 1, shyness: 2, energy: 3, romance: 2 }, tags: ["night_poet", "pure_love"] }
      ]
    },
    {
      id: 29,
      category: "跨年與2027期望",
      question: "選一句最想要預約給自己 2027 年的狀態關鍵字：",
      options: [
        { key: "A", text: "「睡超飽／準時躺」不要再報復熬夜", feedback: "把睡眠時數還給身體，2027 先拿回屬於自己的被窩自由 🌙", scores: { sloth: 3, anxiety: 2, delivery: 1, shyness: 2, energy: 2, romance: 0 }, tags: ["night_champ", "fermenting"] },
        { key: "B", text: "「零內耗／鬆一點」把愛留給自己", feedback: "把多餘的情緒消耗通通蛋雕，只留能量愛自己與愛你的人 🌿", scores: { sloth: 1, anxiety: 3, delivery: 1, shyness: 2, energy: 4, romance: 1 }, tags: ["beef_noodle"] },
        { key: "C", text: "「微暴富／有存款」珍奶雙倍加料", feedback: "明年一定要少繳網購療癒稅、荷包滿滿安心花 💰", scores: { sloth: 1, anxiety: 2, delivery: 4, shyness: 1, energy: 3, romance: 0 }, tags: ["shopping_victim", "high_energy"] },
        { key: "D", text: "「雙向奔赴」我的真心有人好好接住", feedback: "給出去這麼多純愛，新的一年換宇宙把偏愛雙倍發還給你 💌", scores: { sloth: 0, anxiety: 2, delivery: 1, shyness: 1, energy: 3, romance: 5 }, tags: ["pure_love"] }
      ]
    },
    {
      id: 30,
      category: "跨年與2027期望",
      question: "最後一頁 2026 日曆撕下來前，想對今年的自己說：",
      options: [
        { key: "A", text: "「雖然微崩壞，還是平安活下來了！」", feedback: "看淡荒謬還能給自己一個肯定微笑，年度倖存光芒已經亮起 ✨", scores: { sloth: 3, anxiety: 2, delivery: 1, shyness: 1, energy: 4, romance: 0 }, tags: ["ssr_spark"] },
        { key: "B", text: "「其實我今年超拚，只是沒喊出來」", feedback: "表面再淡定穩重，都該好好肯定咬牙撐完每道關卡的自己 ☕", scores: { sloth: 0, anxiety: 3, delivery: 1, shyness: 2, energy: 4, romance: 1 }, tags: ["calm_facade", "high_energy"] },
        { key: "C", text: "「檢討明天再寫，我先去準備跨年了」", feedback: "連年度檢討都能一秒順延到明年，時間跨界擺爛大師 🏆", scores: { sloth: 5, anxiety: 0, delivery: 1, shyness: 2, energy: 1, romance: 0 }, tags: ["year_blur", "mvp_sloth", "sticker_master"] },
        { key: "D", text: "「感謝手機、外送員跟我的大床！」", feedback: "把感謝頒給全台灣陪你熬夜點餐的夥伴，好暖好真實 🛵", scores: { sloth: 3, anxiety: 1, delivery: 4, shyness: 3, energy: 2, romance: 0 }, tags: ["delivery_vip", "quilt_guardian"] }
      ]
    }
  ];

  // 16 種擴充稱號（含第 16 款 SSR 隱藏款）
  const results = [
    {
      id: "mvp-sloth",
      code: "NO. 01",
      name: "年度擺爛 MVP",
      summary: "2026 唯一達成的目標：有呼吸",
      badgeText: "擺爛殿堂級",
      isSsr: false,
      theme: "oat-milk-minimal",
      tagKey: "mvp_sloth",
      ideal: { sloth: 26, anxiety: 4, delivery: 8, shyness: 16, energy: 6, romance: 1 },
      description:
        "2026 年初立過的十個目標，你到十二月還完好無損地保留著——全部原封不動留給 2027。這年裡你把「先放著再說」與「蛋雕麻煩事」發揮成最高生存智慧。其實能少掉無謂的焦慮、安全穩當地帶著呼吸跨到年底，這本身就是年度最輕鬆勝利！"
    },
    {
      id: "night-poet",
      code: "NO. 02",
      name: "深夜內耗詩人",
      summary: "腦補畫質全年維持 4K",
      badgeText: "4K 小劇場獎",
      isSsr: false,
      theme: "taro-lavender",
      tagKey: "night_poet",
      ideal: { sloth: 8, anxiety: 28, delivery: 6, shyness: 18, energy: 8, romance: 8 },
      description:
        "白天的你安靜又體面，可只要夜深關燈，大腦就準時開啟藍光 4K 重播影院：三年前講錯的那句話、朋友一句已讀、明天會不會出包，通通反覆排演兩百次。你只是比別人多了一顆細膩過頭的心，2027 練習把螢幕關掉一格，留多點溫柔給自己。"
    },
    {
      id: "delivery-vip",
      code: "NO. 03",
      name: "外送平台 VIP",
      summary: "對抗世界的唯一武器是下午茶",
      badgeText: "續命茶飲貢獻王",
      isSsr: false,
      theme: "caramel-apricot",
      tagKey: "delivery_vip",
      ideal: { sloth: 12, anxiety: 8, delivery: 28, shyness: 10, energy: 12, romance: 2 },
      description:
        "回顧整年帳單，如果少了門外叮咚響起的手搖與下午茶外送，你大概撐不過禮拜三下午三點！不管是被工作氣到還是單純慶祝今天沒遲到，一杯微糖去冰加配料都能立刻治癒半條命。2026 外送員跟你絕對算是半個精神家人了。"
    },
    {
      id: "high-energy-master",
      code: "NO. 04",
      name: "高能量存活大師",
      summary: "雖然很累，但你真的撐過來了",
      badgeText: "電力穩定滿格",
      isSsr: false,
      theme: "matcha-sage",
      tagKey: "high_energy",
      ideal: { sloth: 4, anxiety: 8, delivery: 6, shyness: 4, energy: 30, romance: 6 },
      description:
        "別小看 2026 這一年走過來的所有考驗！你偶爾也會喊累想偷懶，可真要上場處理帳單、開會、人情或照顧生活時，你總能找回節奏一步一步把它撐完。在混亂日常裡依然替自己留出一點餘裕與正能量，明年一定會越來越順！"
    },
    {
      id: "beef-noodle-4am",
      code: "NO. 05",
      name: "凌晨 4 點牛肉麵候選人",
      summary: "情緒價值給太滿，明年記得留一半給自己",
      badgeText: "義氣滿點暖爐",
      isSsr: false,
      theme: "sunset-coral",
      tagKey: "beef_noodle",
      ideal: { sloth: 4, anxiety: 14, delivery: 10, shyness: 3, energy: 18, romance: 16 },
      description:
        "朋友半夜emo找你傾訴、同事急事缺救火，你永遠是那個隨傳隨到、甚至凌晨四點都願意陪對方坐下來吃碗牛肉麵的好人選。你的溫暖在 2026 接住了好多人，可是跨進 2027 之前記得先幫自己的碗裡也加一塊大牛腱！"
    },
    {
      id: "year-still-blur",
      code: "NO. 06",
      name: "2026 還沒喊順口就結束了",
      summary: "靈魂還停在去年，身體已經準備跨年",
      badgeText: "時差失控賞",
      isSsr: false,
      theme: "butter-mango",
      tagKey: "year_blur",
      ideal: { sloth: 18, anxiety: 11, delivery: 9, shyness: 13, energy: 14, romance: 2 },
      description:
        "寫西元年份都還會偶爾誤打成去年，感覺春天明明才剛過不久，怎麼街上已經開始掛跨年倒數招牌了！你這一年就在「忙一下／躺一下／發呆一下」之間光速飛逝，時間雖然沒等人，但還好靈魂還保留一點可愛迷糊感。"
    },
    {
      id: "nonsense-reply",
      code: "NO. 07",
      name: "已讀亂回特派員",
      summary: "只要我回得夠荒謬，別人就猜不透我",
      badgeText: "幹話防身大師",
      isSsr: false,
      theme: "strawberry-rose",
      tagKey: "nonsense_reply",
      ideal: { sloth: 12, anxiety: 4, delivery: 8, shyness: 10, energy: 18, romance: 2 },
      description:
        "這年面對各種尷尬長輩訊、突發派工或朋友廢話轟炸，你早就練就「用一張比他更莫名其妙的梗與話術反制全場」的超強護盾！別人永遠抓不到你的真面目，你也在一笑置之裡替自己省下大把內耗力氣，幽默力年度最強。"
    },
    {
      id: "vanish-pro",
      code: "NO. 08",
      name: "人間蒸發專業戶",
      summary: "社交電量長期維持 2%，勿擾模式已焊死",
      badgeText: "省電待機界傳奇",
      isSsr: false,
      theme: "misty-sky-oat",
      tagKey: "vanish_pro",
      ideal: { sloth: 16, anxiety: 8, delivery: 4, shyness: 28, energy: 6, romance: 2 },
      description:
        "紅點破百是日常風景，語音超過二十秒先倒抽一口氣，手機永遠停在勿擾或靜音模式。你不是討厭大家，只是 2026 的社交充電器實在經常接觸不良！只要躲進安靜小角落不接雜訊，你的靈魂就會瞬間回到平靜無敵狀態。"
    },
    {
      id: "pure-love-scarred",
      code: "NO. 09",
      name: "純愛戰士（傷痕累累版）",
      summary: "陪了、聊了、熬夜了，最後真心賠了",
      badgeText: "心碎還不認輸",
      isSsr: false,
      theme: "redbean-plum",
      tagKey: "pure_love",
      ideal: { sloth: 4, anxiety: 13, delivery: 6, shyness: 6, energy: 10, romance: 18 },
      description:
        "2026 你曾經為了某個名字反覆盯著螢幕、為了多聊十分鐘犠牲整夜睡眠、在心裡默默幫忙找過無數次理由。就算最後發現真心有點買單虧損，敢在滿是防備的年代裡還誠實心動的你其實超勇敢！2027 換對的人好好把你捧在手心。"
    },
    {
      id: "fermenting-bread",
      code: "NO. 10",
      name: "佛系發酵中麵包",
      summary: "別人都在內捲，你在床上穩定發酵",
      badgeText: "慢速養氣冠軍",
      isSsr: false,
      theme: "butter-mango",
      tagKey: "fermenting",
      ideal: { sloth: 24, anxiety: 6, delivery: 8, shyness: 16, energy: 8, romance: 2 },
      description:
        "別人整年都在追 KPI 與搶進度條，你在自己的小窩裡像塊剛拌好的麵團般安靜發酵膨脹。看起來好像沒特別拚什麼，其實慢慢養好了底氣、也沒被比較心逼瘋！照這個鬆弛溫度繼續烘焙，出爐一定比誰都香。"
    },
    {
      id: "revenge-night-champ",
      code: "NO. 11",
      name: "報復性熬夜冠軍",
      summary: "凌晨兩點才覺得今天真正屬於自己",
      badgeText: "深夜自由聯盟",
      isSsr: false,
      theme: "taro-lavender",
      tagKey: "night_champ",
      ideal: { sloth: 14, anxiety: 14, delivery: 12, shyness: 12, energy: 10, romance: 4 },
      description:
        "白天全部拿去應付工作與生活雜事了，只有等到深夜一兩點萬籟俱寂、沒人會再傳訊息找你時，你才捨得抱著手機滑個痛快。每天邊對著黑眼圈發誓明天早點睡、明天一點半照樣清醒——這是屬於忙碌大人的自由時間。"
    },
    {
      id: "shopping-victim",
      code: "NO. 12",
      name: "衝動網購受害者",
      summary: "沒在買東西，只是在繳療癒稅",
      badgeText: "免運湊單戰神",
      isSsr: false,
      theme: "sunset-coral",
      tagKey: "shopping_victim",
      ideal: { sloth: 12, anxiety: 14, delivery: 26, shyness: 8, energy: 10, romance: 2 },
      description:
        "這一年每當覺得生活有點苦、開會開到快厭世，你指尖就會自動滑進購物車按下結帳！看著玄關堆起的小包裹，其實你不是在花錢買多餘廢物，而是很努力替平淡的日子買來一點開箱的期待感。明年記得先檢查有沒有重複買同款喔！"
    },
    {
      id: "calm-facade",
      code: "NO. 13",
      name: "表面穩重系大人",
      summary: "看起來很靠譜，其實內心天天想尖叫",
      badgeText: "演技派滿分",
      isSsr: false,
      theme: "cocoa-roast",
      tagKey: "calm_facade",
      ideal: { sloth: 6, anxiety: 18, delivery: 8, shyness: 12, energy: 22, romance: 4 },
      description:
        "大家遇事總習慣回頭找你，因為你 2026 一整年都戴著從容冷靜、禮貌妥當的面具接住每件事；可只有睡前關上房門那刻，才敢把忍了一天的白眼翻好翻滿！能扛得住是真本事，明年偶爾也讓身邊的人聽見你想尖叫的聲音吧。"
    },
    {
      id: "sticker-master",
      code: "NO. 14",
      name: "貼圖敷衍宗師",
      summary: "一張貓咪貼圖就能終結所有尷尬對話",
      badgeText: "表情包外交家",
      isSsr: false,
      theme: "strawberry-rose",
      tagKey: "sticker_master",
      ideal: { sloth: 24, anxiety: 4, delivery: 6, shyness: 25, energy: 14, romance: 1 },
      description:
        "千言萬語比不上你手機裡收藏的那幾張圓滾滾貓咪或微笑點頭貼圖！無論面對主管交代、親戚群組還是不想續聊的邀請，你都能零秒發出一張禮貌又不失可愛的貼圖漂亮落地，用最少文字守住整年平和。"
    },
    {
      id: "quilt-guardian",
      code: "NO. 15",
      name: "週末被窩守護神",
      summary: "只要不出門，世界就傷害不到我",
      badgeText: "居家結界滿等",
      isSsr: false,
      theme: "oat-milk-minimal",
      tagKey: "quilt_guardian",
      ideal: { sloth: 22, anxiety: 6, delivery: 10, shyness: 24, energy: 8, romance: 2 },
      description:
        "2026 最可靠的精神堡壘就是你那張溫暖軟綿綿的床！只要假日把外出服脫掉、拉高被子、切換成睡衣待機模式，外面不管塞車下雨還是有人情緒勒索，全都進不了你的結界！你是全台灣最會用宅力保護心臟的小精靈。"
    },
    {
      id: "survivor-ssr",
      code: "SSR · 隱藏款",
      name: "2026 倖存者（SSR）",
      summary: "經歷一堆荒謬鳥事竟然還活著，你超棒！",
      badgeText: "★ SSR 稀有隱藏認證",
      isSsr: true,
      theme: "butter-mango",
      tagKey: "ssr_spark",
      ideal: { sloth: 10, anxiety: 14, delivery: 10, shyness: 10, energy: 26, romance: 6 },
      description:
        "恭喜解鎖本年度最稀有的隱藏金卡認證！這一年你照樣碰過無數莫名其妙的突發狀況、偶爾也偷懶與深夜懷疑人生，但你沒被這些瑣碎擊倒，反而在摔倒、大笑、吃飽、睡一覺之後又一路活跳跳撐到了今天。給你一枚 2026 最高級的倖存者星光印章！"
    }
  ];

  // 從 30 題大題庫依面向不重複隨機抽出 8 題（優先涵蓋 8 個不同生活面向）
  function drawBalanced8Questions() {
    const byCat = {};
    questionBank.forEach((q) => {
      if (!byCat[q.category]) byCat[q.category] = [];
      byCat[q.category].push(q);
    });
    const cats = Object.keys(byCat);
    for (let i = cats.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = cats[i];
      cats[i] = cats[j];
      cats[j] = tmp;
    }
    const picked = cats.slice(0, 8).map((cat) => {
      const list = byCat[cat];
      return list[Math.floor(Math.random() * list.length)];
    });
    // 洗牌 8 題登場順序
    for (let i = picked.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = picked[i];
      picked[i] = picked[j];
      picked[j] = tmp;
    }
    return picked;
  }

  function evaluateResult(answers) {
    const dims = { sloth: 0, anxiety: 0, delivery: 0, shyness: 0, energy: 0, romance: 0 };
    const tagCounts = {};
    answers.forEach((opt) => {
      if (!opt) return;
      if (opt.scores) {
        Object.keys(dims).forEach((k) => {
          dims[k] += opt.scores[k] || 0;
        });
      }
      if (Array.isArray(opt.tags)) {
        opt.tags.forEach((t) => {
          tagCounts[t] = (tagCounts[t] || 0) + 1;
        });
      }
    });

    // 隱藏 SSR 條件：選中至少 3 個 ssr_spark 荒謬中求生存選項，且兼具真實拉扯（sloth+anxiety>=10）與能量
    const ssrCount = tagCounts.ssr_spark || 0;
    if (ssrCount >= 3 && dims.energy >= 18 && dims.sloth + dims.anxiety >= 10) {
      return { item: results.find((r) => r.id === "survivor-ssr"), dims, tagCounts };
    }

    // 一般 15 種結果（不含自動被歐氏吸走的 SSR，除上述條件觸發外保持隱藏驚喜）
    const candidates = results.filter((r) => r.id !== "survivor-ssr");
    let best = candidates[0];
    let bestScore = Infinity;

    candidates.forEach((cand) => {
      let sumSq = 0;
      Object.keys(dims).forEach((d) => {
        const diff = dims[d] - (cand.ideal[d] || 0);
        sumSq += diff * diff;
      });
      const dist = Math.sqrt(sumSq);
      const bonus = (tagCounts[cand.tagKey] || 0) * 8.2;
      const eff = dist - bonus;
      if (eff < bestScore) {
        bestScore = eff;
        best = cand;
      }
    });

    return { item: best, dims, tagCounts };
  }

  // 生成三項趣味動態「ㄅ級分」（Taiwan Bopomofo Report Transcript）
  function computeBopomofoGrades(dims, item) {
    // 1. 財運／荷包指數
    let moneyG, moneyNote;
    if (dims.delivery >= 22) {
      moneyG = "ㄇ";
      moneyNote = "滿手包裹";
    } else if (dims.delivery >= 14) {
      moneyG = "ㄆ";
      moneyNote = "飄去手搖";
    } else if (dims.energy >= 24 && dims.delivery <= 10) {
      moneyG = "ㄅ";
      moneyNote = "保管極佳";
    } else if (dims.sloth >= 22) {
      moneyG = "ㄙ";
      moneyNote = "省錢宅流";
    } else {
      moneyG = "ㄉ";
      moneyNote = "打平過關";
    }

    // 2. 睡飽指數
    let sleepG, sleepNote;
    if (dims.sloth >= 24) {
      sleepG = "ㄊ";
      sleepNote = "躺好躺滿";
    } else if (dims.energy >= 26 && dims.anxiety <= 10) {
      sleepG = "ㄅ";
      sleepNote = "飽足回血";
    } else if (dims.anxiety >= 20) {
      sleepG = "ㄎ";
      sleepNote = "微困失眠";
    } else if ((item && item.id === "revenge-night-champ") || dims.sloth + dims.delivery >= 28) {
      sleepG = "ㄗ";
      sleepNote = "自由熬夜";
    } else {
      sleepG = "ㄇ";
      sleepNote = "勉強達標";
    }

    // 3. 情緒穩定度
    let moodG, moodNote;
    if (item && item.isSsr) {
      moodG = "ㄅ";
      moodNote = "爆強倖存";
    } else if (dims.anxiety >= 22) {
      moodG = "ㄐ";
      moodNote = "尖叫靜音";
    } else if (dims.romance >= 18) {
      moodG = "ㄋ";
      moodNote = "內心澎湃";
    } else if (dims.shyness >= 22) {
      moodG = "ㄉ";
      moodNote = "淡定已讀";
    } else if (dims.energy >= 22) {
      moodG = "ㄨ";
      moodNote = "穩住全場";
    } else {
      moodG = "ㄙ";
      moodNote = "鬆弛擺爛";
    }

    return [
      { label: "財運荷包", grade: moneyG, note: moneyNote },
      { label: "睡飽指數", grade: sleepG, note: sleepNote },
      { label: "情緒穩定", grade: moodG, note: moodNote }
    ];
  }

  // 2027 開運建議 / 避雷提醒
  function getAdviceFor2027(item) {
    const map = {
      "mvp-sloth": { lucky: "先訂一個「每週散步 15 分鐘」超迷你目標就能無痛升級", avoid: "年底一次性大清倉沒做的待辦，容易原地嚇暈" },
      "night-poet": { lucky: "睡前手機放離床一步遠，換點小夜燈聽輕柔 podcast", avoid: "半夜一點點開前任、前同事或舊聊天紀錄回顧" },
      "delivery-vip": { lucky: "每週選一天嘗試自己買兩樣菜加蛋煮熱湯省運費", avoid: "為了湊免運多加三個根本不會用到的熱賣小物" },
      "high-energy-master": { lucky: "替行事曆固定劃出半天「完全不安排任何人的空白日」", avoid: "什麼局與幫忙都一口答應，記得留點力氣給自己" },
      "beef-noodle-4am": { lucky: "收到別人訴苦前先確認今天自己精神還剩幾格再接單", avoid: "無條件當全宇宙的免費深夜情緒回收桶" },
      "year-still-blur": { lucky: "買一本可愛桌曆或手帳，每週五用三行寫下快樂小事", avoid: "一直跟朋友開玩笑說「今年又毀了」拖延出發" },
      "nonsense-reply": { lucky: "保留可愛幹話幽默感，碰到真在意的人記得多講半句真心話", avoid: "重要溝通也全都用迷因梗帶過，小心被誤會沒在聽" },
      "vanish-pro": { lucky: "偶爾主動敲一位久違想見的好友去吃頓安靜早午餐", avoid: "把所有想關心你的人一起關在勿擾門外失聯半年" },
      "pure-love-scarred": { lucky: "把這份體貼跟儀式感先投資給自己的生活與穿搭", avoid: "看到已讀不回或冷敷衍還幫對方編完一整季劇本" },
      "fermenting-bread": { lucky: "找一個不需要趕死線的小嗜好讓發酵生活多了金黃脆皮", avoid: "休假超過三天連太陽都沒曬到一點點，容易小低落" },
      "revenge-night-champ": { lucky: "下班後留 30 分鐘什麼都不做，就不會把自由全擠到半夜", avoid: "半夜一點半又開始覺得自己整天太廢開啟無止盡短影音" },
      "shopping-victim": { lucky: "購物車放滿後先睡一覺，醒來還超想買再快樂下單", avoid: "看到「限時倒數最後 3 小時」紅色字體就閉眼刷卡" },
      "calm-facade": { lucky: "允許自己在兩三位真正信任的朋友面前坦白「其實我好累」", avoid: "什麼苦水與委屈都靠一杯冰美式硬吞下去" },
      "sticker-master": { lucky: "挑幾張新年喜氣貼圖當破冰道具，順便聯絡久違朋友", avoid: "對最在乎你的對象也只回一顆按讚或貓貓貼圖" },
      "quilt-guardian": { lucky: "偶爾在晴天午後帶杯咖啡出門曬曬 20 分鐘太陽再回家躺", avoid: "假日外送連點三餐完全忘記窗外今天到底是什麼天氣" },
      "survivor-ssr": { lucky: "繼續帶著你這份打不倒的幽默與韌性迎接閃亮 2027！", avoid: "忘了替挺過一堆鳥事的自己買一塊蛋糕或喝杯珍奶慶祝" }
    };
    return map[item.id] || map["high-energy-master"];
  }

  return {
    svgs,
    questionBank,
    results,
    drawBalanced8Questions,
    evaluateResult,
    computeBopomofoGrades,
    getAdviceFor2027
  };
})();
