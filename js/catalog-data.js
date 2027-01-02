/* Boba Mind - 兩大分類資料驅動設定檔（testsData / gamesData）
 * 新增測驗或小遊戲時，只需於下方陣列加入一筆資料，分類頁卡片與數量統計會自動更新。
 */
(function () {
  "use strict";

  const COVERS_SVG = {
    bread: `<img class="catalog-bread-cover catalog-art-cover" src="/assets/bread/hero.png" alt="你今天是什麼麵包？手繪水彩插畫封面" decoding="async" />`,
    "sweet-soup": `<img class="catalog-bread-cover catalog-art-cover" src="/assets/sweet-soup/hero.png" alt="你的曖昧像哪一種甜湯？手繪水彩插畫封面" decoding="async" />`,
    weather: `<img class="catalog-bread-cover catalog-art-cover" src="/assets/weather/hero.png" alt="你的靈魂是什麼天氣？手繪水彩插畫封面" decoding="async" />`,
    "read-defense": `<img class="catalog-bread-cover catalog-art-cover" src="/assets/games/rd-hero.png" alt="已讀亂回防禦戰手繪水彩插畫封面" decoding="async" />`,
    "coming-soon": `<img class="catalog-bread-cover catalog-art-cover" src="/assets/games/coming-soon.png" alt="開發中小遊戲手繪水彩插畫" decoding="async" />`,
    "adult-level": `<img class="catalog-bread-cover catalog-art-cover" src="/assets/adult-level/hero.png" alt="大人等級認證測驗手繪水彩插畫封面" decoding="async" />`,
    "review-2026": `<img class="catalog-bread-cover catalog-art-cover" src="/assets/review-2026/hero.png" alt="2026 年度人生檢討報告手繪水彩插畫封面" decoding="async" />`,
    "flag-dodge": `<img class="catalog-bread-cover catalog-art-cover" src="/assets/games/fd-hero.png" alt="新年 Flag 躲避球手繪水彩插畫封面" decoding="async" />`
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
      cornerBadge: "跨年限定",
      cornerTone: "limited",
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
      cornerBadge: "最多人測",
      cornerTone: "rose",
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
      cornerBadge: "戀愛必測",
      cornerTone: "rose",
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
      cornerBadge: "超有共鳴",
      cornerTone: "matcha",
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
      cornerBadge: "2 分鐘",
      cornerTone: "amber",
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
      cornerBadge: "跨年限定",
      cornerTone: "limited",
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
      specs: "36 則五大屬性訊息 ・ 限時倒數 ・ Combo 生存戰",
      tags: ["已上線 · 社交續命", "限時反應"],
      cornerBadge: "30秒解壓",
      cornerTone: "matcha",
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
      cornerBadge: "即將推出",
      cornerTone: "muted",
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
      cornerBadge: "敬請期待",
      cornerTone: "muted",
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

  function bindCoverFallback(coverEl, item) {
    const img = coverEl.querySelector("img");
    if (!img) return;
    if (window.BobaSite && window.BobaSite.attachImgFallback) {
      window.BobaSite.attachImgFallback(img, {
        emoji: item.emoji || "🧁",
        title: item.shortTitle || item.title,
        tone: item.coverStyle || "apricot"
      });
    } else {
      img.addEventListener("error", () => {
        img.style.display = "none";
        coverEl.classList.add("is-img-fallback", `is-fallback-${item.coverStyle || "apricot"}`);
        const box = document.createElement("div");
        box.className = "cover-fallback-box";
        box.innerHTML = `<span class="cover-fallback-emoji">${item.emoji || "🧁"}</span><span class="cover-fallback-title"></span>`;
        box.querySelector(".cover-fallback-title").textContent = item.shortTitle || item.title;
        coverEl.appendChild(box);
      });
    }
  }

  function isFestivalFeatured(item) {
    let resolved = window.BobaActiveFestival;
    if (!resolved && window.BobaFestivalsData && window.BobaFestivalsData.resolveActiveFestival) {
      resolved = window.BobaFestivalsData.resolveActiveFestival(new Date());
    }
    if (!resolved || !resolved.festival || !resolved.festival.featuredSlug) return false;
    const slug = resolved.festival.featuredSlug;
    return slug === item.id || (item.route && item.route.replace(/^\//, "").endsWith(slug));
  }

  function renderCard(item, options) {
    const opts = options || {};
    const isLive = item.status === "live";
    const card = document.createElement("article");
    card.className =
      "quiz-card " +
      (isLive ? "is-live" : "is-soon") +
      (item.isLimited ? " is-limited" : "");
    card.setAttribute("data-item-id", item.id);
    if (item.route) card.setAttribute("data-item-route", item.route);

    const cover = document.createElement("div");
    cover.className = coverClassForStyle(item.coverStyle);
    cover.innerHTML = COVERS_SVG[item.svgKey] || COVERS_SVG["coming-soon"];
    bindCoverFallback(cover, item);

    if (item.cornerBadge) {
      const cBadge = document.createElement("span");
      cBadge.className = "cover-corner-badge is-tone-" + (item.cornerTone || "rose");
      cBadge.textContent = item.cornerBadge;
      cover.appendChild(cBadge);
    }

    const festBadge = document.createElement("span");
    festBadge.className = "cover-fest-badge";
    festBadge.textContent = "✨ 節慶主推";
    festBadge.hidden = !isFestivalFeatured(item);
    cover.appendChild(festBadge);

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

  function refreshFeaturedFestivalBadges() {
    document.querySelectorAll(".quiz-card[data-item-id]").forEach((card) => {
      const id = card.getAttribute("data-item-id");
      const route = card.getAttribute("data-item-route") || "";
      const badge = card.querySelector(".cover-fest-badge");
      if (badge) {
        badge.hidden = !isFestivalFeatured({ id, route });
      }
    });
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
    "vanish-legend": `<img class="bread-art-img" src="/assets/games/rd-vanish-legend.png" alt="人間蒸發傳說手繪水彩插畫" decoding="async" />`,
    "taichi-master": `<img class="bread-art-img" src="/assets/games/rd-taichi-master.png" alt="太極防禦大師手繪水彩插畫" decoding="async" />`,
    "dead-pro": `<img class="bread-art-img" src="/assets/games/rd-dead-pro.png" alt="專業裝死戶手繪水彩插畫" decoding="async" />`,
    "instant-off": `<img class="bread-art-img" src="/assets/games/rd-instant-off.png" alt="秒關機小白手繪水彩插畫" decoding="async" />`
  };

  window.BobaCatalog = {
    testsData,
    gamesData,
    COVERS_SVG,
    GAME_RANK_SVGS,
    getLiveCount,
    renderGrid,
    updateLiveCounts,
    refreshFeaturedFestivalBadges
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateLiveCounts);
  } else {
    updateLiveCounts();
  }
})();
