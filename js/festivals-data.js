/* Boba Mind - 全站節慶排程資料模型與日期匹配工具
 * 支援離線靜態讀取與 /data/festivals.json 同步結構，並支援 localStorage 自訂管理與跨年 MM-DD 區間匹配。
 */
(function () {
  "use strict";

  const STORAGE_KEY_CONFIG = "boba_festivals_config_v1";
  const STORAGE_KEY_PREVIEW = "boba_festival_preview_id";
  const STORAGE_KEY_FX_DISABLED = "boba_festival_fx_disabled";

  const EFFECT_LABELS = {
    none: "無動態特效",
    fireworks: "溫柔金粉花火",
    lantern: "暖光小燈籠",
    hearts: "微甜漂浮愛心",
    confetti: "低飽和彩屑",
    snow: "輕飄奶油雪點",
    spooky: "可愛微幽靈星芒"
  };

  const FEATURED_ROUTE_OPTIONS = [
    { slug: "review-2026", label: "2026 年度人生檢討報告", href: "/2026-review" },
    { slug: "bread-test", label: "麵包心理測評：你是哪一種麵包？", href: "/bread-test" },
    { slug: "sweet-soup-test", label: "戀愛氛圍：你的曖昧像哪一種甜湯？", href: "/sweet-soup-test" },
    { slug: "weather-soul-test", label: "情緒觀察：你的靈魂是什麼天氣？", href: "/weather-soul-test" },
    { slug: "adult-level-test", label: "大人等級認證測驗", href: "/adult-level-test" },
    { slug: "flag-dodge", label: "新年 Flag 躲避球", href: "/games/flag-dodge" },
    { slug: "read-defense", label: "已讀亂回防禦戰", href: "/games/read-defense" }
  ];

  const DEFAULT_FESTIVALS = [
    {
      id: "new-year-eve",
      name: "元旦／跨年迎新週",
      startDate: "12-28",
      endDate: "01-03",
      enabled: true,
      priority: 100,
      featuredSlug: "review-2026",
      effectType: "fireworks",
      themeVars: {
        accentColor: "#C47D3B",
        bannerBg: "linear-gradient(90deg, #FDF2D6 0%, #F8E5E3 100%)",
        badgeText: "🎊 跨年迎新｜把今年的忙碌輕輕收好，領一張 2026 溫柔存活認證 →",
        bannerCtaLabel: "寫下今年結語",
        bannerCtaHref: "/2026-review"
      }
    },
    {
      id: "lunar-new-year",
      name: "農曆新年圍爐週",
      startDate: "01-20",
      endDate: "02-20",
      enabled: true,
      priority: 95,
      featuredSlug: "flag-dodge",
      effectType: "lantern",
      themeVars: {
        accentColor: "#C75A4E",
        bannerBg: "linear-gradient(90deg, #FBE7E1 0%, #FDF1D9 100%)",
        badgeText: "🏮 新春開運｜不怕長輩關心近況，先來躲一場可愛的 Flag 躲避球 →",
        bannerCtaLabel: "開運小遊戲",
        bannerCtaHref: "/games/flag-dodge"
      }
    },
    {
      id: "valentines-day",
      name: "西洋情人節",
      startDate: "02-10",
      endDate: "02-16",
      enabled: true,
      priority: 90,
      featuredSlug: "sweet-soup-test",
      effectType: "hearts",
      themeVars: {
        accentColor: "#CC6D78",
        bannerBg: "linear-gradient(90deg, #FBE6EA 0%, #FAF0E4 100%)",
        badgeText: "💘 情人節微甜｜在熱呼呼的甜湯裡，看見你眼裡悄悄升溫的那個人 →",
        bannerCtaLabel: "測曖昧甜湯",
        bannerCtaHref: "/sweet-soup-test"
      }
    },
    {
      id: "april-fools",
      name: "愚人節輕幽默",
      startDate: "03-30",
      endDate: "04-03",
      enabled: true,
      priority: 85,
      featuredSlug: "read-defense",
      effectType: "confetti",
      themeVars: {
        accentColor: "#638968",
        bannerBg: "linear-gradient(90deg, #EAF2E2 0%, #FDF2D8 100%)",
        badgeText: "🃏 愚人節休息日｜今天允許不那麼懂事，進來把「在嗎？」輕輕拍飛 →",
        bannerCtaLabel: "去拍飛訊息",
        bannerCtaHref: "/games/read-defense"
      }
    },
    {
      id: "dragon-boat",
      name: "端午連假慢茶日",
      startDate: "05-28",
      endDate: "06-22",
      enabled: true,
      priority: 80,
      featuredSlug: "bread-test",
      effectType: "lantern",
      themeVars: {
        accentColor: "#5E7F61",
        bannerBg: "linear-gradient(90deg, #E8F1E2 0%, #FBF2DA 100%)",
        badgeText: "🍃 端午慢茶時間｜連假不用趕行程，挑一顆像此刻心情的小麵包 →",
        bannerCtaLabel: "測今日麵包",
        bannerCtaHref: "/bread-test"
      }
    },
    {
      id: "qixi",
      name: "七夕微糖夜",
      startDate: "08-05",
      endDate: "08-17",
      enabled: true,
      priority: 88,
      featuredSlug: "sweet-soup-test",
      effectType: "hearts",
      themeVars: {
        accentColor: "#C66E7C",
        bannerBg: "linear-gradient(90deg, #F8E6EA 0%, #EFE8F6 100%)",
        badgeText: "🌙 七夕微糖夜｜單身也好、心裡有人也好，測測你的曖昧是哪碗甜湯 →",
        bannerCtaLabel: "測心動甜湯",
        bannerCtaHref: "/sweet-soup-test"
      }
    },
    {
      id: "ghost-month",
      name: "中元／鬼月微療癒週",
      startDate: "08-18",
      endDate: "09-12",
      enabled: true,
      priority: 82,
      featuredSlug: "weather-soul-test",
      effectType: "spooky",
      themeVars: {
        accentColor: "#7B6C94",
        bannerBg: "linear-gradient(90deg, #EEE8F5 0%, #F8F0E5 100%)",
        badgeText: "🕯️ 微療癒週｜晚風變涼或心裡微亂時，替靈魂點一盞不趕人的暖光 →",
        bannerCtaLabel: "觀測靈魂天氣",
        bannerCtaHref: "/weather-soul-test"
      }
    },
    {
      id: "mid-autumn",
      name: "中秋月圓賞茶夜",
      startDate: "09-20",
      endDate: "10-08",
      enabled: true,
      priority: 85,
      featuredSlug: "bread-test",
      effectType: "lantern",
      themeVars: {
        accentColor: "#C58B3B",
        bannerBg: "linear-gradient(90deg, #FBF0D3 0%, #F7E8DE 100%)",
        badgeText: "🌕 中秋賞茶夜｜月圓人不一定要完美，剛烤好的麵包陪你慢慢散步 →",
        bannerCtaLabel: "領麵包圖鑑",
        bannerCtaHref: "/bread-test"
      }
    },
    {
      id: "halloween",
      name: "萬聖夜小怪物派對",
      startDate: "10-26",
      endDate: "11-02",
      enabled: true,
      priority: 86,
      featuredSlug: "flag-dodge",
      effectType: "spooky",
      themeVars: {
        accentColor: "#9C6978",
        bannerBg: "linear-gradient(90deg, #F2E9F6 0%, #FBEBD9 100%)",
        badgeText: "🎃 萬聖微糖夜｜把沒完成的待辦暫放門外，來躲一場溫柔的 Flag 雨 →",
        bannerCtaLabel: "開玩躲避球",
        bannerCtaHref: "/games/flag-dodge"
      }
    },
    {
      id: "double-11",
      name: "雙 11 清醒小帳本",
      startDate: "11-08",
      endDate: "11-13",
      enabled: true,
      priority: 84,
      featuredSlug: "adult-level-test",
      effectType: "confetti",
      themeVars: {
        accentColor: "#B5645A",
        bannerBg: "linear-gradient(90deg, #F9E9E4 0%, #FBF1DB 100%)",
        badgeText: "🛍️ 雙 11 結帳前｜先看看購物車跟心理年齡，測出你的大人偽裝等級 →",
        bannerCtaLabel: "測大人等級",
        bannerCtaHref: "/adult-level-test"
      }
    },
    {
      id: "christmas",
      name: "聖誕暖冬手搖季",
      startDate: "12-18",
      endDate: "12-27",
      enabled: true,
      priority: 92,
      featuredSlug: "weather-soul-test",
      effectType: "snow",
      themeVars: {
        accentColor: "#537863",
        bannerBg: "linear-gradient(90deg, #EAF1E6 0%, #F9E8E7 100%)",
        badgeText: "🎄 聖誕暖茶季｜冬夜微冷的時候，為自己領取一杯暖心的天氣處方 →",
        bannerCtaLabel: "測今日天氣",
        bannerCtaHref: "/weather-soul-test"
      }
    }
  ];

  function cloneList(arr) {
    return JSON.parse(JSON.stringify(arr));
  }

  function isValidMmDd(str) {
    return /^\d{2}-\d{2}$/.test(String(str || "").trim());
  }

  function toMmDd(dateObj) {
    const d = dateObj || new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${m}-${day}`;
  }

  function isDateInRange(mmdd, startDate, endDate) {
    if (!isValidMmDd(startDate) || !isValidMmDd(endDate)) return false;
    if (startDate <= endDate) {
      return mmdd >= startDate && mmdd <= endDate;
    }
    // Cross-year range (e.g. 12-28 to 01-03)
    return mmdd >= startDate || mmdd <= endDate;
  }

  function computeFestivalTiming(fest, nowDate) {
    const now = nowDate ? new Date(nowDate) : new Date();
    now.setHours(0, 0, 0, 0);
    const year = now.getFullYear();
    const mmdd = toMmDd(now);
    const active = isDateInRange(mmdd, fest.startDate, fest.endDate);

    const [sm, sd] = fest.startDate.split("-").map(Number);
    const [em, ed] = fest.endDate.split("-").map(Number);
    const crossYear = fest.startDate > fest.endDate;

    if (active) {
      let endYear = year;
      if (crossYear && mmdd >= fest.startDate) {
        endYear = year + 1;
      }
      const endObj = new Date(endYear, em - 1, ed, 0, 0, 0, 0);
      const diffDays = Math.max(0, Math.round((endObj - now) / 86400000));
      return { isActive: true, daysRemaining: diffDays + 1, daysUntilStart: 0 };
    }

    let startObj = new Date(year, sm - 1, sd, 0, 0, 0, 0);
    if (startObj < now) {
      startObj = new Date(year + 1, sm - 1, sd, 0, 0, 0, 0);
    }
    const until = Math.max(0, Math.round((startObj - now) / 86400000));
    return { isActive: false, daysRemaining: 0, daysUntilStart: until };
  }

  function normalizeFestivalItem(raw, idx) {
    const item = raw && typeof raw === "object" ? raw : {};
    const tv = item.themeVars && typeof item.themeVars === "object" ? item.themeVars : {};
    return {
      id: String(item.id || `custom-${idx || 1}`).replace(/[^a-zA-Z0-9_-]/g, "-"),
      name: String(item.name || "未命名節慶活動"),
      startDate: isValidMmDd(item.startDate) ? item.startDate : "01-01",
      endDate: isValidMmDd(item.endDate) ? item.endDate : "01-03",
      enabled: item.enabled !== false,
      priority: Number.isFinite(Number(item.priority)) ? Number(item.priority) : 50,
      featuredSlug: String(item.featuredSlug || "bread-test"),
      effectType: EFFECT_LABELS[item.effectType] ? item.effectType : "none",
      isCustom: Boolean(item.isCustom),
      themeVars: {
        accentColor: String(tv.accentColor || "#C47D3B"),
        bannerBg: String(tv.bannerBg || "linear-gradient(90deg, #FDF2D6 0%, #F8E5E3 100%)"),
        badgeText: String(tv.badgeText || "✨ 節慶暖茶企劃進行中 →"),
        bannerCtaLabel: String(tv.bannerCtaLabel || "來去看看"),
        bannerCtaHref: String(tv.bannerCtaHref || "/tests")
      },
      marginalia: (item.marginalia && typeof item.marginalia === "object")
        ? {
            left: String(item.marginalia.left || "/assets/festivals/nye-lights.png"),
            right: String(item.marginalia.right || "/assets/festivals/nye-stars.png"),
            leftEmoji: String(item.marginalia.leftEmoji || "✨"),
            rightEmoji: String(item.marginalia.rightEmoji || "🧋"),
            label: String(item.marginalia.label || "節慶側邊水彩插畫")
          }
        : {
            left: "/assets/festivals/nye-lights.png",
            right: "/assets/festivals/nye-stars.png",
            leftEmoji: "✨",
            rightEmoji: "🧋",
            label: "節慶側邊水彩插畫"
          }
    };
  }

  function loadFestivalsConfig() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CONFIG);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((item, idx) => normalizeFestivalItem(item, idx));
        }
      }
    } catch (e) {
      // ignore invalid storage
    }
    return cloneList(DEFAULT_FESTIVALS);
  }

  function saveFestivalsConfig(list) {
    const clean = (Array.isArray(list) ? list : []).map((item, idx) => normalizeFestivalItem(item, idx));
    try {
      localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(clean));
    } catch (e) {
      // ignore storage quota errors
    }
    return clean;
  }

  function resetFestivalsConfig() {
    try {
      localStorage.removeItem(STORAGE_KEY_CONFIG);
      localStorage.removeItem(STORAGE_KEY_PREVIEW);
    } catch (e) {}
    return cloneList(DEFAULT_FESTIVALS);
  }

  function getPreviewFestivalId() {
    try {
      return localStorage.getItem(STORAGE_KEY_PREVIEW) || "";
    } catch (e) {
      return "";
    }
  }

  function setPreviewFestivalId(id) {
    try {
      if (!id) localStorage.removeItem(STORAGE_KEY_PREVIEW);
      else localStorage.setItem(STORAGE_KEY_PREVIEW, id);
    } catch (e) {}
  }

  function isEffectsDisabled() {
    try {
      return localStorage.getItem(STORAGE_KEY_FX_DISABLED) === "1";
    } catch (e) {
      return false;
    }
  }

  function setEffectsDisabled(disabled) {
    try {
      if (disabled) localStorage.setItem(STORAGE_KEY_FX_DISABLED, "1");
      else localStorage.removeItem(STORAGE_KEY_FX_DISABLED);
    } catch (e) {}
  }

  function resolveActiveFestival(nowDate) {
    const list = loadFestivalsConfig();
    const previewId = getPreviewFestivalId();
    if (previewId === "none") {
      return { festival: null, isPreview: true, previewId: "none", list };
    }
    if (previewId) {
      const found = list.find((f) => f.id === previewId);
      if (found) {
        return { festival: found, isPreview: true, previewId, list };
      }
    }

    const mmdd = toMmDd(nowDate || new Date());
    const matches = list
      .filter((f) => f.enabled && isDateInRange(mmdd, f.startDate, f.endDate))
      .sort((a, b) => (b.priority || 0) - (a.priority || 0));

    return {
      festival: matches.length > 0 ? matches[0] : null,
      isPreview: false,
      previewId: "",
      list
    };
  }

  window.BobaFestivalsData = {
    DEFAULT_FESTIVALS,
    EFFECT_LABELS,
    FEATURED_ROUTE_OPTIONS,
    STORAGE_KEY_CONFIG,
    STORAGE_KEY_PREVIEW,
    STORAGE_KEY_FX_DISABLED,
    toMmDd,
    isValidMmDd,
    isDateInRange,
    computeFestivalTiming,
    normalizeFestivalItem,
    loadFestivalsConfig,
    saveFestivalsConfig,
    resetFestivalsConfig,
    getPreviewFestivalId,
    setPreviewFestivalId,
    isEffectsDisabled,
    setEffectsDisabled,
    resolveActiveFestival
  };
})();
