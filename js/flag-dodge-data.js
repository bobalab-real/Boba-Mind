/* Boba Mind - 跨年限定 GAME 02《新年 Flag 躲避球》道具庫、玩家造型、階段設定與稱號圖鑑 */
window.BobaFlagDodgeData = (function () {
  const INK = "#433229";
  const STORAGE_KEY = "bobamind_flag_dodge_best_v1";

  const TOXIC_FLAGS = [
    "每天 5 點起床",
    "月存 5 萬",
    "戒掉手搖",
    "斷食 168",
    "準時交稿不拖延",
    "週末不滑手機",
    "只吃水煮餐",
    "零社交自律",
    "十點前一定睡",
    "每週跑十公里",
    "刪掉所有購物車",
    "深夜不叫外送",
    "喝水三千cc",
    "考過英文檢定",
    "假日泡圖書館",
    "自己煮飯帶便當",
    "珍奶只喝無糖",
    "徹底戒掉鹹酥雞",
    "已讀不回前任",
    "下班進修寫筆記",
    "每筆花費都記帳",
    "逛網拍只看不買",
    "房間維持零雜物",
    "晚餐後絕不進食",
    "下班直接去重訓",
    "忍住不刷短影音",
    "不當薪水小偷",
    "不買限量盲盒",
    "天天早起拉筋",
    "對主管保持微笑"
  ];

  const HEAL_ORBS = [
    "先睡飽再說",
    "量力而為",
    "今天有呼吸就贏了",
    "奶茶微糖去冰"
  ];

  const POWERUPS = [
    { kind: "shield", label: "煙火護盾", shortLabel: "護盾", icon: "🛡️", desc: "免疫 1 次撞擊並震飛周圍 Flag" },
    { kind: "slow", label: "時光緩速", shortLabel: "緩速3s", icon: "⏳", desc: "子彈時間 3 秒、全場降速" },
    { kind: "magnet", label: "許願磁鐵", shortLabel: "吸補血", icon: "🧲", desc: "5 秒自動吸取周圍療癒補血球" }
  ];

  const LUCKY_STAR = { kind: "star", label: "2027 幸運星", icon: "🌟" };

  // 突發「大魔王 Boss Flag」庫（高共鳴、超大字與獨特壓迫走位）
  const BOSS_FLAGS = [
    {
      id: "boss-first-pot",
      badge: "👑 魔王級 FLAG",
      title: "今年一定要存到第一桶金",
      sub: "（手搖與外送：你問過我們了嗎？）",
      behavior: "hover-slam",
      hpDamage: 38
    },
    {
      id: "boss-sleep-early",
      badge: "🔥 終極自律 BOSS",
      title: "凌晨一點前必須上床睡覺",
      sub: "（手機滑到三點才想起這句話）",
      behavior: "pendulum",
      hpDamage: 38
    },
    {
      id: "boss-no-boba",
      badge: "💣 珍奶禁令大魔王",
      title: "2027 徹底戒掉珍奶與消夜",
      sub: "（全台灣奶茶控同時陷入極度恐慌！）",
      behavior: "side-charge",
      hpDamage: 38
    },
    {
      id: "boss-goal-combo",
      badge: "⚠️ 跨年執念終極 BOSS",
      title: "今年一定要瘦十公斤兼脫單",
      sub: "（來自全宇宙過年親戚的靈魂拷問）",
      behavior: "hover-slam",
      hpDamage: 38
    },
    {
      id: "boss-tomorrow-lie",
      badge: "🌀 拖延症大魔王",
      title: "今年不準再說「明天再開始」",
      sub: "（結果每年 12/31 都在重播這句）",
      behavior: "pendulum",
      hpDamage: 38
    },
    {
      id: "boss-cancel-cart",
      badge: "🛍️ 購物車清算 BOSS",
      title: "下定決心退掉所有網購會員",
      sub: "（免運券跳出來時手已經下單了）",
      behavior: "side-charge",
      hpDamage: 38
    },
    {
      id: "boss-read-calm",
      badge: "📱 社交內耗大魔王",
      title: "2027 絕不被已讀亂回動搖",
      sub: "（收到「在嗎」還是先心跳停半拍）",
      behavior: "pendulum",
      hpDamage: 38
    },
    {
      id: "boss-weekend-study",
      badge: "⏰ 假日內捲 BOSS",
      title: "放假也要早起自律充實人生",
      sub: "（被窩：不好意思你沒有這個選項）",
      behavior: "hover-slam",
      hpDamage: 38
    }
  ];

  // 1 款預設＋2 款高難度解鎖波霸玩家造型
  const SKINS = [
    {
      id: "classic-pearl",
      name: "派對經典波霸",
      hint: "預設出戰造型",
      unlockRule: () => true,
      unlockLabel: "預設解鎖",
      bodyFill: "#5C4338",
      highlight: "#8B6959",
      trailColor: "rgba(246, 213, 198, 0.55)",
      hatFill: "#E88C8E",
      hatBand: "#F6CE7E",
      crown: false
    },
    {
      id: "champagne-gold",
      name: "香檳金箔珍珠",
      hint: "單局突破 6,400 分解鎖（需閃過大魔王！）",
      unlockRule: (best) => Boolean(best && best.bestScore >= 6400),
      unlockLabel: "6,400 分解鎖",
      bodyFill: "#E8BE67",
      highlight: "#FFF6D6",
      trailColor: "rgba(247, 216, 128, 0.65)",
      hatFill: "#8FA776",
      hatBand: "#FFFDF9",
      crown: false
    },
    {
      id: "luck-star-boba",
      name: "煙火幸運星波霸",
      hint: "單局達成 12,800 分傳說級紀錄解鎖",
      unlockRule: (best) => Boolean(best && best.bestScore >= 12800),
      unlockLabel: "12,800 分解鎖",
      bodyFill: "#E39297",
      highlight: "#FCECED",
      trailColor: "rgba(232, 168, 178, 0.68)",
      hatFill: "#F2CB77",
      hatBand: "#FFFDF9",
      crown: true
    }
  ];

  // 4 個跨年倒數階段（循序漸進且公平可突破的上限曲線）
  const STAGES = [
    {
      id: "stage-2357",
      clock: "23:57",
      label: "暖身倒數",
      bannerText: "23:57 ・ 跨年暖身倒數",
      minTime: 0,
      spawnIntervalMs: 820,
      speedMin: 150,
      speedMax: 210,
      swayFactor: 22,
      maxPerWave: 1
    },
    {
      id: "stage-2359",
      clock: "23:59",
      label: "煙火亂流",
      bannerText: "23:59 ・ 煙火亂流來襲！",
      minTime: 14,
      spawnIntervalMs: 650,
      speedMin: 185,
      speedMax: 245,
      swayFactor: 42,
      maxPerWave: 2
    },
    {
      id: "stage-0000",
      clock: "00:00",
      label: "HAPPY 2027!",
      bannerText: "HAPPY 2027! ・ 跨年高分暴風",
      minTime: 28,
      spawnIntervalMs: 540,
      speedMin: 210,
      speedMax: 275,
      swayFactor: 56,
      maxPerWave: 2
    },
    {
      id: "stage-hell",
      clock: "00:05",
      label: "魔王狂潮挑戰",
      bannerText: "🔥 00:05 ・ 跨年魔王狂潮！",
      minTime: 42,
      spawnIntervalMs: 460,
      speedMin: 228,
      speedMax: 295,
      swayFactor: 68,
      maxPerWave: 2
    }
  ];

  // 5 款跨年躲避稱號（依 12,000 分躲避大師比例拉高各階解鎖門檻）
  const RANK_TIERS = [
    {
      id: "flag-magnet",
      minScore: 0,
      name: "剛開局就立 Flag 王",
      badge: "FLAG 收集見習",
      theme: "strawberry-rose",
      svgKey: "flag-magnet",
      comment: "一開場就用身體幫全台灣試毒『每天五點起床』！雖然迅速倒地，但跨年夜本來就是用來躺著吃宵夜的嘛。"
    },
    {
      id: "boba-dodger",
      minScore: 2000,
      name: "靈巧小波霸選手",
      badge: "熱身閃避通過",
      theme: "oat-milk-minimal",
      svgKey: "boba-dodger",
      comment: "開始摸透這群新年毒 Flag 的詭異走位了！下次靠近一點擦身閃過觸發 Near Miss，分數跟 Combo 會用噴的往上衝喔。"
    },
    {
      id: "firework-shield",
      minScore: 4200,
      name: "煙火結界大師",
      badge: "23:59 亂流破關",
      theme: "caramel-apricot",
      svgKey: "firework-shield",
      comment: "在滿天『戒掉手搖』跟大魔王轟炸下還能順手接住『先睡飽再說』！這份鬆弛又靈活的跨年防守太帥了吧。"
    },
    {
      id: "flag-war-god",
      minScore: 7800,
      name: "Flag 閃避戰神",
      badge: "00:00 暴風倖存",
      theme: "taro-lavender",
      svgKey: "flag-war-god",
      comment: "連大魔王 Flag『存到第一桶金』都能正面閃開！2027 年誰也休想用自律話術綁架你！"
    },
    {
      id: "dodge-master-2027",
      minScore: 12000,
      name: "2027 傳說躲避大師",
      badge: "★ NYE 最高榮譽",
      isSsr: true,
      theme: "butter-mango",
      svgKey: "dodge-master-2027",
      comment: "突破 12,000 分大關！把所有大魔王跟不切實際的新年毒誓全部震飛！吃著珍奶與幸運星優雅滑步進 2027，你就是跨年夜最高殿堂的躲避傳說！"
    }
  ];

  const RANK_SVGS = {
    hero: `<img class="bread-art-img" src="/assets/games/fd-hero.png" alt="新年 Flag 躲避球波霸手繪水彩插畫" decoding="async" />`,
    "flag-magnet": `<img class="bread-art-img" src="/assets/games/fd-flag-magnet.png" alt="剛開局就立 Flag 王手繪水彩插畫" decoding="async" />`,
    "boba-dodger": `<img class="bread-art-img" src="/assets/games/fd-boba-dodger.png" alt="靈巧小波霸選手手繪水彩插畫" decoding="async" />`,
    "firework-shield": `<img class="bread-art-img" src="/assets/games/fd-firework-shield.png" alt="煙火結界大師手繪水彩插畫" decoding="async" />`,
    "flag-war-god": `<img class="bread-art-img" src="/assets/games/fd-flag-war-god.png" alt="Flag 閃避戰神手繪水彩插畫" decoding="async" />`,
    "dodge-master-2027": `<img class="bread-art-img" src="/assets/games/fd-dodge-master-2027.png" alt="2027 傳說躲避大師手繪水彩插畫" decoding="async" />`
  };

  function getRankForScore(score) {
    let chosen = RANK_TIERS[0];
    for (let i = 0; i < RANK_TIERS.length; i++) {
      if (score >= RANK_TIERS[i].minScore) chosen = RANK_TIERS[i];
    }
    return chosen;
  }

  return {
    STORAGE_KEY,
    TOXIC_FLAGS,
    BOSS_FLAGS,
    HEAL_ORBS,
    POWERUPS,
    LUCKY_STAR,
    SKINS,
    STAGES,
    RANK_TIERS,
    RANK_SVGS,
    getRankForScore
  };
})();
