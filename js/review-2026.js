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

    resultCardWrap: document.getElementById("reportCardWrap"),
    resultCertCode: document.getElementById("resultCertCode"),
    ssrBadge: document.getElementById("ssrBadge"),
    resultArtFrame: document.getElementById("resultArtFrame"),
    resultTitle: document.getElementById("resultRankName"),
    resultSummary: document.getElementById("resultSummaryQuote"),
    resultBadgePill: document.getElementById("resultBadgePill"),
    bopoGrid: document.getElementById("bopoGradeGrid"),
    resultEssay: document.getElementById("resultEssayText"),
    lucky2027: document.getElementById("lucky2027Text"),
    avoid2027: document.getElementById("avoid2027Text"),
    unlockCountPill: document.getElementById("unlockCountPill"),

    downloadCardBtn: document.getElementById("downloadCardBtn"),
    shareIgBtn: document.getElementById("shareIgBtn"),
    shareThreadsBtn: document.getElementById("shareThreadsBtn"),
    shareFbBtn: document.getElementById("shareFbBtn"),
    retakeBtn: document.getElementById("retake2026Btn"),
    copyLinkBtn: document.getElementById("copyLinkBtn"),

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
    els.calCatPill.textContent = q.category;
    els.qNumPill.textContent = `Q0${num}`;
    els.questionHeading.textContent = q.question;
    els.prevQuestionBtn.hidden = state.currentIndex === 0;
    els.feedbackBox.hidden = true;
    els.feedbackBox.innerHTML = "";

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
        renderFeedback(opt);
      });
      els.optionsStack.appendChild(btn);
    });

    if (prev && prev.feedback) renderFeedback(prev);
  }

  function tearAndAdvance(opt) {
    if (state.tearing) return;
    state.tearing = true;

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

    const runTear = () => {
      if (AudioFX && AudioFX.playPaperTear) AudioFX.playPaperTear();
      els.calSheet.classList.remove("is-extreme-shiver");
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
      const sTimer = setTimeout(runTear, 210);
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
    renderCatalog();
    refreshStartUnlockSummary(unlockedList);
    switchView("result");
    if (AudioFX) AudioFX.playResultFanfare();
    if (shareCtrl) shareCtrl.precache();
  }

  function renderResultCard(item, unlockedList) {
    const theme = RESULT_THEMES[item.theme] || RESULT_THEMES["caramel-apricot"];
    if (els.resultCardWrap) {
      els.resultCardWrap.classList.toggle("is-ssr-card", Boolean(item.isSsr));
      els.resultCardWrap.style.setProperty("--res-card-bg", theme.cardBg);
      els.resultCardWrap.style.setProperty("--res-card-border", theme.cardBorder);
      els.resultCardWrap.style.setProperty("--res-divider", theme.cardBorder);
      els.resultCardWrap.style.setProperty("--res-pill-bg", theme.pillBg);
      els.resultCardWrap.style.setProperty("--res-art-bg", theme.artBg);
      els.resultCardWrap.style.setProperty("--res-quote-ink", theme.quoteInk);
      els.resultCardWrap.style.setProperty("--res-box-bg", theme.boxBg);
      els.resultCardWrap.style.setProperty("--res-essay-bg", theme.artBg);
      els.resultCardWrap.style.setProperty("--res-pair-a", theme.pairABg);
      els.resultCardWrap.style.setProperty("--res-pair-b", theme.pairBBg);
    }

    els.resultCertCode.textContent = state.lastCertCode;
    if (els.ssrBadge) els.ssrBadge.hidden = !item.isSsr;
    els.resultArtFrame.innerHTML = DATA.svgs[item.id] || DATA.svgs.hero;
    els.resultTitle.textContent = item.name;
    els.resultSummary.textContent = `「${item.summary}」`;
    if (els.resultBadgePill) els.resultBadgePill.textContent = item.badgeText;

    if (els.bopoGrid) {
      els.bopoGrid.innerHTML = "";
      state.lastGrades.forEach((g) => {
        const cell = document.createElement("div");
        cell.className = "bopo-cell";
        cell.innerHTML = `
          <span class="bopo-label">${g.label}</span>
          <span class="bopo-stamp">${g.grade}</span>
          <span class="bopo-note">${g.note}</span>
        `;
        els.bopoGrid.appendChild(cell);
      });
    }

    els.resultEssay.textContent = item.description;
    els.lucky2027.textContent = state.lastAdvice.lucky;
    els.avoid2027.textContent = state.lastAdvice.avoid;

    if (els.unlockCountPill) {
      els.unlockCountPill.textContent = `已解鎖 ${unlockedList.length} / ${DATA.results.length} 款`;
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
    if (!state.lastEval) return null;
    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 420))]);
    }
    const { item } = state.lastEval;
    const grades = state.lastGrades;
    const advice = state.lastAdvice;
    const theme = RESULT_THEMES[item.theme] || RESULT_THEMES["caramel-apricot"];
    const drawRoundRect = ShareKit.drawRoundRect;
    const wrapLines = ShareKit.wrapLines;
    const FONT = ShareKit.ARTISAN_SERIF_FONT || ShareKit.FONT;
    const COCOA = "#3B2316";
    const LATTE = "#6E503B";

    const W = 1080;
    const H = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    const cx = 54;
    const cy = 48;
    const cw = W - 108;
    const ch = H - 96;

    if (typeof ShareKit.drawBookplateShell === "function") {
      ShareKit.drawBookplateShell(ctx, {
        width: W,
        height: H,
        cx,
        cy,
        cw,
        ch,
        tintBg: item.isSsr ? "#F6DE98" : theme.canvasBg,
        tintAlpha: item.isSsr ? 0.36 : 0.28,
        borderColor: item.isSsr ? "#C89436" : "#7D5339",
        outerBorderWidth: item.isSsr ? 3.2 : 2.4,
        ribbonFill: item.isSsr ? "#E5B457" : "#CE6B5F",
        ribbonStroke: item.isSsr ? "#8C5D18" : "#8F3D34",
        bowFill: item.isSsr ? "#F2CA74" : "#DF7E72",
        bowKnotFill: item.isSsr ? "#A67122" : "#9E453B"
      });
    } else {
      ctx.fillStyle = item.isSsr ? "#F9EFD4" : theme.canvasBg;
      ctx.fillRect(0, 0, W, H);
      drawRoundRect(ctx, cx, cy, cw, ch, 22);
      ctx.fillStyle = "#FFFDF6";
      ctx.fill();
    }
    ctx.restore();

    // Header
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#9D887C";
    ctx.font = `700 20px ${FONT}`;
    ctx.fillText("BOBA MIND · 2026 跨年限定認證局", cx + 48, cy + 48);

    ctx.fillStyle = LATTE;
    ctx.font = `700 18px ${FONT}`;
    ctx.fillText(`認證編號：${state.lastCertCode}`, cx + 48, cy + 78);

    drawRoundRect(ctx, cx + cw - 208, cy + 36, 160, 44, 22);
    ctx.fillStyle = item.isSsr ? "#F7DF9C" : theme.pillBg;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = item.isSsr ? "#C8932F" : theme.cardBorder;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = item.isSsr ? "#734B0A" : COCOA;
    ctx.font = `900 19px ${FONT}`;
    ctx.fillText(item.isSsr ? "★ SSR 隱藏款" : "2026 存活認證書", cx + cw - 128, cy + 59);

    ctx.beginPath();
    ctx.moveTo(cx + 48, cy + 104);
    ctx.lineTo(cx + cw - 48, cy + 104);
    ctx.strokeStyle = theme.cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Main title
    ctx.textAlign = "center";
    ctx.fillStyle = COCOA;
    ctx.font = `900 32px ${FONT}`;
    ctx.fillText("《 2026 存活認證書 》", W / 2, cy + 136);

    // Hero badge + SVG + Seal using unified #FAF2D6 watercolor showcase
    const artSize = 236;
    const ax = (W - artSize) / 2;
    const ay = cy + 178;

    let svgImg = null;
    try {
      svgImg = await ShareKit.loadSvgAsImage(DATA.svgs[item.id] || DATA.svgs.hero);
    } catch (e) {}
    if (typeof ShareKit.drawBookplateArtwork === "function") {
      ShareKit.drawBookplateArtwork(ctx, svgImg, {
        ax,
        ay,
        size: artSize,
        matBg: theme.artBg,
        borderColor: item.isSsr ? "#C89436" : "#7D5339",
        cornerFill: item.isSsr ? "#E5B457" : "#7BA35D",
        cornerStroke: item.isSsr ? "#8C5D18" : "#4D6E37",
        noteTop: null
      });
    } else {
      drawRoundRect(ctx, ax, ay, artSize, artSize, 16);
      ctx.fillStyle = "#FAF2D6";
      ctx.fill();
      if (svgImg) ctx.drawImage(svgImg, ax + 12, ay + 12, artSize - 24, artSize - 24);
    }

    // Tilted 2026 PASSED Rubber Stamp
    if (typeof ShareKit.drawRubberStamp === "function") {
      ShareKit.drawRubberStamp(ctx, {
        x: ax + artSize + 18,
        y: ay + 36,
        radius: 52,
        angle: -0.2,
        color: item.isSsr ? "#B07D20" : "#B85247",
        topText: "2026 ARCHIVE",
        mainText: "存活確認",
        bottomText: "PASSED"
      });
    }

    // Rank Name
    ctx.fillStyle = "#9D887C";
    ctx.font = `700 20px ${FONT}`;
    ctx.fillText(item.badgeText, W / 2, ay + 258);

    ctx.fillStyle = COCOA;
    ctx.font = `900 48px ${FONT}`;
    if (ctx.measureText(item.name).width > cw - 96) {
      ctx.font = `900 40px ${FONT}`;
    }
    ctx.fillText(item.name, W / 2, ay + 308);

    // Quote Box
    const qx = cx + 50;
    const qy = ay + 350;
    const qw = cw - 100;
    const qh = 100;
    drawRoundRect(ctx, qx, qy, qw, qh, 22);
    ctx.fillStyle = theme.boxBg;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = theme.cardBorder;
    ctx.stroke();

    ctx.fillStyle = theme.quoteInk;
    ctx.font = `700 25px ${FONT}`;
    const qLines = wrapLines(ctx, `「${item.summary}」`, qw - 76).slice(0, 2);
    const qStartY = qy + qh / 2 - ((qLines.length - 1) * 34) / 2;
    qLines.forEach((l, i) => ctx.fillText(l, W / 2, qStartY + i * 34));

    // 3 Dynamic Bopomofo Transcript Cells
    const by = qy + qh + 20;
    const bwCell = (cw - 124) / 3;
    const bhCell = 154;
    grades.forEach((g, idx) => {
      const gx = cx + 50 + idx * (bwCell + 12);
      drawRoundRect(ctx, gx, by, bwCell, bhCell, 20);
      ctx.fillStyle = theme.boxBg;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = theme.cardBorder;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = LATTE;
      ctx.font = `700 18px ${FONT}`;
      ctx.fillText(g.label, gx + bwCell / 2, by + 28);

      // Circular grade stamp
      const rcx = gx + bwCell / 2;
      const rcy = by + 80;
      ctx.beginPath();
      ctx.arc(rcx, rcy, 30, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 250, 248, 0.96)";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#B85C60";
      ctx.stroke();

      ctx.fillStyle = "#B85C60";
      ctx.font = `900 30px ${FONT}`;
      ctx.fillText(g.grade, rcx, rcy + 2);

      ctx.fillStyle = COCOA;
      ctx.font = `700 18px ${FONT}`;
      ctx.fillText(g.note, gx + bwCell / 2, by + 131);
    });

    // 2027 Advice Pair Cards
    const py = by + bhCell + 18;
    const pbw = (cw - 118) / 2;
    drawRoundRect(ctx, cx + 50, py, pbw, 124, 18);
    ctx.fillStyle = theme.pairABg;
    ctx.fill();

    drawRoundRect(ctx, cx + 68 + pbw, py, pbw, 124, 18);
    ctx.fillStyle = theme.pairBBg;
    ctx.fill();

    ctx.textAlign = "left";
    ctx.fillStyle = "#6B574B";
    ctx.font = `700 18px ${FONT}`;
    ctx.fillText("✨ 2027 開運建議", cx + 72, py + 28);
    ctx.fillText("⚡ 2027 避雷提醒", cx + 90 + pbw, py + 28);

    ctx.fillStyle = COCOA;
    [
      { text: advice.lucky, x: cx + 72 },
      { text: advice.avoid, x: cx + 90 + pbw }
    ].forEach(({ text, x }) => {
      ctx.font = `700 19px ${FONT}`;
      const lines = wrapLines(ctx, text, pbw - 44).slice(0, 3);
      lines.forEach((l, idx) => ctx.fillText(l, x, py + 60 + idx * 24));
    });

    // QR Code Strip
    ShareKit.drawQrStrip(ctx, {
      cardX: cx,
      cardWidth: cw,
      y: py + 138,
      height: 96,
      shareUrl: getPlayUrl(),
      titleText: "長按或掃描 QR Code 來領 2026 存活證書",
      subText: "bobamind.com/2026-review · Boba Mind 跨年限定",
      borderColor: theme.cardBorder
    });

    return new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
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
    els.retakeBtn.addEventListener("click", startQuiz);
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
