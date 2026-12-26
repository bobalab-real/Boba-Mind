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
    "dawn-frost": "misty-sky-oat"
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
      prevQuestionBtn: document.getElementById("prevQuestionBtn"),

      bakingIconFrame: document.getElementById("bakingOvenFrame"),
      bakingHeading: document.getElementById("bakingHeading"),
      bakingSub: document.getElementById("bakingSub"),
      bakingMeterFill: document.getElementById("bakingMeterFill"),

      resultCardWrap: document.querySelector("#viewResult .result-card-wrap"),
      resultSerial: document.getElementById("resultSerial"),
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
      nativeShareBtn: document.getElementById("nativeShareBtn"),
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
      for (let i = 0; i < state.answers.length; i++) {
        const opt = state.answers[i];
        if (!opt || !opt.scores) continue;
        dimensions.forEach((d) => {
          totals[d] += opt.scores[d] || 0;
        });
      }
      return totals;
    }

    function findClosestResult(scores) {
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

    function startQuiz() {
      clearTimers();
      if (AudioFX) AudioFX.playStart();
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

    function pickOption(opt, idx, btnEl) {
      if (state.isTransitioning) return;
      state.isTransitioning = true;
      if (AudioFX) AudioFX.playSelect(idx);
      state.answers[state.currentIndex] = opt;

      els.optionsStack.querySelectorAll(".option-card").forEach((b) => b.classList.remove("is-picked"));
      btnEl.classList.add("is-picked");

      setTimeout(() => {
        if (state.currentIndex < state.sessionQuestions.length - 1) {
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
      }, 170);
    }

    function startTransition() {
      clearTimers();
      switchView("baking");
      const steps = config.loadingSteps;

      els.bakingHeading.textContent = steps[0].title;
      els.bakingSub.textContent = steps[0].sub;
      els.bakingMeterFill.style.width = "22%";
      if (AudioFX) AudioFX.playTick();

      const t1 = setTimeout(() => {
        els.bakingHeading.textContent = steps[1].title;
        els.bakingSub.textContent = steps[1].sub;
        els.bakingMeterFill.style.width = "64%";
        if (AudioFX) AudioFX.playTick();
      }, 650);

      const t2 = setTimeout(() => {
        els.bakingHeading.textContent = steps[2].title;
        els.bakingSub.textContent = steps[2].sub;
        els.bakingMeterFill.style.width = "96%";
        if (AudioFX) AudioFX.playTick();
      }, 1300);

      const t3 = setTimeout(() => {
        if (AudioFX) AudioFX.playOvenDing();
        revealResult();
      }, 1900);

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
      state.cachedCardBlob = null;
      state.cachedCardDataUrl = null;

      // 自動紀錄進 Boba Mind 測評護照
      if (window.BobaPassport && config.quizKey) {
        window.BobaPassport.saveEntry(config.quizKey, {
          id: item.id,
          name: item.name,
          quote: item.quote || item.resonanceQuote || "",
          serial: item.serial,
          svg: getSvg(item.id)
        });
      }

      renderResult(item, scores);
      renderNextQuizzes();
      switchView("result");
      if (AudioFX) AudioFX.playResultFanfare();

      generate4x5CardBlob(item, scores)
        .then(async (blob) => {
          if (!blob || !state.lastResult || state.lastResult.id !== item.id) return;
          state.cachedCardBlob = blob;
          const dataUrl = await blobToDataUrl(blob);
          if (state.lastResult && state.lastResult.id === item.id) {
            state.cachedCardDataUrl = dataUrl;
          }
        })
        .catch(() => {});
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

    function drawRoundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    function wrapLines(ctx, text, maxWidth) {
      const noStartPunct = /^[），。！？、：；」』),.!?]/;
      const lines = [];
      let current = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const test = current + ch;
        if (ctx.measureText(test).width > maxWidth && current.length > 0 && !noStartPunct.test(ch)) {
          lines.push(current);
          current = ch;
        } else {
          current = test;
        }
      }
      if (current) lines.push(current);
      return lines;
    }

    function loadSvgAsImage(svgMarkup) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgMarkup);
      });
    }

    function shortCardText(text) {
      return String(text || "").split("（")[0].trim();
    }

    async function generate4x5CardBlob(item, scores) {
      const W = 1080;
      const H = 1350;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      const theme = getThemeForResult(item);
      const COCOA = "#433229";
      const LATTE = "#7D675B";
      const FONT = '"Zen Maru Gothic", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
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
        const svgImg = await loadSvgAsImage(getSvg(item.id));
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

      // Bottom Scannable QR Code Strip (left: domain & scan prompt, right: crisp ISO QR Code)
      const fy = py + 114;
      const fh = 96;
      const qrBoxSize = 96;
      const qrBoxX = cx + cw - 56 - qrBoxSize;
      const shareUrl = getPlayQuizUrl();
      const qrMatrix = window.BobaQR ? window.BobaQR.makeMatrix(shareUrl) : null;

      ctx.textAlign = "left";
      ctx.fillStyle = COCOA;
      ctx.font = `700 20px ${FONT}`;
      ctx.fillText("長按或掃描 QR Code 立即來測", cx + 60, fy + 33);

      ctx.fillStyle = "#8C7669";
      ctx.font = `500 17px ${FONT}`;
      ctx.fillText(config.footerDomainLabel, cx + 60, fy + 64);

      if (qrMatrix) {
        drawRoundRect(ctx, qrBoxX, fy + (fh - qrBoxSize) / 2, qrBoxSize, qrBoxSize, 12);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = theme.cardBorder;
        ctx.stroke();

        const n = qrMatrix.length;
        const innerPad = 8;
        const drawArea = qrBoxSize - innerPad * 2;
        const mod = drawArea / n;
        ctx.fillStyle = COCOA;
        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n; c++) {
            if (qrMatrix[r][c]) {
              const rx = qrBoxX + innerPad + c * mod;
              const ry = fy + (fh - qrBoxSize) / 2 + innerPad + r * mod;
              ctx.fillRect(rx, ry, mod + 0.25, mod + 0.25);
            }
          }
        }
      }

      return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), "image/png");
      });
    }

    function downloadBlob(blob, filename) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    function blobToDataUrl(blob) {
      return new Promise((resolve) => {
        if (!blob) return resolve(null);
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : null);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      });
    }

    function getDeviceEnv() {
      const ua = navigator.userAgent || "";
      const isIOS =
        /iPhone|iPad|iPod/i.test(ua) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const isAndroid = /Android/i.test(ua);
      const isInApp = /Instagram|Barcelona|Threads|Line|FBAN|FBAV|MicroMessenger|BytedanceWebview|musical_ly|TikTok/i.test(ua);
      return { isIOS, isAndroid, isMobile: isIOS || isAndroid, isInApp };
    }

    function canSharePngFiles() {
      if (!navigator.share || typeof File === "undefined" || !navigator.canShare) return false;
      try {
        return navigator.canShare({ files: [new File([""], "card.png", { type: "image/png" })] });
      } catch (e) {
        return false;
      }
    }

    async function tryShareCardFile(blob, filename, title, text) {
      if (!blob || !canSharePngFiles()) return "unsupported";
      try {
        const file = new File([blob], filename, { type: "image/png" });
        const payload = text ? { title, text, files: [file] } : { title, files: [file] };
        await navigator.share(payload);
        return "shared";
      } catch (err) {
        if (err && err.name === "AbortError") return "aborted";
        return "unsupported";
      }
    }

    function wireModalClose(modal, closeBtnId, closeFn) {
      const closeBtn = document.getElementById(closeBtnId);
      if (closeBtn) closeBtn.addEventListener("click", closeFn);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeFn();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) closeFn();
      });
    }

    function closeSavePhotoModal() {
      const modal = document.getElementById("savePhotoModal");
      if (modal) modal.hidden = true;
    }

    function ensureSavePhotoModal() {
      if (document.getElementById("savePhotoModal")) return;
      const modal = document.createElement("div");
      modal.id = "savePhotoModal";
      modal.className = "passport-modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "長按儲存結果圖片到手機相簿");
      modal.hidden = true;

      modal.innerHTML = `
        <div class="ig-modal-sheet">
          <button id="closeSavePhotoBtn" class="passport-modal-close" type="button" aria-label="關閉視窗">✕</button>
          <span class="eyebrow-pill is-rose">SAVE TO PHOTOS</span>
          <h3 class="ig-modal-title">長按圖片直接存進手機相簿</h3>
          <p class="ig-modal-sub">手機網頁無法靜默寫入系統相簿，但這招在 <strong>iPhone / Android / IG / LINE</strong> 內都能直接存入相簿！</p>
          <div class="save-photo-tip">👆 長按下方圖卡 → 選「儲存到照片 / 儲存圖片」</div>
          <div class="save-photo-wrap">
            <img id="savePhotoImg" class="save-photo-img" alt="專屬 4:5 測評結果圖卡" />
          </div>
          <button id="savePhotoNativeBtn" class="btn-editorial btn-rose ig-direct-btn" type="button" hidden>
            <span>📤 呼叫手機「儲存影像 / 分享」</span>
          </button>
          <button id="savePhotoDownloadBtn" class="btn-editorial btn-soft" style="width:100%;" type="button">
            <span>⬇️ 下載 PNG 檔案</span>
          </button>
        </div>
      `;
      document.body.appendChild(modal);
      wireModalClose(modal, "closeSavePhotoBtn", closeSavePhotoModal);

      document.getElementById("savePhotoNativeBtn").addEventListener("click", async () => {
        if (!state.cachedCardBlob || !state.lastResult) return;
        const item = state.lastResult;
        const res = await tryShareCardFile(state.cachedCardBlob, `${config.filePrefix}-${item.id}.png`, `${item.name}｜Boba Mind`);
        if (res === "shared") {
          showToast("點選選單內的「儲存影像」就會直接進相簿囉 📸");
        } else if (res === "unsupported") {
          showToast("目前瀏覽器不支援系統分享，請直接長按上方圖片儲存即可！");
        }
      });

      document.getElementById("savePhotoDownloadBtn").addEventListener("click", () => {
        if (!state.cachedCardBlob || !state.lastResult) return;
        downloadBlob(state.cachedCardBlob, `${config.filePrefix}-${state.lastResult.id}.png`);
        showToast("已觸發 PNG 檔案下載！");
      });
    }

    async function openSavePhotoModal(blob, dataUrl) {
      ensureSavePhotoModal();
      const imgEl = document.getElementById("savePhotoImg");
      const finalUrl = dataUrl || (await blobToDataUrl(blob));
      if (finalUrl && imgEl) {
        state.cachedCardDataUrl = finalUrl;
        imgEl.src = finalUrl;
      } else if (blob && imgEl) {
        if (state.cachedCardUrl) URL.revokeObjectURL(state.cachedCardUrl);
        state.cachedCardUrl = URL.createObjectURL(blob);
        imgEl.src = state.cachedCardUrl;
      }
      const nativeBtn = document.getElementById("savePhotoNativeBtn");
      const env = getDeviceEnv();
      if (nativeBtn) {
        nativeBtn.hidden = !(env.isMobile && canSharePngFiles());
      }
      const modal = document.getElementById("savePhotoModal");
      if (modal) modal.hidden = false;
    }

    function closeIgShareModal() {
      const modal = document.getElementById("igShareModal");
      if (modal) modal.hidden = true;
    }

    function ensureIgShareModal() {
      if (document.getElementById("igShareModal")) return;
      const modal = document.createElement("div");
      modal.id = "igShareModal";
      modal.className = "passport-modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "分享結果至 Instagram");
      modal.hidden = true;

      modal.innerHTML = `
        <div class="ig-modal-sheet">
          <button id="closeIgModalBtn" class="passport-modal-close" type="button" aria-label="關閉視窗">✕</button>
          <span class="eyebrow-pill is-rose">INSTAGRAM SHARE</span>
          <h3 class="ig-modal-title">分享到 IG 限動 / 貼文</h3>
          <p class="ig-modal-sub">圖卡右下角已附上專屬 <strong>QR Code</strong>！若要加上可點擊連結，請點下方複製「<strong>純網址</strong>」，進 IG 限動點貼紙 ➕ → 選「<strong>連結</strong>」貼上即可（連結貼紙只能貼純網址喔）。</p>
          <div class="ig-preview-wrap">
            <img id="igPreviewImg" alt="4:5 分享結果圖卡預覽" />
          </div>
          <div id="igPureUrlBox" class="ig-url-chip" title="測驗結果純網址"></div>
          <button id="igModalCopyUrlBtn" class="btn-editorial btn-matcha ig-url-copy-btn" type="button">
            <span>🔗 複製純網址（貼 IG 連結貼紙用）</span>
          </button>
          <a id="igDirectLink" class="btn-editorial btn-rose ig-direct-btn" href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
            <span>前往 Instagram 發布限動 / 貼文 →</span>
          </a>
          <div class="ig-modal-actions">
            <button id="igModalDownloadBtn" class="btn-editorial btn-soft" type="button">儲存 4:5 圖卡</button>
            <button id="igModalCopyBtn" class="btn-editorial btn-soft" type="button">複製完整文案</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      wireModalClose(modal, "closeIgModalBtn", closeIgShareModal);
      document.getElementById("igModalCopyUrlBtn").addEventListener("click", () => {
        if (!state.lastResult) return;
        const pureUrl = getPlayQuizUrl();
        if (AudioFX) AudioFX.playCopy();
        if (window.BobaSite) {
          window.BobaSite.copyTextSyncFirst(pureUrl).then((ok) => {
            if (ok) {
              const btn = document.getElementById("igModalCopyUrlBtn");
              if (btn) {
                const span = btn.querySelector("span");
                if (span) {
                  span.textContent = "已複製純網址 ✓（可貼 IG 連結貼紙）";
                  setTimeout(() => {
                    span.textContent = "🔗 複製純網址（貼 IG 連結貼紙用）";
                  }, 2000);
                }
              }
              showToast("已複製純網址！進 IG 點『連結貼紙』貼上即可 🔗");
            } else {
              showToast("複製失敗，請長按上方網址手動複製");
            }
          });
        }
      });
      document.getElementById("igModalDownloadBtn").addEventListener("click", () => {
        if (state.cachedCardBlob && state.lastResult) {
          saveCardSmart(state.cachedCardBlob, true);
        }
      });
      document.getElementById("igModalCopyBtn").addEventListener("click", () => {
        if (!state.lastResult) return;
        const txt = buildSocialText(state.lastResult);
        if (window.BobaSite) {
          window.BobaSite.copyTextSyncFirst(txt).then((ok) => {
            showToast(ok ? "已複製 IG 文案與標籤！前往貼上即可 ✨" : "複製失敗，請手動長按複製");
          });
        }
      });
    }

    function openIgShareModal(blob) {
      ensureIgShareModal();
      const urlChip = document.getElementById("igPureUrlBox");
      if (urlChip) {
        urlChip.textContent = getPlayQuizUrl();
      }
      const imgEl = document.getElementById("igPreviewImg");
      if (blob && imgEl) {
        if (state.cachedCardDataUrl) {
          imgEl.src = state.cachedCardDataUrl;
        } else {
          if (state.cachedCardUrl) {
            URL.revokeObjectURL(state.cachedCardUrl);
          }
          state.cachedCardUrl = URL.createObjectURL(blob);
          imgEl.src = state.cachedCardUrl;
          blobToDataUrl(blob).then((u) => {
            if (u) {
              state.cachedCardDataUrl = u;
              imgEl.src = u;
            }
          });
        }
      }
      const modal = document.getElementById("igShareModal");
      if (modal) modal.hidden = false;
    }

    async function saveCardSmart(cachedBlob, hasGesture) {
      const item = state.lastResult;
      if (!item || !cachedBlob) return;
      const filename = `${config.filePrefix}-${item.id}.png`;
      const title = `${item.name}｜Boba Mind`;
      const env = getDeviceEnv();

      if (env.isInApp) {
        closeIgShareModal();
        await openSavePhotoModal(cachedBlob, state.cachedCardDataUrl);
        showToast("在 App 內請直接長按上方圖片 → 儲存到照片 📸");
        return;
      }

      if (env.isIOS) {
        if (hasGesture && canSharePngFiles()) {
          const res = await tryShareCardFile(cachedBlob, filename, title);
          if (res === "shared") {
            showToast("點選選單內的「儲存影像」就會直接進 iPhone 相簿囉 📸");
            return;
          }
          if (res === "aborted") return;
        }
        closeIgShareModal();
        await openSavePhotoModal(cachedBlob, state.cachedCardDataUrl);
        showToast("長按上方圖卡 1 秒，即可直接存進 iPhone 相簿 📸");
        return;
      }

      downloadBlob(cachedBlob, filename);
      showToast(
        env.isAndroid
          ? "已存好 4:5 結果圖卡！請到手機「相簿／下載」查看 📸"
          : "已下載高畫質 4:5 結果圖！快發 IG 限動或貼文吧 📸"
      );
    }

    async function downloadResultCard() {
      if (!state.lastResult) return;
      const item = state.lastResult;
      if (AudioFX) AudioFX.playCopy();

      if (state.cachedCardBlob) {
        await saveCardSmart(state.cachedCardBlob, true);
        return;
      }

      if (els.downloadCardBtn) {
        els.downloadCardBtn.disabled = true;
      }
      try {
        const blob = await generate4x5CardBlob(item, state.lastScores);
        if (blob) {
          state.cachedCardBlob = blob;
          state.cachedCardDataUrl = await blobToDataUrl(blob);
          await saveCardSmart(blob, false);
        } else {
          showToast("圖卡產出失敗，請直接手機截圖上方結果卡！");
        }
      } catch (e) {
        showToast("圖卡產出失敗，請直接手機截圖上方結果卡！");
      } finally {
        if (els.downloadCardBtn) {
          els.downloadCardBtn.disabled = false;
        }
      }
    }

    async function shareNative() {
      if (!state.lastResult) return;
      const item = state.lastResult;
      const text = buildSocialText(item);
      if (AudioFX) AudioFX.playCopy();

      const copied = window.BobaSite ? window.BobaSite.copyTextSyncNow(text) : false;
      const cached = state.cachedCardBlob;

      if (cached) {
        const res = await tryShareCardFile(cached, `${config.filePrefix}-${item.id}.png`, `${item.name}｜Boba Mind`, text);
        if (res === "shared" || res === "aborted") return;
      }
      if (navigator.share) {
        try {
          await navigator.share({ title: `${item.name}｜Boba Mind`, text, url: getPlayQuizUrl() });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      const blob = cached || (await generate4x5CardBlob(item, state.lastScores).catch(() => null));
      if (blob) {
        state.cachedCardBlob = blob;
        if (!state.cachedCardDataUrl) state.cachedCardDataUrl = await blobToDataUrl(blob);
        downloadBlob(blob, `${config.filePrefix}-${item.id}.png`);
        openIgShareModal(blob);
        showToast("已存好 4:5 圖卡並複製文案！");
      } else if (copied) {
        showToast("已複製！可以直接貼到 LINE 或 Threads 囉");
      }
    }

    async function shareIg() {
      if (!state.lastResult) return;
      const item = state.lastResult;
      const text = buildSocialText(item);
      if (AudioFX) AudioFX.playCopy();

      // 先同步複製文案，保留行動裝置 navigator.share 的使用者手勢權限
      if (window.BobaSite) window.BobaSite.copyTextSyncNow(text);

      const env = getDeviceEnv();
      const cached = state.cachedCardBlob;

      if (env.isMobile && !env.isInApp && cached) {
        const res = await tryShareCardFile(cached, `${config.filePrefix}-${item.id}.png`, `${item.name}｜Boba Mind`, text);
        if (res === "shared" || res === "aborted") return;
      }

      const blob = cached || (await generate4x5CardBlob(item, state.lastScores).catch(() => null));
      if (blob) {
        state.cachedCardBlob = blob;
        if (!state.cachedCardDataUrl) state.cachedCardDataUrl = await blobToDataUrl(blob);
        if (!env.isIOS && !env.isInApp) {
          downloadBlob(blob, `${config.filePrefix}-${item.id}.png`);
        }
        openIgShareModal(blob);
        showToast(
          env.isIOS || env.isInApp
            ? "已複製文案！可長按圖卡存相簿，並複製純網址加進 IG 連結貼紙 ✨"
            : "已下載 4:5 圖卡並複製文案，點按鈕即可前往 IG！"
        );
      } else {
        openIgShareModal(null);
        showToast("已複製文案！截圖上方卡片即可前往 IG 分享");
      }
    }

    function shareThreads() {
      if (!state.lastResult) return;
      const text = buildSocialText(state.lastResult);
      if (AudioFX) AudioFX.playCopy();
      if (window.BobaSite) window.BobaSite.copyTextSyncNow(text);
      window.open(`https://www.threads.net/intent/post?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      showToast("已複製！可以直接貼到 LINE 或 Threads 囉");
    }

    function shareFb() {
      if (!state.lastResult) return;
      const text = buildSocialText(state.lastResult);
      if (AudioFX) AudioFX.playCopy();
      if (window.BobaSite) window.BobaSite.copyTextSyncNow(text);
      const shareUrl = getPlayQuizUrl();
      const host = window.location.hostname || "";
      if (shareUrl.startsWith("http") && host !== "localhost" && host !== "127.0.0.1") {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      } else {
        window.open("https://www.facebook.com/", "_blank", "noopener,noreferrer");
      }
      showToast("已複製分享文案，在 Facebook 貼上即可分享！");
    }

    function copyQuizLink() {
      const item = state.lastResult;
      const quizUrl = getPlayQuizUrl();
      const shareText = item
        ? `${config.buildLinkCopyText(item)} 你呢？來測測看 👉 ${quizUrl}`
        : quizUrl;

      if (AudioFX) AudioFX.playCopy();
      if (window.BobaSite) {
        window.BobaSite.copyTextSyncFirst(shareText).then((ok) => {
          showToast(ok ? "已複製！可以直接貼到 LINE 或 Threads 囉" : "複製失敗，請複製網址列分享");
        });
      }
    }

    function renderCatalog() {
      if (!els.catalogGrid) return;
      els.catalogGrid.innerHTML = "";
      results.forEach((item) => {
        const card = document.createElement("article");
        card.className = "catalog-item";

        const top = document.createElement("div");
        top.className = "catalog-item-top";

        const thumb = document.createElement("div");
        thumb.className = "catalog-thumb";
        thumb.innerHTML = getSvg(item.id);

        const meta = document.createElement("div");
        const ser = document.createElement("div");
        ser.className = "catalog-serial";
        ser.textContent = item.serial;

        const name = document.createElement("h3");
        name.className = "catalog-name";
        name.textContent = item.name;

        const sub = document.createElement("p");
        sub.className = "catalog-title";
        sub.textContent = item.subtitle || item.quote || item.resonanceQuote || "";

        meta.appendChild(ser);
        meta.appendChild(name);
        meta.appendChild(sub);
        top.appendChild(thumb);
        top.appendChild(meta);

        const desc = document.createElement("p");
        desc.className = "catalog-desc";
        desc.textContent = item.description;

        card.appendChild(top);
        card.appendChild(desc);
        els.catalogGrid.appendChild(card);
      });
    }

    function init() {
      if (els.introIllustration) els.introIllustration.innerHTML = getSvg("hero");
      if (els.bakingIconFrame) els.bakingIconFrame.innerHTML = getSvg("loading");
      syncSoundBtn();
      checkSharedResultParam();
      renderCatalog();

      if (els.soundToggleBtn) {
        els.soundToggleBtn.addEventListener("click", () => {
          if (AudioFX) AudioFX.toggleMute();
          syncSoundBtn();
        });
      }
      els.startQuizBtn.addEventListener("click", startQuiz);
      els.retakeBtn.addEventListener("click", startQuiz);
      els.prevQuestionBtn.addEventListener("click", () => {
        if (state.isTransitioning || state.currentIndex === 0) return;
        if (AudioFX) AudioFX.playBack();
        state.currentIndex -= 1;
        renderQuestion();
      });
      if (els.downloadCardBtn) els.downloadCardBtn.addEventListener("click", downloadResultCard);
      els.nativeShareBtn.addEventListener("click", shareNative);
      els.shareIgBtn.addEventListener("click", shareIg);
      els.shareThreadsBtn.addEventListener("click", shareThreads);
      els.shareFbBtn.addEventListener("click", shareFb);
      els.copyLinkBtn.addEventListener("click", copyQuizLink);
    }

    init();
  }

  window.BobaQuizEngine = { initBobaQuiz };
})();
