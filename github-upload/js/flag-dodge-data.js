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
    hero: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="80" cy="136" rx="52" ry="9" fill="#3B2B45" opacity="0.25"/><circle cx="80" cy="86" r="34" fill="#5C4338" stroke="${INK}" stroke-width="2.5"/><path d="M66 56 L80 28 L94 56 Z" fill="#E88C8E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="80" cy="26" r="5" fill="#F2CB77" stroke="${INK}" stroke-width="1.8"/><circle cx="69" cy="84" r="2.8" fill="#FFFDF9"/><circle cx="91" cy="84" r="2.8" fill="#FFFDF9"/><path d="M75 93 Q80 98 85 93" stroke="#FFFDF9" stroke-width="2.2" stroke-linecap="round"/><circle cx="122" cy="52" r="14" fill="#F9EAE0" stroke="#D88C8E" stroke-width="2.2"/><path d="M116 52 H128 M122 46 V58" stroke="#D88C8E" stroke-width="2.2" stroke-linecap="round"/><path d="M36 44 L39 50 L45 52 L39 54 L36 60 L33 54 L27 52 L33 50 Z" fill="#F2CB77" stroke="${INK}" stroke-width="1.4"/></svg>`,
    "flag-magnet": `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="46" fill="#F9E8E8"/><circle cx="56" cy="64" r="24" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/><path d="M46 58 L52 62 L46 66 M66 58 L60 62 L66 66" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/><path d="M51 74 Q56 70 61 74" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><rect x="70" y="24" width="34" height="22" rx="8" fill="#E88C8E" stroke="${INK}" stroke-width="2"/><path d="M78 35 H96" stroke="#FFFDF9" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    "boba-dodger": `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="46" fill="#F4EFE8"/><circle cx="60" cy="66" r="25" fill="#5C4338" stroke="${INK}" stroke-width="2.4"/><path d="M49 44 L60 22 L71 44 Z" fill="#E88C8E" stroke="${INK}" stroke-width="2.2"/><circle cx="52" cy="65" r="2.4" fill="#FFFDF9"/><circle cx="68" cy="65" r="2.4" fill="#FFFDF9"/><path d="M56 73 Q60 77 64 73" stroke="#FFFDF9" stroke-width="2" stroke-linecap="round"/></svg>`,
    "firework-shield": `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="46" fill="#FBF2E6"/><circle cx="60" cy="60" r="34" fill="#FFF9EA" stroke="#DFB15B" stroke-width="2.6" stroke-dasharray="5 3"/><circle cx="60" cy="64" r="22" fill="#E8BE67" stroke="${INK}" stroke-width="2.4"/><circle cx="52" cy="62" r="2.3" fill="${INK}"/><circle cx="68" cy="62" r="2.3" fill="${INK}"/><path d="M55 70 Q60 74 65 70" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></svg>`,
    "flag-war-god": `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="46" fill="#EFE8F7"/><path d="M36 48 L46 28 L58 40 L60 24 L62 40 L74 28 L84 48 Z" fill="#F2CB77" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="60" cy="68" r="24" fill="#E39297" stroke="${INK}" stroke-width="2.4"/><circle cx="52" cy="66" r="2.4" fill="#FFFDF9"/><circle cx="68" cy="66" r="2.4" fill="#FFFDF9"/><path d="M54 74 Q60 79 66 74" stroke="#FFFDF9" stroke-width="2" stroke-linecap="round"/></svg>`,
    "dodge-master-2027": `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="46" fill="#FBF1D4"/><path d="M34 46 L44 26 L56 38 L60 20 L64 38 L76 26 L86 46 Z" fill="#F4CE7C" stroke="${INK}" stroke-width="2.4"/><circle cx="60" cy="70" r="25" fill="#E8BE67" stroke="${INK}" stroke-width="2.5"/><path d="M48 64 L54 68 L48 72 M72 64 L66 68 L72 72" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/><path d="M54 77 Q60 82 66 77" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M92 26 L94 31 L99 33 L94 35 L92 40 L90 35 L85 33 L90 31 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.4"/></svg>`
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
