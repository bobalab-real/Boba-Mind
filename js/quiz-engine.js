/* Boba Mind - 共用多主題測驗引擎（支援一鍵下載精煉 4:5 PNG 圖卡、?result= 精準分享、護照收集與接著測下一款推薦） */
(function () {
  "use strict";

  const ALL_QUIZZES_META = [
    {
      quizKey: "bread",
      issue: "ISSUE 01",
      title: "你今天是什麼麵包？",
      hook: "100 題隨機烤 15 題・測出你的烘焙狀態",
      route: "/bread-test",
      thumbSvg: `<img class="bread-art-img" src="/assets/bread/hero.png" alt="你今天是什麼麵包手繪水彩插畫" decoding="async" />`
    },
    {
      quizKey: "sweet-soup",
      issue: "ISSUE 02",
      title: "你的曖昧像哪一種甜湯？",
      hook: "12 題測出你的曖昧甜度與拉扯指數",
      route: "/sweet-soup-test",
      thumbSvg: `<img class="bread-art-img" src="/assets/sweet-soup/hero.png" alt="你的曖昧像哪一種甜湯手繪水彩插畫" decoding="async" />`
    },
    {
      quizKey: "weather",
      issue: "ISSUE 03",
      title: "你的靈魂是什麼天氣？",
      hook: "12 題讀懂你的微氣候與今日飲品處方",
      route: "/weather-soul-test",
      thumbSvg: `<img class="bread-art-img" src="/assets/weather/hero.png" alt="你的靈魂是什麼天氣手繪水彩插畫" decoding="async" />`
    },
    {
      quizKey: "adult-level",
      issue: "ISSUE 04",
      title: "大人等級認證測驗",
      hook: "10 題測出你的偽裝指數・領 Lv.0～Lv.9 證書",
      route: "/adult-level-test",
      thumbSvg: `<img class="bread-art-img" src="/assets/adult-level/hero.png" alt="大人等級認證測驗手繪水彩插畫" decoding="async" />`
    },
    {
      quizKey: "review-2026",
      issue: "2026 跨年限定",
      title: "2026 年度人生檢討報告",
      hook: "30 題隨機抽 8 題・領 2026 存活認證書",
      route: "/2026-review",
      thumbSvg: `<img class="bread-art-img" src="/assets/review-2026/hero.png" alt="2026 年度人生檢討報告手繪水彩插畫" decoding="async" />`
    }
  ];

  const QUESTION_VISUAL_RULES = [
    { id: "qi-alarm", emoji: "⏰", re: /鬧鐘|起床|遲到|早起|開機|時間/ },
    { id: "qi-phone", emoji: "📱", re: /手機|訊息|已讀|貼圖|群組|限動|電量|通知|視訊|通話|掛號|客服|電話/ },
    { id: "qi-boba", emoji: "🧋", re: /手搖|奶茶|飲料|咖啡|紅茶|珍奶/ },
    { id: "qi-bread", emoji: "🥐", re: /麵包|吐司|可頌|濃湯|烤箱|鬆餅|零食|甜點/ },
    { id: "qi-rain", emoji: "🌧️", re: /下雨|雨傘|天氣|雲|太陽|風|冷|晴|淋雨|氣溫/ },
    { id: "qi-bed", emoji: "🛏️", re: /床|睡|熬夜|週末|假日|躺|沙發|宅|休息|棉被|獨處/ },
    { id: "qi-work", emoji: "💼", re: /上班|工作|同事|主管|報告|開會|下班|死線|簡報|自我介紹/ },
    { id: "qi-cart", emoji: "🛍️", re: /超商|外送|網購|衣服|買|塑膠袋|購物|結帳|挑選|高麗菜/ },
    { id: "qi-heart", emoji: "💌", re: /曖昧|喜歡|對象|戀愛|約會|心動|吃醋|告白|貼心/ },
    { id: "qi-money", emoji: "🪙", re: /錢|薪水|帳單|報稅|繳費|房租|存款|分帳|發票/ },
    { id: "qi-moon", emoji: "🌙", re: /凌晨|深夜|半夜|晚上|失眠|跨年|月亮/ },
    { id: "qi-kitchen", emoji: "🥣", re: /甜湯|煮飯|吃什麼|晚餐|早餐|鍋貼|水餃|聚會|餐廳|牛奶/ },
    { id: "qi-travel", emoji: "🧳", re: /出門|車|路上|騎樓|時光機|行李|散步/ },
    { id: "qi-friends", emoji: "🫧", re: /朋友|親戚|室友|路人|長輩|聚餐|聊天/ }
  ];

  function resolveQuestionVisual(q, num, quizKey) {
    const txt = (q && (q.question + " " + (q.category || ""))) || "";
    for (let i = 0; i < QUESTION_VISUAL_RULES.length; i++) {
      if (QUESTION_VISUAL_RULES[i].re.test(txt)) {
        return QUESTION_VISUAL_RULES[i];
      }
    }
    const defaults = {
      bread: QUESTION_VISUAL_RULES[3],
      "sweet-soup": QUESTION_VISUAL_RULES[8],
      weather: QUESTION_VISUAL_RULES[4],
      "adult-level": QUESTION_VISUAL_RULES[6]
    };
    return defaults[quizKey] || QUESTION_VISUAL_RULES[num % QUESTION_VISUAL_RULES.length];
  }

  function renderQuestionVisualSlot(slotEl, q, num, quizKey) {
    if (!slotEl) return;
    const rule = resolveQuestionVisual(q, num, quizKey);
    slotEl.innerHTML = "";
    slotEl.classList.remove("is-fallback");

    const img = document.createElement("img");
    img.className = "q-visual-img";
    img.src = `/assets/quiz-icons/${rule.id}.png`;
    img.alt = "";
    img.decoding = "async";
    img.addEventListener("error", () => {
      if (img.parentNode) img.parentNode.removeChild(img);
      slotEl.classList.add("is-fallback");
      const span = document.createElement("span");
      span.className = "q-visual-fallback";
      span.textContent = rule.emoji || "🧋";
      slotEl.appendChild(span);
    });
    slotEl.appendChild(img);
  }

  // 依測評結果切換柔和莫蘭迪奶茶色調（符合 Boba Mind 品牌可愛調性，讓每張小卡都獨一無二）
  const RESULT_THEMES = {
    "strawberry-rose": {
      canvasBg: "#F9ECEE",
      cardBg: "#FFFDFC",
      cardBorder: "#E5C8CC",
      artBg: "#F8E6E8",
      boxBg: "#FCF2F3",
      pillBg: "#F7E2E5",
      quoteInk: "#9D4D54",
      trackBg: "#EFE0E2",
      kwBgs: ["#F8E6E8", "#FAF1E6", "#EDF2E6"],
      pairABg: "#EBF2E4",
      pairBBg: "#F9E4E7"
    },
    "butter-mango": {
      canvasBg: "#FBF3DA",
      cardBg: "#FFFEFA",
      cardBorder: "#E5D29E",
      artBg: "#F9EBC3",
      boxBg: "#FCF7E8",
      pillBg: "#F8E8BA",
      quoteInk: "#94681F",
      trackBg: "#EFE5C7",
      kwBgs: ["#F9EBC3", "#F8ECE1", "#EDF3E5"],
      pairABg: "#EDF3E4",
      pairBBg: "#F9EAE3"
    },
    "matcha-sage": {
      canvasBg: "#EDF3E7",
      cardBg: "#FCFDF9",
      cardBorder: "#C8D6B9",
      artBg: "#E3ECD9",
      boxBg: "#F3F7EE",
      pillBg: "#DFEBD4",
      quoteInk: "#4B6738",
      trackBg: "#DCE5D3",
      kwBgs: ["#E3ECD9", "#F6EFE4", "#F7E8E8"],
      pairABg: "#E6EFE0",
      pairBBg: "#F6E7E7"
    },
    "taro-lavender": {
      canvasBg: "#F2ECF8",
      cardBg: "#FEFCFF",
      cardBorder: "#D6C8E5",
      artBg: "#EAE0F4",
      boxBg: "#F6F1FB",
      pillBg: "#E6DAF2",
      quoteInk: "#6C5085",
      trackBg: "#E4DAEE",
      kwBgs: ["#EAE0F4", "#F7E8ED", "#F3EEE6"],
      pairABg: "#ECE6F4",
      pairBBg: "#F8E7EB"
    },
    "caramel-apricot": {
      canvasBg: "#F9ECE2",
      cardBg: "#FFFDFB",
      cardBorder: "#E3C5B2",
      artBg: "#F6E0D1",
      boxBg: "#FBF2EB",
      pillBg: "#F5DBCA",
      quoteInk: "#9C5638",
      trackBg: "#EEDFD4",
      kwBgs: ["#F6E0D1", "#F8ECD0", "#F7E4E4"],
      pairABg: "#EDF2E4",
      pairBBg: "#F7E4E2"
    },
    "cocoa-roast": {
      canvasBg: "#EFE6DD",
      cardBg: "#FDFBF8",
      cardBorder: "#CDBCAD",
      artBg: "#E6D7C9",
      boxBg: "#F5EFE9",
      pillBg: "#E4D4C5",
      quoteInk: "#6A4736",
      trackBg: "#E2D6CA",
      kwBgs: ["#E6D7C9", "#F3E7D7", "#EBF0E2"],
      pairABg: "#EAF0E2",
      pairBBg: "#F4E4E2"
    },
    "oat-milk-minimal": {
      canvasBg: "#F4EFE8",
      cardBg: "#FFFEFC",
      cardBorder: "#DAD0C2",
      artBg: "#EDE6DC",
      boxBg: "#F7F4EF",
      pillBg: "#EAE2D7",
      quoteInk: "#756051",
      trackBg: "#E5DDD2",
      kwBgs: ["#EDE6DC", "#F5ECE6", "#ECF1E7"],
      pairABg: "#ECF1E4",
      pairBBg: "#F6E8E8"
    },
    "misty-sky-oat": {
      canvasBg: "#EAF2F7",
      cardBg: "#FCFEFF",
      cardBorder: "#C2D3E0",
      artBg: "#DCEAF4",
      boxBg: "#F1F6FA",
      pillBg: "#D7E7F3",
      quoteInk: "#436B88",
      trackBg: "#D7E3EC",
      kwBgs: ["#DCEAF4", "#F5EFE6", "#E9F1E6"],
      pairABg: "#E6EFEF",
      pairBBg: "#F5E7E9"
    },
    "redbean-plum": {
      canvasBg: "#F5EAEB",
      cardBg: "#FFFDFC",
      cardBorder: "#DCC1C5",
      artBg: "#F0DCE0",
      boxBg: "#F9EFF1",
      pillBg: "#EED7DC",
      quoteInk: "#8A434B",
      trackBg: "#E8D7DA",
      kwBgs: ["#F0DCE0", "#F5EDE3", "#ECEFE6"],
      pairABg: "#EBF1E4",
      pairBBg: "#F6E3E6"
    },
    "sunset-coral": {
      canvasBg: "#FCEEE7",
      cardBg: "#FFFDFB",
      cardBorder: "#E6C6BA",
      artBg: "#F9DFD4",
      boxBg: "#FCF2ED",
      pillBg: "#F7D9CC",
      quoteInk: "#A65143",
      trackBg: "#EFDDD5",
      kwBgs: ["#F9DFD4", "#F6EBD2", "#F4E4EB"],
      pairABg: "#EDF2E6",
      pairBBg: "#F9E5E3"
    }
  };

  const RESULT_THEME_KEY = {
    // 15 麵包
    "pineapple-expired": "butter-mango",
    "baguette-fresh": "caramel-apricot",
    "strawberry-squished": "strawberry-rose",
    "bagel-double-cheese": "butter-mango",
    "toast-crust-only": "oat-milk-minimal",
    "garlic-floor": "matcha-sage",
    "croissant-puffed": "butter-mango",
    "cream-burst": "sunset-coral",
    "burnt-multigrain": "cocoa-roast",
    "pork-floss-65": "caramel-apricot",
    "raisinless-toast": "oat-milk-minimal",
    "sugar-donut": "strawberry-rose",
    "rye-weapon": "cocoa-roast",
    "redbean-squished": "redbean-plum",
    "butter-roll-nuked": "sunset-coral",
    // 10 甜湯
    "taro-grass-jelly": "taro-lavender",
    "hot-grass-jelly": "cocoa-roast",
    "tofu-pudding-boba": "oat-milk-minimal",
    "red-bean-tangyuan": "redbean-plum",
    "peanut-soup": "caramel-apricot",
    "mango-pomelo-sago": "butter-mango",
    "mung-bean-suan": "matcha-sage",
    "ginger-sweet-potato": "sunset-coral",
    "snow-fungus-lotus": "oat-milk-minimal",
    "aiyu-lemon": "matcha-sage",
    // 10 天氣
    "afternoon-thunderstorm": "misty-sky-oat",
    "misty-mountain": "matcha-sage",
    "sunny-then-change": "butter-mango",
    "spring-drizzle": "strawberry-rose",
    "crisp-autumn": "oat-milk-minimal",
    "before-typhoon": "taro-lavender",
    "coastal-clear-sky": "misty-sky-oat",
    "winter-sunshine": "caramel-apricot",
    "evening-afterglow": "sunset-coral",
    "dawn-frost": "misty-sky-oat",
    // 10 大人等級
    "lv-0": "strawberry-rose",
    "lv-1": "butter-mango",
    "lv-2": "misty-sky-oat",
    "lv-3": "oat-milk-minimal",
    "lv-4": "matcha-sage",
    "lv-5": "caramel-apricot",
    "lv-6": "cocoa-roast",
    "lv-7": "taro-lavender",
    "lv-8": "matcha-sage",
    "lv-9": "sunset-coral"
  };

  function getThemeForResult(item) {
    const fallbackKeys = Object.keys(RESULT_THEMES);
    if (!item || !item.id) return RESULT_THEMES["caramel-apricot"];
    const presetKey = RESULT_THEME_KEY[item.id];
    if (presetKey && RESULT_THEMES[presetKey]) {
      return RESULT_THEMES[presetKey];
    }
    let hash = 0;
    for (let i = 0; i < item.id.length; i++) {
      hash = (hash * 31 + item.id.charCodeAt(i)) >>> 0;
    }
    return RESULT_THEMES[fallbackKeys[hash % fallbackKeys.length]];
  }

  function initBobaQuiz(config) {
    const ShareKit = window.BobaShareKit;
    const AudioFX = window.BreadQuizAudio;
    document.body.setAttribute("data-quiz-key", config.quizKey || "bread");
    const questions = config.questions;
    const results = config.results;
    const getSvg = config.getSvg;
    const dimensions = config.dimensions;
    const statMeta = config.statMeta;
    const questionsPerRun = config.questionsPerRun || questions.length;

    const state = {
      currentView: "start",
      sessionQuestions: [],
      currentIndex: 0,
      answers: [],
      isTransitioning: false,
      lastResult: null,
      lastScores: null,
      cachedCardBlob: null,
      cachedCardUrl: null,
      cachedCardDataUrl: null,
      lastCertCode: "",
      advanceTimer: null,
      bakingTimers: []
    };

    const views = {
      start: document.getElementById("viewStart"),
      quiz: document.getElementById("viewQuiz"),
      baking: document.getElementById("viewBaking"),
      result: document.getElementById("viewResult")
    };

    const els = {
      soundToggleBtn: document.getElementById("soundToggleBtn"),
      soundLabel: document.getElementById("soundLabel"),
      introIllustration: document.getElementById("introIllustration"),
      sharedResultBanner: document.getElementById("sharedResultBanner"),
      startQuizBtn: document.getElementById("startQuizBtn"),

      stageLabel: document.getElementById("stageLabel"),
      stageCount: document.getElementById("stageCount"),
      quizProgressBar: document.getElementById("quizProgressBar"),
      progressFill: document.getElementById("progressFill"),
      questionSheet: document.getElementById("questionSheet"),
      questionVisualSlot: document.getElementById("questionVisualSlot"),
      qNumPill: document.getElementById("qNumPill"),
      questionHeading: document.getElementById("questionHeading"),
      optionsStack: document.getElementById("optionsStack"),
      optionFeedbackBox: document.getElementById("optionFeedbackBox"),
      prevQuestionBtn: document.getElementById("prevQuestionBtn"),

      bakingIconFrame: document.getElementById("bakingOvenFrame"),
      bakingHeading: document.getElementById("bakingHeading"),
      bakingSub: document.getElementById("bakingSub"),
      bakingMeterFill: document.getElementById("bakingMeterFill"),
      skipTransitionBtn: document.getElementById("skipTransitionBtn"),

      unifiedResultMount: document.getElementById("unifiedResultMount"),
      resultCardWrap: document.querySelector("#viewResult .result-card-wrap"),
      resultSerial: document.getElementById("resultSerial"),
      resultCertCode: document.getElementById("resultCertCode"),
      resultStampLv: document.getElementById("resultStampLv"),
      certLevelFill: document.getElementById("certLevelFill"),
      certLevelCaption: document.getElementById("certLevelCaption"),
      resultArtFrame: document.getElementById("resultArtFrame"),
      resultName: document.getElementById("resultBreadName"),
      resultQuote: document.getElementById("resultResonance"),
      resultKeywords: document.getElementById("resultKeywords"),
      resultHighlights: document.getElementById("resultHighlights"),
      resultStatsBox: document.getElementById("resultStatsBox"),
      resultEssayText: document.getElementById("resultEssayText"),
      resultBoxA: document.getElementById("resultPartner"),
      resultBoxB: document.getElementById("resultNemesis"),
      resultTipText: document.getElementById("resultLuckyItem"),

      downloadCardBtn: document.getElementById("downloadCardBtn"),
      shareIgBtn: document.getElementById("shareIgBtn"),
      shareThreadsBtn: document.getElementById("shareThreadsBtn"),
      shareFbBtn: document.getElementById("shareFbBtn"),
      retakeBtn: document.getElementById("retakeBtn"),
      copyLinkBtn: document.getElementById("copyLinkBtn"),

      nextQuizzesGrid: document.getElementById("nextQuizzesGrid"),
      catalogGrid: document.getElementById("breadCatalogGrid")
    };

    function showToast(msg) {
      if (window.BobaSite) window.BobaSite.showToast(msg);
    }

    function clearTimers() {
      if (state.advanceTimer) {
        clearTimeout(state.advanceTimer);
        state.advanceTimer = null;
      }
      while (state.bakingTimers.length > 0) {
        clearTimeout(state.bakingTimers.pop());
      }
    }

    function switchView(name) {
      if (name !== "baking") clearTimers();
      state.currentView = name;
      Object.keys(views).forEach((k) => {
        if (views[k]) views[k].hidden = k !== name;
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function syncSoundBtn() {
      if (!AudioFX || !els.soundToggleBtn) return;
      const muted = AudioFX.isMuted();
      els.soundLabel.textContent = muted ? "🔇 靜音中" : "🔊 輕柔音效";
      els.soundToggleBtn.setAttribute("aria-pressed", String(!muted));
      els.soundToggleBtn.classList.toggle("is-muted", muted);
    }

    function checkSharedResultParam() {
      if (!els.sharedResultBanner) return;
      try {
        const params = new URLSearchParams(window.location.search);
        const resId = params.get("result");
        if (!resId) return;
        const found = results.find((r) => r.id === resId);
        if (!found) return;
        els.sharedResultBanner.innerHTML = `💌 朋友剛剛測出的是 <strong>「${found.name}」</strong>！換你測測看會是什麼呢？`;
        els.sharedResultBanner.hidden = false;
      } catch (e) {
        // ignore URLSearchParams error
      }
    }

    function drawSessionQuestions() {
      if (questionsPerRun >= questions.length) {
        return questions.slice();
      }
      const copy = questions.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy.slice(0, questionsPerRun);
    }

    function calculateScores() {
      const totals = {};
      dimensions.forEach((d) => { totals[d] = 0; });
      let rawTotalScore = 0;
      for (let i = 0; i < state.answers.length; i++) {
        const opt = state.answers[i];
        if (!opt) continue;
        if (typeof opt.score === "number") {
          rawTotalScore += opt.score;
        }
        if (!opt.scores) continue;
        dimensions.forEach((d) => {
          totals[d] += opt.scores[d] || 0;
        });
      }
      totals.__totalScore = rawTotalScore;
      return totals;
    }

    function findClosestResult(scores) {
      if (config.scoreMode === "range") {
        const total = scores.__totalScore || 0;
        const matched = results.find(
          (item) => typeof item.minScore === "number" && total >= item.minScore && total <= item.maxScore
        );
        if (matched) return matched;
        return total > 50 ? results[results.length - 1] : results[0];
      }
      let best = results[0];
      let minD = Infinity;
      for (let i = 0; i < results.length; i++) {
        const item = results[i];
        let sumSq = 0;
        for (let j = 0; j < dimensions.length; j++) {
          const d = dimensions[j];
          const diff = (scores[d] || 0) - (item.idealVector[d] || 0);
          sumSq += diff * diff;
        }
        const dist = Math.sqrt(sumSq);
        if (dist < minD) {
          minD = dist;
          best = item;
        }
      }
      return best;
    }

    function playQuizFx(kind, arg) {
      if (!AudioFX) return;
      if (typeof AudioFX.playQuizEvent === "function") {
        return AudioFX.playQuizEvent(config.quizKey || "bread", kind, arg);
      }
      const bakery = config.audioMode === "bakery";
      if (kind === "start") {
        if (bakery && typeof AudioFX.playBreadStart === "function") return AudioFX.playBreadStart();
        return AudioFX.playStart();
      }
      if (kind === "select") {
        if (bakery && typeof AudioFX.playBreadSelect === "function") return AudioFX.playBreadSelect(arg);
        return AudioFX.playSelect(arg);
      }
      if (kind === "back") {
        if (bakery && typeof AudioFX.playBreadBack === "function") return AudioFX.playBreadBack();
        return AudioFX.playBack();
      }
      if (kind === "tick") {
        if (bakery && typeof AudioFX.playBreadTick === "function") return AudioFX.playBreadTick();
        return AudioFX.playTick();
      }
      if (kind === "ding") {
        if (bakery && typeof AudioFX.playBreadDing === "function") return AudioFX.playBreadDing();
        return AudioFX.playOvenDing();
      }
      if (kind === "reveal") {
        if (bakery && typeof AudioFX.playBreadReveal === "function") return AudioFX.playBreadReveal();
        return AudioFX.playResultFanfare();
      }
    }

    function startQuiz() {
      clearTimers();
      playQuizFx("start");
      state.sessionQuestions = drawSessionQuestions();
      state.currentIndex = 0;
      state.answers = new Array(state.sessionQuestions.length).fill(null);
      state.isTransitioning = false;
      state.cachedCardBlob = null;
      renderQuestion();
      switchView("quiz");
    }

    function renderQuestion() {
      const total = state.sessionQuestions.length;
      const q = state.sessionQuestions[state.currentIndex];
      const num = state.currentIndex + 1;
      const pct = Math.round((num / total) * 100);

      els.stageLabel.textContent = config.getStageLabel(num, total);
      els.stageCount.textContent = `${num} / ${total}`;
      els.quizProgressBar.setAttribute("aria-valuemax", String(total));
      els.quizProgressBar.setAttribute("aria-valuenow", String(num));
      els.progressFill.style.width = `${pct}%`;

      els.qNumPill.textContent = `Q${num < 10 ? "0" + num : num}`;
      els.questionHeading.textContent = q.question;
      renderQuestionVisualSlot(els.questionVisualSlot, q, num, config.quizKey || "bread");
      els.prevQuestionBtn.hidden = state.currentIndex === 0;
      if (els.optionFeedbackBox) {
        els.optionFeedbackBox.hidden = true;
        els.optionFeedbackBox.innerHTML = "";
      }

      if (els.questionSheet) {
        els.questionSheet.classList.remove(
          "is-switching",
          "is-instant-picking",
          "is-tx-bread",
          "is-tx-soup",
          "is-tx-weather",
          "is-tx-adult"
        );
        const oldFx = els.questionSheet.querySelector(".quiz-transition-fx");
        if (oldFx) oldFx.innerHTML = "";
      }

      els.optionsStack.innerHTML = "";
      const prev = state.answers[state.currentIndex];

      q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-card" + (prev && prev.key === opt.key ? " is-picked" : "");

        const k = document.createElement("span");
        k.className = "option-key";
        k.textContent = opt.key;

        const t = document.createElement("span");
        t.textContent = opt.text;

        btn.appendChild(k);
        btn.appendChild(t);
        btn.addEventListener("click", () => pickOption(opt, idx, btn));
        els.optionsStack.appendChild(btn);
      });
    }

    function ensureTransitionFxLayer() {
      if (!els.questionSheet) return null;
      let layer = els.questionSheet.querySelector(".quiz-transition-fx");
      if (!layer) {
        layer = document.createElement("div");
        layer.className = "quiz-transition-fx";
        layer.setAttribute("aria-hidden", "true");
        els.questionSheet.appendChild(layer);
      }
      layer.innerHTML = "";
      return layer;
    }

    function spawnThemedTransitionFx(quizKey, q, idx) {
      const sheet = els.questionSheet;
      const layer = ensureTransitionFxLayer();
      if (!sheet || !layer) return { subType: "default", waitMs: 320 };

      if (quizKey === "bread") {
        sheet.classList.add("is-tx-bread");
        const bite = document.createElement("div");
        bite.className = "tx-bite-scallop";
        layer.appendChild(bite);
        const crumbs = ["🥐", "🍞", "✦", "•", "•", "✦"];
        crumbs.forEach((sym, i) => {
          const sp = document.createElement("span");
          sp.className = "tx-crumb";
          sp.textContent = sym;
          sp.style.setProperty("--tx", `${65 + i * 18}px`);
          sp.style.setProperty("--ty", `${-32 + (i % 3) * 26}px`);
          sp.style.top = `${18 + (i % 4) * 16}%`;
          sp.style.right = `${10 + (i % 2) * 12}px`;
          sp.style.animationDelay = `${i * 18}ms`;
          layer.appendChild(sp);
        });
        return { subType: "bread", waitMs: 340 };
      }

      if (quizKey === "sweet-soup") {
        sheet.classList.add("is-tx-soup");
        const splashPalette = ["#D88C8E", "#E8BA6B", "#9A82AE", "#8FA776"];
        for (let i = 0; i < 8; i++) {
          const drop = document.createElement("span");
          drop.className = "tx-soup-drop";
          drop.style.background = splashPalette[i % splashPalette.length];
          const ang = (-140 + i * 32) * (Math.PI / 180);
          const dist = 48 + (i % 3) * 24;
          drop.style.setProperty("--dx", `${Math.round(Math.cos(ang) * dist)}px`);
          drop.style.setProperty("--dy", `${Math.round(Math.sin(ang) * dist)}px`);
          layer.appendChild(drop);
        }
        const bowl = document.createElement("span");
        bowl.className = "tx-center-badge";
        bowl.textContent = "🥣 咕嚕～";
        layer.appendChild(bowl);
        return { subType: "soup", waitMs: 350 };
      }

      if (quizKey === "weather") {
        sheet.classList.add("is-tx-weather");
        const qText = (q && q.question) || "";
        const subType = /雨|傘|淋|哭|霧/.test(qText)
          ? "rain"
          : /晴|陽|暖|霞|光/.test(qText)
            ? "sun"
            : ["rain", "cloud", "sun"][(state.currentIndex + idx) % 3];

        if (subType === "rain") {
          for (let i = 0; i < 9; i++) {
            const streak = document.createElement("span");
            streak.className = "tx-rain-drop";
            streak.style.left = `${10 + i * 10}%`;
            streak.style.animationDelay = `${(i % 3) * 45}ms`;
            layer.appendChild(streak);
          }
        } else if (subType === "sun") {
          const glow = document.createElement("div");
          glow.className = "tx-sun-beam";
          layer.appendChild(glow);
        } else {
          const cL = document.createElement("span");
          cL.className = "tx-cloud-curtain is-l";
          cL.textContent = "☁️";
          const cR = document.createElement("span");
          cR.className = "tx-cloud-curtain is-r";
          cR.textContent = "☁️";
          layer.appendChild(cL);
          layer.appendChild(cR);
        }
        return { subType, waitMs: 350 };
      }

      if (quizKey === "adult-level") {
        sheet.classList.add("is-tx-adult");
        const stamp = document.createElement("span");
        stamp.className = "tx-adult-stamp";
        stamp.textContent = "已核章 ✓";
        layer.appendChild(stamp);
        return { subType: "stamp", waitMs: 340 };
      }

      return { subType: "default", waitMs: 280 };
    }

    function advanceAfterPick() {
      if (state.advanceTimer) {
        clearTimeout(state.advanceTimer);
        state.advanceTimer = null;
      }
      if (state.currentIndex < state.sessionQuestions.length - 1) {
        if (els.questionSheet) els.questionSheet.classList.add("is-switching");
        setTimeout(() => {
          state.currentIndex += 1;
          renderQuestion();
          if (els.questionSheet) els.questionSheet.classList.remove("is-switching");
          state.isTransitioning = false;
        }, 160);
      } else {
        state.isTransitioning = false;
        startTransition();
      }
    }

    function pickOption(opt, idx, btnEl) {
      if (state.isTransitioning) return;
      state.isTransitioning = true;
      const qKey = config.quizKey || "bread";
      const curQ = state.sessionQuestions[state.currentIndex];
      playQuizFx("select", idx);
      state.answers[state.currentIndex] = opt;

      els.optionsStack.querySelectorAll(".option-card").forEach((b) => b.classList.remove("is-picked"));
      btnEl.classList.add("is-picked");
      try {
        window.dispatchEvent(new CustomEvent("bobamind:quiz-react", {
          detail: {
            quizKey: qKey,
            kind: "pick",
            questionId: curQ && curQ.id,
            questionText: curQ && curQ.question,
            optionKey: opt && opt.key,
            optionText: opt && opt.text,
            feedback: opt && opt.feedback,
            bobaReply: opt && opt.bobaReply,
            bobaMood: opt && opt.bobaMood,
            scores: opt && opt.scores
          }
        }));
      } catch (e) {}

      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let waitMs = 70;
      if (!reduced) {
        if (els.questionSheet) els.questionSheet.classList.add("is-instant-picking");
        const fxInfo = spawnThemedTransitionFx(qKey, curQ, idx);
        waitMs = fxInfo.waitMs;
        if (AudioFX && typeof AudioFX.playThemeTransition === "function") {
          setTimeout(() => AudioFX.playThemeTransition(qKey, fxInfo.subType), 60);
        } else if (AudioFX && typeof AudioFX.playPageFlip === "function") {
          setTimeout(() => AudioFX.playPageFlip(), 60);
        }
      }
      state.advanceTimer = setTimeout(() => {
        advanceAfterPick();
      }, waitMs);
    }

    function startTransition() {
      clearTimers();
      switchView("baking");
      const steps = config.loadingSteps;
      const totalMs = config.transitionDurationMs || 1900;

      els.bakingHeading.textContent = steps[0].title;
      els.bakingSub.textContent = steps[0].sub;
      els.bakingMeterFill.style.width = "22%";
      playQuizFx("tick");

      const t1 = setTimeout(() => {
        els.bakingHeading.textContent = steps[1].title;
        els.bakingSub.textContent = steps[1].sub;
        els.bakingMeterFill.style.width = "64%";
        playQuizFx("tick");
      }, Math.round(totalMs * 0.34));

      const t2 = setTimeout(() => {
        els.bakingHeading.textContent = steps[2].title;
        els.bakingSub.textContent = steps[2].sub;
        els.bakingMeterFill.style.width = "96%";
        playQuizFx("tick");
      }, Math.round(totalMs * 0.68));

      const t3 = setTimeout(() => {
        playQuizFx("ding");
        revealResult();
      }, totalMs);

      state.bakingTimers.push(t1, t2, t3);
    }

    function calcPct(raw, meta) {
      return Math.max(8, Math.min(100, Math.round(((raw - meta.min) / (meta.max - meta.min)) * 100)));
    }

    function revealResult() {
      const scores = calculateScores();
      const item = findClosestResult(scores);
      state.lastScores = scores;
      state.lastResult = item;
      const runNum = Math.floor(100 + Math.random() * 899);
      state.lastCertCode = item.certCode ? `${item.certCode}-${runNum}` : item.serial;

      // 自動紀錄進 Boba Mind 測評護照與圖鑑解鎖紀錄
      if (window.BobaPassport && config.quizKey) {
        window.BobaPassport.saveEntry(config.quizKey, {
          id: item.id,
          name: item.name,
          badge: item.levelTag || "",
          quote: item.quote || item.resonanceQuote || "",
          serial: state.lastCertCode || item.serial,
          svg: getSvg(item.id)
        });
        window.BobaPassport.recordUnlock(config.quizKey, item.id);
      }

      renderResult(item, scores);
      try {
        window.dispatchEvent(new CustomEvent("bobamind:quiz-react", { detail: { quizKey: config.quizKey || "bread", kind: "result", resultName: item.name } }));
      } catch (e) {}
      renderCatalog();
      renderNextQuizzes();
      switchView("result");
      playQuizFx("reveal");
      if (shareCtrl) shareCtrl.precache();
    }

    function getMetricNote(key, pct) {
      const notes = {
        hard: ["很有原則", "偶爾固執", "柔軟好捏"],
        sweet: ["極度感性", "剛剛好甜", "低糖微涼"],
        social: ["自帶風采", "挑人社交", "安靜充電"],
        chaos: ["隨時爆漿", "偶爾迷糊", "穩妥不亂"],
        chill: ["鬆弛滿點", "剛好發酵", "認真上進"],
        heat: ["直球上桌", "文火慢熬", "冷靜慢熱"],
        pull: ["拉扯高手", "微微試探", "乾淨俐落"],
        guard: ["結界開啟", "保留分寸", "毫無防備"],
        clarity: ["人間清醒", "微甜平衡", "容易心軟"],
        energy: ["小太陽級", "剛好發光", "需要充電"],
        emotion: ["共情滿點", "溫柔有度", "理性冷靜"],
        radar: ["雷達全開", "直覺敏銳", "大智若愚"],
        order: ["秩序滿分", "從容留白", "隨性慢活"],
        impulse: ["想衝就衝", "微風吹拂", "穩如泰山"],
        survival: ["生存滿級", "穩健過關", "還想依賴"],
        taichi: ["太極宗師", "應對得體", "老實接球"],
        wallet: ["精打細算", "收支平衡", "療癒課金"],
        calm: ["穩如水泥", "微慌撐住", "容易驚呼"]
      };
      const pair = notes[key] || ["狀態滿格", "溫柔在線", "慢慢蓄力"];
      if (pct >= 72) return pair[0];
      if (pct >= 42) return pair[1];
      return pair[2];
    }

    function shortCardText(text) {
      if (config.resultVariant === "certificate") {
        return String(text || "").trim();
      }
      return String(text || "").trim();
    }

    function buildQuizResultConfig(item, scores) {
      const ResultView = window.BobaResultView;
      const qKey = config.quizKey || "bread";
      const baseTheme = getThemeForResult(item);
      const theme = ResultView ? Object.assign({}, baseTheme, ResultView.getTheme(RESULT_THEME_KEY[item.id], item.id)) : baseTheme;
      const unlockedList =
        window.BobaPassport && typeof window.BobaPassport.getUnlockedList === "function"
          ? window.BobaPassport.getUnlockedList(qKey)
          : [];

      const dimEntries = statMeta.map((meta) => {
        const pct = calcPct((scores && scores[meta.key]) || 0, meta);
        return { meta, pct };
      });

      let metrics;
      if (qKey === "adult-level") {
        const totalPts = Math.min(
          99,
          Math.max(8, scores && typeof scores.__totalScore === "number" ? scores.__totalScore : item.levelNum * 10 + 5)
        );
        const topStat = dimEntries.slice().sort((a, b) => b.pct - a.pct)[0] || { meta: statMeta[0], pct: 70 };
        metrics = [
          {
            label: "認證等級",
            value: item.levelTag || "Lv.0",
            note: item.levelNum <= 2 ? "還想依賴" : item.levelNum <= 5 ? "努力長大" : item.levelNum <= 7 ? "漸入佳境" : "滿級宗師",
            color: "#B85C60"
          },
          {
            label: "偽裝指數",
            value: `${totalPts}%`,
            note: totalPts >= 75 ? "演技滿格" : totalPts >= 45 ? "半熟偽裝" : "純真寶寶",
            color: "#B97D32"
          },
          {
            label: topStat.meta.label,
            value: `${topStat.pct}%`,
            note: getMetricNote(topStat.meta.key, topStat.pct),
            color: topStat.meta.color || "#5F8347"
          }
        ];
      } else {
        const top3 = dimEntries.slice().sort((a, b) => b.pct - a.pct).slice(0, 3);
        metrics = top3.map((entry) => ({
          label: entry.meta.label,
          value: `${entry.pct}%`,
          note: getMetricNote(entry.meta.key, entry.pct),
          color: entry.meta.color || "#B85C60"
        }));
      }

      const fallbackEmojiMap = {
        bread: "🥐",
        "sweet-soup": "🥣",
        weather: "🌤️",
        "adult-level": "🪪"
      };
      const stampMap = {
        bread: { topText: "BAKED", mainText: "剛出爐", bottomText: item.serial || "NO.01" },
        "sweet-soup": { topText: "BOBA", mainText: "甜度確認", bottomText: item.serial || "NO.02" },
        weather: { topText: "SKY", mainText: "今日氣壓", bottomText: item.serial || "NO.03" },
        "adult-level": { topText: "B.MIND", mainText: "已認證", bottomText: item.levelTag || "Lv.0" }
      };

      const awardPill =
        qKey === "adult-level"
          ? `🏅 ${item.rankName || item.name}`
          : `✦ ${item.subtitle || item.title || (item.keywords && item.keywords[0]) || item.serial}`;

      const tipLabelMap = {
        bread: "🍀 今日幸運物：",
        "sweet-soup": "✨ 曖昧加溫提醒：",
        weather: "🌿 今日心靈小語：",
        "adult-level": "✨ 大人小提醒："
      };

      const roastEasterEgg = [];
      for (let i = 0; i < state.sessionQuestions.length; i++) {
        const sq = state.sessionQuestions[i];
        const ans = state.answers[i];
        if (ans && ans.feedback) {
          roastEasterEgg.push({
            question: sq ? sq.question : "",
            answer: ans.text || "",
            feedback: ans.feedback
          });
        }
      }

      const isSsrAdult = qKey === "adult-level" && item.levelNum === 9;
      return {
        theme,
        metaLeft: qKey === "adult-level" ? "BOBA MIND · 社會化認證局" : config.issueLabel,
        serialText: state.lastCertCode && qKey === "adult-level" ? `${item.levelTag} · ${state.lastCertCode}` : item.serial,
        isSsr: isSsrAdult,
        ssrBadgeText: isSsrAdult ? "★ 傳奇滿級大人認證" : "",
        artHtmlOrUrl: getSvg(item.id),
        fallbackEmoji: fallbackEmojiMap[qKey] || "🧋",
        kickerText: config.kickerText,
        title: item.name,
        quote: item.quote || item.resonanceQuote || "",
        awardPill,
        keywords: item.keywords || [],
        roastEasterEgg: roastEasterEgg.slice(0, 4),
        stamp: stampMap[qKey] || stampMap.bread,
        levelMeter:
          qKey === "adult-level" && typeof item.levelNum === "number"
            ? {
                leftLabel: "Lv.0",
                rightLabel: "Lv.9 滿級",
                pct: Math.max(10, Math.round(((item.levelNum + 1) / 10) * 100)),
                caption: `認證進度：${item.levelTag} / Lv.9（${item.rankName}）`
              }
            : null,
        metrics,
        analysisText: item.description,
        tips: [
          { label: config.boxALabel, text: shortCardText(item[config.boxAKey]), tone: "a" },
          { label: config.boxBLabel, text: shortCardText(item[config.boxBKey]), tone: "b" }
        ],
        luckyStrip: item[config.tipKey] ? { label: tipLabelMap[qKey] || "✨ 小提醒：", text: item[config.tipKey] } : null,
        collection: {
          title: "🏆 本款人格收集圖鑑",
          unlockedCount: unlockedList.length,
          totalCount: results.length
        },
        footerDomain: config.canonicalUrl.replace(/^https?:\/\//, ""),
        footerNote: "截圖或下載 4:5 圖卡分享",
        downloadLabel: qKey === "adult-level" ? "📥 下載 4:5 認證圖卡（存進相簿）" : "📥 下載 4:5 結果小卡（存進相簿）",
        retakeLabel: "🔄 再測一次",
        backHref: "/tests",
        backLabel: "← 回心理測評區",
        altRouteHref: "/games",
        altRouteLabel: "🎮 去玩解壓小遊戲",
        onRetake: () => {
          if (shareCtrl) shareCtrl.resetCache();
          startQuiz();
        },
        shareUrl: getPlayQuizUrl(),
        qrTitleText: qKey === "adult-level" ? "長按或掃描 QR Code 立即認證" : "長按或掃描 QR Code 立即來測",
        subText: config.footerDomainLabel,
        collectionLabel: `圖鑑 ${unlockedList.length}/${results.length}`
      };
    }

    function renderResult(item, scores) {
      if (els.unifiedResultMount && window.BobaResultView) {
        const resCfg = buildQuizResultConfig(item, scores);
        const rendered = window.BobaResultView.render(els.unifiedResultMount, resCfg);
        if (rendered && shareCtrl && typeof shareCtrl.wireEls === "function") {
          shareCtrl.wireEls(rendered.els);
        }
        return;
      }
      const theme = getThemeForResult(item);
      if (els.resultCardWrap) {
        els.resultCardWrap.style.setProperty("--res-card-bg", theme.cardBg);
        els.resultCardWrap.style.setProperty("--res-card-border", theme.cardBorder);
        els.resultCardWrap.style.setProperty("--res-divider", theme.cardBorder);
        els.resultCardWrap.style.setProperty("--res-pill-bg", theme.pillBg);
        els.resultCardWrap.style.setProperty("--res-art-bg", theme.artBg);
        els.resultCardWrap.style.setProperty("--res-quote-ink", theme.quoteInk);
        els.resultCardWrap.style.setProperty("--res-box-bg", theme.boxBg);
        els.resultCardWrap.style.setProperty("--res-essay-bg", theme.artBg);
        els.resultCardWrap.style.setProperty("--res-track-bg", theme.trackBg);
        els.resultCardWrap.style.setProperty("--res-kw-1", theme.kwBgs[0]);
        els.resultCardWrap.style.setProperty("--res-kw-2", theme.kwBgs[1]);
        els.resultCardWrap.style.setProperty("--res-kw-3", theme.kwBgs[2]);
        els.resultCardWrap.style.setProperty("--res-pair-a", theme.pairABg);
        els.resultCardWrap.style.setProperty("--res-pair-b", theme.pairBBg);
      }

      els.resultSerial.textContent = item.serial;
      if (els.resultCertCode) {
        els.resultCertCode.textContent = state.lastCertCode || item.certCode || item.serial;
      }
      if (els.resultStampLv) {
        els.resultStampLv.textContent = item.levelTag || item.serial;
      }
      if (els.certLevelFill && typeof item.levelNum === "number") {
        const pct = Math.max(10, Math.round(((item.levelNum + 1) / 10) * 100));
        els.certLevelFill.style.width = `${pct}%`;
      }
      if (els.certLevelCaption && typeof item.levelNum === "number") {
        els.certLevelCaption.textContent = `認證進度：${item.levelTag} / Lv.9（${item.rankName}）`;
      }
      els.resultArtFrame.innerHTML = getSvg(item.id);
      els.resultName.textContent = item.name;
      els.resultQuote.textContent = item.quote || item.resonanceQuote || "";

      els.resultKeywords.innerHTML = "";
      item.keywords.forEach((kw) => {
        const span = document.createElement("span");
        span.className = "kw-chip";
        span.textContent = `#${kw}`;
        els.resultKeywords.appendChild(span);
      });

      if (els.resultHighlights && config.getHighlights) {
        const badges = config.getHighlights(item, scores, calcPct);
        els.resultHighlights.innerHTML = "";
        if (badges && badges.length) {
          badges.forEach((b) => {
            const pill = document.createElement("div");
            pill.className = "highlight-pill";
            pill.innerHTML = `<span class="hl-label">${b.label}</span><strong class="hl-val">${b.value}</strong>`;
            els.resultHighlights.appendChild(pill);
          });
          els.resultHighlights.hidden = false;
        } else {
          els.resultHighlights.hidden = true;
        }
      }

      els.resultStatsBox.innerHTML = "";
      statMeta.forEach((meta) => {
        const pct = calcPct(scores[meta.key] || 0, meta);
        const row = document.createElement("div");
        row.className = "r-stat-row";

        const label = document.createElement("span");
        label.textContent = meta.label;

        const track = document.createElement("div");
        track.className = "r-stat-track";

        const fill = document.createElement("div");
        fill.className = "r-stat-fill";
        fill.style.width = `${pct}%`;
        fill.style.backgroundColor = meta.color;

        const num = document.createElement("span");
        num.className = "r-stat-num";
        num.textContent = `${pct}%`;

        track.appendChild(fill);
        row.appendChild(label);
        row.appendChild(track);
        row.appendChild(num);
        els.resultStatsBox.appendChild(row);
      });

      els.resultEssayText.textContent = item.description;
      els.resultBoxA.textContent = item[config.boxAKey];
      els.resultBoxB.textContent = item[config.boxBKey];
      els.resultTipText.textContent = item[config.tipKey];
    }

    function renderNextQuizzes() {
      if (!els.nextQuizzesGrid) return;
      els.nextQuizzesGrid.innerHTML = "";
      const others = ALL_QUIZZES_META.filter((q) => q.quizKey !== config.quizKey);
      others.forEach((q) => {
        const card = document.createElement("a");
        card.className = "next-quiz-mini";
        card.href = q.route;

        const thumb = document.createElement("div");
        thumb.className = "next-quiz-thumb";
        thumb.innerHTML = q.thumbSvg;

        const meta = document.createElement("div");
        meta.className = "next-quiz-meta";
        meta.innerHTML = `
          <span class="next-quiz-issue">${q.issue}</span>
          <strong class="next-quiz-title">${q.title}</strong>
          <span class="next-quiz-hook">${q.hook}</span>
        `;

        const cta = document.createElement("span");
        cta.className = "next-quiz-go";
        cta.textContent = "開始測驗 →";

        card.appendChild(thumb);
        card.appendChild(meta);
        card.appendChild(cta);
        els.nextQuizzesGrid.appendChild(card);
      });
    }

    function getBasePageUrl() {
      const href = window.location.href || "";
      if (href.startsWith("http")) {
        return window.location.origin + window.location.pathname;
      }
      return config.canonicalUrl;
    }

    function getPlayQuizUrl() {
      return getBasePageUrl();
    }

    function buildSocialText(item) {
      return config.buildSocialText(item, getPlayQuizUrl(), state.lastScores, calcPct);
    }

    async function generate4x5CardBlob(item, scores) {
      if (window.BobaShareCard) {
        return window.BobaShareCard.generateBlob(buildQuizResultConfig(item, scores));
      }
      return null;
    }

    const shareCtrl = ShareKit
      ? ShareKit.createShareController({
          els,
          getPayload: () => {
            const item = state.lastResult;
            if (!item) return null;
            const playUrl = getPlayQuizUrl();
            const socialText = buildSocialText(item);
            const copyText =
              typeof config.buildFullCopyText === "function"
                ? config.buildFullCopyText(item, playUrl, state.lastScores, calcPct)
                : `${config.buildLinkCopyText(item)} 你呢？來測測看 👉 ${playUrl}`;
            return {
              filename: `${config.filePrefix}-${item.id}.png`,
              title: `${item.name}｜Boba Mind`,
              playUrl,
              socialText,
              copyLinkText: copyText
            };
          },
          generateBlob: () => generate4x5CardBlob(state.lastResult, state.lastScores)
        })
      : null;

    function renderCatalog() {
      if (!els.catalogGrid || !window.BobaPassport) return;
      window.BobaPassport.renderCollectibleCatalog(els.catalogGrid, results, {
        collectionKey: config.quizKey,
        getSvg: (item) => getSvg(item.id),
        getSerial: (item) => item.serial,
        getName: (item) => item.name,
        getSubtitle: (item) => item.subtitle || item.quote || item.resonanceQuote || "",
        getDescription: (item) => item.description,
        lockedSub: () => "這份神秘人格尚未收錄進你的圖鑑",
        lockedDesc: () => "完成測驗並嘗試不同回答，即可點亮這張專屬圖鑑！"
      });
    }

    function init() {
      if (els.introIllustration) els.introIllustration.innerHTML = getSvg("hero");
      if (els.bakingIconFrame) els.bakingIconFrame.innerHTML = getSvg("loading");
      syncSoundBtn();
      checkSharedResultParam();
      renderCatalog();
      window.addEventListener("bobamind:passport-reset", renderCatalog);

      if (els.soundToggleBtn) {
        els.soundToggleBtn.addEventListener("click", () => {
          if (AudioFX) AudioFX.toggleMute();
          syncSoundBtn();
        });
      }
      els.startQuizBtn.addEventListener("click", () => {
        if (shareCtrl) shareCtrl.resetCache();
        startQuiz();
      });
      if (els.retakeBtn) {
        els.retakeBtn.addEventListener("click", () => {
          if (shareCtrl) shareCtrl.resetCache();
          startQuiz();
        });
      }
      els.prevQuestionBtn.addEventListener("click", () => {
        if (state.currentIndex === 0) return;
        clearTimers();
        state.isTransitioning = false;
        playQuizFx("back");
        state.currentIndex -= 1;
        renderQuestion();
      });
      if (els.skipTransitionBtn) {
        els.skipTransitionBtn.addEventListener("click", () => {
          clearTimers();
          playQuizFx("ding");
          revealResult();
        });
      }
    }

    init();
  }

  window.BobaQuizEngine = { initBobaQuiz };
})();
