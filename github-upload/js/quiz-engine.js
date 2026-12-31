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
      thumbSvg: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="80" cy="134" rx="50" ry="8" fill="#E7D8C3"/><path d="M36 106 C32 64 56 44 80 44 C104 44 128 64 124 106 C122 122 108 126 80 126 C52 126 38 122 36 106 Z" fill="#F4CE7C" stroke="#433229" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 54 L68 92 M78 46 L94 92 M102 52 L114 88" stroke="#C7914A" stroke-width="2" stroke-linecap="round"/><circle cx="66" cy="100" r="2.6" fill="#433229"/><circle cx="94" cy="100" r="2.6" fill="#433229"/><path d="M76 106 Q80 110 84 106" stroke="#433229" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      quizKey: "sweet-soup",
      issue: "ISSUE 02",
      title: "你的曖昧像哪一種甜湯？",
      hook: "12 題測出你的曖昧甜度與拉扯指數",
      route: "/sweet-soup-test",
      thumbSvg: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="80" cy="136" rx="48" ry="8" fill="#E8D9C5"/><path d="M32 76 H128 C126 112 108 128 80 128 C52 128 34 112 32 76 Z" fill="#FFFDF9" stroke="#433229" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 80 C56 85 104 75 122 80 C120 108 104 122 80 122 C56 122 40 108 38 80 Z" fill="#F2D7D5"/><circle cx="56" cy="76" r="9" fill="#E4C185" stroke="#433229" stroke-width="2"/><circle cx="74" cy="74" r="9" fill="#D4B8D4" stroke="#433229" stroke-width="2"/><rect x="86" y="65" width="16" height="16" rx="4" transform="rotate(8 86 65)" fill="#6C5B53" stroke="#433229" stroke-width="2"/><circle cx="66" cy="99" r="2.3" fill="#433229"/><circle cx="94" cy="99" r="2.3" fill="#433229"/><path d="M76 105 Q80 109 84 105" stroke="#433229" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      quizKey: "weather",
      issue: "ISSUE 03",
      title: "你的靈魂是什麼天氣？",
      hook: "12 題讀懂你的微氣候與今日飲品處方",
      route: "/weather-soul-test",
      thumbSvg: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="80" cy="134" rx="50" ry="8" fill="#D4E0C8"/><circle cx="104" cy="58" r="24" fill="#F2CB77" stroke="#433229" stroke-width="2.4"/><path d="M40 112 C28 112 22 102 24 91 C26 80 35 74 46 76 C52 60 68 54 84 58 C98 62 108 72 110 84 C122 85 128 96 125 106 C122 112 114 114 106 114 H40 Z" fill="#FFFDF9" stroke="#433229" stroke-width="2.5" stroke-linejoin="round"/><circle cx="64" cy="92" r="2.5" fill="#433229"/><circle cx="88" cy="92" r="2.5" fill="#433229"/><path d="M72 98 Q76 102 80 98" stroke="#433229" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      quizKey: "adult-level",
      issue: "ISSUE 04",
      title: "大人等級認證測驗",
      hook: "10 題測出你的偽裝指數・領 Lv.0～Lv.9 證書",
      route: "/adult-level-test",
      thumbSvg: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="80" cy="134" rx="50" ry="8" fill="#E8D8C8"/><rect x="30" y="36" width="100" height="84" rx="14" fill="#FFFDF9" stroke="#433229" stroke-width="2.4"/><rect x="37" y="43" width="86" height="70" rx="9" fill="#FAF4EC" stroke="#D5C5B5" stroke-width="1.4" stroke-dasharray="4 3"/><rect x="46" y="55" width="30" height="34" rx="7" fill="#F6DFDD" stroke="#433229" stroke-width="1.9"/><circle cx="61" cy="68" r="6" fill="#FFFDF9" stroke="#433229" stroke-width="1.7"/><path d="M84 60 H112 M84 71 H108" stroke="#433229" stroke-width="2.1" stroke-linecap="round"/><circle cx="103" cy="94" r="14" fill="#F7E3E4" stroke="#B75D62" stroke-width="2" stroke-dasharray="3 2"/><path d="M97 94 L102 99 L110 90" stroke="#B75D62" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      quizKey: "review-2026",
      issue: "2026 跨年限定",
      title: "2026 年度人生檢討報告",
      hook: "30 題隨機抽 8 題・領 2026 存活認證書",
      route: "/2026-review",
      thumbSvg: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="80" cy="136" rx="50" ry="8" fill="#E9D8C8"/><rect x="34" y="34" width="92" height="90" rx="14" fill="#FFFDF9" stroke="#433229" stroke-width="2.4"/><rect x="34" y="34" width="92" height="22" rx="10" fill="#F2D7D5" stroke="#433229" stroke-width="2.3"/><path d="M52 74 H88 M52 86 H82" stroke="#433229" stroke-width="2.3" stroke-linecap="round"/><circle cx="103" cy="80" r="14" fill="#F9EAE0" stroke="#B85C60" stroke-width="2" stroke-dasharray="3 2"/><path d="M97 80 L101 84 L110 75" stroke="#B85C60" stroke-width="2.2" stroke-linecap="round"/></svg>`
    }
  ];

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
      els.prevQuestionBtn.hidden = state.currentIndex === 0;
      if (els.optionFeedbackBox) {
        els.optionFeedbackBox.hidden = true;
        els.optionFeedbackBox.innerHTML = "";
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

      if (config.immediateFeedback && prev && prev.feedback) {
        renderFeedbackBox(prev, () => advanceAfterPick());
      }
    }

    function renderFeedbackBox(opt, onNext) {
      if (!els.optionFeedbackBox) return;
      els.optionFeedbackBox.innerHTML = "";

      const head = document.createElement("div");
      head.className = "feedback-pill-head";
      const tag = document.createElement("span");
      tag.className = "feedback-badge";
      tag.textContent = "💬 系統吐槽判定";
      const hint = document.createElement("span");
      hint.className = "feedback-hint";
      hint.textContent = "可隨時點別的選項比較，讀完按下方繼續";
      head.appendChild(tag);
      head.appendChild(hint);

      const msg = document.createElement("p");
      msg.className = "feedback-msg";
      msg.textContent = opt.feedback;

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "btn-editorial btn-rose feedback-next-btn";
      nextBtn.textContent = state.currentIndex < state.sessionQuestions.length - 1 ? "繼續下一題 →" : "領取我的大人證書 →";
      nextBtn.addEventListener("click", onNext);

      els.optionFeedbackBox.appendChild(head);
      els.optionFeedbackBox.appendChild(msg);
      els.optionFeedbackBox.appendChild(nextBtn);
      els.optionFeedbackBox.hidden = false;
    }

    function advanceAfterPick() {
      if (state.isTransitioning) return;
      if (state.advanceTimer) {
        clearTimeout(state.advanceTimer);
        state.advanceTimer = null;
      }
      if (state.currentIndex < state.sessionQuestions.length - 1) {
        state.isTransitioning = true;
        els.questionSheet.classList.add("is-switching");
        setTimeout(() => {
          state.currentIndex += 1;
          renderQuestion();
          els.questionSheet.classList.remove("is-switching");
          state.isTransitioning = false;
        }, 130);
      } else {
        state.isTransitioning = false;
        startTransition();
      }
    }

    function pickOption(opt, idx, btnEl) {
      if (state.isTransitioning) return;
      playQuizFx("select", idx);
      state.answers[state.currentIndex] = opt;

      els.optionsStack.querySelectorAll(".option-card").forEach((b) => b.classList.remove("is-picked"));
      btnEl.classList.add("is-picked");

      if (config.immediateFeedback && els.optionFeedbackBox && opt.feedback) {
        let progressed = false;
        const goNow = () => {
          if (progressed) return;
          progressed = true;
          advanceAfterPick();
        };

        renderFeedbackBox(opt, goNow);

        if (config.feedbackDelayMs > 0) {
          state.isTransitioning = true;
          state.advanceTimer = setTimeout(() => {
            state.isTransitioning = false;
            goNow();
          }, config.feedbackDelayMs);
        }
        return;
      }

      state.isTransitioning = true;
      state.advanceTimer = setTimeout(() => {
        state.isTransitioning = false;
        advanceAfterPick();
      }, 170);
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
      renderCatalog();
      renderNextQuizzes();
      switchView("result");
      playQuizFx("reveal");
      if (shareCtrl) shareCtrl.precache();
    }

    function renderResult(item, scores) {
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

    function shortCardText(text) {
      if (config.resultVariant === "certificate") {
        return String(text || "").trim();
      }
      return String(text || "").split("（")[0].trim();
    }

    async function generateCertificate4x5CardBlob(item, scores) {
      const drawRoundRect = ShareKit.drawRoundRect;
      const wrapLines = ShareKit.wrapLines;
      const W = 1080;
      const H = 1350;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      const theme = getThemeForResult(item);
      const COCOA = ShareKit.COCOA;
      const LATTE = ShareKit.LATTE;
      const FONT = ShareKit.FONT;
      const quoteStr = item.quote || item.resonanceQuote || "";

      ctx.fillStyle = theme.canvasBg;
      ctx.fillRect(0, 0, W, H);

      const cx = 56;
      const cy = 48;
      const cw = W - 112;
      const ch = H - 96;

      drawRoundRect(ctx, cx, cy, cw, ch, 34);
      ctx.fillStyle = theme.cardBg;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      // Inner certificate dashed border
      ctx.save();
      ctx.setLineDash([8, 6]);
      drawRoundRect(ctx, cx + 16, cy + 16, cw - 32, ch - 32, 24);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();
      ctx.restore();

      // Header: Brand/Bureau + Cert Code left, Lv.X/Lv.9 pill right
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#9D887C";
      ctx.font = `700 20px ${FONT}`;
      ctx.fillText("BOBA MIND · 社會化程度認證證書", cx + 48, cy + 50);

      ctx.fillStyle = LATTE;
      ctx.font = `700 18px ${FONT}`;
      const certLabel = `認證編號：${state.lastCertCode || item.certCode || item.serial}`;
      ctx.fillText(certLabel, cx + 48, cy + 80);

      drawRoundRect(ctx, cx + cw - 204, cy + 38, 156, 46, 23);
      ctx.fillStyle = theme.pillBg;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = COCOA;
      ctx.font = `900 22px ${FONT}`;
      ctx.fillText(item.serial, cx + cw - 126, cy + 62);

      ctx.beginPath();
      ctx.moveTo(cx + 48, cy + 106);
      ctx.lineTo(cx + cw - 48, cy + 106);
      ctx.strokeStyle = theme.cardBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Lv.0 ~ Lv.9 level meter bar
      const lvPct = Math.max(0.1, ((item.levelNum || 0) + 1) / 10);
      const barY = cy + 132;
      ctx.textAlign = "left";
      ctx.fillStyle = LATTE;
      ctx.font = `700 18px ${FONT}`;
      ctx.fillText("Lv.0", cx + 52, barY + 9);

      const trackX = cx + 114;
      const trackW = cw - 266;
      drawRoundRect(ctx, trackX, barY, trackW, 18, 9);
      ctx.fillStyle = theme.trackBg;
      ctx.fill();

      const fillW = Math.max(30, Math.round(trackW * lvPct));
      drawRoundRect(ctx, trackX, barY, fillW, 18, 9);
      ctx.fillStyle = "#D88C8E";
      ctx.fill();

      ctx.textAlign = "right";
      ctx.fillStyle = COCOA;
      ctx.font = `700 18px ${FONT}`;
      ctx.fillText("Lv.9 滿級", cx + cw - 52, barY + 9);

      // Center illustration badge + tilted official stamp
      const artSize = 256;
      const ax = (W - artSize) / 2;
      const ay = cy + 178;
      drawRoundRect(ctx, ax, ay, artSize, artSize, 34);
      ctx.fillStyle = theme.artBg;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      try {
        const svgImg = await ShareKit.loadSvgAsImage(getSvg(item.id));
        ctx.drawImage(svgImg, ax + 18, ay + 18, 220, 220);
      } catch (e) {}

      // Tilted official rubber stamp in top-right of art frame
      ctx.save();
      ctx.translate(ax + artSize + 18, ay + 36);
      ctx.rotate(-0.22);
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 250, 248, 0.92)";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#B85C60";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 47, 0, Math.PI * 2);
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#B85C60";
      ctx.font = `700 14px ${FONT}`;
      ctx.fillText("CERTIFIED", 0, -22);
      ctx.font = `900 22px ${FONT}`;
      ctx.fillText("已認證", 0, 1);
      ctx.font = `700 15px ${FONT}`;
      ctx.fillText(item.levelTag || "Lv.0", 0, 24);
      ctx.restore();

      // Kicker & Big Title
      ctx.textAlign = "center";
      ctx.fillStyle = "#9D887C";
      ctx.font = `500 21px ${FONT}`;
      ctx.fillText(config.kickerText, W / 2, ay + 290);

      ctx.fillStyle = COCOA;
      ctx.font = `900 50px ${FONT}`;
      if (ctx.measureText(item.name).width > cw - 108) {
        ctx.font = `900 42px ${FONT}`;
      }
      ctx.fillText(item.name, W / 2, ay + 344);

      // Highlighted Quote Box
      const qx = cx + 52;
      const qy = ay + 390;
      const qw = cw - 104;
      const qh = 114;
      drawRoundRect(ctx, qx, qy, qw, qh, 22);
      ctx.fillStyle = theme.boxBg;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      ctx.fillStyle = theme.quoteInk;
      ctx.font = `700 26px ${FONT}`;
      const qLines = wrapLines(ctx, quoteStr, qw - 80).slice(0, 2);
      const qLineH = 38;
      const qStartY = qy + qh / 2 - ((qLines.length - 1) * qLineH) / 2;
      qLines.forEach((l, i) => {
        ctx.fillText(l, W / 2, qStartY + i * qLineH);
      });

      // 3 Keyword Chips
      const kwBg = theme.kwBgs;
      ctx.font = `700 21px ${FONT}`;
      const widths = item.keywords.map((k) => ctx.measureText(`#${k}`).width + 44);
      const totalW = widths.reduce((a, b) => a + b, 0) + 32;
      let kwX = (W - totalW) / 2;
      const kwY = qy + qh + 20;
      item.keywords.forEach((kw, i) => {
        const w = widths[i];
        drawRoundRect(ctx, kwX, kwY, w, 44, 22);
        ctx.fillStyle = kwBg[i % kwBg.length];
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = theme.cardBorder;
        ctx.stroke();
        ctx.fillStyle = COCOA;
        ctx.fillText(`#${kw}`, kwX + w / 2, kwY + 22);
        kwX += w + 16;
      });

      // 4 Adulting Bars
      const sy = kwY + 66;
      const sh = 172;
      drawRoundRect(ctx, cx + 52, sy, cw - 104, sh, 22);
      ctx.fillStyle = theme.boxBg;
      ctx.fill();
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      ctx.textAlign = "left";
      statMeta.forEach((meta, i) => {
        const pct = calcPct((scores && scores[meta.key]) || 0, meta);
        const ry = sy + 32 + i * 36;
        ctx.fillStyle = LATTE;
        ctx.font = `700 20px ${FONT}`;
        ctx.fillText(meta.label, cx + 80, ry);

        const bx = cx + 200;
        const bwBar = cw - 360;
        drawRoundRect(ctx, bx, ry - 8, bwBar, 16, 8);
        ctx.fillStyle = theme.trackBg;
        ctx.fill();

        const fw = Math.max(18, Math.round((bwBar * pct) / 100));
        drawRoundRect(ctx, bx, ry - 8, fw, 16, 8);
        ctx.fillStyle = meta.color;
        ctx.fill();

        ctx.textAlign = "right";
        ctx.fillStyle = COCOA;
        ctx.font = `700 20px ${FONT}`;
        ctx.fillText(`${pct}%`, cx + cw - 80, ry);
        ctx.textAlign = "left";
      });

      // Strength & Weakness Tags Grid
      const py = sy + sh + 18;
      const bw = (cw - 122) / 2;
      drawRoundRect(ctx, cx + 52, py, bw, 114, 18);
      ctx.fillStyle = theme.pairABg;
      ctx.fill();

      drawRoundRect(ctx, cx + 70 + bw, py, bw, 114, 18);
      ctx.fillStyle = theme.pairBBg;
      ctx.fill();

      ctx.fillStyle = "#6B574B";
      ctx.font = `700 18px ${FONT}`;
      ctx.fillText(config.boxALabel, cx + 76, py + 28);
      ctx.fillText(config.boxBLabel, cx + 94 + bw, py + 28);

      const valA = shortCardText(item[config.boxAKey]);
      const valB = shortCardText(item[config.boxBKey]);
      ctx.fillStyle = COCOA;
      [
        { text: valA, x: cx + 76 },
        { text: valB, x: cx + 94 + bw }
      ].forEach(({ text, x }) => {
        ctx.font = `700 21px ${FONT}`;
        let lines = wrapLines(ctx, text, bw - 48);
        if (lines.length > 1) {
          ctx.font = `700 18px ${FONT}`;
          lines = wrapLines(ctx, text, bw - 48).slice(0, 2);
        }
        const yBase = lines.length === 1 ? py + 68 : py + 58;
        lines.forEach((l, idx) => {
          ctx.fillText(l, x, yBase + idx * 25);
        });
      });

      // Scannable Bottom QR Code Strip
      ShareKit.drawQrStrip(ctx, {
        cardX: cx,
        cardWidth: cw,
        y: py + 128,
        height: 96,
        shareUrl: getPlayQuizUrl(),
        titleText: "長按或掃描 QR Code 立即認證",
        subText: config.footerDomainLabel,
        borderColor: theme.cardBorder
      });

      return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), "image/png");
      });
    }

    async function generateBakeryZine4x5CardBlob(item, scores) {
      if (document.fonts && document.fonts.ready) {
        await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 380))]);
      }
      const drawRoundRect = ShareKit.drawRoundRect;
      const wrapLines = ShareKit.wrapLines;
      const W = 1080;
      const H = 1350;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      const theme = getThemeForResult(item);
      const COCOA = ShareKit.COCOA;
      const LATTE = ShareKit.LATTE;
      const FONT = ShareKit.FONT;
      const STORY_FONT = ShareKit.STORY_FONT || FONT;
      const DISPLAY_FONT = ShareKit.DISPLAY_FONT || FONT;
      const quoteStr = item.quote || item.resonanceQuote || "";

      // 1. Pastel Gingham Stationery Outer Margin
      ctx.fillStyle = theme.canvasBg;
      ctx.fillRect(0, 0, W, H);

      const gStep = 54;
      ctx.fillStyle = "rgba(255, 253, 249, 0.48)";
      for (let gx = 0; gx < W; gx += gStep * 2) {
        ctx.fillRect(gx, 0, gStep, H);
      }
      for (let gy = 0; gy < H; gy += gStep * 2) {
        ctx.fillRect(0, gy, W, gStep);
      }

      // Subtle hand-drawn sparkles & crumb dots in outer gingham margin
      const drawPlusSparkle = (px, py, size, color) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(px - size, py);
        ctx.lineTo(px + size, py);
        ctx.moveTo(px, py - size);
        ctx.lineTo(px, py + size);
        ctx.stroke();
        ctx.restore();
      };
      drawPlusSparkle(30, 120, 8, "rgba(125, 103, 91, 0.45)");
      drawPlusSparkle(W - 30, 210, 7, "rgba(216, 140, 142, 0.55)");
      drawPlusSparkle(28, 860, 7, "rgba(143, 167, 118, 0.65)");
      drawPlusSparkle(W - 28, 1080, 8, "rgba(125, 103, 91, 0.45)");
      [
        [34, 430], [W - 32, 540], [32, 1210], [W - 34, 1245]
      ].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(dx, dy, 4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(185, 152, 126, 0.5)";
        ctx.fill();
      });

      // 2. Main Storybook Sheet with Soft Shadow & Stitched Inner Frame
      const cx = 54;
      const cy = 52;
      const cw = W - 108;
      const ch = H - 104;

      ctx.save();
      ctx.shadowColor = "rgba(67, 50, 41, 0.1)";
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      drawRoundRect(ctx, cx, cy, cw, ch, 40);
      ctx.fillStyle = theme.cardBg;
      ctx.fill();
      ctx.restore();

      drawRoundRect(ctx, cx, cy, cw, ch, 40);
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      // Inner dashed quilting border
      ctx.save();
      drawRoundRect(ctx, cx + 14, cy + 14, cw - 28, ch - 28, 30);
      ctx.setLineDash([7, 7]);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();
      ctx.restore();

      // Sage Green Ribbon Bow Pinning Top Center (reference motif!)
      ctx.save();
      ctx.translate(W / 2, cy);
      drawRoundRect(ctx, -78, -16, 156, 30, 8);
      ctx.fillStyle = "#E1EBDA";
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = "#8FA776";
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.bezierCurveTo(-24, -30, -40, -10, -24, 2);
      ctx.bezierCurveTo(-12, 8, -4, 0, 0, -4);
      ctx.bezierCurveTo(4, 0, 12, 8, 24, 2);
      ctx.bezierCurveTo(40, -10, 24, -30, 0, -10);
      ctx.fillStyle = "#8CB369";
      ctx.fill();
      ctx.strokeStyle = COCOA;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -5, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#6E9450";
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // 3. Header Strip
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#8F776A";
      ctx.font = `700 22px ${STORY_FONT}`;
      ctx.fillText("BOBA MIND · 麵包靈魂圖鑑", cx + 48, cy + 56);

      drawRoundRect(ctx, cx + cw - 164, cy + 34, 116, 44, 22);
      ctx.fillStyle = theme.pillBg;
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = COCOA;
      ctx.font = `700 22px ${STORY_FONT}`;
      ctx.fillText(item.serial, cx + cw - 106, cy + 57);

      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      ctx.moveTo(cx + 48, cy + 96);
      ctx.lineTo(cx + cw - 48, cy + 96);
      ctx.strokeStyle = theme.cardBorder;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      // 4. Center Cutout Sticker Art Mat (#FFF8EC seamless match) + Hand-drawn Loop Arrow
      const artSize = 304;
      const ax = (W - artSize) / 2;
      const ay = cy + 114;

      // Pastel backdrop halo cushion
      drawRoundRect(ctx, ax - 14, ay - 10, artSize + 28, artSize + 24, 46);
      ctx.fillStyle = theme.artBg;
      ctx.fill();

      drawRoundRect(ctx, ax, ay, artSize, artSize, 36);
      ctx.fillStyle = "#FFF8EC";
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      ctx.save();
      drawRoundRect(ctx, ax + 8, ay + 8, artSize - 16, artSize - 16, 28);
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(185, 152, 126, 0.52)";
      ctx.stroke();
      ctx.restore();

      try {
        const artImg = await ShareKit.loadSvgAsImage(getSvg(item.id));
        ctx.save();
        drawRoundRect(ctx, ax + 12, ay + 12, artSize - 24, artSize - 24, 26);
        ctx.clip();
        ctx.drawImage(artImg, ax + 12, ay + 12, artSize - 24, artSize - 24);
        ctx.restore();
      } catch (e) {}

      // Decorative angled washi tape top-left of art sticker
      ctx.save();
      ctx.translate(ax + 34, ay + 8);
      ctx.rotate(-0.42);
      drawRoundRect(ctx, -38, -11, 76, 22, 4);
      ctx.fillStyle = "rgba(218, 193, 162, 0.62)";
      ctx.fill();
      ctx.strokeStyle = "rgba(125, 103, 91, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Hand-drawn doodle curved loop arrow + handwriting label (reference 3 nod)
      ctx.save();
      ctx.strokeStyle = COCOA;
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(ax + artSize + 68, ay + 78);
      ctx.bezierCurveTo(ax + artSize + 44, ay + 58, ax + artSize + 24, ay + 92, ax + artSize + 42, ay + 102);
      ctx.bezierCurveTo(ax + artSize + 58, ay + 110, ax + artSize + 22, ay + 118, ax + artSize + 10, ay + 114);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ax + artSize + 22, ay + 104);
      ctx.lineTo(ax + artSize + 8, ay + 114);
      ctx.lineTo(ax + artSize + 20, ay + 125);
      ctx.stroke();
      ctx.textAlign = "left";
      ctx.fillStyle = LATTE;
      ctx.font = `700 20px ${STORY_FONT}`;
      ctx.fillText("freshly", ax + artSize + 32, ay + 24);
      ctx.fillText("baked!", ax + artSize + 40, ay + 47);
      ctx.restore();

      // Left-side sparkle accents beside sticker
      drawPlusSparkle(ax - 54, ay + 90, 9, theme.quoteInk);
      ctx.beginPath();
      ctx.arc(ax - 38, ay + 230, 5, 0, Math.PI * 2);
      ctx.fillStyle = theme.pillBg;
      ctx.fill();
      ctx.strokeStyle = theme.cardBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 5. Kicker & Storybook Bread Name
      ctx.textAlign = "center";
      ctx.fillStyle = "#9D887C";
      ctx.font = `700 21px ${STORY_FONT}`;
      ctx.fillText("— 你今天出爐的身分是 —", W / 2, ay + artSize + 32);

      ctx.fillStyle = COCOA;
      ctx.font = `900 50px ${DISPLAY_FONT}`;
      if (ctx.measureText(item.name).width > cw - 110) {
        ctx.font = `900 42px ${DISPLAY_FONT}`;
      }
      ctx.fillText(item.name, W / 2, ay + artSize + 84);

      // 6. Kraft / Recipe Sleeve Quote Plaque
      const qx = cx + 52;
      const qy = ay + artSize + 122;
      const qw = cw - 104;
      const qh = 122;
      drawRoundRect(ctx, qx, qy, qw, qh, 24);
      ctx.fillStyle = theme.boxBg;
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      ctx.save();
      drawRoundRect(ctx, qx + 7, qy + 7, qw - 14, qh - 14, 18);
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(185, 152, 126, 0.36)";
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = theme.quoteInk;
      ctx.font = `700 25px ${STORY_FONT}`;
      const qLines = wrapLines(ctx, quoteStr, qw - 88).slice(0, 3);
      const qLineH = 36;
      const qStartY = qy + qh / 2 - ((qLines.length - 1) * qLineH) / 2;
      qLines.forEach((l, i) => {
        ctx.fillText(l, W / 2, qStartY + i * qLineH);
      });

      // 7. 3 Pastel Sticker Chips
      const kwBg = theme.kwBgs;
      ctx.font = `700 21px ${STORY_FONT}`;
      const widths = item.keywords.map((k) => ctx.measureText(`#${k}`).width + 44);
      const totalW = widths.reduce((a, b) => a + b, 0) + 28;
      let kwX = (W - totalW) / 2;
      const kwY = qy + qh + 18;
      item.keywords.forEach((kw, i) => {
        const w = widths[i];
        drawRoundRect(ctx, kwX, kwY, w, 44, 22);
        ctx.fillStyle = kwBg[i % kwBg.length];
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = theme.cardBorder;
        ctx.stroke();
        ctx.fillStyle = COCOA;
        ctx.fillText(`#${kw}`, kwX + w / 2, kwY + 22);
        kwX += w + 14;
      });

      // 8. 5-Dimension Baking Gauge
      const sy = kwY + 62;
      const sh = 192;
      drawRoundRect(ctx, cx + 52, sy, cw - 104, sh, 22);
      ctx.fillStyle = theme.boxBg;
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      ctx.textAlign = "left";
      statMeta.forEach((meta, i) => {
        const pct = calcPct((scores && scores[meta.key]) || 0, meta);
        const ry = sy + 30 + i * 33;
        ctx.fillStyle = LATTE;
        ctx.font = `700 20px ${STORY_FONT}`;
        ctx.fillText(meta.label, cx + 80, ry);

        const bx = cx + 196;
        const bwBar = cw - 352;
        drawRoundRect(ctx, bx, ry - 8, bwBar, 15, 7.5);
        ctx.fillStyle = theme.trackBg;
        ctx.fill();

        const fw = Math.max(16, Math.round((bwBar * pct) / 100));
        drawRoundRect(ctx, bx, ry - 8, fw, 15, 7.5);
        ctx.fillStyle = meta.color;
        ctx.fill();

        ctx.textAlign = "right";
        ctx.fillStyle = COCOA;
        ctx.font = `700 20px ${FONT}`;
        ctx.fillText(`${pct}%`, cx + cw - 80, ry);
        ctx.textAlign = "left";
      });

      // 9. Companion Recipe Slips
      const py = sy + sh + 16;
      const bw = (cw - 122) / 2;
      drawRoundRect(ctx, cx + 52, py, bw, 94, 18);
      ctx.fillStyle = theme.pairABg;
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(143, 167, 118, 0.45)";
      ctx.stroke();

      drawRoundRect(ctx, cx + 70 + bw, py, bw, 94, 18);
      ctx.fillStyle = theme.pairBBg;
      ctx.fill();
      ctx.strokeStyle = "rgba(216, 140, 142, 0.45)";
      ctx.stroke();

      ctx.fillStyle = "#6B574B";
      ctx.font = `700 18px ${STORY_FONT}`;
      ctx.fillText(config.boxALabel, cx + 74, py + 26);
      ctx.fillText(config.boxBLabel, cx + 92 + bw, py + 26);

      const valA = shortCardText(item[config.boxAKey]);
      const valB = shortCardText(item[config.boxBKey]);
      ctx.fillStyle = COCOA;
      [
        { text: valA, x: cx + 74 },
        { text: valB, x: cx + 92 + bw }
      ].forEach(({ text, x }) => {
        ctx.font = `700 21px ${STORY_FONT}`;
        let lines = wrapLines(ctx, text, bw - 44);
        if (lines.length > 1) {
          ctx.font = `700 18.5px ${STORY_FONT}`;
          lines = wrapLines(ctx, text, bw - 44).slice(0, 2);
        }
        const yBase = lines.length === 1 ? py + 62 : py + 54;
        lines.forEach((l, idx) => {
          ctx.fillText(l, x, yBase + idx * 23);
        });
      });

      // 10. Perforated Bakery Receipt Stub + Scannable QR Strip
      const tearY = py + 110;
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([7, 7]);
      ctx.moveTo(cx + 38, tearY);
      ctx.lineTo(cx + cw - 38, tearY);
      ctx.strokeStyle = theme.cardBorder;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      ShareKit.drawQrStrip(ctx, {
        cardX: cx,
        cardWidth: cw,
        y: tearY + 14,
        height: 92,
        shareUrl: getPlayQuizUrl(),
        titleText: "長按或掃描 QR Code 立即烤一顆",
        subText: config.footerDomainLabel,
        borderColor: theme.cardBorder
      });

      ctx.textAlign = "center";
      ctx.fillStyle = "#9D887C";
      ctx.font = `500 17px ${STORY_FONT}`;
      ctx.fillText("♡ 喜歡這張麵包身分證嗎？截圖轉發給你的拍檔與天敵 ♡", W / 2, cy + ch - 28);

      return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), "image/png");
      });
    }

    async function generateArtisanWatercolor4x5CardBlob(item, scores) {
      if (document.fonts && document.fonts.ready) {
        await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 420))]);
      }
      const drawRoundRect = ShareKit.drawRoundRect;
      const wrapLines = ShareKit.wrapLines;
      const W = 1080;
      const H = 1350;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      const theme = getThemeForResult(item);
      const COCOA = "#3B2316";
      const SEPIA = "#7D5339";
      const FONT = ShareKit.FONT;
      const SERIF = ShareKit.ARTISAN_SERIF_FONT || FONT;
      const HAND = ShareKit.ARTISAN_HAND_FONT || FONT;
      const quoteStr = item.quote || item.resonanceQuote || "";

      // 1. Vintage Butter Parchment Outer Margin harmonised subtly with per-bread mood tint
      ctx.fillStyle = "#FAF0C8";
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = theme.canvasBg;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // Delicate outer bookplate frame line & watercolor berry crumb speckles in margin
      ctx.strokeStyle = "rgba(125, 83, 57, 0.4)";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(24, 24, W - 48, H - 48);

      const drawCrossTick = (tx, ty, sz, col) => {
        ctx.save();
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(tx - sz, ty); ctx.lineTo(tx + sz, ty);
        ctx.moveTo(tx, ty - sz); ctx.lineTo(tx, ty + sz);
        ctx.stroke();
        ctx.restore();
      };
      drawCrossTick(24, 24, 7, SEPIA);
      drawCrossTick(W - 24, 24, 7, SEPIA);
      drawCrossTick(24, H - 24, 7, SEPIA);
      drawCrossTick(W - 24, H - 24, 7, SEPIA);

      [
        [36, 360, "#CE6B5F"], [W - 36, 480, "#7BA35D"],
        [38, 920, "#DFA94D"], [W - 36, 1020, "#CE6B5F"]
      ].forEach(([dx, dy, col]) => {
        ctx.beginPath();
        ctx.arc(dx, dy, 4, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.55;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // 2. Archival Double-Ruled Bookplate Card Base
      const cx = 54;
      const cy = 52;
      const cw = W - 108;
      const ch = H - 104;

      ctx.save();
      ctx.shadowColor = "rgba(59, 35, 22, 0.14)";
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 9;
      drawRoundRect(ctx, cx, cy, cw, ch, 22);
      ctx.fillStyle = "#FFFDF6";
      ctx.fill();
      ctx.restore();

      drawRoundRect(ctx, cx, cy, cw, ch, 22);
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = SEPIA;
      ctx.stroke();

      drawRoundRect(ctx, cx + 11, cy + 11, cw - 22, ch - 22, 14);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(125, 83, 57, 0.42)";
      ctx.stroke();

      // Top-Center Vintage Sage Ribbon & Satin Bow Bookmark (echoing hero.png)
      ctx.save();
      ctx.translate(W / 2, cy);
      drawRoundRect(ctx, -64, -14, 128, 24, 5);
      ctx.fillStyle = "#7BA35D";
      ctx.fill();
      ctx.strokeStyle = "#4D6E37";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(-24, -24, -38, -6, -22, 4);
      ctx.bezierCurveTo(-12, 10, -4, 3, 0, -1);
      ctx.bezierCurveTo(4, 3, 12, 10, 22, 4);
      ctx.bezierCurveTo(38, -6, 24, -24, 0, -4);
      ctx.fillStyle = "#8BB36E";
      ctx.fill();
      ctx.strokeStyle = "#3B2316";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -2, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#5B8042";
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // 3. Literary Header & Stamp Pill
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = SEPIA;
      ctx.font = `700 22px ${SERIF}`;
      ctx.fillText("BOBA MIND PATISSERIE · 烘焙誌", cx + 44, cy + 56);

      drawRoundRect(ctx, cx + cw - 154, cy + 35, 110, 42, 8);
      ctx.fillStyle = "#FAF0D1";
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = SEPIA;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = COCOA;
      ctx.font = `700 21px ${SERIF}`;
      ctx.fillText(item.serial, cx + cw - 99, cy + 57);

      ctx.beginPath();
      ctx.moveTo(cx + 44, cy + 96);
      ctx.lineTo(cx + cw - 44, cy + 96);
      ctx.strokeStyle = "rgba(125, 83, 57, 0.38)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // 4. Center Archival Butter-Parchment Frame (#FAF2D6 seamless match!) + Photo Album Corners
      const artSize = 310;
      const ax = (W - artSize) / 2;
      const ay = cy + 114;

      drawRoundRect(ctx, ax - 10, ay - 10, artSize + 20, artSize + 20, 18);
      ctx.fillStyle = theme.artBg;
      ctx.fill();

      drawRoundRect(ctx, ax, ay, artSize, artSize, 14);
      ctx.fillStyle = "#FAF2D6";
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = SEPIA;
      ctx.stroke();

      drawRoundRect(ctx, ax + 8, ay + 8, artSize - 16, artSize - 16, 10);
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = "rgba(125, 83, 57, 0.35)";
      ctx.stroke();

      try {
        const artImg = await ShareKit.loadSvgAsImage(getSvg(item.id));
        ctx.save();
        drawRoundRect(ctx, ax + 11, ay + 11, artSize - 22, artSize - 22, 10);
        ctx.clip();
        ctx.drawImage(artImg, ax + 11, ay + 11, artSize - 22, artSize - 22);
        ctx.restore();
      } catch (e) {}

      // Sage photo-album corner mounts (signature artisan vignette)
      const drawPhotoCorner = (px, py, dx, dy) => {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + dx * 28, py);
        ctx.lineTo(px, py + dy * 28);
        ctx.closePath();
        ctx.fillStyle = "#7BA35D";
        ctx.fill();
        ctx.strokeStyle = "#4D6E37";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      };
      drawPhotoCorner(ax - 2, ay - 2, 1, 1);
      drawPhotoCorner(ax + artSize + 2, ay + artSize + 2, -1, -1);

      // Hand-drawn sepia nib loop arrow & bakery journal annotation
      ctx.save();
      ctx.strokeStyle = SEPIA;
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(ax + artSize + 68, ay + 82);
      ctx.bezierCurveTo(ax + artSize + 44, ay + 62, ax + artSize + 26, ay + 94, ax + artSize + 42, ay + 104);
      ctx.bezierCurveTo(ax + artSize + 58, ay + 112, ax + artSize + 22, ay + 120, ax + artSize + 10, ay + 116);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ax + artSize + 22, ay + 106);
      ctx.lineTo(ax + artSize + 8, ay + 116);
      ctx.lineTo(ax + artSize + 20, ay + 127);
      ctx.stroke();
      ctx.textAlign = "left";
      ctx.fillStyle = SEPIA;
      ctx.font = `700 20px ${HAND}`;
      ctx.fillText("剛出爐！", ax + artSize + 28, ay + 28);
      ctx.font = `500 18px ${SERIF}`;
      ctx.fillText("freshly baked", ax + artSize + 26, ay + 52);
      ctx.restore();

      // 5. Literary Kicker & Serif Hero Bread Name
      ctx.textAlign = "center";
      ctx.fillStyle = "#8C664C";
      ctx.font = `700 21px ${HAND}`;
      ctx.fillText("— 本期烘焙鑑定結果 —", W / 2, ay + artSize + 32);

      ctx.fillStyle = COCOA;
      ctx.font = `900 48px ${SERIF}`;
      if (ctx.measureText(item.name).width > cw - 110) {
        ctx.font = `900 40px ${SERIF}`;
      }
      ctx.fillText(item.name, W / 2, ay + artSize + 84);

      // 6. Lined Parchment Quote Plaque
      const qx = cx + 50;
      const qy = ay + artSize + 120;
      const qw = cw - 100;
      const qh = 118;
      drawRoundRect(ctx, qx, qy, qw, qh, 12);
      ctx.fillStyle = "#FAF2D8";
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = SEPIA;
      ctx.stroke();

      // Subtle journal ruling lines inside quote box
      ctx.save();
      ctx.strokeStyle = "rgba(138, 93, 65, 0.14)";
      ctx.lineWidth = 1;
      for (let ry = qy + 38; ry < qy + qh - 14; ry += 36) {
        ctx.beginPath();
        ctx.moveTo(qx + 22, ry);
        ctx.lineTo(qx + qw - 22, ry);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = "#7D3B32";
      ctx.font = `700 25px ${HAND}`;
      const qLines = wrapLines(ctx, quoteStr, qw - 84).slice(0, 3);
      const qLineH = 36;
      const qStartY = qy + qh / 2 - ((qLines.length - 1) * qLineH) / 2;
      qLines.forEach((l, i) => {
        ctx.fillText(l, W / 2, qStartY + i * qLineH);
      });

      // 7. 3 Stamp Seals (#關鍵字)
      const stampColors = ["#F4E7C1", "#FCEBE7", "#EDF4E5"];
      ctx.font = `700 20px ${HAND}`;
      const widths = item.keywords.map((k) => ctx.measureText(`#${k}`).width + 42);
      const totalW = widths.reduce((a, b) => a + b, 0) + 28;
      let kwX = (W - totalW) / 2;
      const kwY = qy + qh + 18;
      item.keywords.forEach((kw, i) => {
        const w = widths[i];
        drawRoundRect(ctx, kwX, kwY, w, 42, 9);
        ctx.fillStyle = stampColors[i % stampColors.length];
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = SEPIA;
        ctx.stroke();
        ctx.fillStyle = COCOA;
        ctx.fillText(`#${kw}`, kwX + w / 2, kwY + 21);
        kwX += w + 14;
      });

      // 8. Patisserie 5-Dimension Progress Panel
      const sy = kwY + 60;
      const sh = 192;
      drawRoundRect(ctx, cx + 50, sy, cw - 100, sh, 14);
      ctx.fillStyle = "#FCF6E6";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(125, 83, 57, 0.45)";
      ctx.stroke();

      ctx.textAlign = "left";
      statMeta.forEach((meta, i) => {
        const pct = calcPct((scores && scores[meta.key]) || 0, meta);
        const ry = sy + 30 + i * 33;
        ctx.fillStyle = "#5C3A26";
        ctx.font = `700 20px ${SERIF}`;
        ctx.fillText(meta.label, cx + 78, ry);

        const bx = cx + 194;
        const bwBar = cw - 348;
        drawRoundRect(ctx, bx, ry - 7.5, bwBar, 14, 7);
        ctx.fillStyle = "#EFE2BD";
        ctx.fill();

        const fw = Math.max(16, Math.round((bwBar * pct) / 100));
        drawRoundRect(ctx, bx, ry - 7.5, fw, 14, 7);
        ctx.fillStyle = meta.color;
        ctx.fill();

        ctx.textAlign = "right";
        ctx.fillStyle = COCOA;
        ctx.font = `700 20px ${FONT}`;
        ctx.fillText(`${pct}%`, cx + cw - 78, ry);
        ctx.textAlign = "left";
      });

      // 9. Companion Cards
      const py = sy + sh + 16;
      const bw = (cw - 118) / 2;
      drawRoundRect(ctx, cx + 50, py, bw, 94, 12);
      ctx.fillStyle = "#EDF4E5";
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "#7BA35D";
      ctx.stroke();

      drawRoundRect(ctx, cx + 68 + bw, py, bw, 94, 12);
      ctx.fillStyle = "#FCEBE7";
      ctx.fill();
      ctx.strokeStyle = "#CE6B5F";
      ctx.stroke();

      ctx.fillStyle = "#5C3A26";
      ctx.font = `700 18px ${SERIF}`;
      ctx.fillText(config.boxALabel, cx + 72, py + 26);
      ctx.fillText(config.boxBLabel, cx + 90 + bw, py + 26);

      const valA = shortCardText(item[config.boxAKey]);
      const valB = shortCardText(item[config.boxBKey]);
      ctx.fillStyle = COCOA;
      [
        { text: valA, x: cx + 72 },
        { text: valB, x: cx + 90 + bw }
      ].forEach(({ text, x }) => {
        ctx.font = `700 21px ${HAND}`;
        let lines = wrapLines(ctx, text, bw - 44);
        if (lines.length > 1) {
          ctx.font = `700 18.5px ${HAND}`;
          lines = wrapLines(ctx, text, bw - 44).slice(0, 2);
        }
        const yBase = lines.length === 1 ? py + 62 : py + 54;
        lines.forEach((l, idx) => {
          ctx.fillText(l, x, yBase + idx * 23);
        });
      });

      // 10. Perforated Archival Tear Line & Scannable QR Postcard Stub
      const tearY = py + 110;
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([7, 7]);
      ctx.moveTo(cx + 38, tearY);
      ctx.lineTo(cx + cw - 38, tearY);
      ctx.strokeStyle = SEPIA;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      ShareKit.drawQrStrip(ctx, {
        cardX: cx,
        cardWidth: cw,
        y: tearY + 14,
        height: 92,
        shareUrl: getPlayQuizUrl(),
        titleText: "掃描 QR Code 立即開烤你的麵包圖鑑",
        subText: config.footerDomainLabel,
        borderColor: SEPIA
      });

      ctx.textAlign = "center";
      ctx.fillStyle = "#8C664C";
      ctx.font = `500 17px ${SERIF}`;
      ctx.fillText("✦ BOBA MIND 復古手繪烘焙誌 · 歡迎截圖傳給拍檔 ✦", W / 2, cy + ch - 28);

      return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), "image/png");
      });
    }

    async function generate4x5CardBlob(item, scores) {
      if (config.resultVariant === "certificate") {
        return generateCertificate4x5CardBlob(item, scores);
      }
      if (config.resultVariant === "bakery-zine") {
        return generateBakeryZine4x5CardBlob(item, scores);
      }
      if (config.resultVariant === "bakery-artisan") {
        return generateArtisanWatercolor4x5CardBlob(item, scores);
      }
      const drawRoundRect = ShareKit.drawRoundRect;
      const wrapLines = ShareKit.wrapLines;
      const W = 1080;
      const H = 1350;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      const theme = getThemeForResult(item);
      const COCOA = ShareKit.COCOA;
      const LATTE = ShareKit.LATTE;
      const FONT = ShareKit.FONT;
      const quoteStr = item.quote || item.resonanceQuote || "";

      ctx.fillStyle = theme.canvasBg;
      ctx.fillRect(0, 0, W, H);

      const cx = 64;
      const cy = 56;
      const cw = W - 128;
      const ch = H - 112;

      drawRoundRect(ctx, cx, cy, cw, ch, 36);
      ctx.fillStyle = theme.cardBg;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      // Brand label + Quiz Name in Header
      ctx.textAlign = "left";
      ctx.fillStyle = "#9D887C";
      ctx.font = `700 22px ${FONT}`;
      ctx.textBaseline = "middle";
      const headerTitle = config.quizTitle ? `${config.issueLabel} · ${config.quizTitle}` : config.issueLabel;
      ctx.fillText(headerTitle, cx + 48, cy + 56);

      drawRoundRect(ctx, cx + cw - 160, cy + 34, 112, 44, 22);
      ctx.fillStyle = theme.pillBg;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = COCOA;
      ctx.font = `700 22px ${FONT}`;
      ctx.fillText(item.serial, cx + cw - 104, cy + 57);

      ctx.beginPath();
      ctx.moveTo(cx + 48, cy + 98);
      ctx.lineTo(cx + cw - 48, cy + 98);
      ctx.strokeStyle = theme.cardBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Center Hero Illustration (Larger visual centerpiece)
      const artSize = 288;
      const ax = (W - artSize) / 2;
      const ay = cy + 124;
      drawRoundRect(ctx, ax, ay, artSize, artSize, 36);
      ctx.fillStyle = theme.artBg;
      ctx.fill();
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      try {
        const svgImg = await ShareKit.loadSvgAsImage(getSvg(item.id));
        ctx.drawImage(svgImg, ax + 22, ay + 22, 244, 244);
      } catch (e) {}

      // Kicker + Giant Result Name
      ctx.textAlign = "center";
      ctx.fillStyle = "#9D887C";
      ctx.font = `500 22px ${FONT}`;
      ctx.fillText(config.kickerText, W / 2, ay + 324);

      ctx.fillStyle = COCOA;
      ctx.font = `900 54px ${FONT}`;
      if (ctx.measureText(item.name).width > cw - 110) {
        ctx.font = `900 46px ${FONT}`;
      }
      ctx.fillText(item.name, W / 2, ay + 380);

      // Highlighted Resonance Quote Spotlight Box (replaces dense essay)
      const qx = cx + 56;
      const qy = ay + 430;
      const qw = cw - 112;
      const qh = 138;
      drawRoundRect(ctx, qx, qy, qw, qh, 24);
      ctx.fillStyle = theme.boxBg;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      ctx.fillStyle = theme.quoteInk;
      ctx.font = `700 26px ${FONT}`;
      const qLines = wrapLines(ctx, quoteStr, qw - 88).slice(0, 3);
      const qLineH = 38;
      const qStartY = qy + qh / 2 - ((qLines.length - 1) * qLineH) / 2;
      qLines.forEach((l, i) => {
        ctx.fillText(l, W / 2, qStartY + i * qLineH);
      });

      // 3 Hashtag Chips
      const kwBg = theme.kwBgs;
      ctx.font = `700 22px ${FONT}`;
      const widths = item.keywords.map((k) => ctx.measureText(`#${k}`).width + 46);
      const totalW = widths.reduce((a, b) => a + b, 0) + 32;
      let kwX = (W - totalW) / 2;
      const kwY = qy + qh + 24;
      item.keywords.forEach((kw, i) => {
        const w = widths[i];
        drawRoundRect(ctx, kwX, kwY, w, 46, 23);
        ctx.fillStyle = kwBg[i % kwBg.length];
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = theme.cardBorder;
        ctx.stroke();
        ctx.fillStyle = COCOA;
        ctx.fillText(`#${kw}`, kwX + w / 2, kwY + 23);
        kwX += w + 16;
      });

      // Visual 5-Dimension Energy Bars
      const sy = kwY + 72;
      drawRoundRect(ctx, cx + 56, sy, cw - 112, 210, 24);
      ctx.fillStyle = theme.boxBg;
      ctx.fill();
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      ctx.textAlign = "left";
      statMeta.forEach((meta, i) => {
        const pct = calcPct((scores && scores[meta.key]) || 0, meta);
        const ry = sy + 35 + i * 35;
        ctx.fillStyle = LATTE;
        ctx.font = `700 21px ${FONT}`;
        ctx.fillText(meta.label, cx + 84, ry);

        const bx = cx + 206;
        const bwBar = cw - 368;
        drawRoundRect(ctx, bx, ry - 8, bwBar, 16, 8);
        ctx.fillStyle = theme.trackBg;
        ctx.fill();

        const fw = Math.max(18, Math.round((bwBar * pct) / 100));
        drawRoundRect(ctx, bx, ry - 8, fw, 16, 8);
        ctx.fillStyle = meta.color;
        ctx.fill();

        ctx.textAlign = "right";
        ctx.fillStyle = COCOA;
        ctx.font = `700 21px ${FONT}`;
        ctx.fillText(`${pct}%`, cx + cw - 84, ry);
        ctx.textAlign = "left";
      });

      // Pair cards slightly more compact so QR + domain scan strip sits cleanly inside card bottom
      const py = sy + 228;
      const bw = (cw - 130) / 2;
      drawRoundRect(ctx, cx + 56, py, bw, 102, 18);
      ctx.fillStyle = theme.pairABg;
      ctx.fill();

      drawRoundRect(ctx, cx + 74 + bw, py, bw, 102, 18);
      ctx.fillStyle = theme.pairBBg;
      ctx.fill();

      ctx.fillStyle = "#6B574B";
      ctx.font = `700 18px ${FONT}`;
      ctx.fillText(config.boxALabel, cx + 80, py + 28);
      ctx.fillText(config.boxBLabel, cx + 98 + bw, py + 28);

      const valA = shortCardText(item[config.boxAKey]);
      const valB = shortCardText(item[config.boxBKey]);

      ctx.fillStyle = COCOA;
      [
        { text: valA, x: cx + 80 },
        { text: valB, x: cx + 98 + bw }
      ].forEach(({ text, x }) => {
        ctx.font = `700 22px ${FONT}`;
        let lines = wrapLines(ctx, text, bw - 48);
        if (lines.length > 1) {
          ctx.font = `700 19px ${FONT}`;
          lines = wrapLines(ctx, text, bw - 48).slice(0, 2);
        }
        const yBase = lines.length === 1 ? py + 66 : py + 58;
        lines.forEach((l, idx) => {
          ctx.fillText(l, x, yBase + idx * 24);
        });
      });

      // Bottom Scannable QR Code Strip (shared helper)
      ShareKit.drawQrStrip(ctx, {
        cardX: cx,
        cardWidth: cw,
        y: py + 114,
        height: 96,
        shareUrl: getPlayQuizUrl(),
        titleText: "長按或掃描 QR Code 立即來測",
        subText: config.footerDomainLabel,
        borderColor: theme.cardBorder
      });

      return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), "image/png");
      });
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
      els.retakeBtn.addEventListener("click", () => {
        if (shareCtrl) shareCtrl.resetCache();
        startQuiz();
      });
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
