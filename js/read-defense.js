/* Boba Mind - 《已讀亂回防禦戰》動態漂浮來襲戰鬥場引擎（無提示盲選＋衝撞扣血＋拍開緩衝特效） */
(function () {
  "use strict";

  const AudioFX = window.BreadQuizAudio;
  const Data = window.BobaReadDefenseData;
  const Catalog = window.BobaCatalog;
  const ShareKit = window.BobaShareKit;
  if (!Data) return;

  const RANK_THEMES = {
    "vanish-legend": {
      canvasBg: "#F3EFF8",
      cardBg: "#FCFBFD",
      cardBorder: "#D2C5DC",
      pillBg: "#EAE4F2",
      artBg: "#F5F0FA",
      boxBg: "#F6F3FA",
      quoteInk: "#5C476B",
      pairABg: "#E9F1E2",
      pairBBg: "#F5EAEE"
    },
    "taichi-master": {
      canvasBg: "#EEF4E9",
      cardBg: "#FDFEFB",
      cardBorder: "#C6D6B9",
      pillBg: "#E3ECD9",
      artBg: "#EDF4E6",
      boxBg: "#F4F8F0",
      quoteInk: "#435C32",
      pairABg: "#EAF1E2",
      pairBBg: "#F5EDE2"
    },
    "dead-pro": {
      canvasBg: "#FBF2E6",
      cardBg: "#FFFDF9",
      cardBorder: "#DFC8AC",
      pillBg: "#F4E4CE",
      artBg: "#F9EEDE",
      boxBg: "#FAF4EA",
      quoteInk: "#6F4E30",
      pairABg: "#EAF1E2",
      pairBBg: "#F7E5E5"
    },
    "instant-off": {
      canvasBg: "#FAF0EF",
      cardBg: "#FFFDFB",
      cardBorder: "#E5C1C0",
      pillBg: "#F6DFE0",
      artBg: "#F9E8E7",
      boxBg: "#FCF3F2",
      quoteInk: "#7B4446",
      pairABg: "#F5EDE2",
      pairBBg: "#F6DFE0"
    }
  };

  const QUESTIONS = Data.QUESTIONS;
  const STORAGE_KEY = Data.STORAGE_KEY;
  const INK = "#433229";

  const els = {
    soundToggleBtn: document.getElementById("soundToggleBtn"),
    soundLabel: document.getElementById("soundLabel"),

    viewStart: document.getElementById("viewGameStart"),
    viewPlay: document.getElementById("viewGamePlay"),
    viewOver: document.getElementById("viewGameOver"),

    introArt: document.getElementById("gameIntroVisual"),
    bestBanner: document.getElementById("gameBestBanner"),
    startGameBtn: document.getElementById("startGameBtn"),

    hudPanel: document.getElementById("hudPanel"),
    hpVal: document.getElementById("hudHpVal"),
    hpFill: document.getElementById("hudHpFill"),
    waveNum: document.getElementById("hudWaveNum"),
    comboPill: document.getElementById("hudComboPill"),
    comboNum: document.getElementById("hudComboNum"),
    fatigueLabel: document.getElementById("hudFatigueLabel"),
    timerSec: document.getElementById("hudTimerSec"),
    timerFill: document.getElementById("hudTimerFill"),

    battleStageCard: document.getElementById("battleStageCard"),
    battleSky: document.getElementById("battleSky"),
    senderAvatar: document.getElementById("chatSenderAvatar"),
    senderName: document.getElementById("chatSenderName"),
    senderTag: document.getElementById("chatSenderTag"),
    attackProjectile: document.getElementById("attackProjectile"),
    messageBubble: document.getElementById("chatMessageBubble"),
    knockHint: document.getElementById("knockHint"),
    playerShotBubble: document.getElementById("playerShotBubble"),
    arenaBurstRing: document.getElementById("arenaBurstRing"),
    splashLayer: document.getElementById("arenaSplashLayer"),
    vfxLayer: document.getElementById("arenaVfxLayer"),
    feedbackBox: document.getElementById("chatFeedbackBox"),
    defenderAvatar: document.getElementById("defenderAvatar"),
    optionsStack: document.getElementById("replyOptionsStack"),

    unifiedResultMount: document.getElementById("unifiedResultMount"),

    catalogProgressText: document.getElementById("gameCatalogProgressText"),
    catalogGrid: document.getElementById("readDefenseCatalogGrid")
  };

  const state = {
    hp: 100,
    wavesSurvived: 0,
    combo: 0,
    maxCombo: 0,
    deck: [],
    deckPos: 0,
    waveToken: 0,
    locked: false,
    knockedOnce: false,
    timerRaf: null,
    advanceTimeout: null,
    slamTimeout: null,
    hudFlashTimeout: null,
    waveDeadline: 0,
    waveDurationMs: 5000,
    currentAttr: "",
    currentMsgText: "",
    countersLanded: 0,
    lastRunSummary: null
  };

  function getDefenderSvg(mood) {
    const SEPIA = "#7D5339";
    let eyes = `<circle cx="24" cy="34" r="2.2" fill="${SEPIA}"/><circle cx="40" cy="34" r="2.2" fill="${SEPIA}"/>`;
    let mouth = `<path d="M29 39 Q32 42 35 39" stroke="${SEPIA}" stroke-width="1.8" stroke-linecap="round"/>`;
    let badge = "";

    if (mood === "urgent") {
      eyes = `<circle cx="24" cy="34" r="2.5" fill="${SEPIA}"/><circle cx="40" cy="34" r="2.5" fill="${SEPIA}"/>`;
      mouth = `<ellipse cx="32" cy="40" rx="2.4" ry="2.8" fill="${SEPIA}"/>`;
      badge = `<path d="M51 22 C54 27 54 31 51 31 C48 31 48 27 51 22 Z" fill="#9BB8D0" stroke="${SEPIA}" stroke-width="1.3"/>`;
    } else if (mood === "hit") {
      eyes = `<path d="M21 31 L26 34 L21 37 M43 31 L38 34 L43 37" stroke="${SEPIA}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
      mouth = `<path d="M27 42 Q32 38 37 42" stroke="${SEPIA}" stroke-width="1.9" stroke-linecap="round"/>`;
      badge = `<path d="M12 18 L18 22 M52 18 L46 22" stroke="#CE6B5F" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (mood === "happy") {
      eyes = `<path d="M21 35 Q24 31 27 35 M37 35 Q40 31 43 35" stroke="${SEPIA}" stroke-width="2.1" stroke-linecap="round"/>`;
      mouth = `<path d="M28 39 Q32 44 36 39" stroke="${SEPIA}" stroke-width="2" stroke-linecap="round"/>`;
      badge = `<path d="M50 18 L52 22 L56 23 L52 24 L50 28 L48 24 L44 23 L48 22 Z" fill="#E9F0DD" stroke="${SEPIA}" stroke-width="1.2"/>`;
    }

    return `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="58" rx="18" ry="4" fill="#E6CFA0" opacity="0.65"/>
      <path d="M16 20 H48 L44 50 C43.5 53 41 55 38 55 H26 C23 55 20.5 53 20 50 Z" fill="#FAF2D6"/>
      <path d="M18 28 C26 30 38 26 46 29 L44 50 C43.5 53 41 55 38 55 H26 C23 55 20.5 53 20 50 Z" fill="#EAD0AE"/>
      <path d="M18 44 L20 50 C20.5 53 23 55 26 55 H38 C41 55 43.5 53 44 50 L46 38" stroke="${SEPIA}" stroke-width="2.1" stroke-linecap="round" stroke-dasharray="28 6 18 4"/>
      <path d="M14 20 H50" stroke="${SEPIA}" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M32 6 V24" stroke="#CE6B5F" stroke-width="4" stroke-linecap="round"/>
      ${eyes}${mouth}${badge}
      <ellipse cx="20" cy="39" rx="2.8" ry="1.6" fill="#E28488" opacity="0.65"/>
      <ellipse cx="44" cy="39" rx="2.8" ry="1.6" fill="#E28488" opacity="0.65"/>
      <circle cx="25" cy="49" r="2.5" fill="${SEPIA}"/><circle cx="32" cy="50" r="2.5" fill="${SEPIA}"/><circle cx="39" cy="49" r="2.5" fill="${SEPIA}"/>
    </svg>`;
  }

  const CUP_SPRITE_URLS = {
    normal: "/assets/games/rd-cup-normal.png",
    happy: "/assets/games/rd-cup-happy.png",
    hit: "/assets/games/rd-cup-hit.png",
    urgent: "/assets/games/rd-cup-normal.png"
  };

  function setDefenderMood(mood) {
    if (!els.defenderAvatar) return;
    els.defenderAvatar.innerHTML = "";
    const spriteUrl = CUP_SPRITE_URLS[mood] || CUP_SPRITE_URLS.normal;
    const img = document.createElement("img");
    img.className = "defender-cup-img";
    img.src = spriteUrl;
    img.alt = "";
    img.decoding = "async";
    img.addEventListener("error", () => {
      els.defenderAvatar.innerHTML = getDefenderSvg(mood);
    });
    els.defenderAvatar.appendChild(img);
    els.defenderAvatar.classList.remove("is-happy", "is-hit");
    if (mood === "happy") {
      void els.defenderAvatar.offsetWidth;
      els.defenderAvatar.classList.add("is-happy");
    } else if (mood === "hit") {
      void els.defenderAvatar.offsetWidth;
      els.defenderAvatar.classList.add("is-hit");
    }
  }

  function spawnWatercolorSplat(kind, rawMsg) {
    if (!els.splashLayer) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const palette =
      kind === "hit"
        ? ["#E86F68", "#CE6B5F", "#E6B6B0"]
        : kind === "counter"
          ? ["#F6C95E", "#8FA776", "#D88C8E"]
          : ["#8FA776", "#B7CE9E", "#FAF2D6"];

    for (let i = 0; i < 4; i++) {
      const blot = document.createElement("span");
      blot.className = "rd-watercolor-splat";
      const size = 24 + Math.random() * 26;
      blot.style.width = size + "px";
      blot.style.height = size * (0.8 + Math.random() * 0.4) + "px";
      blot.style.left = (28 + Math.random() * 44) + "%";
      blot.style.top = (36 + Math.random() * 34) + "%";
      blot.style.background = palette[i % palette.length];
      els.splashLayer.appendChild(blot);
      setTimeout(() => {
        if (blot.parentNode) blot.parentNode.removeChild(blot);
      }, 640);
    }

    if (kind !== "hit" && rawMsg) {
      const clean = String(rawMsg).replace(/[「」]/g, "").trim();
      const parts = clean.length > 6 ? [clean.slice(0, 4), clean.slice(4, 8)] : [clean];
      parts.forEach((txt, idx) => {
        const chip = document.createElement("span");
        chip.className = "rd-shatter-word";
        chip.textContent = txt;
        chip.style.left = "50%";
        chip.style.top = "48%";
        const tx = (idx === 0 ? -42 : 42) + (Math.random() - 0.5) * 20;
        const ty = -34 - Math.random() * 28;
        chip.style.setProperty("--tx", `${tx}px`);
        chip.style.setProperty("--ty", `${ty}px`);
        chip.style.setProperty("--rot", `${(idx === 0 ? -22 : 22) + (Math.random() - 0.5) * 14}deg`);
        els.splashLayer.appendChild(chip);
        setTimeout(() => {
          if (chip.parentNode) chip.parentNode.removeChild(chip);
        }, 700);
      });
    }
  }

  function spawnFloatingDelta(label, kindClass) {
    if (!els.vfxLayer) return;
    const node = document.createElement("div");
    node.className = `floating-delta ${kindClass}`;
    node.textContent = label;
    els.vfxLayer.appendChild(node);
    setTimeout(() => {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 860);
  }

  function loadBestRecord() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function saveGameResult(waves, maxCombo, rank) {
    const prev = loadBestRecord();
    const isNewRecord = !prev || waves > (prev.bestWaves || 0);
    const bestWaves = prev ? Math.max(prev.bestWaves || 0, waves) : waves;
    const bestCombo = prev ? Math.max(prev.bestCombo || 0, maxCombo) : maxCombo;
    const bestRank = Data.getRankForWaves(bestWaves);

    const payload = {
      bestWaves,
      bestCombo,
      bestRankId: bestRank.id,
      bestTitle: bestRank.title,
      bestBadgeEmoji: bestRank.badgeEmoji,
      lastWaves: waves,
      lastTitle: rank.title,
      gamesPlayed: (prev && prev.gamesPlayed ? prev.gamesPlayed : 0) + 1,
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      // ignore storage errors
    }

    if (window.BobaPassport) {
      if (typeof window.BobaPassport.recordUnlock === "function") {
        window.BobaPassport.recordUnlock("read-defense", rank.id);
      }
      if (typeof window.BobaPassport.refreshAllPassportViews === "function") {
        window.BobaPassport.refreshAllPassportViews();
      }
    }
    return isNewRecord;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = copy[i];
      copy[i] = copy[j];
      copy[j] = t;
    }
    return copy;
  }

  function syncSoundBtn() {
    if (!AudioFX || !els.soundToggleBtn) return;
    const muted = AudioFX.isMuted();
    els.soundLabel.textContent = muted ? "🔇 靜音中" : "🔊 輕柔音效";
    els.soundToggleBtn.setAttribute("aria-pressed", String(!muted));
  }

  function renderStartBestBanner() {
    if (!els.bestBanner) return;
    const best = loadBestRecord();
    if (best && best.gamesPlayed > 0) {
      els.bestBanner.classList.remove("is-empty");
      els.bestBanner.innerHTML = `🏆 最高紀錄：<strong>擋下 ${best.bestWaves} 波</strong>（最高 ${best.bestCombo} Combo）｜稱號：<strong>${best.bestTitle}</strong>`;
    } else {
      els.bestBanner.classList.add("is-empty");
      els.bestBanner.textContent = "尚無挑戰紀錄・開局擋幾波奪命訊息吧！";
    }
  }

  function switchView(name) {
    if (els.viewStart) els.viewStart.hidden = name !== "start";
    if (els.viewPlay) els.viewPlay.hidden = name !== "play";
    if (els.viewOver) els.viewOver.hidden = name !== "over";
  }

  function stopWaveTimers() {
    if (state.timerRaf) {
      cancelAnimationFrame(state.timerRaf);
      state.timerRaf = null;
    }
    if (state.advanceTimeout) {
      clearTimeout(state.advanceTimeout);
      state.advanceTimeout = null;
    }
    if (state.slamTimeout) {
      clearTimeout(state.slamTimeout);
      state.slamTimeout = null;
    }
    if (state.hudFlashTimeout) {
      clearTimeout(state.hudFlashTimeout);
      state.hudFlashTimeout = null;
    }
  }

  function getFatigueForWave(waveNum) {
    if (waveNum >= 17) return { drain: 12, label: "🚨 訊息狂轟 (-12%/波)" };
    if (waveNum >= 12) return { drain: 8, label: "🔥 訊息加速 (-8%/波)" };
    if (waveNum >= 7) return { drain: 4, label: "⚡ 訊息塞車 (-4%/波)" };
    return { drain: 0, label: "🔋 訊息壓力適中" };
  }

  function getWaveDurationMs(waveNum) {
    return Math.max(2800, 5000 - (waveNum - 1) * 115);
  }

  function updateHud(waveNum) {
    els.hpVal.textContent = `${state.hp}%`;
    els.hpVal.classList.toggle("is-low", state.hp <= 30);
    els.hpFill.style.width = `${state.hp}%`;
    els.hpFill.classList.remove("is-warn", "is-danger");
    if (state.hp <= 30) {
      els.hpFill.classList.add("is-danger");
    } else if (state.hp <= 60) {
      els.hpFill.classList.add("is-warn");
    }

    els.waveNum.textContent = `第 ${waveNum} 波`;
    els.comboNum.textContent = `${state.combo}`;
    const fatigue = getFatigueForWave(waveNum);
    els.fatigueLabel.textContent = fatigue.label;
  }

  function popComboBadge() {
    if (!els.comboPill) return;
    els.comboPill.classList.remove("is-pop");
    void els.comboPill.offsetWidth;
    els.comboPill.classList.add("is-pop");
  }

  function triggerDamageImpactVfx() {
    if (els.battleStageCard) {
      els.battleStageCard.classList.remove("is-shaking");
      void els.battleStageCard.offsetWidth;
      els.battleStageCard.classList.add("is-shaking");
    }
    if (els.battleSky) {
      els.battleSky.classList.remove("is-hit-red");
      void els.battleSky.offsetWidth;
      els.battleSky.classList.add("is-hit-red");
    }
    if (els.hudPanel) {
      els.hudPanel.classList.remove("is-hit-flash");
      void els.hudPanel.offsetWidth;
      els.hudPanel.classList.add("is-hit-flash");
      if (state.hudFlashTimeout) clearTimeout(state.hudFlashTimeout);
      state.hudFlashTimeout = setTimeout(() => {
        if (els.hudPanel) els.hudPanel.classList.remove("is-hit-flash");
      }, 450);
    }
    if (els.arenaBurstRing) {
      els.arenaBurstRing.className = "arena-burst-ring is-hit";
    }
  }

  function triggerDeflectVfx() {
    if (els.arenaBurstRing) {
      els.arenaBurstRing.className = "arena-burst-ring";
      void els.arenaBurstRing.offsetWidth;
      els.arenaBurstRing.className = "arena-burst-ring is-heal";
    }
  }

  function nextQuestionFromDeck() {
    if (state.deckPos >= state.deck.length) {
      state.deck = shuffleArray(QUESTIONS);
      state.deckPos = 0;
    }
    const q = state.deck[state.deckPos];
    state.deckPos += 1;
    return q;
  }

  function resetBattleStageForWave() {
    els.feedbackBox.hidden = true;
    els.feedbackBox.className = "arena-roast-banner";
    els.playerShotBubble.hidden = true;
    els.playerShotBubble.className = "player-shot-bubble";
    if (els.vfxLayer) els.vfxLayer.innerHTML = "";
    if (els.splashLayer) els.splashLayer.innerHTML = "";
    if (els.arenaBurstRing) els.arenaBurstRing.className = "arena-burst-ring";
    if (els.battleSky) els.battleSky.classList.remove("is-danger", "is-hit-red");
    if (els.battleStageCard) els.battleStageCard.classList.remove("is-shaking");

    els.attackProjectile.style.transition = "none";
    els.attackProjectile.className = "attack-projectile";
    els.attackProjectile.disabled = false;
    els.attackProjectile.hidden = false;
    els.attackProjectile.style.opacity = "";
    els.attackProjectile.style.transform = "translate(-50%, 0px) scale(1)";
    void els.attackProjectile.offsetWidth;
    els.attackProjectile.style.transition = "";
    els.knockHint.textContent = "👆 點擊泡泡可拍開緩衝 0.6s";
    setDefenderMood("normal");
  }

  function renderNextWave(skipIncoming) {
    stopWaveTimers();
    state.waveToken += 1;
    state.locked = false;
    state.knockedOnce = false;

    const currentWave = state.wavesSurvived + 1;
    const q = nextQuestionFromDeck();
    updateHud(currentWave);
    resetBattleStageForWave();

    const attrText = q.attr && Data.ATTR_LABELS && Data.ATTR_LABELS[q.attr] ? Data.ATTR_LABELS[q.attr] : q.tag;
    state.currentAttr = q.attr || "";
    state.currentMsgText = q.message || "";
    els.senderAvatar.textContent = q.avatar;
    els.senderName.textContent = q.sender;
    els.senderTag.textContent = `${attrText} · ${q.tag}`;
    els.messageBubble.textContent = q.message;

    // Shuffle 3 clean unlabeled options (no spoiler tags!)
    const shuffledOpts = shuffleArray(q.options);
    els.optionsStack.innerHTML = "";

    shuffledOpts.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reply-btn";

      const num = document.createElement("span");
      num.className = "reply-num";
      num.textContent = String(idx + 1);

      const txt = document.createElement("span");
      txt.className = "reply-text";
      txt.textContent = opt.text;

      btn.appendChild(num);
      btn.appendChild(txt);
      btn.addEventListener("click", () => handleAnswer(opt, currentWave, btn));
      els.optionsStack.appendChild(btn);
    });

    if (AudioFX && !skipIncoming) AudioFX.playIncoming();
    startCountdown(currentWave);
  }

  function handleKnockback() {
    if (state.locked || state.knockedOnce) return;
    const now = performance.now();
    if (state.waveDeadline - now <= 0) return;
    state.knockedOnce = true;
    state.waveDeadline = Math.min(now + state.waveDurationMs, state.waveDeadline + 600);

    if (AudioFX) {
      if (typeof AudioFX.playKnockback === "function") AudioFX.playKnockback();
      else AudioFX.playBack();
    }
    els.knockHint.textContent = "💨 已拍開一次・快選下方回覆！";
    spawnFloatingDelta("💨 拍開 +0.6s！", "is-knock");
  }

  function startCountdown(currentWave) {
    state.waveDurationMs = getWaveDurationMs(currentWave);
    state.waveDeadline = performance.now() + state.waveDurationMs;
    const activeToken = state.waveToken;
    let urgentMoodSet = false;

    function tick(now) {
      if (state.locked || activeToken !== state.waveToken) return;
      const remain = Math.max(0, state.waveDeadline - now);
      const ratio = Math.min(1, Math.max(0, remain / state.waveDurationMs));
      const progress = 1 - ratio;
      const urgent = remain <= 1650;

      // Floating sway + progressive lunge descent toward the Boba defender!
      const swayAmp = urgent ? 9 : 6;
      const jitter = urgent ? Math.sin(now * 0.045) * 3.5 : 0;
      const swayX = Math.sin(now * 0.0052) * swayAmp + jitter;
      const descendY = progress * 82;
      const scaleVal = 0.94 + progress * 0.12;

      els.attackProjectile.style.transform = `translate(calc(-50% + ${swayX.toFixed(1)}px), ${descendY.toFixed(1)}px) scale(${scaleVal.toFixed(3)})`;
      els.attackProjectile.classList.toggle("is-urgent", urgent);
      if (els.battleSky) els.battleSky.classList.toggle("is-danger", urgent);

      if (urgent && !urgentMoodSet) {
        urgentMoodSet = true;
        setDefenderMood("urgent");
      }

      els.timerSec.textContent = `剩 ${(remain / 1000).toFixed(1)}s`;
      els.timerSec.classList.toggle("is-urgent", urgent);
      els.timerFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
      els.timerFill.classList.toggle("is-urgent", urgent);

      if (remain <= 0) {
        handleTimeout(currentWave);
        return;
      }
      state.timerRaf = requestAnimationFrame(tick);
    }

    state.timerRaf = requestAnimationFrame(tick);
  }

  function lockButtons(chosenBtn) {
    if (els.attackProjectile) els.attackProjectile.disabled = true;
    els.optionsStack.querySelectorAll(".reply-btn").forEach((btn) => {
      btn.disabled = true;
      if (btn === chosenBtn) btn.classList.add("is-chosen");
    });
  }

  function applyWaveOutcome(netDelta, isBest, roastText, currentWave, playerReplyText, counterHit) {
    state.hp = Math.max(0, Math.min(100, state.hp + netDelta));

    if (state.hp > 0) {
      state.wavesSurvived += 1;
      if (isBest) {
        state.combo += 1;
        state.maxCombo = Math.max(state.maxCombo, state.combo);
        popComboBadge();
      } else {
        state.combo = 0;
      }
    } else {
      state.combo = 0;
    }

    updateHud(currentWave);

    // Fire player reply shot if chosen
    if (playerReplyText) {
      els.playerShotBubble.textContent = playerReplyText;
      els.playerShotBubble.hidden = false;
      els.playerShotBubble.className = "player-shot-bubble is-flying";
    }

    const activeToken = state.waveToken;
    const isBigHit = netDelta <= -12;
    if (isBigHit) {
      // Enemy bubble slams straight down into Boba!
      els.attackProjectile.classList.add("is-slamming");
      els.attackProjectile.style.transform = "translate(-50%, 104px) scale(1.12)";
      state.slamTimeout = setTimeout(() => {
        if (activeToken === state.waveToken && els.attackProjectile) {
          els.attackProjectile.classList.add("is-slammed-gone");
        }
      }, 240);
      triggerDamageImpactVfx();
      spawnWatercolorSplat("hit");
      setDefenderMood("hit");
      spawnFloatingDelta(`${netDelta}%`, "is-hit");
    } else {
      // Deflect enemy bubble up and away!
      els.attackProjectile.classList.add("is-deflected");
      els.attackProjectile.style.transform = "translate(-50%, -68px) scale(0.42)";
      triggerDeflectVfx();
      spawnWatercolorSplat(counterHit ? "counter" : "deflect", state.currentMsgText);
      setDefenderMood(netDelta >= 0 ? "happy" : "normal");
      spawnFloatingDelta(counterHit ? `✦ 克制反殺 +${netDelta}%!` : netDelta > 0 ? `+${netDelta}%!` : (netDelta === 0 ? "完美擋下!" : `${netDelta}%`), netDelta >= 0 ? "is-heal" : "is-knock");
    }

    const deltaLabel = netDelta > 0 ? `+${netDelta}%` : `${netDelta}%`;
    const toneClass = netDelta > 0 ? "is-heal" : isBigHit ? "is-hit" : "is-mild";
    els.feedbackBox.className = `arena-roast-banner ${toneClass}`;
    els.feedbackBox.textContent = `${roastText}（${deltaLabel}）`;
    els.feedbackBox.hidden = false;

    state.advanceTimeout = setTimeout(() => {
      if (activeToken !== state.waveToken) return;
      if (state.hp <= 0) {
        finishGame();
      } else {
        renderNextWave();
      }
    }, 1150);
  }

  function handleAnswer(opt, currentWave, btnEl) {
    if (state.locked) return;
    state.locked = true;
    stopWaveTimers();
    lockButtons(btnEl);

    const fatigue = getFatigueForWave(currentWave);
    const isCounter = Boolean(
      opt.strategy &&
      state.currentAttr &&
      Data.STRATEGY_COUNTER &&
      Data.STRATEGY_COUNTER[state.currentAttr] === opt.strategy
    );
    const counterBonus = isCounter && opt.isBest ? 2 : 0;
    if (counterBonus > 0) state.countersLanded += 1;
    const netDelta = opt.hpDelta + counterBonus - fatigue.drain;

    if (AudioFX) {
      if (opt.isBest) {
        AudioFX.playBestReply(state.combo + 1);
      } else if (netDelta <= -12) {
        AudioFX.playHitDamage();
      } else {
        AudioFX.playSelect(0);
      }
    }

    const extraParts = [];
    if (counterBonus > 0) extraParts.push("✦ 屬性反殺 +2%");
    if (fatigue.drain > 0) extraParts.push(`疲勞 -${fatigue.drain}%`);
    const extraNote = extraParts.length ? `｜${extraParts.join("・")}` : "";
    applyWaveOutcome(netDelta, Boolean(opt.isBest), `${opt.roast}${extraNote}`, currentWave, opt.text, counterBonus > 0);
  }

  function handleTimeout(currentWave) {
    if (state.locked) return;
    state.locked = true;
    stopWaveTimers();
    lockButtons(null);

    if (AudioFX) AudioFX.playTimeoutAlert();
    const fatigue = getFatigueForWave(currentWave);
    const netDelta = -20 - fatigue.drain;
    applyWaveOutcome(netDelta, false, "💥 閃避不及被訊息正面撞中！", currentWave, null);
  }

  function finishGame() {
    stopWaveTimers();
    if (AudioFX) AudioFX.playGameOver();

    const waves = state.wavesSurvived;
    const combo = state.maxCombo;
    const rank = Data.getRankForWaves(waves);
    const isNewRecord = saveGameResult(waves, combo, rank);

    state.lastRunSummary = { waves, combo, rank, isNewRecord, countersLanded: state.countersLanded || 0 };

    if (els.unifiedResultMount && window.BobaResultView) {
      const rendered = window.BobaResultView.render(els.unifiedResultMount, buildReadDefenseResultConfig(state.lastRunSummary));
      if (rendered && shareCtrl && typeof shareCtrl.wireEls === "function") {
        shareCtrl.wireEls(rendered.els);
      }
    }

    renderStartBestBanner();
    renderRankCatalog();
    switchView("over");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (shareCtrl) shareCtrl.precache();
  }

  function startGame() {
    stopWaveTimers();
    if (shareCtrl) shareCtrl.resetCache();
    if (AudioFX) AudioFX.playStart();
    state.hp = 100;
    state.wavesSurvived = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.countersLanded = 0;
    state.deck = shuffleArray(QUESTIONS);
    state.deckPos = 0;
    state.locked = false;
    state.knockedOnce = false;
    state.lastRunSummary = null;

    switchView("play");
    renderNextWave(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getPlayGameUrl() {
    const href = window.location.href || "";
    if (href.startsWith("http")) {
      return window.location.origin + window.location.pathname;
    }
    return "https://bobamind.com/games/read-defense";
  }

  function buildGameSocialText(summary) {
    const { waves, combo, rank } = summary;
    const playUrl = getPlayGameUrl();
    return [
      `📱 我在 Boba Mind《已讀亂回防禦戰》擋下 ${waves} 波奪命連環訊（最高 ${combo} Combo）！`,
      `獲得稱號：【${rank.title}】${rank.badgeEmoji}`,
      rank.comment,
      `換你來測社交電量能撐幾波 👉 ${playUrl}`,
      "#BobaMind #已讀亂回防禦戰"
    ].join("\n");
  }

  function buildReadDefenseResultConfig(summary) {
    const s = summary || state.lastRunSummary;
    const { waves, combo, rank, isNewRecord } = s;
    const rankSvg = Catalog && Catalog.GAME_RANK_SVGS ? Catalog.GAME_RANK_SVGS[rank.id] : null;
    const rankThemeKey =
      rank.id === "vanish-legend"
        ? "taro-lavender"
        : rank.id === "taichi-master"
          ? "matcha-sage"
          : rank.id === "dead-pro"
            ? "caramel-apricot"
            : "strawberry-rose";
    const ResultView = window.BobaResultView;
    const theme = ResultView ? ResultView.getTheme(rankThemeKey, rank.id) : (RANK_THEMES[rank.id] || RANK_THEMES["dead-pro"]);
    const unlockedList =
      window.BobaPassport && typeof window.BobaPassport.getUnlockedList === "function"
        ? window.BobaPassport.getUnlockedList("read-defense")
        : [];
    const grade = waves >= 15 ? "SSR" : waves >= 9 ? "S" : waves >= 4 ? "A" : "B";
    const quoteText =
      waves >= 15
        ? "「訊息追不上你，電量滿格優雅下線。」"
        : waves >= 9
          ? "「一記太極推手，把麻煩訊通通滑開。」"
          : "「就算沒電力，也要可愛地保住週末。」";

    return {
      theme,
      metaLeft: "BOBA MIND · GAME 01",
      serialText: isNewRecord ? "✨ 刷新紀錄" : `${waves} 波達成`,
      isSsr: waves >= 15,
      ssrBadgeText: "★ 人間蒸發傳說達成",
      artHtmlOrUrl: rankSvg || rank.badgeEmoji,
      fallbackEmoji: rank.badgeEmoji || "🛡️",
      kickerText: "你的社交防禦稱號是——",
      title: rank.title,
      quote: quoteText,
      awardPill: `${rank.badgeEmoji || "🛡️"} ${waves >= 15 ? "已讀界隱形傳說" : waves >= 9 ? "太極防禦段位" : "社交續命見習"}`,
      stamp: {
        topText: "GAME",
        mainText: "防禦成功",
        bottomText: `${waves} 波`,
        color: waves >= 15 ? "#B07D20" : "#B85247"
      },
      metrics: [
        { label: "成功擋下", value: `${waves}`, note: waves >= 15 ? "神級守備" : waves >= 9 ? "防線穩固" : "持續練功", color: "#5F8347" },
        { label: "最高連擊", value: `${combo}x`, note: combo >= 8 ? "太極連段" : combo >= 4 ? "手感不錯" : "暖身起手", color: "#B97D32" },
        { label: "防禦評等", value: grade, note: waves >= 15 ? "隱形傳說" : waves >= 9 ? "大師段位" : "裝死見習", color: "#B85C60" }
      ],
      analysisText: rank.comment,
      analysisExtraHtml: s.countersLanded > 0 ? `✦ 成功觸發 <strong>${s.countersLanded}</strong> 次訊息屬性完美克制` : "",
      tips: [
        {
          label: "🎮 防禦生存觀察",
          text:
            waves >= 15
              ? "太極與裝死切換自如，社交電量守護天花板！"
              : waves >= 9
                ? "很懂得設下對話界線，點擊訊息拍開更從容。"
                : "點擊飄來的訊息可先拍飛爭取 0.6 秒緩衝喔！",
          tone: "a"
        },
        {
          label: "⚡ 社交續命挑戰",
          text: `下局目標突破 ${Math.max(waves + 3, 15)} 波・解鎖全部 4 枚防禦徽章`,
          tone: "b"
        }
      ],
      collection: {
        title: "🏆 防禦稱號收集圖鑑",
        unlockedCount: unlockedList.length,
        totalCount: Data.RANK_TIERS.length,
        passportNote: `目前擋下 ${waves} 波・成就已記錄於護照`
      },
      footerDomain: "bobamind.com/games/read-defense",
      footerNote: "截圖分享戰績小卡",
      downloadLabel: "📥 下載 4:5 戰績圖（存進相簿）",
      retakeLabel: "🔁 再戰一局",
      backHref: "/games",
      backLabel: "← 回小遊戲區",
      altRouteHref: "/tests",
      altRouteLabel: "✨ 去逛心理測評館",
      onRetake: startGame,
      shareUrl: getPlayGameUrl(),
      qrTitleText: "長按或掃描 QR Code 立即挑戰",
      subText: "bobamind.com/games/read-defense · 解壓小遊戲",
      collectionLabel: `圖鑑 ${unlockedList.length}/${Data.RANK_TIERS.length}`
    };
  }

  async function generateScoreCard4x5Blob(summary) {
    if (!summary || !window.BobaShareCard) return null;
    return window.BobaShareCard.generateBlob(buildReadDefenseResultConfig(summary));
  }

  const shareCtrl = ShareKit
    ? ShareKit.createShareController({
        els,
        getPayload: () => {
          const s = state.lastRunSummary;
          if (!s) return null;
          const playUrl = getPlayGameUrl();
          return {
            filename: `bobamind-read-defense-${s.rank.id}.png`,
            title: `${s.rank.title}｜已讀亂回防禦戰`,
            playUrl,
            socialText: buildGameSocialText(s),
            copyLinkText: `📱 我在 Boba Mind《已讀亂回防禦戰》擋下 ${s.waves} 波奪命連環訊，獲得【${s.rank.title}】！換你來挑戰 👉 ${playUrl}`
          };
        },
        generateBlob: () => generateScoreCard4x5Blob(state.lastRunSummary)
      })
    : null;

  function renderRankCatalog() {
    if (!els.catalogGrid || !window.BobaPassport) return;
    const tiersAsc = Data.RANK_TIERS.slice().reverse();
    window.BobaPassport.renderCollectibleCatalog(els.catalogGrid, tiersAsc, {
      collectionKey: "read-defense",
      progressEl: els.catalogProgressText,
      getSvg: (tier) => (Catalog && Catalog.GAME_RANK_SVGS && Catalog.GAME_RANK_SVGS[tier.id]) || tier.badgeEmoji,
      getSerial: (tier, unlocked) =>
        unlocked ? (tier.minWaves > 0 ? `擋下 ${tier.minWaves} 波以上` : "0～3 波達成") : "防禦稱號待挑戰",
      getName: (tier) => tier.title,
      getSubtitle: (tier) => (tier.minWaves > 0 ? `達成條件：存活 ${tier.minWaves} 波以上` : "初入戰場新手稱號"),
      getDescription: (tier) => tier.comment,
      lockedSub: () => "這枚防禦稱號尚未點亮",
      lockedDesc: () => "挑戰《已讀亂回防禦戰》達成指定防禦波數，即可解鎖稱號徽章與評語！"
    });
  }

  function init() {
    if (els.introArt && Catalog && Catalog.COVERS_SVG["read-defense"]) {
      els.introArt.innerHTML = Catalog.COVERS_SVG["read-defense"];
    }
    syncSoundBtn();
    renderStartBestBanner();
    renderRankCatalog();
    window.addEventListener("bobamind:passport-reset", () => {
      renderStartBestBanner();
      renderRankCatalog();
    });

    if (els.soundToggleBtn) {
      els.soundToggleBtn.addEventListener("click", () => {
        if (AudioFX) AudioFX.toggleMute();
        syncSoundBtn();
      });
    }
    if (els.attackProjectile) {
      els.attackProjectile.addEventListener("click", handleKnockback);
    }
    if (els.startGameBtn) els.startGameBtn.addEventListener("click", startGame);
    if (els.playAgainBtn) els.playAgainBtn.addEventListener("click", startGame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
