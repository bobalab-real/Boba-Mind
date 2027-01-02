/* Boba Mind - 專屬波霸小寵物資料與圖鑑連動（Boba Pet Data v2）
 * 共收錄 82 款品項（6 大自由搭配分類：茶底色 12／帽子 22／眼鏡 12／隨身小物 16／眼睛 10／嘴巴 10）：
 * - 12 款初始預設（每分類各 2 款），新玩家零門檻自由混搭。
 * - 70 款專屬連動造型：對應全站 5 款心理測評（61 種結果）＋ 2 款小遊戲（9 種稱號／段位）。
 */
(function () {
  "use strict";

  const ANNOUNCED_STORAGE_KEY = "bobamind_pet_announced_v1";

  const SOURCE_META = {
    bread: { label: "麵包心理測評", href: "/bread-test" },
    "sweet-soup": { label: "甜湯曖昧測驗", href: "/sweet-soup-test" },
    weather: { label: "靈魂天氣測驗", href: "/weather-soul-test" },
    "adult-level": { label: "大人等級測驗", href: "/adult-level-test" },
    "review-2026": { label: "2026 檢討報告", href: "/2026-review" },
    "flag-dodge": { label: "新年 Flag 躲避球", href: "/games/flag-dodge" },
    "read-defense": { label: "已讀亂回防禦戰", href: "/games/read-defense" }
  };

  const CATEGORIES = [
    { key: "colors", label: "茶底色", stateField: "colorId" },
    { key: "hats", label: "帽子", stateField: "hatId" },
    { key: "glasses", label: "眼鏡", stateField: "glassId" },
    { key: "props", label: "隨身小物", stateField: "propId" },
    { key: "eyes", label: "眼睛", stateField: "eyeId" },
    { key: "mouths", label: "嘴巴", stateField: "mouthId" }
  ];

  // =========================================================
  // 1. 茶底色 COLORS (12款：2預設 + 10靈魂天氣)
  // =========================================================
  const COLORS = [
    {
      id: "amber-brown",
      name: "經典黑糖珍珠",
      tag: "琥珀奶香",
      isDefault: true,
      unlockText: "初始預設造型",
      palette: {
        top: "#B2744E",
        mid: "#7A452B",
        deep: "#4E2918",
        rim: "#3B1E10",
        shine: "#FBEBD7",
        aura: "rgba(186, 130, 88, 0.22)",
        cheek: "rgba(232, 145, 142, 0.62)",
        darkBody: true
      }
    },
    {
      id: "matcha-milk",
      name: "柔霧宇治抹茶",
      tag: "治癒奶綠",
      isDefault: true,
      unlockText: "初始預設造型",
      palette: {
        top: "#B8CAA6",
        mid: "#879E74",
        deep: "#607750",
        rim: "#455839",
        shine: "#F5FBE9",
        aura: "rgba(135, 158, 116, 0.24)",
        cheek: "rgba(230, 148, 150, 0.56)",
        darkBody: false
      }
    },
    {
      id: "col-thunderstorm",
      name: "午後雷雨烏龍",
      tag: "深藍雨霧",
      unlockRule: { collection: "weather", id: "afternoon-thunderstorm" },
      unlockText: "靈魂天氣測出【午後雷陣雨】",
      palette: {
        top: "#8BA2B7",
        mid: "#5F768C",
        deep: "#3E5166",
        rim: "#2C3A4A",
        shine: "#EBF4FC",
        aura: "rgba(95, 118, 140, 0.25)",
        cheek: "rgba(232, 152, 158, 0.62)",
        darkBody: true
      }
    },
    {
      id: "col-misty",
      name: "微涼山嵐霧茶",
      tag: "仙氣冷霧",
      unlockRule: { collection: "weather", id: "misty-mountain" },
      unlockText: "靈魂天氣測出【微涼起霧山區】",
      palette: {
        top: "#D8E1D7",
        mid: "#B0BEB0",
        deep: "#839485",
        rim: "#58685B",
        shine: "#FCFEFA",
        aura: "rgba(176, 190, 176, 0.26)",
        cheek: "rgba(222, 144, 148, 0.56)",
        darkBody: false
      }
    },
    {
      id: "col-sunny-cloud",
      name: "暖陽變天蜜桃",
      tag: "蜜桃氣泡",
      unlockRule: { collection: "weather", id: "sunny-then-change" },
      unlockText: "靈魂天氣測出【午後暖陽但隨時變天】",
      palette: {
        top: "#FADEC2",
        mid: "#E8B78C",
        deep: "#C68B5F",
        rim: "#8B5C3B",
        shine: "#FFFDF6",
        aura: "rgba(232, 183, 140, 0.26)",
        cheek: "rgba(222, 120, 118, 0.52)",
        darkBody: false
      }
    },
    {
      id: "col-drizzle",
      name: "綿綿春雨青露",
      tag: "柔霧青瓷",
      unlockRule: { collection: "weather", id: "spring-drizzle" },
      unlockText: "靈魂天氣測出【綿綿春雨】",
      palette: {
        top: "#D6E8DF",
        mid: "#A4C6B6",
        deep: "#789E8E",
        rim: "#4E7062",
        shine: "#F6FCF9",
        aura: "rgba(164, 198, 182, 0.26)",
        cheek: "rgba(230, 146, 152, 0.56)",
        darkBody: false
      }
    },
    {
      id: "col-autumn",
      name: "秋高氣爽焙茶",
      tag: "溫潤焦香",
      unlockRule: { collection: "weather", id: "crisp-autumn" },
      unlockText: "靈魂天氣測出【秋高氣爽】",
      palette: {
        top: "#E2C39E",
        mid: "#BC9266",
        deep: "#8E6540",
        rim: "#5E3F24",
        shine: "#FFF8EA",
        aura: "rgba(188, 146, 102, 0.24)",
        cheek: "rgba(222, 134, 132, 0.55)",
        darkBody: false
      }
    },
    {
      id: "col-typhoon",
      name: "颱風前夕紫霧",
      tag: "莫蘭迪紫",
      unlockRule: { collection: "weather", id: "before-typhoon" },
      unlockText: "靈魂天氣測出【颱風前夕】",
      palette: {
        top: "#B5ADC9",
        mid: "#877DA3",
        deep: "#60577A",
        rim: "#423B57",
        shine: "#F4F1FC",
        aura: "rgba(135, 125, 163, 0.26)",
        cheek: "rgba(235, 154, 166, 0.62)",
        darkBody: true
      }
    },
    {
      id: "col-coastal",
      name: "海邊晴空蘇打",
      tag: "晴海天藍",
      unlockRule: { collection: "weather", id: "coastal-clear-sky" },
      unlockText: "靈魂天氣測出【海邊晴空】",
      palette: {
        top: "#CDE8F5",
        mid: "#96C4DC",
        deep: "#679BB8",
        rim: "#426C86",
        shine: "#F8FDFF",
        aura: "rgba(150, 196, 220, 0.26)",
        cheek: "rgba(232, 146, 148, 0.56)",
        darkBody: false
      }
    },
    {
      id: "col-winter-sun",
      name: "冬日暖陽杏奶",
      tag: "柔光蛋奶",
      unlockRule: { collection: "weather", id: "winter-sunshine" },
      unlockText: "靈魂天氣測出【冬日暖陽】",
      palette: {
        top: "#F9ECC8",
        mid: "#E5C98D",
        deep: "#C29F5C",
        rim: "#856734",
        shine: "#FFFDF6",
        aura: "rgba(229, 201, 141, 0.28)",
        cheek: "rgba(226, 132, 128, 0.52)",
        darkBody: false
      }
    },
    {
      id: "col-afterglow",
      name: "傍晚火燒雲瑰",
      tag: "浪漫晚霞",
      unlockRule: { collection: "weather", id: "evening-afterglow" },
      unlockText: "靈魂天氣測出【傍晚火燒雲】",
      palette: {
        top: "#F0C5BE",
        mid: "#D7928A",
        deep: "#AF665E",
        rim: "#783E38",
        shine: "#FFF5F3",
        aura: "rgba(215, 146, 138, 0.26)",
        cheek: "rgba(224, 108, 108, 0.52)",
        darkBody: false
      }
    },
    {
      id: "col-dawn-frost",
      name: "凌晨薄霜琉璃",
      tag: "透亮霜白",
      unlockRule: { collection: "weather", id: "dawn-frost" },
      unlockText: "靈魂天氣測出【凌晨薄霜】",
      palette: {
        top: "#F5F2F8",
        mid: "#DCD6E6",
        deep: "#B3ABC2",
        rim: "#726882",
        shine: "#FFFFFF",
        aura: "rgba(220, 214, 230, 0.34)",
        cheek: "rgba(228, 146, 158, 0.56)",
        sparkly: true,
        darkBody: false
      }
    }
  ];

  // =========================================================
  // 2. 帽子頭飾 HATS (22款：2預設 + 15麵包 + 5躲避球段位)
  // =========================================================
  const HATS = [
    {
      id: "none",
      name: "清爽光頭",
      tag: "素顏原珠",
      isDefault: true,
      unlockText: "初始預設造型"
    },
    {
      id: "sprout",
      name: "小葉嫩芽",
      tag: "初期呆毛",
      isDefault: true,
      unlockText: "初始預設造型"
    },
    {
      id: "hat-pineapple",
      name: "酥皮小菠蘿帽",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "pineapple-expired" },
      unlockText: "麵包測驗測出【表面酥脆・內心過期菠蘿】"
    },
    {
      id: "hat-baguette",
      name: "迷你法棍斜帽",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "baguette-fresh" },
      unlockText: "麵包測驗測出【剛出爐法國麵包】"
    },
    {
      id: "hat-strawberry",
      name: "壓扁草莓奶油帽",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "strawberry-squished" },
      unlockText: "麵包測驗測出【急著就擠壞的草莓鮮奶油】"
    },
    {
      id: "hat-bagel",
      name: "雙倍起司貝果圈",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "bagel-double-cheese" },
      unlockText: "麵包測驗測出【雙倍濃乳酪貝果】"
    },
    {
      id: "hat-crust",
      name: "被啃一口吐司邊",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "toast-crust-only" },
      unlockText: "麵包測驗測出【邊邊被挑掉的吐司】"
    },
    {
      id: "hat-garlic",
      name: "香蒜葉片髮夾",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "garlic-floor" },
      unlockText: "麵包測驗測出【掉地上的香蒜麵包】"
    },
    {
      id: "hat-croissant",
      name: "金黃蓬鬆可頌",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "croissant-puffed" },
      unlockText: "麵包測驗測出【空氣層滿載牛角可頌】"
    },
    {
      id: "hat-cream",
      name: "爆漿卡士達貝殼",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "cream-burst" },
      unlockText: "麵包測驗測出【一壓就爆漿奶油餐包】"
    },
    {
      id: "hat-multigrain",
      name: "焦香雜糧貝雷帽",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "burnt-multigrain" },
      unlockText: "麵包測驗測出【微焦雜糧歐包】"
    },
    {
      id: "hat-porkfloss",
      name: "海苔肉鬆小髮冠",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "pork-floss-65" },
      unlockText: "麵包測驗測出【台味滿滿肉鬆麵包】"
    },
    {
      id: "hat-whitetost",
      name: "純白柔霧生吐司",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "raisinless-toast" },
      unlockText: "麵包測驗測出【沒加葡萄乾的白吐司】"
    },
    {
      id: "hat-donut",
      name: "草莓糖霜甜甜圈",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "sugar-donut" },
      unlockText: "麵包測驗測出【撒滿細糖粉甜甜圈】"
    },
    {
      id: "hat-rye",
      name: "黑麥紋理獵人帽",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "rye-weapon" },
      unlockText: "麵包測驗測出【硬到能當武器的黑麥】"
    },
    {
      id: "hat-redbean",
      name: "黑芝麻紅豆圓帽",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "redbean-squished" },
      unlockText: "麵包測驗測出【紅豆餡溢出來的小餐包】"
    },
    {
      id: "hat-butterroll",
      name: "融化海鹽奶油塊",
      tag: "麵包頭飾",
      unlockRule: { collection: "bread", id: "butter-roll-nuked" },
      unlockText: "麵包測驗測出【微波過頭海鹽捲】"
    },
    {
      id: "hat-flag-ribbon",
      name: "Flag 紅蝴蝶結",
      tag: "躲避球戰利",
      unlockRule: { collection: "flag-dodge", id: "flag-magnet" },
      unlockText: "新年 Flag 躲避球獲頒【Flag 磁鐵體質】"
    },
    {
      id: "hat-headband",
      name: "閃避達人必勝帶",
      tag: "躲避球戰利",
      unlockRule: { collection: "flag-dodge", id: "boba-dodger" },
      unlockText: "新年 Flag 躲避球獲頒【微糖閃避玩家】"
    },
    {
      id: "hat-firework",
      name: "跨年煙火結界環",
      tag: "躲避球戰利",
      unlockRule: { collection: "flag-dodge", id: "firework-shield" },
      unlockText: "新年 Flag 躲避球獲頒【煙火結界守護者】"
    },
    {
      id: "hat-party-cone",
      name: "金色條紋派對帽",
      tag: "躲避球戰利",
      unlockRule: { collection: "flag-dodge", id: "flag-war-god" },
      unlockText: "新年 Flag 躲避球獲頒【Flag 閃避戰神】"
    },
    {
      id: "hat-ny-crown",
      name: "2027 躲避球皇冠",
      tag: "傳說戰利",
      unlockRule: { collection: "flag-dodge", id: "dodge-master-2027" },
      unlockText: "新年 Flag 躲避球破萬分獲頒【2027 躲避大師】"
    }
  ];

  // =========================================================
  // 3. 眼鏡 GLASSES (12款：2預設 + 10大人等級 Lv.0~Lv.9)
  // =========================================================
  const GLASSES = [
    {
      id: "none",
      name: "無眼鏡",
      tag: "純淨眼神",
      isDefault: true,
      unlockText: "初始預設造型"
    },
    {
      id: "round",
      name: "琥珀細圓鏡框",
      tag: "經典鏡框",
      isDefault: true,
      unlockText: "初始預設造型"
    },
    {
      id: "glass-lv0",
      name: "寶寶奶嘴眼鏡貼",
      tag: "Lv.0 認證",
      unlockRule: { collection: "adult-level", id: "lv-0" },
      unlockText: "大人等級測出【Lv.0 剛出廠的寶寶】"
    },
    {
      id: "glass-lv1",
      name: "童趣彩虹幾何框",
      tag: "Lv.1 認證",
      unlockRule: { collection: "adult-level", id: "lv-1" },
      unlockText: "大人等級測出【Lv.1 偽裝大人的國小生】"
    },
    {
      id: "glass-lv2",
      name: "試用期霧粉圓框",
      tag: "Lv.2 認證",
      unlockRule: { collection: "adult-level", id: "lv-2" },
      unlockText: "大人等級測出【Lv.2 初級大人（試用期）】"
    },
    {
      id: "glass-lv3",
      name: "實習生文青方框",
      tag: "Lv.3 認證",
      unlockRule: { collection: "adult-level", id: "lv-3" },
      unlockText: "大人等級測出【Lv.3 實習大人】"
    },
    {
      id: "glass-lv4",
      name: "半熟玳瑁圓鏡框",
      tag: "Lv.4 認證",
      unlockRule: { collection: "adult-level", id: "lv-4" },
      unlockText: "大人等級測出【Lv.4 半熟大人】"
    },
    {
      id: "glass-lv5",
      name: "及格線霧綠眼鏡",
      tag: "Lv.5 認證",
      unlockRule: { collection: "adult-level", id: "lv-5" },
      unlockText: "大人等級測出【Lv.5 及格線上的大人】"
    },
    {
      id: "glass-lv6",
      name: "穩重細金半框",
      tag: "Lv.6 認證",
      unlockRule: { collection: "adult-level", id: "lv-6" },
      unlockText: "大人等級測出【Lv.6 表面穩重系大人】"
    },
    {
      id: "glass-lv7",
      name: "防親戚冷靜藍光",
      tag: "Lv.7 認證",
      unlockRule: { collection: "adult-level", id: "lv-7" },
      unlockText: "大人等級測出【Lv.7 進階大人】"
    },
    {
      id: "glass-lv8",
      name: "下班切換墨鏡框",
      tag: "Lv.8 認證",
      unlockRule: { collection: "adult-level", id: "lv-8" },
      unlockText: "大人等級測出【Lv.8 社畜太極宗師】"
    },
    {
      id: "glass-lv9",
      name: "傳奇高麗菜金鍊片",
      tag: "Lv.9 滿級",
      unlockRule: { collection: "adult-level", id: "lv-9" },
      unlockText: "大人等級測出【Lv.9 傳奇大人（滿級）】"
    }
  ];

  // =========================================================
  // 4. 隨身小物 PROPS (16款：2預設 + 10曖昧甜湯 + 4已讀亂回)
  // =========================================================
  const PROPS = [
    {
      id: "none",
      name: "雙手空空",
      tag: "輕盈自在",
      isDefault: true,
      unlockText: "初始預設造型"
    },
    {
      id: "boba-straw",
      name: "抹茶條紋粗吸管",
      tag: "手搖標配",
      isDefault: true,
      unlockText: "初始預設造型"
    },
    {
      id: "prop-taro-bowl",
      name: "手搓芋圓仙草碗",
      tag: "曖昧甜湯",
      unlockRule: { collection: "sweet-soup", id: "taro-grass-jelly" },
      unlockText: "甜湯測驗測出【芋圓仙草】"
    },
    {
      id: "prop-hot-jelly",
      name: "暖呼呼燒仙草盅",
      tag: "曖昧甜湯",
      unlockRule: { collection: "sweet-soup", id: "hot-grass-jelly" },
      unlockText: "甜湯測驗測出【燒仙草】"
    },
    {
      id: "prop-tofu-boba",
      name: "滑嫩粉圓豆花碗",
      tag: "曖昧甜湯",
      unlockRule: { collection: "sweet-soup", id: "tofu-pudding-boba" },
      unlockText: "甜湯測驗測出【豆花加粉圓】"
    },
    {
      id: "prop-tangyuan",
      name: "粉白雙色紅豆湯圓",
      tag: "曖昧甜湯",
      unlockRule: { collection: "sweet-soup", id: "red-bean-tangyuan" },
      unlockText: "甜湯測驗測出【紅豆湯圓】"
    },
    {
      id: "prop-peanut",
      name: "熬透綿密花生仁湯",
      tag: "曖昧甜湯",
      unlockRule: { collection: "sweet-soup", id: "peanut-soup" },
      unlockText: "甜湯測驗測出【花生仁湯】"
    },
    {
      id: "prop-mango",
      name: "熱帶香甜楊枝甘露",
      tag: "曖昧甜湯",
      unlockRule: { collection: "sweet-soup", id: "mango-pomelo-sago" },
      unlockText: "甜湯測驗測出【楊枝甘露】"
    },
    {
      id: "prop-mungbean",
      name: "恆春暖甜綠豆蒜",
      tag: "曖昧甜湯",
      unlockRule: { collection: "sweet-soup", id: "mung-bean-suan" },
      unlockText: "甜湯測驗測出【綠豆蒜】"
    },
    {
      id: "prop-ginger",
      name: "微辣暖心薑汁地瓜",
      tag: "曖昧甜湯",
      unlockRule: { collection: "sweet-soup", id: "ginger-sweet-potato" },
      unlockText: "甜湯測驗測出【薑汁地瓜湯】"
    },
    {
      id: "prop-lotus",
      name: "清透銀耳蓮子盞",
      tag: "曖昧甜湯",
      unlockRule: { collection: "sweet-soup", id: "snow-fungus-lotus" },
      unlockText: "甜湯測驗測出【銀耳蓮子湯】"
    },
    {
      id: "prop-aiyu",
      name: "沁涼愛玉檸檬杯",
      tag: "曖昧甜湯",
      unlockRule: { collection: "sweet-soup", id: "aiyu-lemon" },
      unlockText: "甜湯測驗測出【愛玉檸檬】"
    },
    {
      id: "prop-low-bat",
      name: "剩 1% 社交紅電池",
      tag: "防禦道具",
      unlockRule: { collection: "read-defense", id: "instant-off" },
      unlockText: "已讀亂回防禦戰獲頒【秒關機小白】"
    },
    {
      id: "prop-cat-sticker",
      name: "收到敷衍貓貓貼圖",
      tag: "防禦道具",
      unlockRule: { collection: "read-defense", id: "dead-pro" },
      unlockText: "已讀亂回防禦戰獲頒【專業裝死戶】"
    },
    {
      id: "prop-taichi-fan",
      name: "高情商太極推手扇",
      tag: "防禦道具",
      unlockRule: { collection: "read-defense", id: "taichi-master" },
      unlockText: "已讀亂回防禦戰獲頒【太極防禦大師】"
    },
    {
      id: "prop-dnd-badge",
      name: "已焊死勿擾月球燈",
      tag: "防禦傳說",
      unlockRule: { collection: "read-defense", id: "vanish-legend" },
      unlockText: "已讀亂回防禦戰獲頒【人間蒸發傳說】"
    }
  ];

  // =========================================================
  // 5. 眼睛 EYES (10款：2預設 + 8種 2026檢討稱號)
  // =========================================================
  const EYES = [
    {
      id: "cozy",
      name: "圓滾滾亮瞳",
      tag: "基本大眼",
      isDefault: true,
      unlockText: "初始預設造型"
    },
    {
      id: "sleepy",
      name: "慵懶半垂眼",
      tag: "放空待機",
      isDefault: true,
      unlockText: "初始預設造型"
    },
    {
      id: "eye-sloth",
      name: "擺爛半閉眼神",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "mvp-sloth" },
      unlockText: "2026 報告抽中【年度擺爛 MVP】"
    },
    {
      id: "eye-poet",
      name: "4K 淚光詩人眼",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "night-poet" },
      unlockText: "2026 報告抽中【深夜內耗詩人】"
    },
    {
      id: "eye-delivery",
      name: "看見免運閃亮眼",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "delivery-vip" },
      unlockText: "2026 報告抽中【外送平台 VIP】"
    },
    {
      id: "eye-energy",
      name: "高能量星星芒眼",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "high-energy-master" },
      unlockText: "2026 報告抽中【高能量存活大師】"
    },
    {
      id: "eye-midnight",
      name: "凌晨暖彎笑眯眼",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "beef-noodle-4am" },
      unlockText: "2026 報告抽中【凌晨 4 點牛肉麵候選人】"
    },
    {
      id: "eye-dizzy",
      name: "時光錯亂圈圈眼",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "year-still-blur" },
      unlockText: "2026 報告抽中【2026 還沒喊順口就結束了】"
    },
    {
      id: "eye-wink",
      name: "已讀亂回眨眨眼",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "nonsense-reply" },
      unlockText: "2026 報告抽中【已讀亂回特派員】"
    },
    {
      id: "eye-cool-half",
      name: "人間蒸發酷冷眼",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "vanish-pro" },
      unlockText: "2026 報告抽中【人間蒸發專業戶】"
    }
  ];

  // =========================================================
  // 6. 嘴巴 MOUTHS (10款：2預設 + 8種 2026檢討稱號)
  // =========================================================
  const MOUTHS = [
    {
      id: "smile",
      name: "軟萌暖笑嘴",
      tag: "日常溫柔",
      isDefault: true,
      unlockText: "初始預設造型"
    },
    {
      id: "cat",
      name: "小貓 ω 嘟嘴",
      tag: "俏皮波浪",
      isDefault: true,
      unlockText: "初始預設造型"
    },
    {
      id: "mouth-kiss-heart",
      name: "純愛戰士 3 字嘴",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "pure-love-scarred" },
      unlockText: "2026 報告抽中【純愛戰士（傷痕累累版）】"
    },
    {
      id: "mouth-yawn",
      name: "發酵中哈欠粉嘴",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "fermenting-bread" },
      unlockText: "2026 報告抽中【佛系發酵中麵包】"
    },
    {
      id: "mouth-smirk",
      name: "報復性熬夜歪笑",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "revenge-night-champ" },
      unlockText: "2026 報告抽中【報復性熬夜冠軍】"
    },
    {
      id: "mouth-greedy",
      name: "結帳療癒吐舌嘴",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "shopping-victim" },
      unlockText: "2026 報告抽中【衝動網購受害者】"
    },
    {
      id: "mouth-straight",
      name: "表面穩重一字抿嘴",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "calm-facade" },
      unlockText: "2026 報告抽中【表面穩重系大人】"
    },
    {
      id: "mouth-wave",
      name: "尬聊終結波浪嘴",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "sticker-master" },
      unlockText: "2026 報告抽中【貼圖敷衍宗師】"
    },
    {
      id: "mouth-drool",
      name: "被窩流口水小嘴",
      tag: "2026 檢討",
      unlockRule: { collection: "review-2026", id: "quilt-guardian" },
      unlockText: "2026 報告抽中【週末被窩守護神】"
    },
    {
      id: "mouth-ssr-laugh",
      name: "2026 倖存大笑嘴",
      tag: "SSR 隱藏款",
      unlockRule: { collection: "review-2026", id: "survivor-ssr" },
      unlockText: "2026 報告抽中隱藏款【2026 倖存者（SSR）】"
    }
  ];

  // =========================================================
  // 小波霸互動台詞庫
  // =========================================================
  const LINES = {
    idle: [
      "今天也在這裡等你一起喝下午茶唷 🫧",
      "輕輕點我，或是拖拖看 Q 彈麻糬體質！",
      "做完心理測評或小遊戲，就可以帶新造型回家～",
      "眼睛跟嘴巴現在可以分開挑自己喜歡的搭配囉！",
      "先深呼吸五秒，今天也已經做得很好了 ♡"
    ],
    tap: [
      "ㄉㄨㄞ～這就是黑糖剛熬好的彈性 ♡",
      "嘿嘿，再多摸兩下會有愛心冒出來！",
      "剛剛那一下有夠Q，感覺元氣充飽 10%！",
      "被溫柔摸頭了，心情也跟著微糖去冰～",
      "啵！你摸起來手感也很不錯捏 🫧"
    ],
    stretch: [
      "哇啊～臉頰被拉成手拉麻糬啦！",
      "慢、慢一點～要變成長長一條粉圓了！",
      "彈力測試中……請小心放手！",
      "哎呀呀，鬆手之後會彈起來喔～"
    ],
    boing: [
      "咻蹦——完美回彈！這彈性打 100 分！",
      "ㄉㄨㄞ ㄧㄠ！落地穩穩吸住杯墊了 ✨",
      "飛高高之後覺得思緒都清醒了呢！"
    ],
    combo: [
      "連擊揉揉大放送！好幸福要融化了 ♡♡",
      "哇喔～連擊寵愛模式開啟！愛心泡泡滿出來！",
      "你今天特別溫柔耶，本波霸宣布你最棒！"
    ],
    sleepy: [
      "呼……有點太安靜了，先瞇一下（點我可以叫醒）",
      "Zzz… 剛熬好正在茶壺裡打瞌睡…",
      "悄悄話：好久沒跟小波霸聊天了捏… ☁️"
    ],
    wake: [
      "呀！瞬間充飽電醒過來了 ☀️",
      "早安（或晚安）～我就知道你一定會回來找我！"
    ],
    locked: [
      "這件還沒解鎖喔！快去逛逛對應的測評或小遊戲解鎖吧 ✨"
    ],
    unlockCelebration: [
      "🎉 哇！你剛剛解鎖了新的專屬波波造型！快來試穿看看 ♡"
    ]
  };

  function getCategoryList(category) {
    switch (category) {
      case "colors": return COLORS;
      case "hats": return HATS;
      case "glasses": return GLASSES;
      case "props": return PROPS;
      case "eyes": return EYES;
      case "mouths": return MOUTHS;
      default: return [];
    }
  }

  function findItem(category, id) {
    const list = getCategoryList(category);
    return list.find((x) => x.id === id) || list[0] || null;
  }

  // 直接串接全站護照圖鑑解鎖紀錄
  function evaluateProgress() {
    const bp = window.BobaPassport;
    const collections = {};
    Object.keys(SOURCE_META).forEach((colKey) => {
      if (bp && typeof bp.getUnlockedList === "function") {
        collections[colKey] = bp.getUnlockedList(colKey) || [];
      } else {
        collections[colKey] = [];
      }
    });
    return { collections };
  }

  function isItemUnlocked(item, progress) {
    if (!item || item.isDefault || !item.unlockRule) return true;
    const prog = progress || evaluateProgress();
    const list = (prog.collections && prog.collections[item.unlockRule.collection]) || [];
    return list.includes(item.unlockRule.id);
  }

  function countCategoryUnlocked(category, progress) {
    const prog = progress || evaluateProgress();
    const list = getCategoryList(category);
    let unlocked = 0;
    list.forEach((item) => {
      if (isItemUnlocked(item, prog)) unlocked += 1;
    });
    return { unlocked, total: list.length };
  }

  function countAllUnlocked(progress) {
    const prog = progress || evaluateProgress();
    let unlocked = 0;
    let total = 0;
    CATEGORIES.forEach((cat) => {
      const res = countCategoryUnlocked(cat.key, prog);
      unlocked += res.unlocked;
      total += res.total;
    });
    return { unlocked, total };
  }

  function loadAnnouncedKeys() {
    try {
      const raw = localStorage.getItem(ANNOUNCED_STORAGE_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveAnnouncedKeys(arr) {
    try {
      localStorage.setItem(ANNOUNCED_STORAGE_KEY, JSON.stringify(arr));
    } catch (e) {}
  }

  function getItemsForResult(collectionKey, resultId) {
    if (!collectionKey || !resultId) return [];
    const matches = [];
    const src = SOURCE_META[collectionKey] || { label: "心理測評／小遊戲", href: "/" };
    CATEGORIES.forEach((cat) => {
      const list = getCategoryList(cat.key);
      list.forEach((item) => {
        if (
          item.unlockRule &&
          item.unlockRule.collection === collectionKey &&
          item.unlockRule.id === resultId
        ) {
          matches.push({
            category: cat.key,
            categoryLabel: cat.label,
            stateField: cat.stateField,
            item,
            sourceLabel: src.label,
            sourceHref: src.href
          });
        }
      });
    });
    return matches;
  }

  function recordAnnouncedForResult(collectionKey, resultId) {
    const matches = getItemsForResult(collectionKey, resultId);
    if (!matches.length) return [];
    const announced = loadAnnouncedKeys();
    const newlyUnlocked = [];
    matches.forEach((m) => {
      const key = `${m.category}:${m.item.id}`;
      if (!announced.includes(key)) {
        announced.push(key);
        newlyUnlocked.push(m);
      }
    });
    if (newlyUnlocked.length) {
      saveAnnouncedKeys(announced);
    }
    return newlyUnlocked;
  }

  function clearAnnouncedHistory() {
    try {
      localStorage.removeItem(ANNOUNCED_STORAGE_KEY);
    } catch (e) {}
  }

  window.BobaPetData = {
    CATEGORIES,
    SOURCE_META,
    COLORS,
    HATS,
    GLASSES,
    PROPS,
    EYES,
    MOUTHS,
    LINES,
    getCategoryList,
    findItem,
    evaluateProgress,
    isItemUnlocked,
    countCategoryUnlocked,
    countAllUnlocked,
    getItemsForResult,
    recordAnnouncedForResult,
    clearAnnouncedHistory
  };
})();
