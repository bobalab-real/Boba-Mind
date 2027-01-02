/* Boba Mind - ISSUE 04：大人等級認證測驗 完整題庫、Lv.0～Lv.9 等級與手繪證書插圖 */
window.BobaAdultLevelData = (function () {
  const INK = "#433229";

  function imgTag(id, alt) {
    return `<img class="bread-art-img" src="/assets/adult-level/${id}.png" alt="${alt}手繪水彩插畫" decoding="async" />`;
  }

  const svgs = {
    "hero": imgTag("hero", "大人等級認證證書"),
    "loading": imgTag("loading", "大人認證蓋章審查中"),
    "lv-0": imgTag("lv-0", "Lv.0 剛出廠的寶寶"),
    "lv-1": imgTag("lv-1", "Lv.1 偽裝大人的國小生"),
    "lv-2": imgTag("lv-2", "Lv.2 初級大人（試用期）"),
    "lv-3": imgTag("lv-3", "Lv.3 實習大人"),
    "lv-4": imgTag("lv-4", "Lv.4 半熟大人"),
    "lv-5": imgTag("lv-5", "Lv.5 及格線上的大人"),
    "lv-6": imgTag("lv-6", "Lv.6 表面穩重系大人"),
    "lv-7": imgTag("lv-7", "Lv.7 進階大人"),
    "lv-8": imgTag("lv-8", "Lv.8 社畜太極宗師"),
    "lv-9": imgTag("lv-9", "Lv.9 傳奇大人（滿級）")
  };

  // 10 題台灣日常大人行為學：每題對應 4 個選項、分數權重（0 / 3 / 7 / 10，總分 0~100）與幽默吐槽回饋
  const questions = [
    {
      id: 1,
      question: "半夜重感冒發燒，隔天要自己去掛號看診時：",
      options: [
        {
          key: "A",
          text: "先傳 LINE 問媽看哪科，希望她陪我",
          score: 0,
          feedback: "靈魂還住在兒童健保卡年代，媽媽永遠是你的 119 🥹",
          scores: { survival: 4, taichi: 6, wallet: 10, calm: 5 }
        },
        {
          key: "B",
          text: "App 查評價與等號進度，線上掛好壓線到",
          score: 10,
          feedback: "連等號時間都能精算到分鐘，這就是時間管理大師！",
          scores: { survival: 20, taichi: 16, wallet: 15, calm: 18 }
        },
        {
          key: "C",
          text: "自己去掛號了，但講完話社交電掉一半",
          score: 4,
          feedback: "已經跨出第一步了，雖然社交電量瞬間掉一半 🥲",
          scores: { survival: 12, taichi: 8, wallet: 14, calm: 10 }
        },
        {
          key: "D",
          text: "先去超商買退燒飲品撐著，燒不退再去",
          score: 7,
          feedback: "標準社畜拖延術，身體快抗議了才肯面對現實。",
          scores: { survival: 16, taichi: 12, wallet: 12, calm: 14 }
        }
      ]
    },
    {
      id: 2,
      question: "遇到冷氣不冷要找房東，或打給客服追包裹：",
      options: [
        {
          key: "A",
          text: "錄影留對話紀錄，條理清楚要求處理期限",
          score: 10,
          feedback: "留對話紀錄又自帶底線，房東跟客服最怕遇到這種高手！",
          scores: { survival: 18, taichi: 20, wallet: 16, calm: 20 }
        },
        {
          key: "B",
          text: "看到 0800 靈魂先登出，在腦中演練講稿",
          score: 0,
          feedback: "講電話真的超可怕！光聽嘟嘟聲心跳就飆到一百八 📵",
          scores: { survival: 4, taichi: 4, wallet: 8, calm: 4 }
        },
        {
          key: "C",
          text: "鼓起勇氣撥出，語氣像在跟對方頻頻道歉",
          score: 4,
          feedback: "明明是受害者卻狂說不好意思，善良到讓人心疼啦 😂",
          scores: { survival: 10, taichi: 12, wallet: 10, calm: 9 }
        },
        {
          key: "D",
          text: "先上網查類似處理案例，站穩腳再聯絡",
          score: 7,
          feedback: "懂得先做功課再出招，穩重感有出來了喔。",
          scores: { survival: 15, taichi: 15, wallet: 14, calm: 15 }
        }
      ]
    },
    {
      id: 3,
      question: "聚餐親戚突然笑問「現在薪水多少？有年終嗎？」：",
      options: [
        {
          key: "A",
          text: "笑說夠吃飽啦～順便反問表哥最近在哪高就",
          score: 10,
          feedback: "太極推手把球直接反彈給表哥！宗師級閃避請受我一拜 ☯️",
          scores: { survival: 16, taichi: 22, wallet: 15, calm: 18 }
        },
        {
          key: "B",
          text: "一緊張整個人當機，老實報出金額後超後悔",
          score: 0,
          feedback: "全場親戚瞬間記住你的底薪了，下次記得先假裝喝飲料 😭",
          scores: { survival: 6, taichi: 4, wallet: 8, calm: 6 }
        },
        {
          key: "C",
          text: "含糊說「就一般般」，低頭狂夾高麗菜躲避",
          score: 4,
          feedback: "高麗菜救場成功！嘴裡有食物就不用接話，聰明。",
          scores: { survival: 12, taichi: 12, wallet: 12, calm: 10 }
        },
        {
          key: "D",
          text: "反問：「那阿姨覺得現在台北生活要賺多少才夠？」",
          score: 7,
          feedback: "已學會用反問掌控節奏，社畜防身術漸入佳境。",
          scores: { survival: 14, taichi: 18, wallet: 14, calm: 15 }
        }
      ]
    },
    {
      id: 4,
      question: "五月報稅或收到水電費通知時，你的處理節奏？",
      options: [
        {
          key: "A",
          text: "查清楚哪張卡回饋最高，準時一鍵繳清",
          score: 10,
          feedback: "連繳稅都能順便賺回饋，連銀行客服都要喊你一聲前輩 💰",
          scores: { survival: 20, taichi: 14, wallet: 22, calm: 18 }
        },
        {
          key: "B",
          text: "盯著稅額跟條碼看不懂，立刻截圖求救家人",
          score: 0,
          feedback: "自然人憑證與繳費代號簡直像外星文，需要家庭救援隊 🆘",
          scores: { survival: 5, taichi: 6, wallet: 5, calm: 6 }
        },
        {
          key: "C",
          text: "早設定好自動扣款，偶爾壓線差點忘了確認",
          score: 7,
          feedback: "靠科技與一點點幸運撐住大人尊嚴，過關！",
          scores: { survival: 15, taichi: 12, wallet: 15, calm: 14 }
        },
        {
          key: "D",
          text: "拖到截止前兩天才抱手機猛按，繳完心跳破百",
          score: 3,
          feedback: "壓線雖然沒滯納金，但每年五月都在上演極限心跳 💓",
          scores: { survival: 10, taichi: 9, wallet: 10, calm: 8 }
        }
      ]
    },
    {
      id: 5,
      question: "想買菜自煮走進超市生鮮區時，真實的狀況是：",
      options: [
        {
          key: "A",
          text: "晃了半天，最後結帳的還是即期微波便當",
          score: 3,
          feedback: "想變賢慧的心是真的，但廚藝與體力終究向超商投降了 🍱",
          scores: { survival: 12, taichi: 10, wallet: 12, calm: 10 }
        },
        {
          key: "B",
          text: "拍照問朋友群組：「這顆高麗菜要怎麼挑呀」",
          score: 0,
          feedback: "買顆高麗菜像在考植物學期末考，沒關係外送平台很歡迎你 🥬",
          scores: { survival: 6, taichi: 8, wallet: 6, calm: 7 }
        },
        {
          key: "C",
          text: "熟練挑好特價高麗菜和雞蛋，盤算煮三餐",
          score: 10,
          feedback: "高麗菜煮蛋智慧王就是你！物價上漲也撼動不了你的廚房 🍳",
          scores: { survival: 22, taichi: 14, wallet: 20, calm: 18 }
        },
        {
          key: "D",
          text: "照著食譜只買需要的菜與肉，不亂拿多餘物",
          score: 7,
          feedback: "不買進用不完的食材放到腐爛，已經贏過 70% 租屋族了！",
          scores: { survival: 16, taichi: 12, wallet: 16, calm: 15 }
        }
      ]
    },
    {
      id: 6,
      question: "朋友聚會在群組卡關「等下要吃什麼？」，你會？",
      options: [
        {
          key: "A",
          text: "跟風回「都可以呀～看你們」，等別人丟連結",
          score: 3,
          feedback: "萬用「都可以」免責聲明啟動，把難題優雅推給別人 😂",
          scores: { survival: 9, taichi: 14, wallet: 10, calm: 11 }
        },
        {
          key: "B",
          text: "看大家討論覺得好慌，只求別點名我決定",
          score: 0,
          feedback: "「吃什麼」簡直是當代人類最可怕的哲學問答題 😵‍💫",
          scores: { survival: 5, taichi: 6, wallet: 9, calm: 6 }
        },
        {
          key: "C",
          text: "直接列出三家有位子的店投票，訂位順手辦好",
          score: 10,
          feedback: "每個朋友圈都要供奉一位這種活菩薩，請大家幫你付飲料錢 🙌",
          scores: { survival: 20, taichi: 20, wallet: 14, calm: 18 }
        },
        {
          key: "D",
          text: "幫忙刪掉地雷店，提出一兩個具體方向討論",
          score: 7,
          feedback: "有記憶點又體貼的提案幫手，聚會效率瞬間加倍。",
          scores: { survival: 16, taichi: 16, wallet: 14, calm: 15 }
        }
      ]
    },
    {
      id: 7,
      question: "月初打開信用卡帳單總額的那一刻，內心想法？",
      options: [
        {
          key: "A",
          text: "核對每筆明細，順手退訂沒在用的會員扣款",
          score: 10,
          feedback: "情緒零波動還能順手斷捨離訂閱制，你是財務機器人嗎 🧾",
          scores: { survival: 18, taichi: 14, wallet: 22, calm: 20 }
        },
        {
          key: "B",
          text: "感嘆上月沒買啥怎麼這樣，邊喝珍奶邊認命還",
          score: 7,
          feedback: "荷包痛歸痛，手上這杯手搖就是大人世界最後的溫柔 🧋",
          scores: { survival: 15, taichi: 14, wallet: 14, calm: 15 }
        },
        {
          key: "C",
          text: "「這筆 1890 是誰刷的？」看到總金額想哭",
          score: 3,
          feedback: "刷卡一時爽，帳單火葬場，上個月的自己真的太欠扁了 💸",
          scores: { survival: 10, taichi: 9, wallet: 7, calm: 8 }
        },
        {
          key: "D",
          text: "通知跳出那秒直接蓋螢幕，等有勇氣才打開",
          score: 0,
          feedback: "只要我不點開 App，這筆帳單就還只是個傳說（並沒有）🙈",
          scores: { survival: 4, taichi: 6, wallet: 3, calm: 4 }
        }
      ]
    },
    {
      id: 8,
      question: "不小心熬夜滑手機到凌晨三點，隔天早八怎麼撐？",
      options: [
        {
          key: "A",
          text: "灌大冰美加遮瑕，看起來依舊像早睡乖寶寶",
          score: 7,
          feedback: "只要遮瑕膏與咖啡夠濃，就沒有人看得出你昨天幾點睡 ☕",
          scores: { survival: 16, taichi: 16, wallet: 13, calm: 15 }
        },
        {
          key: "B",
          text: "頂著重度熊貓眼進場，眼神只寫著想回家睡",
          score: 0,
          feedback: "靈魂還留在被窩裡，坐著的只是一具想喝熱可可的軀殼 🛌",
          scores: { survival: 4, taichi: 5, wallet: 8, calm: 5 }
        },
        {
          key: "C",
          text: "一早先收心完成急事，午休補眠絕不誤事",
          score: 10,
          feedback: "會熬夜也能自己收爛攤子，進退有度才是真・滿級大人 ✨",
          scores: { survival: 20, taichi: 18, wallet: 16, calm: 20 }
        },
        {
          key: "D",
          text: "桌邊貼滿便條紙防忘記，全靠意志力跟Ｂ群",
          score: 3,
          feedback: "靠便條紙保命的努力模樣很真實，記得今天早點關燈休息！",
          scores: { survival: 11, taichi: 10, wallet: 11, calm: 10 }
        }
      ]
    },
    {
      id: 9,
      question: "出門突遇大雨誤點、沒帶鑰匙或檔案沒存到時：",
      options: [
        {
          key: "A",
          text: "深呼吸十秒就開始查替代方案，冷靜善後",
          score: 10,
          feedback: "水電師傅跟鎖匠看到你都要敬禮！遇到鳥事不慌最性感 🔧",
          scores: { survival: 22, taichi: 16, wallet: 15, calm: 22 }
        },
        {
          key: "B",
          text: "慌到差點急哭，立刻打給熟人問怎麼辦呀",
          score: 0,
          feedback: "沒關係！急著找人求救也是人性本能，先把眼淚擦乾再深呼吸 🫂",
          scores: { survival: 4, taichi: 6, wallet: 8, calm: 3 }
        },
        {
          key: "C",
          text: "愣住三分鐘發個限動抱怨，再認命收爛攤子",
          score: 3,
          feedback: "「拍完限動心情就好一半」——現代人的標準儀式感 📱",
          scores: { survival: 10, taichi: 10, wallet: 10, calm: 9 }
        },
        {
          key: "D",
          text: "碎念歸碎念，先同步通知受影響的人再處理",
          score: 7,
          feedback: "懂得先同步溝通降低損害，已經是很靠譜的大人範本囉。",
          scores: { survival: 17, taichi: 17, wallet: 14, calm: 16 }
        }
      ]
    },
    {
      id: 10,
      question: "迎來一整天沒排行程的週末獨處日，你通常怎麼過？",
      options: [
        {
          key: "A",
          text: "睡到下午兩點只滑手機，起來突然一陣愧疚",
          score: 0,
          feedback: "把休假過出內疚感？放心，大家其實都曾這樣放空一整天 🫠",
          scores: { survival: 5, taichi: 7, wallet: 9, calm: 4 }
        },
        {
          key: "B",
          text: "早起洗床單去逛市場，替自己煮一餐充電",
          score: 10,
          feedback: "連獨處都能過出從容秩序與香氣，生活掌控力已突破天際 🌿",
          scores: { survival: 20, taichi: 15, wallet: 18, calm: 22 }
        },
        {
          key: "C",
          text: "買杯飲料在家追劇，順手把待洗衣服解決",
          score: 7,
          feedback: "放鬆跟日常維護剛好取得平衡，最真實療癒的大人日常 ♡",
          scores: { survival: 15, taichi: 13, wallet: 15, calm: 16 }
        },
        {
          key: "D",
          text: "叫鹹酥雞外送配劇，正經事情明天再想啦",
          score: 4,
          feedback: "有時候真正的長大，就是允許自己理直氣壯地耍廢一天！",
          scores: { survival: 11, taichi: 10, wallet: 10, calm: 12 }
        }
      ]
    }
  ];

  // 10 個大人等級（總分 0~100 平均切分 10 個區間：0~10, 11~20, ..., 91~100）
  const results = [
    {
      id: "lv-0",
      levelNum: 0,
      levelTag: "Lv.0",
      certCode: "BM-ADULT-00",
      serial: "Lv.0 / Lv.9",
      rankName: "剛出廠的寶寶",
      name: "Lv.0｜剛出廠的寶寶",
      subtitle: "剛領到身分證但說明書還沒看懂",
      quote: "「遇到要講電話的局，靈魂會先登出」",
      keywords: ["打電話恐懼", "說明書遺失", "被保護系靈魂"],
      description:
        "雖然外表已經拿著提神飲料在社會上走動，但只要遇到掛號、客服語音或房東電話，你的靈魂就會一秒按右上角登出！每次遇到突發小狀況的第一個念頭還是找家人或閨蜜救火。這份純真其實超珍貴——只是下次打電話前先把草稿寫在備忘錄上，深吸一口氣按下去就會發現自己其實做得到！",
      strength: "外送與網購優惠券湊免運 100%",
      weakness: "聽到 0800 客服轉接就靈魂離線",
      tip: "今天先練習一件小事：把該打的一通電話換成先寫好三行重點再撥！",
      minScore: 0,
      maxScore: 10
    },
    {
      id: "lv-1",
      levelNum: 1,
      levelTag: "Lv.1",
      certCode: "BM-ADULT-01",
      serial: "Lv.1 / Lv.9",
      rankName: "偽裝大人的國小生",
      name: "Lv.1｜偽裝大人的國小生",
      subtitle: "外送平台鑽石會員・生活新手村",
      quote: "「只會自己點外送，出門還是想問媽」",
      keywords: ["外送點餐專精", "媽咪求救線", "超商熟面孔"],
      description:
        "點外送備註加辣去冰、領包裹報末三碼你已經駕輕就熟，但只要牽涉到買高麗菜怎麼挑、報稅自然人憑證怎麼讀，你就會瞬間想切換回小學生模式問「這個要問誰？」。別擔心，每個人都是從外送小天才開始長大的，你現在已經很擅長把有限精力拿來餵飽可愛的自己了。",
      strength: "外送點餐熟練度 99%",
      weakness: "客服電話與生鮮蔬果區辨識恐懼",
      tip: "下次去超市買菜，只需要記得高麗菜拿起來手感輕一點會比較脆甜喔。",
      minScore: 11,
      maxScore: 20
    },
    {
      id: "lv-2",
      levelNum: 2,
      levelTag: "Lv.2",
      certCode: "BM-ADULT-02",
      serial: "Lv.2 / Lv.9",
      rankName: "初級大人（試用期）",
      name: "Lv.2｜初級大人（試用期）",
      subtitle: "勇敢踏進診所・但帳單還沒看開",
      quote: "「掛號會自己去了，但看到帳單還是會哭」",
      keywords: ["獨自看診達成", "帳單痛哭流涕", "試用期撐住"],
      description:
        "恭喜你正式從保護傘下畢業！生病已經會乖乖戴口罩自己排診所掛號、遇到鳥事還會發限動吐槽完自己撿起來修。唯一的罩門是月初打開網銀與信用卡帳單那一刻——總會對上個月亂刷的自己大喊一句「你到底是誰！」。試用期難免心痛，但能撐住這幾關的你正在快速升級中。",
      strength: "獨自去診所掛號領藥零失誤",
      weakness: "看到上個月卡費總額會當場哭出聲",
      tip: "幫自己開一個「小確幸扣達」，把失憶消費的愧疚留給上個月就好。",
      minScore: 21,
      maxScore: 30
    },
    {
      id: "lv-3",
      levelNum: 3,
      levelTag: "Lv.3",
      certCode: "BM-ADULT-03",
      serial: "Lv.3 / Lv.9",
      rankName: "實習大人",
      name: "Lv.3｜實習大人",
      subtitle: "社交微笑滿分・做決定時原地當機",
      quote: "「表面會說『都可以』，內心在等別人決定」",
      keywords: ["都可以大師", "跟團好旅伴", "微社恐保命"],
      description:
        "在職場與朋友之間，你是那種超好配合、微笑點頭說「我都 OK 看大家！」的實習大人，誰都不會討厭你。但其實每次點餐選擇困難發作、或是群組投票遲遲沒結果時，你心裡正默默倒數求天降一位主揪救火！其實偶爾大聲說出「我想吃這家」，朋友反而會覺得你好帥。",
      strength: "群組「都可以」合群配合度 98%",
      weakness: "壓線繳費心律飆高與餐廳選擇障礙",
      tip: "今天試著幫朋友或自己果斷指定一樣晚餐，當一次 10 分鐘主導者吧。",
      minScore: 31,
      maxScore: 40
    },
    {
      id: "lv-4",
      levelNum: 4,
      levelTag: "Lv.4",
      certCode: "BM-ADULT-04",
      serial: "Lv.4 / Lv.9",
      rankName: "半熟大人",
      name: "Lv.4｜半熟大人",
      subtitle: "五分熟生活理想・十分熟超商熟客",
      quote: "「偶爾想買菜煮飯，最後還是走進超商」",
      keywords: ["友善時光獵人", "理想很豐滿", "微自律生活"],
      description:
        "你正處於最可愛的五分熟階段！月底存下小筆記說下個月要認真備餐省錢，但加班到晚上八點走進微光亮亮的超商，看著 65 折貼紙或關東煮熱氣時又默默原地投降。你有處理雜事的基本能力，也保留一點任性偷懶的彈性——比起繃緊緊的完美主義，這樣鬆弛的半熟反而剛剛好。",
      strength: "精準鎖定超商打折友善時光",
      weakness: "雄心壯志買的蔬菜偶爾會在冰箱冬眠",
      tip: "煮泡麵加一顆蛋跟兩片菜也算自煮成功，別對自己太嚴格囉！",
      minScore: 41,
      maxScore: 50
    },
    {
      id: "lv-5",
      levelNum: 5,
      levelTag: "Lv.5",
      certCode: "BM-ADULT-05",
      serial: "Lv.5 / Lv.9",
      rankName: "及格線上的大人",
      name: "Lv.5｜及格線上的大人",
      subtitle: "收支剛好平衡・珍奶就是精神支柱",
      quote: "「繳完房租水電，剛好夠買一杯手搖」",
      keywords: ["精算平衡學", "手搖續命派", "及格萬歲"],
      description:
        "拍手鼓勵！你已經穩穩踩在「真正獨立大人」的及格線上了：固定支出自己按時繳掉、基本人情往來也接得住，還懂得在繁瑣帳單縫隙裡，替自己留下一杯微糖去冰手搖飲的快樂配額。不追求成為遙不可及的精英，只要能把自己安頓乾淨又保有小確幸，這 60 分滿懷儀式感！",
      strength: "房租水電與飲料快樂配額神平衡",
      weakness: "月底遇上朋友連環炸喜帖或聚餐局",
      tip: "已經非常及格了！今天發完證書完全有資格犒賞自己一杯珍奶。",
      minScore: 51,
      maxScore: 60
    },
    {
      id: "lv-6",
      levelNum: 6,
      levelTag: "Lv.6",
      certCode: "BM-ADULT-06",
      serial: "Lv.6 / Lv.9",
      rankName: "表面穩重系大人",
      name: "Lv.6｜表面穩重系大人",
      subtitle: "看似情緒零波動・全靠演技與冰美式撐住",
      quote: "「看起來很靠譜，其實只是比較會忍」",
      keywords: ["情緒管理影后", "大冰美驅動", "偽裝滿分"],
      description:
        "恭喜拿到公認最像真大人的高階偽裝證書！在外人與同事眼裡，你講話得體、開會準時、遇上麻煩也不太失控；但只有回家關上門那刻才知道，你其實只是把想嘆的氣跟想翻的白眼全鎖進冷靜微笑裡。看似扛住全場、其實最常偷偷在心裡喊累——偶爾也讓身邊可靠的人分擔一點點吧。",
      strength: "表面氣定神閒與大場面遮瑕抗壓術",
      weakness: "關上家門就一秒沒電、什麼事都自己吞",
      tip: "不一定要每一件事都扛得這麼體面，在信任的朋友面前當個賴皮寶寶吧。",
      minScore: 61,
      maxScore: 70
    },
    {
      id: "lv-7",
      levelNum: 7,
      levelTag: "Lv.7",
      certCode: "BM-ADULT-07",
      serial: "Lv.7 / Lv.9",
      rankName: "進階大人",
      name: "Lv.7｜進階大人",
      subtitle: "房東客服過招穩・親戚問題接不住才怪",
      quote: "「被親戚問薪水，已經能面不改色打太極」",
      keywords: ["太極語氣上線", "溝通條理控", "進階獨立"],
      description:
        "你已經徹底掌握台灣成人世界的核心說話藝術！面對親戚靈魂拷問、客服推拖拉或租屋維修糾紛，你能笑著把對話導回對自己有利的位置，語氣溫柔但一點也不吃虧。平日生活作息、帳單設定與冰箱存貨都井然有序，朋友群裡只要有你出馬訂餐廳，大家莫名就會覺得今天好安心。",
      strength: "禮貌回擊親戚尷尬問候＋文字留下證據",
      weakness: "太靠譜害大家遇到鳥事第一個都來問你",
      tip: "能力越大雜事越多，偶爾記得裝作「哎呀這個我也不是很懂欸～」保身。",
      minScore: 71,
      maxScore: 80
    },
    {
      id: "lv-8",
      levelNum: 8,
      levelTag: "Lv.8",
      certCode: "BM-ADULT-08",
      serial: "Lv.8 / Lv.9",
      rankName: "社畜太極宗師",
      name: "Lv.8｜社畜太極宗師",
      subtitle: "大風大浪看淡・人生最高指導原則是準時關電腦",
      quote: "「什麼大風大浪都遇過，現在只想準時下班」",
      keywords: ["準時打卡宗師", "內耗免疫體", "突發備案王"],
      description:
        "經歷過無數次突發改件、水逆扣款與聚會放鳥之後，你的靈魂已經練就金剛不壞之身。現在很少有事能真正惹哭你，因為不管天塌下來多大塊，你腦袋三秒內就能跑出 Plan B 與止損時間表——同時絕對不跟自己下班後的休息時光過不去。在混亂現實裡護住內在平靜，你超強！",
      strength: "三秒切出 Plan B 與準時關電腦氣場",
      weakness: "太早看透職場套路，很容易內心自動靜音",
      tip: "準時下班散步買一份喜歡的小點心，你是最懂得好好照顧自己的人。",
      minScore: 81,
      maxScore: 90
    },
    {
      id: "lv-9",
      levelNum: 9,
      levelTag: "Lv.9",
      certCode: "BM-ADULT-09",
      serial: "Lv.9 / Lv.9",
      rankName: "傳奇大人（滿級）",
      name: "Lv.9｜傳奇大人（滿級）",
      subtitle: "菜市場懂挑、銀行回饋懂算、情緒比水泥牆穩",
      quote: "「高麗菜煮蛋智慧王，連水電師傅都喊你一聲哥/姊」",
      keywords: ["滿級生存傳說", "高麗菜智慧王", "師傅指定熟客"],
      description:
        "膜拜傳奇滿級大人！報稅回饋算得比專員精準、挑高麗菜一捏就懂甜不甜、冷氣漏水自己先排好時間通知房東、熬夜隔天還能優雅洗床單過完充實週末。朋友遇到人生難關都會直接傳訊息喊你一聲哥或姊求諮詢。在把柴米油鹽過成神級技能的同時，也別忘了這座傳奇寶座背後的無數次修煉 ♡",
      strength: "生活全自動穩控＋連師傅都服氣的溝通術",
      weakness: "難得想裝可憐撒嬌時竟然沒人相信你真的累了",
      tip: "滿級大人偶爾也能交出方向盤，找個讓你不用思考晚餐吃什麼的人靠一下！",
      minScore: 91,
      maxScore: 100
    }
  ];

  const config = {
    quizKey: "adult-level",
    quizTitle: "大人等級認證測驗",
    scoreMode: "range",
    resultVariant: "certificate",
    immediateFeedback: true,
    feedbackDelayMs: 0,
    transitionDurationMs: 1350,
    allowSkipTransition: true,
    questionsPerRun: 10,
    dimensions: ["survival", "taichi", "wallet", "calm"],
    statMeta: [
      { key: "survival", label: "生活生存力", color: "#8FA776", min: 35, max: 205 },
      { key: "taichi", label: "社交打太極", color: "#C6A4CB", min: 45, max: 185 },
      { key: "wallet", label: "荷包防禦值", color: "#E6BA67", min: 40, max: 180 },
      { key: "calm", label: "情緒穩重度", color: "#D88C8E", min: 35, max: 195 }
    ],
    questions: questions,
    results: results,
    getSvg: (id) => svgs[id] || svgs.hero,
    issueLabel: "BOBA MIND · 社會化認證局",
    kickerText: "經系統嚴格鑑定・頒發等級認證：",
    boxALabel: "💪 認證強項",
    boxBLabel: "⚠️ 弱項警示",
    boxAKey: "strength",
    boxBKey: "weakness",
    tipKey: "tip",
    filePrefix: "bobamind-adult-level",
    canonicalUrl: "https://bobamind.com/adult-level-test",
    footerDomainLabel: "bobamind.com/adult-level-test · 截圖分享或長按掃描測試",
    loadingSteps: [
      { title: "正在核對你的社會化程度...", sub: "檢驗掛號、客服恐懼症與報稅反應" },
      { title: "正在為認證證書蓋上官方印章...", sub: "計算出社會偽裝指數與強弱項標籤" },
      { title: "嗶！大人等級認證書核發完成", sub: "準備領取你的 Lv.0～Lv.9 專屬證書" }
    ],
    getStageLabel: (num) => {
      if (num <= 3) return "初階體檢・測試獨立生存直覺";
      if (num <= 6) return "社會進階・觀察荷包與廚藝真相";
      if (num <= 9) return "高壓考驗・測試突發狀況穩重度";
      return "最後核對・準備核發認證證書";
    },
    getHighlights: (item, scores) => {
      const totalPts = (scores && typeof scores.__totalScore === "number") ? scores.__totalScore : (item.levelNum * 10 + 5);
      return [
        { label: "🏅 認證等級", value: `${item.levelTag} / Lv.9` },
        { label: "🎭 大人偽裝指數", value: `${Math.min(99, Math.max(8, totalPts))}%` }
      ];
    },
    buildSocialText: (item, url) => {
      const kws = item.keywords.map((k) => `#${k}`).join(" ");
      return [
        `🪪 我在 Boba Mind 領到《大人等級認證》【${item.name}】！（${item.certCode}）`,
        item.quote,
        `💪 強項：${item.strength}`,
        `⚠️ 弱項：${item.weakness}`,
        kws,
        `你出社會到底幾分熟？來測測看 👉 https://bobamind.com/adult-level-test`,
        "#BobaMind #大人等級認證測驗"
      ].join("\n");
    },
    buildLinkCopyText: (item) =>
      `我在 Boba Mind《大人等級認證測驗》測出自己是【${item.name}】！${item.quote}`,
    buildFullCopyText: (item) =>
      `🪪 我在 Boba Mind《大人等級認證測驗》拿到【${item.name}】（${item.certCode}）！\n${item.quote}\n💪 強項：${item.strength}\n⚠️ 弱項：${item.weakness}\n你確定自己真的長大了嗎？來認證看看 👉 bobamind.com/adult-level-test`
  };

  return { config, svgs, questions, results };
})();
