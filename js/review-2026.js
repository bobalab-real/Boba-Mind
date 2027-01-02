/* Boba Mind - 2026 跨年限定《2026 年度人生檢討報告》互動邏輯（30 題抽 8 題、撕日曆動畫、歸檔蓋章儀式、動態ㄅ級分 4:5 圖卡） */
(function () {
  "use strict";

  const DATA = window.BobaReview2026Data;
  const ShareKit = window.BobaShareKit;
  const AudioFX = window.BreadQuizAudio;
  const UNLOCKED_STORAGE_KEY = "bobamind_2026_unlocked_v1";

  const RESULT_THEMES = {
    "oat-milk-minimal": { canvasBg: "#F4EFE8", cardBg: "#FFFEFC", cardBorder: "#DAD0C2", artBg: "#EDE6DC", boxBg: "#F7F4EF", pillBg: "#EAE2D7", quoteInk: "#756051", trackBg: "#E5DDD2", pairABg: "#ECF1E4", pairBBg: "#F6E8E8" },
    "taro-lavender": { canvasBg: "#F2ECF8", cardBg: "#FEFCFF", cardBorder: "#D6C8E5", artBg: "#EAE0F4", boxBg: "#F6F1FB", pillBg: "#E6DAF2", quoteInk: "#6C5085", trackBg: "#E4DAEE", pairABg: "#ECE6F4", pairBBg: "#F8E7EB" },
    "caramel-apricot": { canvasBg: "#F9ECE2", cardBg: "#FFFDFB", cardBorder: "#E3C5B2", artBg: "#F6E0D1", boxBg: "#FBF2EB", pillBg: "#F5DBCA", quoteInk: "#9C5638", trackBg: "#EEDFD4", pairABg: "#EDF2E4", pairBBg: "#F7E4E2" },
    "matcha-sage": { canvasBg: "#EDF3E7", cardBg: "#FCFDF9", cardBorder: "#C8D6B9", artBg: "#E3ECD9", boxBg: "#F3F7EE", pillBg: "#DFEBD4", quoteInk: "#4B6738", trackBg: "#DCE5D3", pairABg: "#E6EFE0", pairBBg: "#F6E7E7" },
    "sunset-coral": { canvasBg: "#FCEEE7", cardBg: "#FFFDFB", cardBorder: "#E6C6BA", artBg: "#F9DFD4", boxBg: "#FCF2ED", pillBg: "#F7D9CC", quoteInk: "#A65143", trackBg: "#EFDDD5", pairABg: "#EDF2E6", pairBBg: "#F9E5E3" },
    "butter-mango": { canvasBg: "#FBF3DA", cardBg: "#FFFEFA", cardBorder: "#E5D29E", artBg: "#F9EBC3", boxBg: "#FCF7E8", pillBg: "#F8E8BA", quoteInk: "#94681F", trackBg: "#EFE5C7", pairABg: "#EDF3E4", pairBBg: "#F9EAE3" },
    "strawberry-rose": { canvasBg: "#F9ECEE", cardBg: "#FFFDFC", cardBorder: "#E5C8CC", artBg: "#F8E6E8", boxBg: "#FCF2F3", pillBg: "#F7E2E5", quoteInk: "#9D4D54", trackBg: "#EFE0E2", pairABg: "#EBF2E4", pairBBg: "#F9E4E7" },
    "misty-sky-oat": { canvasBg: "#EAF2F7", cardBg: "#FCFEFF", cardBorder: "#C2D3E0", artBg: "#DCEAF4", boxBg: "#F1F6FA", pillBg: "#D7E7F3", quoteInk: "#436B88", trackBg: "#D7E3EC", pairABg: "#E6EFEF", pairBBg: "#F5E7E9" },
    "redbean-plum": { canvasBg: "#F5EAEB", cardBg: "#FFFDFC", cardBorder: "#DCC1C5", artBg: "#F0DCE0", boxBg: "#F9EFF1", pillBg: "#EED7DC", quoteInk: "#8A434B", trackBg: "#E8D7DA", pairABg: "#EBF1E4", pairBBg: "#F6E3E6" },
    "cocoa-roast": { canvasBg: "#EFE6DD", cardBg: "#FDFBF8", cardBorder: "#CDBCAD", artBg: "#E6D7C9", boxBg: "#F5EFE9", pillBg: "#E4D4C5", quoteInk: "#6A4736", trackBg: "#E2D6CA", pairABg: "#EAF0E2", pairBBg: "#F4E4E2" }
  };

  const state = {
    view: "start",
    sessionQuestions: [],
    currentIndex: 0,
    answers: [],
    tearing: false,
    timers: [],
    lastEval: null,
    lastGrades: [],
    lastCertCode: "",
    lastAdvice: null
  };

  const views = {
    start: document.getElementById("viewStart"),
    quiz: document.getElementById("viewQuiz"),
    archive: document.getElementById("viewArchive"),
    result: document.getElementById("viewResult")
  };

  const els = {
    soundToggleBtn: document.getElementById("soundToggleBtn"),
    soundLabel: document.getElementById("soundLabel"),
    introIllustration: document.getElementById("introIllustration"),
    startUnlockSummary: document.getElementById("startUnlockSummary"),
    sharedResultBanner: document.getElementById("sharedResultBanner"),
    startBtn: document.getElementById("startQuizBtn"),

    stageLabel: document.getElementById("stageLabel"),
    stageCount: document.getElementById("stageCount"),
    progressFill: document.getElementById("progressFill"),
    quizProgressBar: document.getElementById("quizProgressBar"),
    calSheet: document.getElementById("calSheet"),
    calDateTag: document.getElementById("calDateTag"),
    calCatPill: document.getElementById("calCatPill"),
    questionVisualSlot: document.getElementById("questionVisualSlot"),
    qNumPill: document.getElementById("qNumPill"),
    questionHeading: document.getElementById("questionHeading"),
    optionsStack: document.getElementById("optionsStack"),
    feedbackBox: document.getElementById("reviewFeedbackBox"),
    prevQuestionBtn: document.getElementById("prevQuestionBtn"),

    archiveStage: document.getElementById("archiveStage"),
    ceremonyStamp: document.getElementById("ceremonyStamp"),
    ssrSparkles: document.getElementById("ssrSparkles"),
    archLine1: document.getElementById("archLine1"),
    archLine2: document.getElementById("archLine2"),
    archLine3: document.getElementById("archLine3"),
    skipArchiveBtn: document.getElementById("skipArchiveBtn"),

    unifiedResultMount: document.getElementById("unifiedResultMount"),
    catalogProgressText: document.getElementById("catalogProgressText"),
    catalogGrid: document.getElementById("reviewCatalogGrid")
  };

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function clearTimers() {
    while (state.timers.length > 0) clearTimeout(state.timers.pop());
  }

  function switchView(name) {
    if (name !== "archive") clearTimers();
    state.view = name;
    Object.keys(views).forEach((k) => {
      if (views[k]) views[k].hidden = k !== name;
    });
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  function syncSoundBtn() {
    if (!AudioFX || !els.soundToggleBtn) return;
    const muted = AudioFX.isMuted();
    els.soundLabel.textContent = muted ? "🔇 靜音中" : "🔊 輕柔音效";
    els.soundToggleBtn.setAttribute("aria-pressed", String(!muted));
    els.soundToggleBtn.classList.toggle("is-muted", muted);
  }

  function loadUnlockedIds() {
    if (window.BobaPassport && typeof window.BobaPassport.getUnlockedList === "function") {
      return window.BobaPassport.getUnlockedList("review-2026");
    }
    try {
      const raw = localStorage.getItem(UNLOCKED_STORAGE_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function recordUnlockedId(id) {
    if (window.BobaPassport && typeof window.BobaPassport.recordUnlock === "function") {
      return window.BobaPassport.recordUnlock("review-2026", id);
    }
    const list = loadUnlockedIds();
    if (!list.includes(id)) {
      list.push(id);
      try {
        localStorage.setItem(UNLOCKED_STORAGE_KEY, JSON.stringify(list));
      } catch (e) {}
    }
    return list;
  }

  function checkSharedResultBanner() {
    if (!els.sharedResultBanner) return;
    try {
      const id = new URLSearchParams(window.location.search).get("result");
      if (!id) return;
      const found = DATA.results.find((r) => r.id === id);
      if (!found) return;
      els.sharedResultBanner.innerHTML = `🎊 朋友抽到的 2026 稱號是 <strong>「${found.name}」</strong>！你也來抽 8 題領存活認證書吧`;
      els.sharedResultBanner.hidden = false;
    } catch (e) {}
  }

  function startQuiz() {
    clearTimers();
    if (shareCtrl) shareCtrl.resetCache();
    if (AudioFX) AudioFX.playStart();
    state.sessionQuestions = DATA.drawBalanced8Questions();
    state.currentIndex = 0;
    state.answers = new Array(state.sessionQuestions.length).fill(null);
    state.tearing = false;
    renderQuestion(false);
    switchView("quiz");
  }

  function renderFeedback(opt) {
    if (!els.feedbackBox) return;
    els.feedbackBox.innerHTML = "";
    const head = document.createElement("div");
    head.className = "feedback-pill-head";

    const badge = document.createElement("span");
    badge.className = "feedback-badge";
    badge.textContent = "💬 年終檢討吐槽";

    const hint = document.createElement("span");
    hint.className = "feedback-hint";
    hint.textContent = "讀完按下方按鈕撕下這頁日曆";

    head.appendChild(badge);
    head.appendChild(hint);

    const msg = document.createElement("p");
    msg.className = "feedback-msg";
    msg.textContent = opt.feedback;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-editorial btn-rose feedback-next-btn";
    btn.textContent = state.currentIndex < state.sessionQuestions.length - 1 ? "撕下這頁・下一題 →" : "撕下最後一頁・年終歸檔 →";
    btn.addEventListener("click", () => tearAndAdvance(opt));

    els.feedbackBox.appendChild(head);
    els.feedbackBox.appendChild(msg);
    els.feedbackBox.appendChild(btn);
    els.feedbackBox.hidden = false;
  }

  const QUESTION_VISUAL_RULES = [
    { id: "qi-alarm", emoji: "⏰", re: /鬧鐘|早睡|起床|拖延|早起/ },
    { id: "qi-phone", emoji: "📱", re: /訊息|已讀|回訊|貼圖|手機|限動|社群|演算法/ },
    { id: "qi-boba", emoji: "🧋", re: /手搖|奶茶|飲料|下午茶|咖啡/ },
    { id: "qi-cart", emoji: "🛍️", re: /外送|網購|購物車|超商|飲食|吃|餐/ },
    { id: "qi-heart", emoji: "💌", re: /感情|曖昧|戀愛|心動|分手|純愛/ },
    { id: "qi-money", emoji: "🪙", re: /存款|花費|帳單|薪水|錢/ },
    { id: "qi-moon", emoji: "🌙", re: /熬夜|凌晨|半夜|跨年|睡前|深夜/ },
    { id: "qi-work", emoji: "💼", re: /上班|上課|摸魚|加班|開會|同事/ },
    { id: "qi-bed", emoji: "🛏️", re: /週末|假期|出門|躺|口頭禪|惡習|擺爛|蛋雕/ },
    { id: "qi-friends", emoji: "🫧", re: /社交|朋友|聚會|電量|親戚/ }
  ];

  function renderQuestionVisual(q, num) {
    if (!els.questionVisualSlot) return;
    const txt = (q && (q.question + " " + (q.category || ""))) || "";
    let rule = QUESTION_VISUAL_RULES.find((r) => r.re.test(txt));
    if (!rule) rule = QUESTION_VISUAL_RULES[num % QUESTION_VISUAL_RULES.length];

    els.questionVisualSlot.innerHTML = "";
    els.questionVisualSlot.classList.remove("is-fallback");
    const img = document.createElement("img");
    img.className = "q-visual-img";
    img.src = `/assets/quiz-icons/${rule.id}.png`;
    img.alt = "";
    img.decoding = "async";
    img.addEventListener("error", () => {
      if (img.parentNode) img.parentNode.removeChild(img);
      els.questionVisualSlot.classList.add("is-fallback");
      const span = document.createElement("span");
      span.className = "q-visual-fallback";
      span.textContent = rule.emoji || "🗓️";
      els.questionVisualSlot.appendChild(span);
    });
    els.questionVisualSlot.appendChild(img);
  }

  function renderQuestion(animateEmerge) {
    const total = state.sessionQuestions.length;
    const q = state.sessionQuestions[state.currentIndex];
    const num = state.currentIndex + 1;
    const pct = Math.round((num / total) * 100);

    els.stageLabel.textContent = num <= 3 ? "撕開上半年記憶中…" : num <= 6 ? "翻閱下半年實錄…" : "即將撕完 2026 最後幾頁！";
    els.stageCount.textContent = `${num} / ${total}`;
    els.quizProgressBar.setAttribute("aria-valuenow", String(num));
    els.progressFill.style.width = `${pct}%`;

    const months = ["JAN", "FEB", "APR", "JUN", "AUG", "OCT", "NOV", "DEC"];
    els.calDateTag.textContent = `2026 ${months[(num - 1) % months.length]} · DAY 0${num}`;
    if (animateEmerge && !prefersReducedMotion()) {
      els.calDateTag.classList.remove("is-flipped");
      void els.calDateTag.offsetWidth;
      els.calDateTag.classList.add("is-flipped");
    }
    els.calCatPill.textContent = q.category;
    els.qNumPill.textContent = `Q0${num}`;
    els.questionHeading.textContent = q.question;
    renderQuestionVisual(q, num);
    els.prevQuestionBtn.hidden = state.currentIndex === 0;
    if (els.feedbackBox) {
      els.feedbackBox.hidden = true;
      els.feedbackBox.innerHTML = "";
    }

    els.calSheet.classList.remove("is-extreme-shiver", "is-tearing-right", "is-tearing-left", "is-emerging");
    if (animateEmerge && !prefersReducedMotion()) {
      void els.calSheet.offsetWidth;
      els.calSheet.classList.add("is-emerging");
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
      btn.addEventListener("click", () => {
        if (state.tearing) return;
        if (AudioFX) AudioFX.playSelect(idx);
        state.answers[state.currentIndex] = opt;
        els.optionsStack.querySelectorAll(".option-card").forEach((b) => b.classList.remove("is-picked"));
        btn.classList.add("is-picked");
        tearAndAdvance(opt);
      });
      els.optionsStack.appendChild(btn);
    });
  }

  function tearAndAdvance(opt) {
    if (state.tearing) return;
    state.tearing = true;
    const curQ = state.sessionQuestions[state.currentIndex];
    try {
      window.dispatchEvent(new CustomEvent("bobamind:quiz-react", {
        detail: {
          quizKey: "review-2026",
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

    const isLast = state.currentIndex >= state.sessionQuestions.length - 1;
    if (prefersReducedMotion()) {
      state.tearing = false;
      if (isLast) startArchiveCeremony();
      else {
        state.currentIndex += 1;
        renderQuestion(false);
      }
      return;
    }

    const isExtreme = Boolean(opt && opt.scores && (opt.scores.sloth >= 5 || opt.scores.anxiety >= 5));
    const tearClass = state.currentIndex % 2 === 0 ? "is-tearing-right" : "is-tearing-left";

    // 清掉上一題進場的 .is-emerging，確保每一題的撕頁飛出動畫都會完整觸發
    els.calSheet.classList.remove("is-emerging", "is-extreme-shiver", "is-tearing-right", "is-tearing-left");
    void els.calSheet.offsetWidth;

    const runTear = () => {
      if (AudioFX && AudioFX.playPaperTear) AudioFX.playPaperTear();
      els.calSheet.classList.remove("is-extreme-shiver", "is-emerging");
      void els.calSheet.offsetWidth;
      els.calSheet.classList.add(tearClass);
      const t = setTimeout(() => {
        state.tearing = false;
        if (isLast) {
          startArchiveCeremony();
        } else {
          state.currentIndex += 1;
          renderQuestion(true);
        }
      }, 360);
      state.timers.push(t);
    };

    if (isExtreme) {
      els.calSheet.classList.add("is-extreme-shiver");
      const sTimer = setTimeout(runTear, 120);
      state.timers.push(sTimer);
    } else {
      runTear();
    }
  }

  function spawnSsrSparkles() {
    if (!els.ssrSparkles || prefersReducedMotion()) return;
    els.ssrSparkles.innerHTML = "";
    const spots = [
      [18, 22], [82, 20], [28, 72], [75, 76], [50, 14], [14, 52], [86, 54], [62, 28], [36, 30]
    ];
    spots.forEach(([x, y], i) => {
      const star = document.createElement("span");
      star.className = "ssr-star";
      star.style.left = `${x}%`;
      star.style.top = `${y}%`;
      star.style.animationDelay = `${(i % 4) * 55}ms`;
      els.ssrSparkles.appendChild(star);
    });
  }

  function startArchiveCeremony() {
    clearTimers();
    const evalRes = DATA.evaluateResult(state.answers);
    state.lastEval = evalRes;
    state.lastGrades = DATA.computeBopomofoGrades(evalRes.dims, evalRes.item);
    state.lastAdvice = DATA.getAdviceFor2027(evalRes.item);
    state.lastCertCode = `BM-2026-${Math.floor(100 + Math.random() * 899)}`;

    switchView("archive");

    // Reset visuals
    [els.archLine1, els.archLine2, els.archLine3].forEach((el) => el && el.classList.remove("is-active"));
    if (els.ceremonyStamp) {
      els.ceremonyStamp.classList.remove("is-slammed", "is-ssr-glow");
    }
    if (els.archiveStage) els.archiveStage.classList.remove("is-microshake");
    if (els.ssrSparkles) els.ssrSparkles.innerHTML = "";

    const reduced = prefersReducedMotion();
    if (els.archLine1) els.archLine1.classList.add("is-active");
    if (AudioFX) AudioFX.playTick();

    const t1 = setTimeout(() => {
      if (els.archLine2) els.archLine2.classList.add("is-active");
      if (AudioFX) AudioFX.playTick();
    }, reduced ? 120 : 480);

    const t2 = setTimeout(() => {
      if (els.archLine3) els.archLine3.classList.add("is-active");
      if (AudioFX) AudioFX.playTick();
    }, reduced ? 240 : 920);

    const t3 = setTimeout(() => {
      if (els.ceremonyStamp) {
        els.ceremonyStamp.classList.add("is-slammed");
        if (evalRes.item.isSsr) els.ceremonyStamp.classList.add("is-ssr-glow");
      }
      if (!reduced && els.archiveStage) els.archiveStage.classList.add("is-microshake");
      if (AudioFX && AudioFX.playStampThud) AudioFX.playStampThud();
      if (evalRes.item.isSsr) {
        spawnSsrSparkles();
        if (AudioFX && AudioFX.playSsrSparkle) {
          setTimeout(() => AudioFX.playSsrSparkle(), 160);
        }
      }
    }, reduced ? 320 : 1280);

    const t4 = setTimeout(() => {
      revealResult();
    }, reduced ? 520 : 1850);

    state.timers.push(t1, t2, t3, t4);
  }

  function revealResult() {
    clearTimers();
    if (!state.lastEval) {
      const ev = DATA.evaluateResult(state.answers);
      state.lastEval = ev;
      state.lastGrades = DATA.computeBopomofoGrades(ev.dims, ev.item);
      state.lastAdvice = DATA.getAdviceFor2027(ev.item);
      state.lastCertCode = `BM-2026-${Math.floor(100 + Math.random() * 899)}`;
    }
    const { item } = state.lastEval;
    const unlockedList = recordUnlockedId(item.id);

    // 寫入 Boba Mind 我的護照（2026 跨年限定印章）
    if (window.BobaPassport) {
      window.BobaPassport.saveEntry("review-2026", {
        id: item.id,
        name: item.name,
        badge: item.isSsr ? "SSR 隱藏款" : "2026 跨年限定",
        quote: item.summary,
        serial: state.lastCertCode,
        svg: DATA.svgs[item.id] || DATA.svgs.hero
      });
    }

    renderResultCard(item, unlockedList);
    try {
      window.dispatchEvent(new CustomEvent("bobamind:quiz-react", { detail: { quizKey: "review-2026", kind: "result", resultName: item.name } }));
    } catch (e) {}
    renderCatalog();
    refreshStartUnlockSummary(unlockedList);
    switchView("result");
    if (AudioFX) AudioFX.playResultFanfare();
    if (shareCtrl) shareCtrl.precache();
  }

  function buildReviewConfig(item, unlockedList) {
    const ResultView = window.BobaResultView;
    const theme = ResultView ? ResultView.getTheme(item.theme, item.id) : (RESULT_THEMES[item.theme] || RESULT_THEMES["caramel-apricot"]);
    const grades = state.lastGrades || [];
    const advice = state.lastAdvice || DATA.getAdviceFor2027(item);
    const unlocked = unlockedList || loadUnlockedIds();
    const metricColors = ["#B85C60", "#B97D32", "#5F8347"];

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

    return {
      theme,
      metaLeft: "BOBA MIND · 2026 跨年限定",
      serialText: state.lastCertCode,
      isSsr: Boolean(item.isSsr),
      ssrBadgeText: "★ 稀有隱藏款 SSR 達成",
      artHtmlOrUrl: DATA.svgs[item.id] || DATA.svgs.hero,
      fallbackEmoji: item.isSsr ? "🌟" : "🎊",
      kickerText: "《 2026 存活認證書 》・年度稱號",
      title: item.name,
      quote: `「${item.summary}」`,
      awardPill: `🏆 ${item.badgeText}`,
      roastEasterEgg: roastEasterEgg.slice(0, 4),
      stamp: {
        topText: "2026",
        mainText: "存活確認",
        bottomText: "PASSED",
        color: item.isSsr ? "#B07D20" : "#B85247"
      },
      metrics: grades.slice(0, 3).map((g, i) => ({
        label: g.label,
        value: g.grade,
        note: g.note,
        color: metricColors[i % metricColors.length]
      })),
      analysisText: item.description,
      tips: [
        { label: "✨ 2027 開運建議", text: advice.lucky, tone: "a" },
        { label: "⚡ 2027 避雷提醒", text: advice.avoid, tone: "b" }
      ],
      collection: {
        title: "🏆 稱號收集圖鑑",
        unlockedCount: unlocked.length,
        totalCount: DATA.results.length
      },
      footerDomain: "bobamind.com/2026-review",
      footerNote: "跨年限定 2026 存活認證書",
      downloadLabel: "📥 下載 4:5 存活認證書（存進相簿）",
      retakeLabel: "🔄 再抽 8 題重測",
      backHref: "/tests",
      backLabel: "← 回心理測評區",
      altRouteHref: "/games",
      altRouteLabel: "🎮 去玩解壓小遊戲",
      onRetake: startQuiz,
      shareUrl: getPlayUrl(),
      qrTitleText: "長按或掃描 QR Code 領 2026 證書",
      subText: "bobamind.com/2026-review · 跨年限定",
      collectionLabel: `圖鑑 ${unlocked.length}/${DATA.results.length}`
    };
  }

  function renderResultCard(item, unlockedList) {
    if (!els.unifiedResultMount || !window.BobaResultView) return;
    const cfg = buildReviewConfig(item, unlockedList);
    const rendered = window.BobaResultView.render(els.unifiedResultMount, cfg);
    if (rendered && shareCtrl && typeof shareCtrl.wireEls === "function") {
      shareCtrl.wireEls(rendered.els);
    }
  }

  function renderCatalog() {
    if (!els.catalogGrid || !window.BobaPassport) return;
    window.BobaPassport.renderCollectibleCatalog(els.catalogGrid, DATA.results, {
      collectionKey: "review-2026",
      progressEl: els.catalogProgressText,
      getSvg: (item) => DATA.svgs[item.id] || DATA.svgs.hero,
      getSerial: (item) => item.code,
      getName: (item) => item.name,
      getSubtitle: (item) => item.summary,
      getDescription: (item) => item.description,
      isSsrFn: (item) => Boolean(item.isSsr),
      lockedTitle: (item) => (item.isSsr ? "？？？【隱藏稀有稱號】" : "？？？【尚未解鎖】"),
      lockedSub: (item) => (item.isSsr ? "經歷荒謬鳥事竟然還活著才會出現…" : "尚未解鎖這張 2026 稱號"),
      lockedDesc: () => "每次點擊「再抽 8 題重測」皆會由 30 題大題庫隨機組合，試著探索不同選擇來蒐集這枚年度稱號吧！"
    });
  }

  function refreshStartUnlockSummary(unlockedList) {
    if (!els.startUnlockSummary) return;
    const list = unlockedList || loadUnlockedIds();
    els.startUnlockSummary.textContent = `📜 你的 2026 稱號收集進度：${list.length} / ${DATA.results.length} 款`;
  }

  function getPlayUrl() {
    const href = window.location.href || "";
    return href.startsWith("http") ? window.location.origin + window.location.pathname : "https://bobamind.com/2026-review";
  }

  async function generate4x5ReportBlob() {
    if (!state.lastEval || !window.BobaShareCard) return null;
    const { item } = state.lastEval;
    const unlocked = loadUnlockedIds();
    return window.BobaShareCard.generateBlob(buildReviewConfig(item, unlocked));
  }

  const shareCtrl = ShareKit
    ? ShareKit.createShareController({
        els,
        getPayload: () => {
          if (!state.lastEval) return null;
          const { item } = state.lastEval;
          const gradeStr = state.lastGrades.map((g) => `${g.label} ${g.grade}`).join("｜");
          const copyText = `🎊 我在 Boba Mind《2026 年度人生檢討報告》領到【${item.name}】！（${state.lastCertCode}）\n「${item.summary}」\n📝 年度成績：${gradeStr}\n✨ 2027 建議：${state.lastAdvice.lucky}\n來測測你的 2026 存活認證書 👉 bobamind.com/2026-review`;
          return {
            filename: `bobamind-2026-${item.id}.png`,
            title: `2026 存活認證書：${item.name}｜Boba Mind`,
            playUrl: getPlayUrl(),
            socialText: copyText + "\n#BobaMind #2026年度人生檢討報告 #跨年限定",
            copyLinkText: copyText
          };
        },
        generateBlob: generate4x5ReportBlob
      })
    : null;

  function init() {
    if (els.introIllustration) els.introIllustration.innerHTML = DATA.svgs.hero;
    syncSoundBtn();
    checkSharedResultBanner();
    const unlocked = loadUnlockedIds();
    refreshStartUnlockSummary(unlocked);
    renderCatalog();
    window.addEventListener("bobamind:passport-reset", () => {
      const fresh = loadUnlockedIds();
      refreshStartUnlockSummary(fresh);
      renderCatalog();
    });

    if (els.soundToggleBtn) {
      els.soundToggleBtn.addEventListener("click", () => {
        if (AudioFX) AudioFX.toggleMute();
        syncSoundBtn();
      });
    }
    els.startBtn.addEventListener("click", startQuiz);
    if (els.retakeBtn) els.retakeBtn.addEventListener("click", startQuiz);
    els.prevQuestionBtn.addEventListener("click", () => {
      if (state.tearing || state.currentIndex === 0) return;
      if (AudioFX) AudioFX.playBack();
      state.currentIndex -= 1;
      renderQuestion(false);
    });
    if (els.skipArchiveBtn) {
      els.skipArchiveBtn.addEventListener("click", () => {
        clearTimers();
        if (AudioFX && AudioFX.playStampThud) AudioFX.playStampThud();
        revealResult();
      });
    }
  }

  init();
})();
