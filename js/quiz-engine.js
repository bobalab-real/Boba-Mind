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
