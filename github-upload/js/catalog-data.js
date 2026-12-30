/* Boba Mind - 兩大分類資料驅動設定檔（testsData / gamesData）
 * 新增測驗或小遊戲時，只需於下方陣列加入一筆資料，分類頁卡片與數量統計會自動更新。
 */
(function () {
  "use strict";

  const INK = "#433229";

  const COVERS_SVG = {
    bread: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="80" cy="134" rx="52" ry="9" fill="#E7D8C3"/>
      <path d="M36 106 C32 64 56 44 80 44 C104 44 128 64 124 106 C122 122 108 126 80 126 C52 126 38 122 36 106 Z" fill="#F4CE7C" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M52 54 L68 92 M78 46 L94 92 M102 52 L114 88" stroke="#C7914A" stroke-width="2" stroke-linecap="round"/>
      <path d="M106 54 L84 92 M80 46 L54 92" stroke="#C7914A" stroke-width="2" stroke-linecap="round"/>
      <circle cx="66" cy="100" r="2.6" fill="${INK}"/>
      <circle cx="94" cy="100" r="2.6" fill="${INK}"/>
      <path d="M76 106 Q80 110 84 106" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="58" cy="104" rx="4" ry="2.2" fill="#D88C8E" opacity="0.65"/>
      <ellipse cx="102" cy="104" rx="4" ry="2.2" fill="#D88C8E" opacity="0.65"/>
      <path d="M114 34 L117 40 L123 42 L117 44 L114 50 L111 44 L105 42 L111 40 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.6"/>
    </svg>`,
    "sweet-soup": `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="80" cy="136" rx="50" ry="9" fill="#E8D9C5"/>
      <path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M38 80 C56 85 104 75 122 80 C120 108 104 122 80 122 C56 122 40 108 38 80 Z" fill="#F2D7D5"/>
      <circle cx="56" cy="76" r="9" fill="#E4C185" stroke="${INK}" stroke-width="2"/>
      <circle cx="74" cy="74" r="9" fill="#D4B8D4" stroke="${INK}" stroke-width="2"/>
      <rect x="86" y="65" width="16" height="16" rx="4" transform="rotate(8 86 65)" fill="#6C5B53" stroke="${INK}" stroke-width="2"/>
      <circle cx="108" cy="77" r="7" fill="#D88C8E" stroke="${INK}" stroke-width="2"/>
      <circle cx="66" cy="99" r="2.3" fill="${INK}"/>
      <circle cx="94" cy="99" r="2.3" fill="${INK}"/>
      <path d="M76 105 Q80 109 84 105" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M58 46 Q55 36 62 30 M80 42 Q77 32 84 26 M102 46 Q99 36 106 30" stroke="#D88C8E" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    weather: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="80" cy="134" rx="52" ry="9" fill="#D4E0C8"/>
      <circle cx="104" cy="58" r="24" fill="#F2CB77" stroke="${INK}" stroke-width="2.4"/>
      <path d="M104 24 V16 M132 34 L138 28 M140 58 H148 M132 82 L138 88" stroke="#E2B052" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M40 112 C28 112 22 102 24 91 C26 80 35 74 46 76 C52 60 68 54 84 58 C98 62 108 72 110 84 C122 85 128 96 125 106 C122 112 114 114 106 114 H40 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="64" cy="92" r="2.5" fill="${INK}"/>
      <circle cx="88" cy="92" r="2.5" fill="${INK}"/>
      <path d="M72 98 Q76 102 80 98" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="56" cy="96" rx="4" ry="2.2" fill="#D88C8E" opacity="0.65"/>
      <ellipse cx="96" cy="96" rx="4" ry="2.2" fill="#D88C8E" opacity="0.65"/>
      <path d="M52 122 L48 130 M76 122 L72 130 M100 122 L96 130" stroke="#9CB5C9" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    "read-defense": `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="80" cy="138" rx="48" ry="8" fill="#E6D5CE"/>
      <rect x="48" y="34" width="64" height="96" rx="14" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <rect x="55" y="46" width="50" height="72" rx="8" fill="#FAF6F0" stroke="${INK}" stroke-width="1.6"/>
      <rect x="72" y="39" width="16" height="3" rx="1.5" fill="${INK}"/>
      <circle cx="80" cy="124" r="2.6" fill="${INK}"/>
      <!-- 冒汗與聊天氣泡 -->
      <rect x="60" y="54" width="32" height="14" rx="7" fill="#F7E5E5" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="68" cy="61" r="1.5" fill="${INK}"/><circle cx="76" cy="61" r="1.5" fill="${INK}"/><circle cx="84" cy="61" r="1.5" fill="${INK}"/>
      <rect x="68" y="74" width="31" height="14" rx="7" fill="#EAF1E2" stroke="${INK}" stroke-width="1.6"/>
      <path d="M75 81 H92" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <!-- 可愛流汗表情 -->
      <circle cx="72" cy="100" r="2.2" fill="${INK}"/>
      <circle cx="88" cy="100" r="2.2" fill="${INK}"/>
      <path d="M75 107 Q80 104 85 107" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M122 44 C126 51 126 56 122 56 C118 56 118 51 122 44 Z" fill="#9BB8D0" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="38" cy="54" r="11" fill="#F4CE7C" stroke="${INK}" stroke-width="2"/>
      <path d="M38 48 V55 M38 59 V60" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    "coming-soon": `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="80" cy="80" r="46" fill="#F5EDE2" stroke="#CBBBAE" stroke-width="2" stroke-dasharray="6 5"/>
      <path d="M62 78 C62 66 72 58 80 58 C88 58 98 66 98 78 L94 102 C93 106 90 108 86 108 H74 C70 108 67 106 66 102 Z" fill="#FFFDF9" stroke="#9D887C" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M58 78 H102" stroke="#9D887C" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M80 42 V58" stroke="#D88C8E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="75" cy="96" r="3" fill="#9D887C"/>
      <circle cx="85" cy="96" r="3" fill="#9D887C"/>
      <circle cx="80" cy="89" r="3" fill="#D88C8E"/>
    </svg>`,
    "adult-level": `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="80" cy="136" rx="52" ry="9" fill="#E8D8C8"/>
      <rect x="28" y="34" width="104" height="88" rx="14" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <rect x="35" y="41" width="90" height="74" rx="9" fill="#FAF4EC" stroke="#D5C5B5" stroke-width="1.5" stroke-dasharray="4 3"/>
      <rect x="44" y="54" width="32" height="36" rx="8" fill="#F6DFDD" stroke="${INK}" stroke-width="2"/>
      <circle cx="60" cy="68" r="7" fill="#FFFDF9" stroke="${INK}" stroke-width="1.8"/>
      <path d="M51 85 C52 78 68 78 69 85" fill="#D88C8E" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M84 58 H115 M84 69 H111 M84 80 H104" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="105" cy="96" r="15" fill="#F7E3E4" stroke="#B75D62" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M98 96 L103 101 L113 91" stroke="#B75D62" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    "review-2026": `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="80" cy="136" rx="52" ry="9" fill="#E9D8C8"/>
      <rect x="34" y="34" width="92" height="90" rx="14" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <rect x="34" y="34" width="92" height="22" rx="10" fill="#F2D7D5" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="54" cy="34" r="5" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <circle cx="106" cy="34" r="5" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <path d="M52 74 H88 M52 86 H82" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M92 124 L126 94 L126 112 C126 119 120 124 114 124 Z" fill="#F5EDE2" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round"/>
      <circle cx="103" cy="80" r="14" fill="#F9EAE0" stroke="#B85C60" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M97 80 L101 84 L110 75" stroke="#B85C60" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M126 26 L128 32 L134 34 L128 36 L126 42 L124 36 L118 34 L124 32 Z" fill="#F2CB77" stroke="${INK}" stroke-width="1.4"/>
    </svg>`,
    "flag-dodge": `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="20" y="24" width="120" height="114" rx="22" fill="#322342" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="42" cy="44" r="2.2" fill="#FFF3C4"/>
      <circle cx="118" cy="42" r="2.5" fill="#F4CE7C"/>
      <circle cx="128" cy="94" r="2" fill="#FFF3C4"/>
      <path d="M36 52 H124" stroke="#E8D1B2" stroke-width="1.4" stroke-dasharray="4 4"/>
      <rect x="28" y="64" width="44" height="20" rx="10" fill="#FDF0EE" stroke="#E86F68" stroke-width="2" transform="rotate(-7 50 74)"/>
      <path d="M38 74 H62" stroke="#7D2C2A" stroke-width="2" stroke-linecap="round" transform="rotate(-7 50 74)"/>
      <rect x="92" y="76" width="40" height="18" rx="9" fill="#EFF9E9" stroke="#79AD5E" stroke-width="2" transform="rotate(6 112 85)"/>
      <path d="M102 85 H122" stroke="#2E5422" stroke-width="2" stroke-linecap="round" transform="rotate(6 112 85)"/>
      <ellipse cx="80" cy="126" rx="34" ry="6" fill="#1F152B" opacity="0.5"/>
      <circle cx="80" cy="108" r="20" fill="#5C4338" stroke="#FFFDF9" stroke-width="2.2"/>
      <path d="M70 90 L80 68 L90 90 Z" fill="#E88C8E" stroke="#FFFDF9" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="80" cy="66" r="4" fill="#F4CE7C" stroke="${INK}" stroke-width="1.4"/>
      <circle cx="73" cy="107" r="2.2" fill="#FFFDF9"/>
      <circle cx="87" cy="107" r="2.2" fill="#FFFDF9"/>
      <path d="M76 113 Q80 117 84 113" stroke="#FFFDF9" stroke-width="2" stroke-linecap="round"/>
      <path d="M116 112 L119 117 L125 119 L119 121 L116 126 L113 121 L107 119 L113 117 Z" fill="#F4CE7C"/>
    </svg>`
  };

  const testsData = [
    {
      id: "review-2026",
      issue: "2026 跨年限定",
      title: "2026 年度人生檢討報告",
      shortTitle: "2026 年度人生檢討報告",
      subtitle: "題庫隨機抽 8 題！每次重測都有新題目組合，生成你的 2026 存活認證書與動態「ㄅ級分」成績單，看看會不會抽出隱藏 SSR！",
      specs: "30 題隨機抽 8 題 ・ 撕日曆儀式 ・ 16 款稱號含 SSR",
      tags: ["跨年限定", "隨機 8 題"],
      isLimited: true,
      status: "live",
      route: "/2026-review",
      coverStyle: "peach",
      emoji: "🎊",
      svgKey: "review-2026",
      ctaText: "開始 2026 檢討 →"
    },
    {
      id: "bread-test",
      issue: "ISSUE 01",
      title: "麵包心理測評：你是哪一種麵包？",
      shortTitle: "你今天是什麼麵包？",
      subtitle: "表面金黃酥脆、內心已經悄悄擺爛的過期菠蘿，還是逼急就草莓爆漿的壓扁吐司？從 100 道荒謬日常隨機烤出 15 題，測出你的真實烘焙狀態。",
      specs: "15 題情境問答 ・ 約 2 分鐘 ・ 15 種人格圖鑑",
      tags: ["已上線 · 人氣 NO.1", "烘焙人格"],
      status: "live",
      route: "/bread-test",
      coverStyle: "apricot",
      emoji: "🥐",
      svgKey: "bread",
      ctaText: "立即開始測評 →"
    },
    {
      id: "sweet-soup-test",
      issue: "ISSUE 02",
      title: "戀愛氛圍測評：你的曖昧像哪一種甜湯？",
      shortTitle: "你的曖昧像哪一種甜湯？",
      subtitle: "慢熱卻越嚼越香的芋圓仙草、冷掉會結塊的燒仙草，還是自帶微酸拉扯感的楊枝甘露？測出你的曖昧甜度與容易踩雷對象。",
      specs: "12 題心動情境 ・ 約 2 分鐘 ・ 10 種甜湯圖鑑",
      tags: ["已上線 · 戀愛特輯", "台灣甜湯"],
      status: "live",
      route: "/sweet-soup-test",
      coverStyle: "peach",
      emoji: "🥣",
      svgKey: "sweet-soup",
      ctaText: "立即開始測評 →"
    },
    {
      id: "weather-soul-test",
      issue: "ISSUE 03",
      title: "療癒情緒測評：你的靈魂是什麼天氣？",
      shortTitle: "你的靈魂是什麼天氣？",
      subtitle: "下班秒關機的午後暖陽、直覺準到像警報器的颱風前夕，還是把日常活成電影的傍晚火燒雲？領取你的今日天氣與飲品處方。",
      specs: "12 題情緒觀察 ・ 約 2 分鐘 ・ 10 種天氣圖鑑",
      tags: ["已上線 · MBTI 靈感", "情緒微氣候"],
      status: "live",
      route: "/weather-soul-test",
      coverStyle: "matcha",
      emoji: "🌤️",
      svgKey: "weather",
      ctaText: "立即開始測評 →"
    },
    {
      id: "adult-level-test",
      issue: "ISSUE 04",
      title: "大人等級認證測驗：你是幾級偽裝大人？",
      shortTitle: "大人等級認證測驗",
      subtitle: "出社會會賺錢了，但靈魂真的有長大嗎？10 題台灣日常小劇場測出偽裝指數，頒發 Lv.0～Lv.9 官方證書與強弱項印章。",
      specs: "10 題日常考驗 ・ 約 1.5 分鐘 ・ Lv.0～Lv.9 認證證書",
      tags: ["已上線 · 本週新作", "證書圖卡"],
      status: "live",
      route: "/adult-level-test",
      coverStyle: "rose",
      emoji: "🪪",
      svgKey: "adult-level",
      ctaText: "立即開始認證 →"
    }
  ];

  const gamesData = [
    {
      id: "flag-dodge",
      issue: "2026 跨年限定",
      title: "新年 Flag 躲避球",
      shortTitle: "新年 Flag 躲避球",
      subtitle: "拖曳戴派對帽的波霸避開「每天 5 點起床」、「戒掉手搖」等毒 Flag！吸取奶茶補血、觸發極限閃避與 00:00 跨年煙火狂潮。",
      specs: "60fps 觸控躲避 ・ 煙火護盾/緩速 ・ 3 款造型＋5 款稱號",
      tags: ["跨年限定", "60fps 閃避"],
      isLimited: true,
      status: "live",
      route: "/games/flag-dodge",
      coverStyle: "peach",
      emoji: "🎊",
      svgKey: "flag-dodge",
      ctaText: "開始新年閃避 →"
    },
    {
      id: "read-defense",
      issue: "GAME 01",
      title: "已讀亂回防禦戰",
      shortTitle: "已讀亂回防禦戰",
      subtitle: "在你的社交電量歸零前，你能擋下幾波奪命連環訊？面對「在嗎？」、半夜急件與長輩問候，限時挑出最保命的敷衍或太極回覆！",
      specs: "30+ 台灣日常訊息 ・ 限時倒數 ・ Combo 生存戰",
      tags: ["已上線 · 社交續命", "限時反應"],
      status: "live",
      route: "/games/read-defense",
      coverStyle: "rose",
      emoji: "📱",
      svgKey: "read-defense",
      ctaText: "開始防禦挑戰 →"
    },
    {
      id: "clock-out-art",
      issue: "GAME 03",
      title: "準時下班藉口連擊王",
      shortTitle: "準時下班藉口連擊王",
      subtitle: "距離下班剩 3 分鐘卻突然被叫住！在主管眼神掃描前，挑選最無懈可擊的優雅理由滑出辦公室。",
      specs: "快節奏職場解壓 ・ 預計收錄 20+ 脫身情境",
      tags: ["新遊戲籌備中", "敬請期待"],
      status: "coming_soon",
      route: "/games",
      coverStyle: "muted",
      emoji: "💼",
      svgKey: "coming-soon",
      ctaText: "即將開張・敬請期待"
    },
    {
      id: "boba-order-rush",
      issue: "GAME 04",
      title: "微糖少冰手搖記憶戰",
      shortTitle: "微糖少冰手搖記憶戰",
      subtitle: "辦公室下午茶一次點 6 杯不同客製甜度冰塊加料！考驗你在腦霧狀態下還會不會把波霸加成仙草。",
      specs: "30 秒手速記憶 ・ 預計近期更新上線",
      tags: ["新遊戲籌備中", "敬請期待"],
      status: "coming_soon",
      route: "/games",
      coverStyle: "muted",
      emoji: "🧋",
      svgKey: "coming-soon",
      ctaText: "開發中・敬請期待"
    }
  ];

  function getLiveCount(type) {
    const list = type === "games" ? gamesData : testsData;
    return list.filter((item) => item.status === "live").length;
  }

  function coverClassForStyle(style) {
    if (style === "peach") return "quiz-cover is-peach";
    if (style === "matcha") return "quiz-cover is-matcha";
    if (style === "rose") return "quiz-cover is-rose";
    if (style === "muted") return "quiz-cover is-muted";
    return "quiz-cover";
  }

  function renderCard(item, options) {
    const opts = options || {};
    const isLive = item.status === "live";
    const card = document.createElement("article");
    card.className =
      "quiz-card " +
      (isLive ? "is-live" : "is-soon") +
      (item.isLimited ? " is-limited" : "");

    const cover = document.createElement("div");
    cover.className = coverClassForStyle(item.coverStyle);
    cover.innerHTML = COVERS_SVG[item.svgKey] || COVERS_SVG["coming-soon"];
    card.appendChild(cover);

    const metaRow = document.createElement("div");
    metaRow.className = "quiz-meta-row";

    const pill = document.createElement("span");
    pill.className = "eyebrow-pill " + (item.isLimited ? "is-limited" : (isLive ? "is-matcha" : "is-muted"));
    pill.textContent = (item.tags && item.tags[0]) || (isLive ? "已上線" : "敬請期待");

    const issue = document.createElement("span");
    issue.className = "quiz-issue";
    issue.textContent = `${item.emoji ? item.emoji + " " : ""}${item.issue}`;

    metaRow.appendChild(pill);
    metaRow.appendChild(issue);
    card.appendChild(metaRow);

    const title = document.createElement("h3");
    title.className = "quiz-card-title";
    title.textContent = item.title;
    card.appendChild(title);

    const desc = document.createElement("p");
    desc.className = "quiz-card-desc";
    desc.textContent = item.subtitle;
    card.appendChild(desc);

    if (opts.gameRecord && item.id === "read-defense" && opts.gameRecord.bestWaves > 0) {
      const rec = document.createElement("div");
      rec.className = "game-card-record";
      rec.textContent = `🏆 你的最高紀錄：擋下 ${opts.gameRecord.bestWaves} 波（${opts.gameRecord.bestTitle}）`;
      card.appendChild(rec);
    }

    if (opts.flagDodgeRecord && item.id === "flag-dodge" && opts.flagDodgeRecord.bestScore > 0) {
      const rec = document.createElement("div");
      rec.className = "game-card-record";
      rec.textContent = `🏆 最高 ${opts.flagDodgeRecord.bestScore} 分（${opts.flagDodgeRecord.bestTitle} · ${opts.flagDodgeRecord.bestSeconds}s）`;
      card.appendChild(rec);
    }

    const specs = document.createElement("div");
    specs.className = "quiz-card-specs";
    specs.textContent = item.specs;
    card.appendChild(specs);

    if (isLive) {
      const cta = document.createElement("a");
      cta.className = "btn-editorial quiz-card-cta " + (opts.buttonTone === "matcha" ? "btn-matcha" : "btn-rose");
      cta.href = item.route;
      cta.textContent = item.ctaText || "立即開始 →";
      card.appendChild(cta);
    } else {
      const soon = document.createElement("div");
      soon.className = "soon-pill";
      soon.textContent = item.ctaText || "新項目籌備中・敬請期待";
      card.appendChild(soon);
    }

    return card;
  }

  function renderGrid(containerId, items, options) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = "";
    items.forEach((item) => {
      el.appendChild(renderCard(item, options));
    });
  }

  function updateLiveCounts() {
    const testsCount = getLiveCount("tests");
    const gamesCount = getLiveCount("games");
    document.querySelectorAll('[data-live-count="tests"]').forEach((el) => {
      el.textContent = String(testsCount);
    });
    document.querySelectorAll('[data-live-count="games"]').forEach((el) => {
      el.textContent = String(gamesCount);
    });
  }

  const GAME_RANK_SVGS = {
    "vanish-legend": `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="48" cy="48" r="40" fill="#F5EDE2"/>
      <path d="M28 66 C26 40 34 24 48 24 C62 24 70 40 68 66 C63 62 59 68 54 64 C49 60 47 68 42 64 C37 60 33 68 28 66 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="42" cy="44" r="2.3" fill="${INK}"/>
      <circle cx="54" cy="44" r="2.3" fill="${INK}"/>
      <path d="M45 50 Q48 53 51 50" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>
      <ellipse cx="36" cy="48" rx="3" ry="1.8" fill="#D88C8E" opacity="0.65"/>
      <ellipse cx="60" cy="48" rx="3" ry="1.8" fill="#D88C8E" opacity="0.65"/>
      <path d="M72 24 L74 28 L78 30 L74 32 L72 36 L70 32 L66 30 L70 28 Z" fill="#EAF1E2" stroke="${INK}" stroke-width="1.3"/>
    </svg>`,
    "taichi-master": `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="48" cy="48" r="40" fill="#EAF1E2"/>
      <circle cx="48" cy="48" r="26" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M48 22 A26 26 0 0 1 48 74 A13 13 0 0 1 48 48 A13 13 0 0 0 48 22 Z" fill="#E6D2BC" stroke="${INK}" stroke-width="2"/>
      <circle cx="48" cy="35" r="3.6" fill="${INK}"/>
      <circle cx="48" cy="61" r="3.6" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
      <path d="M20 34 C16 28 22 22 28 26" stroke="#8FA776" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M76 62 C80 68 74 74 68 70" stroke="#D88C8E" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    "dead-pro": `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="48" cy="48" r="40" fill="#F9EAE0"/>
      <rect x="20" y="48" width="56" height="20" rx="8" fill="#E8CBB3" stroke="${INK}" stroke-width="2.4"/>
      <path d="M26 48 C26 36 38 30 48 30 C58 30 70 36 70 48" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>
      <path d="M36 42 H43 M53 42 H60" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M45 48 Q48 50 51 48" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M68 24 H76 L69 32 H77" stroke="#8FA776" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    "instant-off": `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="48" cy="48" r="40" fill="#F7E5E5"/>
      <rect x="24" y="34" width="44" height="28" rx="7" fill="#FFFDF9" stroke="${INK}" stroke-width="2.5"/>
      <rect x="68" y="42" width="6" height="12" rx="3" fill="#D5C7B6" stroke="${INK}" stroke-width="2"/>
      <rect x="29" y="39" width="10" height="18" rx="3" fill="#D88C8E"/>
      <path d="M46 44 L51 47 L46 50 M58 44 L53 47 L58 50" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  };

  window.BobaCatalog = {
    testsData,
    gamesData,
    COVERS_SVG,
    GAME_RANK_SVGS,
    getLiveCount,
    renderGrid,
    updateLiveCounts
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateLiveCounts);
  } else {
    updateLiveCounts();
  }
})();
