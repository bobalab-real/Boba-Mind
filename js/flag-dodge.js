/* Boba Mind - 跨年限定 GAME 02《新年 Flag 躲避球》60fps Canvas 物理躲避、煙火粒子、道具、造型解鎖與 4:5 戰績圖卡 */
(function () {
  "use strict";

  const Data = window.BobaFlagDodgeData;
  const Catalog = window.BobaCatalog;
  const AudioFX = window.BreadQuizAudio;
  const ShareKit = window.BobaShareKit;
  if (!Data) return;

  const LOGICAL_W = 420;
  const LOGICAL_H = 540;
  const SKIN_STORAGE_KEY = "bobamind_flag_dodge_skin_v1";

  const els = {
    soundToggleBtn: document.getElementById("soundToggleBtn"),
    soundLabel: document.getElementById("soundLabel"),

    viewStart: document.getElementById("viewGameStart"),
    viewPlay: document.getElementById("viewGamePlay"),
    viewOver: document.getElementById("viewGameOver"),

    introVisual: document.getElementById("gameIntroVisual"),
    bestBanner: document.getElementById("gameBestBanner"),
    skinGrid: document.getElementById("skinPickerGrid"),
    startBtn: document.getElementById("startGameBtn"),

    hudHpText: document.getElementById("hudHpText"),
    hudHpFill: document.getElementById("hudHpFill"),
    hudStagePill: document.getElementById("hudStagePill"),
    hudScoreText: document.getElementById("hudScoreText"),
    hudComboText: document.getElementById("hudComboText"),
    hudTimeText: document.getElementById("hudTimeText"),
    hudBuffsRow: document.getElementById("hudBuffsRow"),
    canvas: document.getElementById("flagDodgeCanvas"),
    deathOverlay: document.getElementById("deathSettleOverlay"),
    deathCauseText: document.getElementById("deathCauseText"),
    deathMostDodged: document.getElementById("deathMostDodged"),
    deathTickScore: document.getElementById("deathTickScore"),
    deathTickSec: document.getElementById("deathTickSec"),
    deathStampSeal: document.getElementById("deathStampSeal"),
    deathStatusLine: document.getElementById("deathStatusLine"),
    deathNextBtn: document.getElementById("deathNextBtn"),
    arenaSkipBtn: document.getElementById("arenaSkipBtn"),

    overCard: document.getElementById("overScoreCard"),
    overCertNo: document.getElementById("overCertCode"),
    overBadgeSvg: document.getElementById("overBadgeSvg"),
    overTitle: document.getElementById("overRankTitle"),
    overFatalPill: document.getElementById("overFatalPill"),
    overMostDodgedBox: document.getElementById("overMostDodgedBox"),
    overComment: document.getElementById("overRankComment"),
    overScore: document.getElementById("overFinalScore"),
    overTime: document.getElementById("overSurviveSec"),
    overDodged: document.getElementById("overDodgedCount"),
    overCombo: document.getElementById("overMaxCombo"),
    overUnlockNote: document.getElementById("overUnlockNote"),

    playAgainBtn: document.getElementById("playAgainBtn"),
    downloadCardBtn: document.getElementById("downloadCardBtn"),
    shareIgBtn: document.getElementById("shareIgBtn"),
    shareThreadsBtn: document.getElementById("shareThreadsBtn"),
    shareFbBtn: document.getElementById("shareFbBtn"),
    copyLinkBtn: document.getElementById("copyLinkBtn"),

    catalogProgressText: document.getElementById("gameCatalogProgressText"),
    catalogGrid: document.getElementById("flagDodgeCatalogGrid")
  };

  const ctx = els.canvas ? els.canvas.getContext("2d") : null;
  if (els.canvas) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    els.canvas.width = LOGICAL_W * dpr;
    els.canvas.height = LOGICAL_H * dpr;
    if (ctx) ctx.scale(dpr, dpr);
  }

  const state = {
    view: "start",
    running: false,
    selectedSkinId: "classic-pearl",
    rafId: null,
    lastFrameTs: 0,
    elapsed: 0,
    hp: 100,
    score: 0,
    combo: 0,
    maxCombo: 0,
    dodgedCount: 0,
    dodgeCountsByFlag: {},
    mostDodgedFlag: null,
    nearMissCount: 0,
    healedCount: 0,
    luckyCount: 0,

    shieldCharges: 0,
    slowTimer: 0,
    magnetTimer: 0,
    hitStopTimer: 0,
    shakeFrames: 0,
    flashAlpha: 0,
    enteredMidnight: false,
    midnightBannerTimer: 0,

    spawnAccMs: 0,
    fireworkAccMs: 0,
    starSpawnedCount: 0,
    nextBossTime: 11.5,
    bossCursor: 0,
    bossQueue: [],
    bossWarning: null,
    bossDodgedCount: 0,
    lastHealTime: -10,
    dying: false,
    deathElapsed: 0,
    deathDuration: 3.65,
    deathCardShown: false,
    deathStamped: false,
    deathFinalScore: 0,
    deathFinalSec: 0,
    fatalCause: "",
    worldCracks: [],
    deathOrbs: [],
    hatFly: null,
    soulRise: null,

    player: {
      x: LOGICAL_W / 2,
      y: LOGICAL_H - 76,
      targetX: LOGICAL_W / 2,
      targetY: LOGICAL_H - 76,
      vx: 0,
      tilt: 0,
      squashX: 1,
      squashY: 1,
      invulnTimer: 0,
      dizzyTimer: 0,
      trail: []
    },
    keys: { left: false, right: false, up: false, down: false },
    pointerActive: false,
    dragOffsetX: 0,
    dragOffsetY: 0,

    orbs: [],
    particles: [],
    shards: [],
    rings: [],
    popups: [],
    skyFireworks: [],
    starsBg: [],

    lastSummary: null
  };

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function loadBestRecord() {
    try {
      const raw = localStorage.getItem(Data.STORAGE_KEY);
      if (!raw) return null;
      const p = JSON.parse(raw);
      return p && typeof p === "object" ? p : null;
    } catch (e) {
      return null;
    }
  }

  function loadSelectedSkinId(best) {
    try {
      const saved = localStorage.getItem(SKIN_STORAGE_KEY);
      const found = Data.SKINS.find((s) => s.id === saved && s.unlockRule(best));
      return found ? found.id : "classic-pearl";
    } catch (e) {
      return "classic-pearl";
    }
  }

  function saveSelectedSkinId(id) {
    state.selectedSkinId = id;
    try {
      localStorage.setItem(SKIN_STORAGE_KEY, id);
    } catch (e) {}
  }

  function initBgStars() {
    state.starsBg = [];
    for (let i = 0; i < 38; i++) {
      state.starsBg.push({
        x: Math.random() * LOGICAL_W,
        y: 34 + Math.random() * (LOGICAL_H - 120),
        r: 0.9 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        gold: i % 3 === 0
      });
    }
  }

  function syncSoundBtn() {
    if (!AudioFX || !els.soundToggleBtn) return;
    const muted = AudioFX.isMuted();
    els.soundLabel.textContent = muted ? "🔇 靜音中" : "🔊 輕柔音效";
    els.soundToggleBtn.setAttribute("aria-pressed", String(!muted));
    els.soundToggleBtn.classList.toggle("is-muted", muted);
  }

  function switchView(name) {
    state.view = name;
    els.viewStart.hidden = name !== "start";
    els.viewPlay.hidden = name !== "play";
    els.viewOver.hidden = name !== "over";
  }

  function renderSkinPicker() {
    if (!els.skinGrid) return;
    const best = loadBestRecord();
    state.selectedSkinId = loadSelectedSkinId(best);
    els.skinGrid.innerHTML = "";

    Data.SKINS.forEach((skin) => {
      const unlocked = skin.unlockRule(best);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.disabled = !unlocked;
      btn.className =
        "skin-btn" +
        (skin.id === state.selectedSkinId ? " is-active" : "") +
        (unlocked ? "" : " is-locked");

      const dot = document.createElement("span");
      dot.className = "skin-preview-dot";
      if (unlocked) {
        dot.style.background = skin.bodyFill;
        dot.textContent = skin.crown ? "👑" : "🎉";
      } else {
        dot.style.background = "rgba(255,255,255,0.14)";
        dot.textContent = "?";
      }

      const nm = document.createElement("span");
      nm.className = "skin-btn-name";
      nm.textContent = unlocked ? skin.name : "？？？待解鎖";

      const sub = document.createElement("span");
      sub.className = "skin-btn-sub";
      sub.textContent = unlocked ? (skin.id === state.selectedSkinId ? "✓ 已裝備" : "點選切換") : skin.unlockLabel;

      btn.appendChild(dot);
      btn.appendChild(nm);
      btn.appendChild(sub);

      if (unlocked) {
        btn.addEventListener("click", () => {
          if (AudioFX) AudioFX.playSelect(0);
          saveSelectedSkinId(skin.id);
          renderSkinPicker();
        });
      }
      els.skinGrid.appendChild(btn);
    });
  }

  function renderStartBestBanner() {
    if (!els.bestBanner) return;
    const best = loadBestRecord();
    if (best && best.bestScore > 0) {
      els.bestBanner.textContent = `🏆 歷史最高：${best.bestScore} 分 ・ 最長 ${best.bestSeconds.toFixed(1)} 秒 ・ ${best.bestTitle}`;
      els.bestBanner.hidden = false;
    } else {
      els.bestBanner.textContent = "💡 提示：貼身擦過 Flag 可觸發「極限閃避 +Combo」高分加成！";
      els.bestBanner.hidden = false;
    }
  }

  function renderRankCatalog() {
    if (!els.catalogGrid || !window.BobaPassport) return;
    window.BobaPassport.renderCollectibleCatalog(els.catalogGrid, Data.RANK_TIERS, {
      collectionKey: "flag-dodge",
      progressEl: els.catalogProgressText,
      getSvg: (tier) => Data.RANK_SVGS[tier.svgKey] || Data.RANK_SVGS.hero,
      getSerial: (tier, unlocked) =>
        unlocked ? (tier.minScore > 0 ? `達 ${tier.minScore.toLocaleString("en-US")} 分以上` : "基礎參與解鎖") : "跨年稱號待解鎖",
      getName: (tier) => tier.name,
      getSubtitle: (tier) => tier.badge,
      getDescription: (tier) => tier.comment,
      isSsrFn: (tier) => Boolean(tier.isSsr),
      lockedTitle: (tier) => (tier.isSsr ? "？？？【隱藏跨年傳說】" : "？？？【尚未解鎖】"),
      lockedSub: () => "達成對應跨年閃避分數後點亮",
      lockedDesc: () => "遊玩《新年 Flag 躲避球》努力撐進跨年倒數並刷新分數，即可解鎖這枚跨年稱號徽章！"
    });
  }

  function getCurrentStage() {
    let cur = Data.STAGES[0];
    for (let i = 0; i < Data.STAGES.length; i++) {
      if (state.elapsed >= Data.STAGES[i].minTime) cur = Data.STAGES[i];
    }
    return cur;
  }

  function syncHud(stage) {
    const hpPct = Math.max(0, Math.min(100, Math.round(state.hp)));
    if (els.hudHpText) els.hudHpText.textContent = `${hpPct}%`;
    if (els.hudHpFill) {
      els.hudHpFill.style.width = `${hpPct}%`;
      els.hudHpFill.classList.toggle("is-danger", hpPct <= 35);
    }
    if (els.hudStagePill) els.hudStagePill.textContent = stage.bannerText;
    if (els.hudScoreText) els.hudScoreText.textContent = `${Math.floor(state.score)}`;
    if (els.hudComboText) els.hudComboText.textContent = `${state.combo}`;
    if (els.hudTimeText) els.hudTimeText.textContent = `${state.elapsed.toFixed(1)}s`;

    if (els.hudBuffsRow) {
      const buffs = [];
      if (state.shieldCharges > 0) buffs.push(`<span class="buff-badge">🛡️ 煙火護盾 ×${state.shieldCharges}</span>`);
      if (state.slowTimer > 0) buffs.push(`<span class="buff-badge">⏳ 子彈緩速 ${state.slowTimer.toFixed(1)}s</span>`);
      if (state.magnetTimer > 0) buffs.push(`<span class="buff-badge">🧲 許願磁鐵 ${state.magnetTimer.toFixed(1)}s</span>`);
      els.hudBuffsRow.innerHTML = buffs.join("");
    }
  }

  function addPopup(x, y, text, color) {
    state.popups.push({ x, y, vy: -46, life: 0.9, maxLife: 0.9, text, color });
  }

  function spawnRadialBurst(x, y, color, count) {
    const total = prefersReducedMotion() ? Math.min(6, count) : count;
    for (let i = 0; i < total; i++) {
      const ang = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.35;
      const spd = 75 + Math.random() * 145;
      state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.5 + Math.random() * 3.5,
        color,
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.8
      });
    }
    state.rings.push({ x, y, r: 12, maxR: 78, color, life: 0.42, maxLife: 0.42 });
  }

  function spawnSkyFirework(x, y) {
    if (prefersReducedMotion()) return;
    const palette = ["#F4CE7C", "#E88C8E", "#A9D6B9", "#DFBFE8", "#FFF9EA"];
    const baseColor = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < 16; i++) {
      const ang = (Math.PI * 2 * i) / 16;
      const spd = 55 + Math.random() * 95;
      state.skyFireworks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2 + Math.random() * 2,
        color: baseColor,
        life: 0.7 + Math.random() * 0.35,
        maxLife: 1.05
      });
    }
  }

  function spawnShards(x, y, text) {
    if (prefersReducedMotion()) return;
    const chars = Array.from(String(text || "FLAG"));
    for (let i = 0; i < chars.length; i++) {
      const ang = -Math.PI + (Math.PI * 2 * i) / Math.max(1, chars.length);
      const spd = 85 + Math.random() * 110;
      state.shards.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        rot: (Math.random() - 0.5) * 0.8,
        vrot: (Math.random() - 0.5) * 6,
        char: chars[i],
        life: 0.72,
        maxLife: 0.72
      });
    }
  }

  function measurePillWidth(text, fontSpec, minW, pad) {
    if (!ctx) return Math.max(minW, String(text).length * 15 + pad);
    ctx.save();
    ctx.font = fontSpec;
    const w = Math.ceil(ctx.measureText(String(text || "")).width) + pad;
    ctx.restore();
    return Math.max(minW, w);
  }

  function pickClearX(w, topZoneY) {
    const margin = w / 2 + 12;
    const span = Math.max(20, LOGICAL_W - margin * 2);
    let bestX = margin + Math.random() * span;
    for (let attempt = 0; attempt < 6; attempt++) {
      const candidate = margin + Math.random() * span;
      const overlaps = state.orbs.some((o) => {
        if (o.y > topZoneY) return false;
        return Math.abs(o.x - candidate) < (o.w + w) * 0.54;
      });
      if (!overlaps) return candidate;
      bestX = candidate;
    }
    return bestX;
  }

  function makeFlagOrb(text, x, y, w, vy, extra) {
    const cfg = extra || {};
    return Object.assign(
      {
        type: "flag",
        pattern: "curve-float",
        text,
        badge: "",
        x,
        anchorX: x,
        y,
        w,
        h: 44,
        vx: 0,
        vy,
        vxPhase: Math.random() * Math.PI * 2,
        swayAmp: 0,
        rot: (Math.random() - 0.5) * 0.06,
        pauseTimer: 0,
        pausedDone: false,
        edgeWarnTimer: 0,
        nearMissed: false
      },
      cfg
    );
  }

  function buildBossQueue() {
    const idxs = (Data.BOSS_FLAGS || []).map((_, i) => i);
    for (let i = idxs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = idxs[i];
      idxs[i] = idxs[j];
      idxs[j] = tmp;
    }
    return idxs;
  }

  function recordFlagDodge(text) {
    state.dodgedCount += 1;
    if (text) {
      state.dodgeCountsByFlag[text] = (state.dodgeCountsByFlag[text] || 0) + 1;
    }
  }

  function computeMostDodgedFlag() {
    const entries = Object.entries(state.dodgeCountsByFlag || {});
    if (!entries.length) {
      return { text: "", count: 0 };
    }
    let maxCount = 0;
    entries.forEach(([, cnt]) => {
      if (cnt > maxCount) maxCount = cnt;
    });
    const topCandidates = entries.filter(([, cnt]) => cnt === maxCount).map(([txt]) => txt);
    const chosenText = topCandidates[Math.floor(Math.random() * topCandidates.length)] || entries[0][0];
    return { text: chosenText, count: maxCount };
  }

  function triggerNextBossWarning() {
    if (!Array.isArray(Data.BOSS_FLAGS) || !Data.BOSS_FLAGS.length) return;
    if (!Array.isArray(state.bossQueue) || state.bossQueue.length === 0) {
      state.bossQueue = buildBossQueue();
    }
    const bossIdx = state.bossQueue.shift();
    const boss = Data.BOSS_FLAGS[bossIdx];
    state.bossCursor += 1;
    const bossGap = state.elapsed >= 40 ? 13.5 : 15.5;
    state.nextBossTime += bossGap;
    const dir = Math.random() < 0.5 ? 1 : -1;
    const targetY = Math.round(LOGICAL_H * (0.52 + Math.random() * 0.2));
    state.bossWarning = {
      boss,
      timer: 1.4,
      maxTimer: 1.4,
      dir,
      targetY
    };
    if (AudioFX && AudioFX.playBossWarning) AudioFX.playBossWarning();
  }

  function spawnBossFromWarning(warn) {
    const boss = warn.boss;
    const speedScale = getSpeedScale();
    const w = Math.min(LOGICAL_W - 34, measurePillWidth(boss.title, '900 17px "Zen Maru Gothic", "Noto Sans TC", sans-serif', 248, 52));
    const h = 76;
    const isSideCharge = boss.behavior === "side-charge";
    const startX = isSideCharge ? (warn.dir > 0 ? w / 2 + 12 : LOGICAL_W - w / 2 - 12) : LOGICAL_W / 2;
    const startY = isSideCharge ? warn.targetY : -52;
    state.orbs.push({
      type: "boss",
      behavior: boss.behavior,
      badge: boss.badge,
      text: boss.title,
      sub: boss.sub,
      hpDamage: boss.hpDamage || 38,
      x: startX,
      anchorX: startX,
      y: startY,
      w,
      h,
      vx: isSideCharge ? warn.dir * 195 * Math.min(1.25, speedScale) : 0,
      vy: isSideCharge ? 0 : (boss.behavior === "pendulum" ? 128 : 172) * Math.min(1.25, speedScale),
      vxPhase: 0,
      swayAmp: boss.behavior === "pendulum" ? 110 : 0,
      pauseTimer: boss.behavior === "hover-slam" ? 0.58 : 0,
      pausedDone: false,
      edgeWarnTimer: isSideCharge ? 0.85 : 0,
      warnSide: warn.dir > 0 ? "left" : "right",
      nearMissed: false,
      didHit: false
    });
  }

  function getSpeedScale() {
    // Fair capped curve so skilled players can continually dodge and push records!
    return Math.min(1.35, 1 + state.elapsed * 0.007);
  }

  function getSpawnIntervalMs(stage) {
    return Math.max(380, stage.spawnIntervalMs / (1 + Math.max(0, state.elapsed - 28) * 0.01));
  }

  function spawnWaveObjects(stage) {
    const isStorm = stage.id === "stage-0000" || stage.id === "stage-hell";
    const speedScale = getSpeedScale();

    // Even when a Boss Flag is active, keep smaller Flags, heals & powerups flowing simultaneously!
    const healReady = state.elapsed - state.lastHealTime >= 6.5 && state.hp < 95;
    const healChance = isStorm ? 0.08 : 0.095;
    const rollPickup = Math.random();

    if (isStorm && rollPickup < 0.12) {
      const w = 138;
      state.orbs.push({
        type: "star",
        text: Data.LUCKY_STAR.label,
        x: pickClearX(w, 130),
        y: -40,
        w,
        h: 46,
        vx: 0,
        vy: stage.speedMin * 0.86 * speedScale,
        vxPhase: Math.random() * Math.PI * 2,
        swayAmp: 34
      });
      return;
    }
    if (rollPickup < 0.11) {
      const pw = Data.POWERUPS[Math.floor(Math.random() * Data.POWERUPS.length)];
      state.orbs.push({
        type: "powerup",
        kind: pw.kind,
        icon: pw.icon,
        text: pw.label,
        x: pickClearX(126, 130),
        y: -38,
        w: 126,
        h: 44,
        vx: 0,
        vy: stage.speedMin * 0.86 * speedScale,
        vxPhase: Math.random() * Math.PI * 2,
        swayAmp: 22
      });
      return;
    }
    if (healReady && Math.random() < healChance * 2.2) {
      state.lastHealTime = state.elapsed;
      const text = Data.HEAL_ORBS[Math.floor(Math.random() * Data.HEAL_ORBS.length)];
      const w = measurePillWidth(text, '800 14.5px "Zen Maru Gothic", "Noto Sans TC", sans-serif', 118, 36);
      state.orbs.push({
        type: "heal",
        text,
        x: pickClearX(w, 130),
        y: -38,
        w,
        h: 44,
        vx: 0,
        vy: stage.speedMin * 0.88 * speedScale,
        vxPhase: Math.random() * Math.PI * 2,
        swayAmp: 20
      });
      return;
    }

    const spawnCount = stage.maxPerWave >= 2 && Math.random() < 0.45 ? 2 : 1;
    const patternPool = state.elapsed > 3.0
      ? ["hover-drop", "side-dash", "twin-gate", "diag-sweep", "curve-float"]
      : ["hover-drop", "curve-float", "side-dash"];
    const pickFlagText = () => Data.TOXIC_FLAGS[Math.floor(Math.random() * Data.TOXIC_FLAGS.length)];
    const flagFont = '900 15px "Zen Maru Gothic", "Noto Sans TC", sans-serif';

    for (let waveIdx = 0; waveIdx < spawnCount; waveIdx++) {
      const pattern = patternPool[Math.floor(Math.random() * patternPool.length)];
      const baseVy = (stage.speedMin + Math.random() * (stage.speedMax - stage.speedMin)) * speedScale;

      if (pattern === "twin-gate" && waveIdx === 0) {
        const gapW = 144;
        const gapX = 110 + Math.random() * (LOGICAL_W - 220);
        const tL = pickFlagText();
        const tR = pickFlagText();
        const wL = measurePillWidth(tL, flagFont, 114, 34);
        const wR = measurePillWidth(tR, flagFont, 114, 34);
        const xL = Math.max(wL / 2 + 10, gapX - gapW / 2 - wL / 2);
        const xR = Math.min(LOGICAL_W - wR / 2 - 10, gapX + gapW / 2 + wR / 2);
        if (xL + wL / 2 < xR - wR / 2 - 80) {
          state.orbs.push(makeFlagOrb(tL, xL, -38, wL, baseVy * 0.88, { pattern: "twin-gate", badge: "⚡", rot: 0 }));
          state.orbs.push(makeFlagOrb(tR, xR, -38, wR, baseVy * 0.88, { pattern: "twin-gate", badge: "⚡", rot: 0 }));
          continue;
        }
      }

      const text = pickFlagText();
      const w = measurePillWidth(text, flagFont, 118, 36);

      if (pattern === "side-dash") {
        const fromLeft = Math.random() < 0.5;
        const laneY = 165 + Math.random() * 215;
        const edgeX = fromLeft ? w / 2 + 10 : LOGICAL_W - w / 2 - 10;
        state.orbs.push(
          makeFlagOrb(text, edgeX, laneY, w, 26, {
            pattern: "side-dash",
            badge: fromLeft ? "▶" : "◀",
            vx: (fromLeft ? 1 : -1) * (150 * Math.min(1.28, speedScale)),
            rot: 0,
            edgeWarnTimer: 0.82,
            warnSide: fromLeft ? "left" : "right"
          })
        );
      } else if (pattern === "hover-drop") {
        const x = pickClearX(w, 145);
        state.orbs.push(
          makeFlagOrb(text, x, -38 - waveIdx * 36, w, baseVy * 0.94, {
            pattern: "hover-drop",
            badge: "⏸",
            pauseTimer: 0.42,
            rot: 0
          })
        );
      } else if (pattern === "diag-sweep") {
        const fromLeft = Math.random() < 0.5;
        const x = fromLeft ? Math.max(w / 2 + 16, 85) : Math.min(LOGICAL_W - w / 2 - 16, LOGICAL_W - 85);
        state.orbs.push(
          makeFlagOrb(text, x, -38 - waveIdx * 32, w, baseVy * 0.86, {
            pattern: "diag-sweep",
            badge: fromLeft ? "↘" : "↙",
            vx: (fromLeft ? 1 : -1) * (76 + Math.random() * 34) * Math.min(1.25, speedScale),
            rot: (fromLeft ? 1 : -1) * 0.04
          })
        );
      } else {
        const x = pickClearX(w, 140);
        state.orbs.push(
          makeFlagOrb(text, x, -38 - waveIdx * 34, w, baseVy * 0.92, {
            pattern: "curve-float",
            swayAmp: Math.max(24, stage.swayFactor),
            rot: (Math.random() - 0.5) * 0.04
          })
        );
      }
    }
  }

  function triggerShieldShockwave() {
    if (AudioFX && AudioFX.playShieldBell) AudioFX.playShieldBell();
    spawnRadialBurst(state.player.x, state.player.y, "#F4CE7C", 18);
    addPopup(state.player.x, state.player.y - 38, "🛡️ 煙火護盾彈飛！", "#FFF4CC");

    state.orbs.forEach((o) => {
      if (o.type === "flag" || o.type === "boss") {
        const dx = o.x - state.player.x;
        const dy = o.y - state.player.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 245) {
          o.knockedVx = (dx >= 0 ? 1 : -1) * 400;
          o.vy = -270;
          o.edgeWarnTimer = 0;
        }
      }
    });
  }

  function updateGame(dt) {
    if (!state.running) return;

    if (state.hitStopTimer > 0) {
      state.hitStopTimer -= dt;
      return;
    }

    state.elapsed += dt;
    state.score += dt * 15;
    if (state.slowTimer > 0) state.slowTimer = Math.max(0, state.slowTimer - dt);
    if (state.magnetTimer > 0) state.magnetTimer = Math.max(0, state.magnetTimer - dt);
    if (state.midnightBannerTimer > 0) state.midnightBannerTimer = Math.max(0, state.midnightBannerTimer - dt);
    if (state.player.invulnTimer > 0) state.player.invulnTimer = Math.max(0, state.player.invulnTimer - dt);
    if (state.player.dizzyTimer > 0) state.player.dizzyTimer = Math.max(0, state.player.dizzyTimer - dt);
    if (state.flashAlpha > 0) state.flashAlpha = Math.max(0, state.flashAlpha - dt * 2.8);
    if (state.shakeFrames > 0) state.shakeFrames -= 1;

    const stage = getCurrentStage();
    if (!state.bossWarning && state.elapsed >= state.nextBossTime) {
      triggerNextBossWarning();
    }
    if (state.bossWarning) {
      state.bossWarning.timer -= dt;
      if (state.bossWarning.timer <= 0) {
        const w = state.bossWarning;
        state.bossWarning = null;
        spawnBossFromWarning(w);
      }
    }

    if (stage.id === "stage-0000" && !state.enteredMidnight) {
      state.enteredMidnight = true;
      state.midnightBannerTimer = 2.6;
      if (AudioFX && AudioFX.playFireworkPop) AudioFX.playFireworkPop();
      spawnSkyFirework(110, 120);
      spawnSkyFirework(310, 140);
      // Guarantee immediate celebratory 2027 Lucky Star spawn!
      state.orbs.push({
        type: "star",
        text: Data.LUCKY_STAR.label,
        x: LOGICAL_W / 2 + (Math.random() - 0.5) * 120,
        y: -36,
        w: 124,
        h: 42,
        vy: 195,
        vxPhase: 0,
        swayAmp: 34
      });
    }

    // Sky ambient NYE fireworks in stage 2 & 3
    if (stage.id !== "stage-2357") {
      state.fireworkAccMs += dt * 1000;
      const interval = stage.id === "stage-0000" ? 680 : 1450;
      if (state.fireworkAccMs >= interval) {
        state.fireworkAccMs = 0;
        spawnSkyFirework(60 + Math.random() * (LOGICAL_W - 120), 65 + Math.random() * 145);
      }
    }

    // Keyboard movement (instant response)
    const keySpd = 350;
    let moveX = 0;
    let moveY = 0;
    if (state.keys.left) moveX -= 1;
    if (state.keys.right) moveX += 1;
    if (state.keys.up) moveY -= 1;
    if (state.keys.down) moveY += 1;
    if (moveX !== 0 || moveY !== 0) {
      state.player.targetX = state.player.x + moveX * keySpd * dt;
      state.player.targetY = state.player.y + moveY * keySpd * 0.72 * dt;
    }

    const prevX = state.player.x;
    state.player.targetX = Math.max(28, Math.min(LOGICAL_W - 28, state.player.targetX));
    state.player.targetY = Math.max(LOGICAL_H * 0.36, Math.min(LOGICAL_H - 36, state.player.targetY));

    const followFactor = Math.min(1, dt * 24);
    state.player.x += (state.player.targetX - state.player.x) * followFactor;
    state.player.y += (state.player.targetY - state.player.y) * followFactor;

    const instVx = (state.player.x - prevX) / Math.max(0.001, dt);
    state.player.vx = instVx;
    state.player.tilt = Math.max(-0.34, Math.min(0.34, instVx * 0.0011));
    const stretch = Math.min(0.18, Math.abs(instVx) * 0.00035);
    state.player.squashX = 1 + stretch;
    state.player.squashY = 1 - stretch * 0.65;

    state.player.trail.push({ x: state.player.x, y: state.player.y, life: 0.24 });
    state.player.trail.forEach((tr) => { tr.life -= dt; });
    state.player.trail = state.player.trail.filter((tr) => tr.life > 0);

    // Spawn timer (scaled during slow-motion + continuous difficulty escalation)
    const timeMult = state.slowTimer > 0 ? 0.42 : 1;
    state.spawnAccMs += dt * 1000 * timeMult;
    if (state.spawnAccMs >= getSpawnIntervalMs(stage)) {
      state.spawnAccMs = 0;
      spawnWaveObjects(stage);
    }

    // Orbs physics & collisions
    const px = state.player.x;
    const py = state.player.y;
    const nextOrbs = [];

    for (let i = 0; i < state.orbs.length; i++) {
      const o = state.orbs[i];

      // Magnet attraction for heal orbs & lucky star
      if (state.magnetTimer > 0 && (o.type === "heal" || o.type === "star")) {
        const dxM = px - o.x;
        const dyM = py - o.y;
        const distM = Math.hypot(dxM, dyM);
        if (distM > 1 && distM < 250) {
          o.x += (dxM / distM) * 310 * dt;
          o.y += (dyM / distM) * 310 * dt;
        }
      }

      if (o.knockedVx) {
        o.x += o.knockedVx * dt;
        o.y += o.vy * dt * timeMult;
      } else if (o.edgeWarnTimer && o.edgeWarnTimer > 0) {
        o.edgeWarnTimer -= dt * timeMult;
      } else if (!o.pausedDone && o.pauseTimer > 0 && o.y >= (o.type === "boss" ? 122 : 108)) {
        o.pauseTimer -= dt * timeMult;
        if (o.type === "boss") {
          o.x += (px - o.x) * Math.min(1, dt * 1.4);
        }
        if (o.pauseTimer <= 0) {
          o.pausedDone = true;
        }
      } else {
        if (o.swayAmp) {
          o.vxPhase += dt * (o.type === "boss" ? 1.85 : 2.2) * timeMult;
          o.x += Math.sin(o.vxPhase) * o.swayAmp * dt * timeMult;
        }
        if (o.vx) {
          o.x += o.vx * dt * timeMult;
        }
        o.y += o.vy * dt * timeMult;
      }

      if (o.pattern !== "side-dash" && o.behavior !== "side-charge" && o.pattern !== "diag-sweep" && !o.knockedVx) {
        o.x = Math.max(o.w / 2 + 8, Math.min(LOGICAL_W - o.w / 2 - 8, o.x));
      }

      // Forgiving pill hitbox check
      const halfW = o.w * 0.44;
      const halfH = o.h * 0.42;
      const closestX = Math.max(o.x - halfW, Math.min(px, o.x + halfW));
      const closestY = Math.max(o.y - halfH, Math.min(py, o.y + halfH));
      const distSq = (px - closestX) * (px - closestX) + (py - closestY) * (py - closestY);

      if (o.type === "flag" || o.type === "boss") {
        const isBoss = o.type === "boss";
        const isWarmup = Boolean(o.edgeWarnTimer && o.edgeWarnTimer > 0);
        const hitR = isBoss ? 18 : 15;
        const nearR = isBoss ? 52 : 42;
        if (!isWarmup && !o.knockedVx && distSq <= hitR * hitR) {
          if (state.shieldCharges > 0) {
            state.shieldCharges -= 1;
            triggerShieldShockwave();
            if (isBoss) {
              state.score += 250;
              state.bossDodgedCount += 1;
              addPopup(px, py - 42, "🛡️ 護盾震飛大魔王！+250", "#FFF3B0");
            }
            continue;
          }
          if (state.player.invulnTimer <= 0) {
            const dmg = isBoss ? (o.hpDamage || 45) : 34;
            state.hp = Math.max(0, state.hp - dmg);
            state.combo = 0;
            state.player.invulnTimer = 0.78;
            state.player.dizzyTimer = 0.72;
            state.hitStopTimer = prefersReducedMotion() ? 0 : (isBoss ? 0.08 : 0.055);
            state.shakeFrames = prefersReducedMotion() ? 0 : (isBoss ? 6 : 3);
            state.flashAlpha = prefersReducedMotion() ? 0 : (isBoss ? 0.44 : 0.34);
            if (AudioFX && AudioFX.playFlagCrash) AudioFX.playFlagCrash();
            spawnRadialBurst(px, py, isBoss ? "#F4CE7C" : "#E86F68", isBoss ? 22 : 12);
            spawnShards(o.x, o.y, o.text);
            addPopup(px, py - 34, isBoss ? `💥 魔王暴擊 -${dmg}%!` : `-${dmg}% 立 Flag 了!`, "#FFB5AE");
            if (isBoss) o.didHit = true;
            if (state.hp <= 0) {
              triggerDeathSequence(o.text);
              return;
            }
            continue;
          }
        } else if (!isWarmup && !o.knockedVx && !o.nearMissed && distSq <= nearR * nearR) {
          o.nearMissed = true;
          state.combo += 1;
          if (state.combo > state.maxCombo) state.maxCombo = state.combo;
          state.nearMissCount += 1;
          const bonus = (isBoss ? 95 : 45) + Math.min(state.combo, 15) * 10;
          state.score += bonus;
          if (AudioFX && AudioFX.playNearMiss) AudioFX.playNearMiss();
          addPopup(px, py - 32, `⚡ 極限閃避 +${bonus} COMBO x${state.combo}`, "#FCE08D");
          spawnRadialBurst((px + closestX) / 2, (py + closestY) / 2, "#F6C95E", isBoss ? 10 : 6);
        }
      } else {
        const pickR = 25;
        if (distSq <= pickR * pickR) {
          if (o.type === "heal") {
            state.hp = Math.min(100, state.hp + 16);
            state.healedCount += 1;
            state.combo += 1;
            if (state.combo > state.maxCombo) state.maxCombo = state.combo;
            const pts = 140 + state.combo * 10;
            state.score += pts;
            if (AudioFX && AudioFX.playHealChime) AudioFX.playHealChime();
            spawnRadialBurst(o.x, o.y, "#98C67D", 14);
            addPopup(px, py - 34, `+16% HP ・ +${pts}`, "#B9F0AA");
          } else if (o.type === "powerup") {
            if (o.kind === "shield") {
              state.shieldCharges = Math.min(2, state.shieldCharges + 1);
              if (AudioFX && AudioFX.playShieldBell) AudioFX.playShieldBell();
              addPopup(px, py - 36, "🛡️ 獲得煙火護盾！", "#FFE799");
            } else if (o.kind === "slow") {
              state.slowTimer = 3.2;
              if (AudioFX && AudioFX.playShieldBell) AudioFX.playShieldBell();
              addPopup(px, py - 36, "⏳ 時光緩速 3 秒！", "#E3C8F8");
            } else if (o.kind === "magnet") {
              state.magnetTimer = 5.0;
              if (AudioFX && AudioFX.playShieldBell) AudioFX.playShieldBell();
              addPopup(px, py - 36, "🧲 許願磁鐵啟動！", "#FFE799");
            }
            spawnRadialBurst(o.x, o.y, "#F4CE7C", 16);
          } else if (o.type === "star") {
            state.luckyCount += 1;
            state.combo += 2;
            if (state.combo > state.maxCombo) state.maxCombo = state.combo;
            const mult = Math.max(1, Math.min(5, 1 + Math.floor(state.combo / 4)));
            const pts = 450 * mult;
            state.score += pts;
            if (AudioFX && AudioFX.playFireworkPop) AudioFX.playFireworkPop();
            spawnSkyFirework(90, 120);
            spawnSkyFirework(210, 95);
            spawnSkyFirework(330, 130);
            spawnRadialBurst(px, py, "#F4CE7C", 22);
            addPopup(px, py - 40, `🌟 2027 幸運星！+${pts}`, "#FFF3B0");
          }
          continue;
        }
      }

      const insideY = o.y < LOGICAL_H + 85 && o.y > -135;
      const insideX = o.x > -o.w && o.x < LOGICAL_W + o.w;
      if (insideY && insideX) {
        nextOrbs.push(o);
      } else if (o.type === "flag") {
        recordFlagDodge(o.text);
        state.score += 22;
      } else if (o.type === "boss" && !o.didHit) {
        recordFlagDodge(o.text);
        state.bossDodgedCount += 1;
        state.combo += 2;
        if (state.combo > state.maxCombo) state.maxCombo = state.combo;
        state.score += 350;
        if (AudioFX && AudioFX.playFireworkPop) AudioFX.playFireworkPop();
        spawnSkyFirework(140, 120);
        spawnSkyFirework(280, 115);
        addPopup(LOGICAL_W / 2, LOGICAL_H * 0.44, "👑 閃過大魔王 FLAG！+350", "#FFF3B0");
      }
    }
    state.orbs = nextOrbs;

    // Update particles / rings / shards / popups / fireworks
    const stepArr = (arr, fn) => arr.filter((it) => { it.life -= dt; if (it.life <= 0) return false; fn(it); return true; });
    state.particles = stepArr(state.particles, (p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; });
    state.skyFireworks = stepArr(state.skyFireworks, (f) => { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 75 * dt; });
    state.rings = stepArr(state.rings, (r) => { r.r += ((r.maxR - 12) / r.maxLife) * dt; });
    state.shards = stepArr(state.shards, (s) => { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 260 * dt; s.rot += s.vrot * dt; });
    state.popups = stepArr(state.popups, (pop) => { pop.y += pop.vy * dt; });

    syncHud(stage);
  }

  function drawRoundedPill(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function renderFrame() {
    if (!ctx) return;
    ctx.save();

    if (state.shakeFrames > 0) {
      ctx.translate((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 7);
    }

    // Dusk-plum to warm milk-tea twilight watercolor sky + subtle crescent moon & paper weave
    const sky = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
    sky.addColorStop(0, "#31233F");
    sky.addColorStop(0.55, "#4E384E");
    sky.addColorStop(1, "#795A5D");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Subtle vintage paper linen weave & warm moonlit halo
    ctx.save();
    const moonGlow = ctx.createRadialGradient(LOGICAL_W - 68, 92, 6, LOGICAL_W - 68, 92, 120);
    moonGlow.addColorStop(0, "rgba(250, 240, 200, 0.22)");
    moonGlow.addColorStop(1, "rgba(250, 240, 200, 0)");
    ctx.fillStyle = moonGlow;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    ctx.beginPath();
    ctx.arc(LOGICAL_W - 68, 92, 22, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(250, 241, 200, 0.85)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(LOGICAL_W - 58, 86, 19, 0, Math.PI * 2);
    ctx.fillStyle = "#3E2D46";
    ctx.fill();

    // Vintage engraved crescent moon, radial firework sketch lines & diagonal dusk pattern on canvas
    ctx.strokeStyle = "rgba(250, 241, 200, 0.06)";
    ctx.lineWidth = 1.1;
    for (let gy = 26; gy < LOGICAL_H; gy += 36) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      for (let gx = 0; gx <= LOGICAL_W; gx += 42) {
        ctx.quadraticCurveTo(gx + 21, gy + 7, gx + 42, gy);
      }
      ctx.stroke();
    }
    const drawSkyLineBurst = (bx, by, br) => {
      ctx.save();
      ctx.strokeStyle = "rgba(244, 206, 124, 0.14)";
      ctx.lineWidth = 1.2;
      for (let r = 0; r < 8; r++) {
        const a = (Math.PI * 2 * r) / 8 + 0.2;
        ctx.beginPath();
        ctx.moveTo(bx + Math.cos(a) * 6, by + Math.sin(a) * 6);
        ctx.lineTo(bx + Math.cos(a) * br, by + Math.sin(a) * br);
        ctx.stroke();
      }
      ctx.restore();
    };
    drawSkyLineBurst(74, 152, 24);
    drawSkyLineBurst(LOGICAL_W - 86, 260, 20);
    ctx.restore();

    // Bullet time subtle violet veil
    if (state.slowTimer > 0) {
      ctx.fillStyle = "rgba(182, 146, 224, 0.14)";
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    }

    // Twinkling stars
    state.starsBg.forEach((st) => {
      const a = 0.35 + 0.5 * Math.sin(state.elapsed * 2.5 + st.phase);
      ctx.fillStyle = st.gold ? `rgba(244, 206, 124, ${a})` : `rgba(255, 249, 234, ${a * 0.8})`;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Sky fireworks
    state.skyFireworks.forEach((f) => {
      ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Top NYE swaying string lights + 2026 -> 2027 glow
    const stage = getCurrentStage();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '900 18px "Zen Maru Gothic", "Noto Sans TC", sans-serif';
    ctx.fillStyle = stage.id === "stage-0000" ? "rgba(247, 217, 134, 0.82)" : "rgba(255, 243, 214, 0.25)";
    ctx.fillText(stage.id === "stage-0000" ? "★ HAPPY 2027! ★" : "2026 → 2027", LOGICAL_W / 2, 46);

    ctx.beginPath();
    ctx.moveTo(0, 14);
    for (let lx = 0; lx <= LOGICAL_W; lx += 35) {
      const dip = 8 * Math.sin((lx / LOGICAL_W) * Math.PI * 3 + state.elapsed * 1.4);
      ctx.lineTo(lx, 18 + Math.abs(dip));
    }
    ctx.strokeStyle = "rgba(232, 209, 178, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const bulbColors = ["#F4CE7C", "#E88C8E", "#A9D6B9", "#FFF4D6"];
    const deadRatio = state.dying ? Math.min(1, state.deathElapsed / 1.8) : 0;
    for (let bi = 1; bi < 12; bi++) {
      const bx = bi * 35;
      const by = 18 + Math.abs(8 * Math.sin((bx / LOGICAL_W) * Math.PI * 3 + state.elapsed * 1.4));
      const burntOut = state.dying && bi / 12 < deadRatio;
      ctx.fillStyle = burntOut ? "rgba(70, 56, 78, 0.35)" : bulbColors[bi % bulbColors.length];
      ctx.beginPath();
      ctx.arc(bx, by + 4, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Death world disintegration overlay + jagged fractures
    if (state.dying) {
      const dProg = Math.min(1, state.deathElapsed / 2.2);
      ctx.fillStyle = `rgba(20, 11, 28, ${0.15 + dProg * 0.45})`;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Slowly growing shattering cracks radiating from impact point
      state.worldCracks.forEach((cr) => {
        const lenPct = Math.min(1, state.deathElapsed / cr.growSec);
        ctx.save();
        ctx.strokeStyle = `rgba(255, 198, 175, ${0.72 * (1 - dProg * 0.3)})`;
        ctx.lineWidth = cr.width;
        ctx.beginPath();
        ctx.moveTo(cr.pts[0].x, cr.pts[0].y);
        for (let k = 1; k < cr.pts.length; k++) {
          const segStart = (k - 1) / (cr.pts.length - 1);
          if (lenPct <= segStart) break;
          const local = Math.min(1, (lenPct - segStart) * (cr.pts.length - 1));
          const xk = cr.pts[k - 1].x + (cr.pts[k].x - cr.pts[k - 1].x) * local;
          const yk = cr.pts[k - 1].y + (cr.pts[k].y - cr.pts[k - 1].y) * local;
          ctx.lineTo(xk, yk);
        }
        ctx.stroke();
        ctx.restore();
      });

      // Crumbling slowly falling dead capsules from impact moment
      state.deathOrbs.forEach((doOrb) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, doOrb.alpha);
        ctx.translate(doOrb.x, doOrb.y);
        ctx.rotate(doOrb.rot);
        drawRoundedPill(ctx, -doOrb.w / 2, -20, doOrb.w, 40, 20);
        ctx.fillStyle = "#4A2935";
        ctx.fill();
        ctx.strokeStyle = "rgba(232, 140, 142, 0.7)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 224, 220, 0.85)";
        ctx.font = '700 13px "Zen Maru Gothic", "Noto Sans TC", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(doOrb.text, 0, 0);
        ctx.restore();
      });
    }

    // Player trail
    const skin = Data.SKINS.find((s) => s.id === state.selectedSkinId) || Data.SKINS[0];
    state.player.trail.forEach((tr) => {
      const ratio = tr.life / 0.24;
      ctx.fillStyle = skin.trailColor;
      ctx.globalAlpha = ratio * 0.45;
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, 17 * ratio, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Orbs (Boss / Flag / Heal / Powerup / 2027 Star) with crystal-clear typography
    state.orbs.forEach((o) => {
      // Side dash warning lane preview before flying horizontally
      if (o.edgeWarnTimer && o.edgeWarnTimer > 0) {
        ctx.save();
        ctx.setLineDash([7, 6]);
        ctx.strokeStyle = o.type === "boss" ? "rgba(244, 206, 124, 0.72)" : "rgba(232, 111, 104, 0.58)";
        ctx.lineWidth = o.type === "boss" ? 3 : 2;
        ctx.beginPath();
        ctx.moveTo(0, o.y);
        ctx.lineTo(LOGICAL_W, o.y);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(o.x, o.y);
      if (o.rot) ctx.rotate(o.rot);
      if (o.pauseTimer > 0 && !o.pausedDone && o.y >= 100) {
        const pulse = 1.07 + 0.03 * Math.sin(state.elapsed * 20);
        ctx.scale(pulse, pulse);
      }

      if (o.type === "boss") {
        // Ultra-clear Giant Boss Flag Card
        const hw = o.w / 2;
        const hh = o.h / 2;
        drawRoundedPill(ctx, -hw, -hh, o.w, o.h, 22);
        ctx.shadowColor = "rgba(232, 111, 104, 0.78)";
        ctx.shadowBlur = 22;
        ctx.fillStyle = "#3E1826";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = "#F4CE7C";
        ctx.stroke();

        // Inner badge pill
        drawRoundedPill(ctx, -98, -hh + 6, 196, 20, 10);
        ctx.fillStyle = "#D84D4A";
        ctx.fill();
        ctx.fillStyle = "#FFFDF9";
        ctx.font = '900 11px "Zen Maru Gothic", "Noto Sans TC", sans-serif';
        ctx.fillText(`${o.badge} · 傷害 -${o.hpDamage || 45}%`, 0, -hh + 16.5);

        // Giant readable Boss Flag resolution text
        ctx.fillStyle = "#FFFDF9";
        ctx.font = '900 17.5px "Zen Maru Gothic", "Noto Sans TC", sans-serif';
        ctx.fillText(o.text, 0, 5);

        // Relatable roast subtext
        ctx.fillStyle = "#FCE5A2";
        ctx.font = '700 11px "Noto Sans TC", sans-serif';
        ctx.fillText(o.sub, 0, 25.5);
        ctx.restore();
        return;
      }

      // Balloon string
      ctx.beginPath();
      ctx.moveTo(0, o.h / 2);
      ctx.quadraticCurveTo(4, o.h / 2 + 7, -2, o.h / 2 + 13);
      ctx.strokeStyle = "rgba(255, 249, 234, 0.42)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const hw = o.w / 2;
      const hh = o.h / 2;
      drawRoundedPill(ctx, -hw, -hh, o.w, o.h, 22);

      if (o.type === "flag") {
        ctx.shadowColor = "rgba(42, 20, 24, 0.34)";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#FFFBF2";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = o.edgeWarnTimer > 0 ? "#E8BC66" : "#CE6B5F";
        ctx.stroke();
        // Inner delicate paper tag hairline
        drawRoundedPill(ctx, -hw + 3.5, -hh + 3.5, o.w - 7, o.h - 7, 18.5);
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(125, 83, 57, 0.25)";
        ctx.stroke();
        ctx.fillStyle = "#5E1D1B";
        ctx.font = '900 15px "Noto Serif TC", "Zen Maru Gothic", "Noto Sans TC", serif';
        const label = o.badge ? `${o.badge} ${o.text}` : o.text;
        ctx.fillText(label, 0, 1);
      } else if (o.type === "heal") {
        ctx.shadowColor = "rgba(28, 46, 22, 0.30)";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#F1F7E7";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = "#7BA35D";
        ctx.stroke();
        drawRoundedPill(ctx, -hw + 3.5, -hh + 3.5, o.w - 7, o.h - 7, 18.5);
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(77, 110, 55, 0.28)";
        ctx.stroke();
        ctx.fillStyle = "#2A4E1A";
        ctx.font = '800 14.5px "Noto Serif TC", "Zen Maru Gothic", "Noto Sans TC", serif';
        ctx.fillText(o.text, 0, 1);
      } else if (o.type === "powerup") {
        ctx.shadowColor = "rgba(229, 188, 102, 0.55)";
        ctx.shadowBlur = 12;
        ctx.fillStyle = "#FFF7DF";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = "#D49B3E";
        ctx.stroke();
        drawRoundedPill(ctx, -hw + 3.5, -hh + 3.5, o.w - 7, o.h - 7, 18.5);
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(148, 100, 32, 0.28)";
        ctx.stroke();
        ctx.fillStyle = "#5F3B05";
        ctx.font = '900 14.5px "Noto Serif TC", "Zen Maru Gothic", "Noto Sans TC", serif';
        ctx.fillText(`${o.icon} ${o.text}`, 0, 1);
      } else {
        ctx.shadowColor = "rgba(244, 206, 124, 0.72)";
        ctx.shadowBlur = 16;
        ctx.fillStyle = "#FBE4A2";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = "#FAF2D6";
        ctx.stroke();
        ctx.fillStyle = "#5C3704";
        ctx.font = '900 15px "Noto Serif TC", "Zen Maru Gothic", "Noto Sans TC", serif';
        ctx.fillText(`🌟 ${o.text}`, 0, 1);
      }
      ctx.restore();
    });

    // Boss telegraph warning banner (crystal-clear full title preview before entry!)
    if (state.bossWarning) {
      const bw = state.bossWarning;
      const pulse = 0.65 + 0.35 * Math.sin(state.elapsed * 22);
      ctx.save();
      drawRoundedPill(ctx, 20, 68, LOGICAL_W - 40, 66, 18);
      ctx.fillStyle = `rgba(66, 20, 32, ${0.88 + pulse * 0.08})`;
      ctx.fill();
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = "#F4CE7C";
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#F4CE7C";
      ctx.font = '900 12px "Zen Maru Gothic", "Noto Sans TC", sans-serif';
      ctx.fillText(`⚠️ 魔王級 FLAG 即將來襲！注意閃避`, LOGICAL_W / 2, 84);
      ctx.fillStyle = "#FFFDF9";
      ctx.font = '900 16.5px "Zen Maru Gothic", "Noto Sans TC", sans-serif';
      ctx.fillText(`『${bw.boss.title}』`, LOGICAL_W / 2, 108);
      ctx.restore();
    }

    // Player Pearl with party hat / slow death body dissolve & soul ascent
    const deathPhase = state.dying ? Math.min(1, state.deathElapsed / 2.3) : 0;
    ctx.save();
    ctx.translate(state.player.x, state.player.y);

    if (state.shieldCharges > 0 && !state.dying) {
      ctx.beginPath();
      ctx.arc(0, 0, 32 + Math.sin(state.elapsed * 7) * 2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(244, 206, 124, 0.22)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#F4CE7C";
      ctx.stroke();
    }

    if (state.dying) {
      ctx.globalAlpha = Math.max(0.16, 1 - Math.max(0, deathPhase - 0.32) * 1.15);
      const deathScale = Math.max(0.76, 1 - deathPhase * 0.22);
      ctx.scale(deathScale, deathScale);
    } else if (state.player.invulnTimer > 0 && Math.floor(state.elapsed * 18) % 2 === 0) {
      ctx.globalAlpha = 0.55;
    }
    ctx.rotate(state.player.tilt);
    ctx.scale(state.player.squashX, state.player.squashY);

    // Pearl body (watercolor pigment + organic broken cream halo + sweet coral cheeks)
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fillStyle = state.dying ? "#45333A" : skin.bodyFill;
    ctx.fill();
    ctx.lineWidth = 2.3;
    ctx.strokeStyle = state.dying ? "#FFB5AE" : "#FAF2D6";
    ctx.stroke();

    if (!state.dying) {
      ctx.save();
      ctx.fillStyle = "rgba(232, 132, 136, 0.62)";
      ctx.beginPath();
      ctx.ellipse(-12, 4, 4.2, 2.3, 0, 0, Math.PI * 2);
      ctx.ellipse(12, 4, 4.2, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Fracture veins directly across dead pearl body
    if (state.dying) {
      ctx.beginPath();
      ctx.moveTo(-14, -14); ctx.lineTo(-3, -4); ctx.lineTo(-10, 6);
      ctx.moveTo(15, -10); ctx.lineTo(4, 2); ctx.lineTo(13, 14);
      ctx.strokeStyle = "#FFD1CC";
      ctx.lineWidth = 1.9;
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-8, -7, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = skin.highlight;
      ctx.globalAlpha = 0.7;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Party hat / Crown (detaches cleanly upon death!)
    if (!state.dying) {
      if (skin.crown) {
        ctx.beginPath();
        ctx.moveTo(-12, -19);
        ctx.lineTo(-8, -32);
        ctx.lineTo(-2, -23);
        ctx.lineTo(0, -34);
        ctx.lineTo(2, -23);
        ctx.lineTo(8, -32);
        ctx.lineTo(12, -19);
        ctx.closePath();
        ctx.fillStyle = skin.hatFill;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#433229";
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-10, -20);
        ctx.lineTo(0, -40);
        ctx.lineTo(10, -20);
        ctx.closePath();
        ctx.fillStyle = skin.hatFill;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#433229";
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -41, 3.8, 0, Math.PI * 2);
        ctx.fillStyle = skin.hatBand;
        ctx.fill();
      }
    }

    // Face eyes & mouth (shocked O + X X dead expression when dying!)
    const faceInk = skin.id === "champagne-gold" && !state.dying ? "#433229" : "#FFFDF9";
    ctx.strokeStyle = faceInk;
    ctx.fillStyle = faceInk;
    ctx.lineWidth = 2.2;
    if (state.dying) {
      ctx.beginPath();
      ctx.moveTo(-10, -7); ctx.lineTo(-4, -1); ctx.moveTo(-4, -7); ctx.lineTo(-10, -1);
      ctx.moveTo(4, -7); ctx.lineTo(10, -1); ctx.moveTo(10, -7); ctx.lineTo(4, -1);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 8, 4.2, 5.2, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (state.player.dizzyTimer > 0) {
      ctx.beginPath();
      ctx.moveTo(-9, -4); ctx.lineTo(-5, -1); ctx.lineTo(-9, 2);
      ctx.moveTo(9, -4); ctx.lineTo(5, -1); ctx.lineTo(9, 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-7, -1, 2.3, 0, Math.PI * 2);
      ctx.arc(7, -1, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 4, 3.5, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
    ctx.restore();

    // Detached tumbling party hat + ascending translucent angel-pearl soul during death cinematic
    if (state.dying && state.hatFly) {
      const hf = state.hatFly;
      ctx.save();
      ctx.globalAlpha = Math.max(0, hf.alpha);
      ctx.translate(hf.x, hf.y);
      ctx.rotate(hf.rot);
      ctx.beginPath();
      ctx.moveTo(-10, 8);
      ctx.lineTo(0, -12);
      ctx.lineTo(10, 8);
      ctx.closePath();
      ctx.fillStyle = skin.hatFill;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#433229";
      ctx.stroke();
      ctx.restore();
    }
    if (state.dying && state.soulRise) {
      const sr = state.soulRise;
      ctx.save();
      ctx.globalAlpha = Math.max(0, sr.alpha);
      ctx.translate(sr.x, sr.y);
      // Halo
      ctx.beginPath();
      ctx.ellipse(0, -24, 14, 4.5, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "#FCE08D";
      ctx.lineWidth = 2.4;
      ctx.stroke();
      // Translucent Ghost Boba Soul
      ctx.beginPath();
      ctx.arc(0, 0, 16, Math.PI, 0);
      ctx.lineTo(16, 15);
      ctx.quadraticCurveTo(8, 10, 0, 15);
      ctx.quadraticCurveTo(-8, 10, -16, 15);
      ctx.closePath();
      ctx.fillStyle = "rgba(255, 249, 234, 0.72)";
      ctx.fill();
      ctx.fillStyle = "#433229";
      ctx.beginPath();
      ctx.arc(-5, -1, 1.8, 0, Math.PI * 2);
      ctx.arc(5, -1, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (state.dying && !state.deathCardShown) {
      const fadeIn = Math.min(1, state.deathElapsed / 0.45);
      ctx.save();
      ctx.globalAlpha = fadeIn;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      drawRoundedPill(ctx, 36, 78, LOGICAL_W - 72, 68, 20);
      ctx.fillStyle = "rgba(42, 16, 30, 0.84)";
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = "#E88C8E";
      ctx.stroke();
      ctx.fillStyle = "#FFB5AE";
      ctx.font = '900 18px "Zen Maru Gothic", "Noto Sans TC", sans-serif';
      ctx.fillText("💔 2027 宣告破功…", LOGICAL_W / 2, 100);
      ctx.fillStyle = "#FFFDF9";
      ctx.font = '700 12.5px "Noto Sans TC", sans-serif';
      ctx.fillText(`被「${state.fatalCause}」正面擊沉！`, LOGICAL_W / 2, 126);
      ctx.restore();
    }

    // Expanding shock rings, particles, shattered text shards & floating popups
    state.rings.forEach((r) => {
      ctx.globalAlpha = Math.max(0, (r.life / r.maxLife) * 0.8);
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.stroke();
    });
    state.particles.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    state.shards.forEach((s) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.fillStyle = "#FFC4BD";
      ctx.font = '900 15px "Zen Maru Gothic", "Noto Sans TC", sans-serif';
      ctx.fillText(s.char, 0, 0);
      ctx.restore();
    });
    ctx.globalAlpha = 1;

    state.popups.forEach((pop) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, pop.life / pop.maxLife));
      ctx.textAlign = "center";
      ctx.font = '900 14px "Zen Maru Gothic", "Noto Sans TC", sans-serif';
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(36, 25, 53, 0.85)";
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    });

    // Coral/red impact flash
    if (state.flashAlpha > 0) {
      ctx.fillStyle = `rgba(232, 111, 104, ${state.flashAlpha})`;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    }

    ctx.restore();
  }

  function gameLoop(ts) {
    if (!state.running && !state.dying) return;
    const rawDt = state.lastFrameTs ? (ts - state.lastFrameTs) / 1000 : 0.016;
    state.lastFrameTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, rawDt));

    if (state.dying) {
      updateDeathSequence(dt);
      if (state.dying) {
        renderFrame();
        state.rafId = requestAnimationFrame(gameLoop);
      }
      return;
    }

    updateGame(dt);
    if (state.running || state.dying) {
      renderFrame();
      state.rafId = requestAnimationFrame(gameLoop);
    }
  }

  function triggerDeathSequence(fatalText) {
    state.running = false;
    state.dying = true;
    state.deathElapsed = 0;
    state.deathDuration = prefersReducedMotion() ? 0.45 : 3.65;
    state.deathCardShown = false;
    state.deathStamped = false;
    state.deathFinalScore = Math.floor(state.score);
    state.deathFinalSec = Number(state.elapsed.toFixed(1));
    state.fatalCause = fatalText || "過量新年毒 Flag";
    state.mostDodgedFlag = computeMostDodgedFlag();
    state.bossWarning = null;
    state.player.dizzyTimer = 4.0;
    state.player.invulnTimer = 0;
    syncHud(getCurrentStage());

    if (AudioFX && AudioFX.playDeathJingle) AudioFX.playDeathJingle();

    // Act 1 (0..2.3s): Let player WATCH character die & world crack/crumble unobstructed!
    const px = state.player.x;
    const py = state.player.y;
    state.worldCracks = [];
    for (let ci = 0; ci < 9; ci++) {
      const ang = (Math.PI * 2 * ci) / 9 + (Math.random() - 0.5) * 0.35;
      const pts = [{ x: px, y: py }];
      let cx = px;
      let cy = py;
      for (let seg = 1; seg <= 4; seg++) {
        const dist = 48 + Math.random() * 58;
        const jAng = ang + (Math.random() - 0.5) * 0.65;
        cx += Math.cos(jAng) * dist;
        cy += Math.sin(jAng) * dist;
        pts.push({ x: cx, y: cy });
      }
      state.worldCracks.push({ pts, width: 1.4 + (ci % 2) * 0.8, growSec: 0.9 + Math.random() * 0.7 });
    }

    // Freeze & crumble active screen flags slowly
    state.deathOrbs = state.orbs.map((o) => ({
      x: o.x,
      y: o.y,
      w: Math.min(200, o.w || 130),
      text: o.text,
      rot: o.rot || 0,
      vx: (Math.random() - 0.5) * 32,
      vy: 28 + Math.random() * 34,
      vrot: (Math.random() - 0.5) * 0.9,
      alpha: 0.95
    }));
    state.orbs = [];

    state.hatFly = {
      x: px,
      y: py - 24,
      vx: (Math.random() < 0.5 ? -1 : 1) * 78,
      vy: -145,
      rot: 0,
      alpha: 1
    };
    state.soulRise = {
      x: px,
      y: py - 10,
      alpha: 0
    };

    spawnRadialBurst(px, py, "#FFB5AE", 22);

    if (els.deathCauseText) els.deathCauseText.textContent = `被「${state.fatalCause}」正面破防啦！`;
    if (els.deathMostDodged) {
      const md = state.mostDodgedFlag || { text: "", count: 0 };
      els.deathMostDodged.textContent = md.count > 0
        ? `🛡️ 本局閃最多：「${md.text}」（共閃 ${md.count} 次）`
        : "💨 還沒來得及閃掉 Flag 就倒地了";
    }
    if (els.deathTickScore) els.deathTickScore.textContent = "0";
    if (els.deathTickSec) els.deathTickSec.textContent = "0.0s";
    if (els.deathStampSeal) els.deathStampSeal.classList.remove("is-stamped");
    if (els.deathStatusLine) els.deathStatusLine.textContent = "⚖️ 正在核算你的 2027 閃避戰績…";
    if (els.deathOverlay) els.deathOverlay.hidden = true;
    if (els.arenaSkipBtn) els.arenaSkipBtn.hidden = false;

    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.lastFrameTs = 0;
    state.rafId = requestAnimationFrame(gameLoop);
  }

  function updateDeathSequence(dt) {
    state.deathElapsed += dt;
    const progress = Math.min(1, state.deathElapsed / Math.max(0.05, state.deathDuration));

    // Animate Act 1 Canvas disintegration: falling crumbling flags, flying hat, ascending soul, drifting stardust
    if (state.shakeFrames > 0) state.shakeFrames -= 1;
    if (state.flashAlpha > 0) state.flashAlpha = Math.max(0, state.flashAlpha - dt * 1.4);
    state.player.tilt = Math.sin(state.deathElapsed * (progress < 0.35 ? 16 : 5)) * (progress < 0.35 ? 0.28 : 0.12);

    if (state.hatFly) {
      state.hatFly.x += state.hatFly.vx * dt;
      state.hatFly.y += state.hatFly.vy * dt;
      state.hatFly.vy += 170 * dt;
      state.hatFly.rot += 3.6 * dt;
      state.hatFly.alpha = Math.max(0, state.hatFly.alpha - dt * 0.42);
    }
    if (state.soulRise) {
      if (state.deathElapsed < 2.6) state.soulRise.y -= 36 * dt;
      state.soulRise.x = state.player.x + Math.sin(state.deathElapsed * 3.5) * 14;
      state.soulRise.alpha = state.deathElapsed < 0.45 ? state.deathElapsed / 0.45 : Math.max(0.28, 1 - Math.max(0, progress - 0.55) * 1.4);
    }
    state.deathOrbs.forEach((dOrb) => {
      dOrb.x += dOrb.vx * dt;
      dOrb.y += dOrb.vy * dt;
      dOrb.rot += dOrb.vrot * dt;
      dOrb.alpha = Math.max(0, dOrb.alpha - dt * 0.45);
    });

    const stepArr = (arr, fn) => arr.filter((it) => { it.life -= dt; if (it.life <= 0) return false; fn(it); return true; });
    state.particles = stepArr(state.particles, (p) => { p.x += p.vx * dt * 0.5; p.y += p.vy * dt * 0.5; p.vy += 45 * dt; });
    state.rings = stepArr(state.rings, (r) => { r.r += ((r.maxR - 12) / (r.maxLife * 1.6)) * dt; });
    state.shards = stepArr(state.shards, (s) => { s.x += s.vx * dt * 0.55; s.y += s.vy * dt * 0.55; s.vy += 110 * dt; s.rot += s.vrot * dt * 0.5; });
    state.popups = stepArr(state.popups, (pop) => { pop.y += pop.vy * dt * 0.4; });

    // Ambient dissolving stardust around dying pearl
    if (!prefersReducedMotion() && Math.random() < 0.38) {
      state.particles.push({
        x: state.player.x + (Math.random() - 0.5) * 34,
        y: state.player.y + (Math.random() - 0.5) * 30,
        vx: (Math.random() - 0.5) * 26,
        vy: -24 - Math.random() * 28,
        r: 1.8 + Math.random() * 2.2,
        color: Math.random() < 0.5 ? "#FCE08D" : "#FFB5AE",
        life: 0.9,
        maxLife: 0.9
      });
    }

    // Act 2: After 2.2s slow death showcase, reveal translucent settlement card AND keep it open until user clicks!
    const revealAt = prefersReducedMotion() ? 0.15 : 2.2;
    if (!state.deathCardShown && state.deathElapsed >= revealAt) {
      state.deathCardShown = true;
      if (els.deathOverlay) els.deathOverlay.hidden = false;
      if (els.arenaSkipBtn) els.arenaSkipBtn.hidden = true;
    }

    if (state.deathCardShown) {
      const cardSec = Math.max(0, state.deathElapsed - revealAt);
      const countDur = prefersReducedMotion() ? 0.1 : 0.85;
      const ease = 1 - Math.pow(1 - Math.min(1, cardSec / countDur), 3);
      if (els.deathTickScore) els.deathTickScore.textContent = `${Math.round(state.deathFinalScore * ease)}`;
      if (els.deathTickSec) els.deathTickSec.textContent = `${(state.deathFinalSec * ease).toFixed(1)}s`;

      if (!state.deathStamped && cardSec >= (prefersReducedMotion() ? 0.05 : 0.55)) {
        state.deathStamped = true;
        if (els.deathStampSeal) els.deathStampSeal.classList.add("is-stamped");
        if (els.deathStatusLine) els.deathStatusLine.textContent = "🏅 結算完成！點擊下方查看你的 4:5 戰績圖卡";
        if (AudioFX && AudioFX.playStampThud) AudioFX.playStampThud();
      }
    }
  }

  function skipToSettlementCard() {
    if (!state.dying) return;
    if (!state.deathCardShown) {
      state.deathElapsed = 3.2;
      state.deathCardShown = true;
      state.deathStamped = true;
      if (els.arenaSkipBtn) els.arenaSkipBtn.hidden = true;
      if (els.deathOverlay) els.deathOverlay.hidden = false;
      if (els.deathTickScore) els.deathTickScore.textContent = `${state.deathFinalScore}`;
      if (els.deathTickSec) els.deathTickSec.textContent = `${state.deathFinalSec}s`;
      if (els.deathStampSeal) els.deathStampSeal.classList.add("is-stamped");
      if (els.deathStatusLine) els.deathStatusLine.textContent = "🏅 結算完成！點擊下方查看你的 4:5 戰績圖卡";
      return;
    }
    finishDeathToGameOver();
  }

  function finishDeathToGameOver() {
    if (!state.dying) return;
    state.dying = false;
    if (els.deathOverlay) els.deathOverlay.hidden = true;
    if (els.arenaSkipBtn) els.arenaSkipBtn.hidden = true;
    finishGame();
  }

  function saveGameOutcome(score, seconds, maxCombo, dodgedCount, rank) {
    const prev = loadBestRecord();
    const newlyUnlockedSkins = [];
    const payload = {
      bestScore: prev ? Math.max(prev.bestScore || 0, score) : score,
      bestSeconds: prev ? Math.max(prev.bestSeconds || 0, seconds) : seconds,
      bestCombo: prev ? Math.max(prev.bestCombo || 0, maxCombo) : maxCombo,
      bestDodged: prev ? Math.max(prev.bestDodged || 0, dodgedCount) : dodgedCount,
      bestRankId: rank.id,
      bestTitle: rank.name,
      lastScore: score,
      gamesPlayed: (prev && prev.gamesPlayed ? prev.gamesPlayed : 0) + 1,
      updatedAt: new Date().toISOString()
    };
    if (prev && (prev.bestScore || 0) >= payload.bestScore && prev.bestTitle) {
      payload.bestRankId = prev.bestRankId;
      payload.bestTitle = prev.bestTitle;
    }

    Data.SKINS.forEach((skin) => {
      if (!skin.unlockRule(prev) && skin.unlockRule(payload)) {
        newlyUnlockedSkins.push(skin.name);
      }
    });

    try {
      localStorage.setItem(Data.STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}

    if (window.BobaPassport) {
      if (typeof window.BobaPassport.recordUnlock === "function") {
        window.BobaPassport.recordUnlock("flag-dodge", rank.id);
      }
      if (typeof window.BobaPassport.refreshAllPassportViews === "function") {
        window.BobaPassport.refreshAllPassportViews();
      }
    }
    return newlyUnlockedSkins;
  }

  function finishGame() {
    state.running = false;
    if (state.rafId) cancelAnimationFrame(state.rafId);
    if (AudioFX) AudioFX.playGameOver();

    const finalScore = Math.floor(state.score);
    const seconds = Number(state.elapsed.toFixed(1));
    const rank = Data.getRankForScore(finalScore);
    const certCode = `BM-2027-${Math.floor(100 + Math.random() * 899)}`;
    const unlockedSkins = saveGameOutcome(finalScore, seconds, state.maxCombo, state.dodgedCount, rank);
    const mostDodged = state.mostDodgedFlag || computeMostDodgedFlag();

    state.lastSummary = {
      score: finalScore,
      seconds,
      maxCombo: state.maxCombo,
      dodged: state.dodgedCount,
      mostDodged,
      rank,
      certCode,
      fatalCause: state.fatalCause || "歲末毒 Flag 浪潮",
      skin: Data.SKINS.find((sk) => sk.id === state.selectedSkinId) || Data.SKINS[0]
    };

    if (els.overCertNo) els.overCertNo.textContent = certCode;
    if (els.overBadgeSvg) els.overBadgeSvg.innerHTML = Data.RANK_SVGS[rank.svgKey] || Data.RANK_SVGS.hero;
    if (els.overTitle) els.overTitle.textContent = rank.name;
    if (els.overFatalPill) els.overFatalPill.textContent = `💀 破防瞬間：${state.lastSummary.fatalCause}`;
    if (els.overMostDodgedBox) {
      els.overMostDodgedBox.innerHTML = "";
      if (mostDodged.count > 0) {
        els.overMostDodgedBox.append("🛡️ 本局閃避最多次的 Flag：");
        const strong = document.createElement("strong");
        strong.textContent = `「${mostDodged.text}」`;
        els.overMostDodgedBox.appendChild(strong);
        els.overMostDodgedBox.append(`（閃過 ${mostDodged.count} 次）`);
      } else {
        els.overMostDodgedBox.textContent = "💨 本局開局就中招，還沒閃過半個 Flag！";
      }
    }
    if (els.overComment) els.overComment.textContent = rank.comment;
    if (els.overScore) els.overScore.textContent = `${finalScore}`;
    if (els.overTime) els.overTime.textContent = `${seconds}s`;
    if (els.overDodged) els.overDodged.textContent = `${state.dodgedCount}`;
    if (els.overCombo) els.overCombo.textContent = `${state.maxCombo}`;
    if (els.overUnlockNote) {
      if (unlockedSkins.length > 0) {
        els.overUnlockNote.textContent = `🎉 恭喜解鎖新波霸造型：${unlockedSkins.join("、")}！`;
        els.overUnlockNote.hidden = false;
      } else {
        els.overUnlockNote.hidden = true;
      }
    }

    renderSkinPicker();
    renderStartBestBanner();
    renderRankCatalog();
    switchView("over");
    if (shareCtrl) shareCtrl.precache();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  function startGame() {
    if (state.rafId) cancelAnimationFrame(state.rafId);
    if (shareCtrl) shareCtrl.resetCache();
    if (AudioFX) AudioFX.playStart();

    initBgStars();
    state.running = true;
    state.dying = false;
    state.deathStamped = false;
    state.bossWarning = null;
    state.bossQueue = buildBossQueue();
    state.nextBossTime = 11.5;
    state.bossDodgedCount = 0;
    state.lastHealTime = -10;
    state.worldCracks = [];
    state.deathOrbs = [];
    state.hatFly = null;
    state.soulRise = null;
    if (els.deathOverlay) els.deathOverlay.hidden = true;
    if (els.arenaSkipBtn) els.arenaSkipBtn.hidden = true;
    state.lastFrameTs = 0;
    state.elapsed = 0;
    state.hp = 100;
    state.score = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.dodgedCount = 0;
    state.dodgeCountsByFlag = {};
    state.mostDodgedFlag = null;
    state.nearMissCount = 0;
    state.healedCount = 0;
    state.luckyCount = 0;
    state.shieldCharges = 0;
    state.slowTimer = 0;
    state.magnetTimer = 0;
    state.hitStopTimer = 0;
    state.shakeFrames = 0;
    state.flashAlpha = 0;
    state.enteredMidnight = false;
    state.spawnAccMs = 450;
    state.fireworkAccMs = 0;

    state.player.x = LOGICAL_W / 2;
    state.player.y = LOGICAL_H - 76;
    state.player.targetX = LOGICAL_W / 2;
    state.player.targetY = LOGICAL_H - 76;
    state.player.vx = 0;
    state.player.tilt = 0;
    state.player.invulnTimer = 0;
    state.player.dizzyTimer = 0;
    state.player.trail = [];

    state.orbs = [];
    state.particles = [];
    state.shards = [];
    state.rings = [];
    state.popups = [];
    state.skyFireworks = [];

    syncHud(Data.STAGES[0]);
    switchView("play");
    window.scrollTo({ top: 0, behavior: "instant" });
    renderFrame();
    state.rafId = requestAnimationFrame(gameLoop);
  }

  // Zero-latency touch / mouse / keyboard controls
  function mapClientToCanvas(clientX, clientY) {
    if (!els.canvas) return { x: state.player.x, y: state.player.y };
    const r = els.canvas.getBoundingClientRect();
    return {
      x: ((clientX - r.left) / Math.max(1, r.width)) * LOGICAL_W,
      y: ((clientY - r.top) / Math.max(1, r.height)) * LOGICAL_H
    };
  }

  function wireControls() {
    if (els.canvas) {
      els.canvas.addEventListener("pointerdown", (e) => {
        if (!state.running) return;
        state.pointerActive = true;
        const p = mapClientToCanvas(e.clientX, e.clientY);
        state.dragOffsetX = state.player.x - p.x;
        state.dragOffsetY = state.player.y - p.y;
      });
      window.addEventListener("pointermove", (e) => {
        if (!state.running) return;
        if (state.pointerActive || e.pointerType === "mouse") {
          const r = els.canvas.getBoundingClientRect();
          if (e.pointerType === "mouse" && !state.pointerActive) {
            if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
            const p = mapClientToCanvas(e.clientX, e.clientY);
            state.player.targetX = p.x;
            state.player.targetY = p.y;
          } else {
            const p = mapClientToCanvas(e.clientX, e.clientY);
            state.player.targetX = p.x + state.dragOffsetX;
            state.player.targetY = p.y + state.dragOffsetY;
          }
        }
      });
      window.addEventListener("pointerup", () => { state.pointerActive = false; });
      window.addEventListener("pointercancel", () => { state.pointerActive = false; });
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") state.keys.left = true;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") state.keys.right = true;
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") state.keys.up = true;
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") state.keys.down = true;
    });
    window.addEventListener("keyup", (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") state.keys.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") state.keys.right = false;
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") state.keys.up = false;
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") state.keys.down = false;
    });
  }

  async function generate4x5ScorecardBlob() {
    const s = state.lastSummary;
    if (!s || !ShareKit) return null;
    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 420))]);
    }
    const drawRoundRect = ShareKit.drawRoundRect;
    const wrapLines = ShareKit.wrapLines;
    const FONT = ShareKit.ARTISAN_SERIF_FONT || ShareKit.FONT;
    const HAND = ShareKit.ARTISAN_HAND_FONT || ShareKit.FONT;
    const COCOA = "#3B2316";
    const LATTE = "#6E503B";

    const THEME_MAP = {
      "flag-magnet": { bg: "#F6E9EE", skyTop: "#3D2E4B", skyBot: "#6D4E59", accent: "#C45B62", border: "#7D5339" },
      "boba-dodger": { bg: "#FAF0D8", skyTop: "#3B2B47", skyBot: "#684F58", accent: "#9C6D3B", border: "#7D5339" },
      "firework-shield": { bg: "#FAF1D6", skyTop: "#392949", skyBot: "#6A4E59", accent: "#B87D28", border: "#8A5F2D" },
      "flag-war-god": { bg: "#F2EAF7", skyTop: "#35264A", skyBot: "#5D4669", accent: "#7B5BA3", border: "#7D5339" },
      "dodge-master-2027": { bg: "#FBF1D4", skyTop: "#372748", skyBot: "#6E4F54", accent: "#C29224", border: "#B0822A" }
    };
    const pal = THEME_MAP[s.rank.id] || THEME_MAP["boba-dodger"];

    const W = 1080;
    const H = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const c = canvas.getContext("2d");

    // 1. Vintage butter-parchment margin with delicate sepia corner hairline
    c.fillStyle = "#FAF0C8";
    c.fillRect(0, 0, W, H);
    c.save();
    c.globalAlpha = 0.34;
    c.fillStyle = pal.bg;
    c.fillRect(0, 0, W, H);
    c.restore();

    c.strokeStyle = "rgba(125, 83, 57, 0.42)";
    c.lineWidth = 1.4;
    c.strokeRect(24, 24, W - 48, H - 48);

    const cx = 52;
    const cy = 46;
    const cw = W - 104;
    const ch = H - 92;

    // 2. Archival double-ruled parchment main sheet
    c.save();
    c.shadowColor = "rgba(59, 35, 22, 0.16)";
    c.shadowBlur = 26;
    c.shadowOffsetY = 10;
    drawRoundRect(c, cx, cy, cw, ch, 26);
    c.fillStyle = "#FFFDF6";
    c.fill();
    c.restore();

    drawRoundRect(c, cx, cy, cw, ch, 26);
    c.lineWidth = 2.6;
    c.strokeStyle = pal.border;
    c.stroke();

    drawRoundRect(c, cx + 12, cy + 12, cw - 24, ch - 24, 18);
    c.lineWidth = 1.2;
    c.strokeStyle = "rgba(217, 176, 98, 0.58)";
    c.stroke();

    // 3. Upper Dusk-Sky Watercolor Night Crest
    const bh = 336;
    c.save();
    drawRoundRect(c, cx + 14, cy + 14, cw - 28, bh, 18);
    c.clip();

    const skyGrad = c.createLinearGradient(0, cy + 14, 0, cy + 14 + bh);
    skyGrad.addColorStop(0, pal.skyTop);
    skyGrad.addColorStop(1, pal.skyBot);
    c.fillStyle = skyGrad;
    c.fillRect(cx + 14, cy + 14, cw - 28, bh);

    // Subtle paper grain rules & cream stars
    c.strokeStyle = "rgba(250, 241, 200, 0.04)";
    c.lineWidth = 1;
    for (let gy = cy + 28; gy < cy + 14 + bh; gy += 28) {
      c.beginPath();
      c.moveTo(cx + 14, gy);
      c.lineTo(cx + cw - 14, gy);
      c.stroke();
    }
    for (let i = 0; i < 36; i++) {
      c.fillStyle = i % 3 === 0 ? "rgba(244, 206, 124, 0.72)" : "rgba(255, 250, 232, 0.48)";
      c.beginPath();
      c.arc(cx + 42 + ((i * 179) % (cw - 84)), cy + 42 + ((i * 83) % (bh - 80)), 1.5 + (i % 3), 0, Math.PI * 2);
      c.fill();
    }
    const drawBurst = (fx, fy, rad, col) => {
      for (let ray = 0; ray < 12; ray++) {
        const a = (Math.PI * 2 * ray) / 12;
        c.strokeStyle = col;
        c.lineWidth = 2.2;
        c.beginPath();
        c.moveTo(fx + Math.cos(a) * 14, fy + Math.sin(a) * 14);
        c.lineTo(fx + Math.cos(a) * rad, fy + Math.sin(a) * rad);
        c.stroke();
      }
    };
    drawBurst(cx + 170, cy + 175, 48, "rgba(244, 206, 124, 0.36)");
    drawBurst(cx + cw - 170, cy + 165, 52, "rgba(232, 168, 178, 0.36)");

    // Swaying NYE String Lights
    c.beginPath();
    for (let lx = cx + 18; lx <= cx + cw - 18; lx += 44) {
      const dip = 10 * Math.abs(Math.sin((lx / cw) * Math.PI * 4));
      if (lx === cx + 18) c.moveTo(lx, cy + 32 + dip);
      else c.lineTo(lx, cy + 32 + dip);
    }
    c.strokeStyle = "rgba(244, 206, 124, 0.46)";
    c.lineWidth = 1.6;
    c.stroke();
    const lightCols = ["#F4CE7C", "#E88C8E", "#A9D6B9", "#FFFDF9"];
    for (let li = 1; li < 18; li++) {
      const lx = cx + 44 + li * 48;
      if (lx >= cx + cw - 40) break;
      const dip = 10 * Math.abs(Math.sin((lx / cw) * Math.PI * 4));
      c.fillStyle = lightCols[li % lightCols.length];
      c.beginPath();
      c.arc(lx, cy + 37 + dip, 4.6, 0, Math.PI * 2);
      c.fill();
    }

    // Banner Brand & Stamp Pill
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillStyle = "#F4CE7C";
    c.font = `900 21px ${FONT}`;
    c.fillText("BOBA MIND · 2026 → 2027 跨年水彩紀念卡", cx + 52, cy + 78);

    c.fillStyle = "rgba(255, 243, 224, 0.78)";
    c.font = `700 17px ${HAND}`;
    c.fillText(`序號：${s.certCode}`, cx + 52, cy + 106);

    drawRoundRect(c, cx + cw - 238, cy + 56, 186, 44, 10);
    c.fillStyle = s.rank.isSsr ? "#F4CE7C" : "rgba(255, 249, 234, 0.16)";
    c.fill();
    c.lineWidth = 1.6;
    c.strokeStyle = "#F4CE7C";
    c.stroke();
    c.textAlign = "center";
    c.fillStyle = s.rank.isSsr ? "#4A2E07" : "#FCE9BD";
    c.font = `900 18px ${FONT}`;
    c.fillText(s.rank.isSsr ? "★ SSR 傳說認證" : "🎊 跨年限定戰報", cx + cw - 145, cy + 78);

    c.restore();

    // 4. Center Seamless #FAF2D6 Watercolor Medallion
    const medY = cy + bh + 4;
    const medR = 112;
    c.save();
    c.shadowColor = "rgba(42, 24, 48, 0.24)";
    c.shadowBlur = 22;
    c.shadowOffsetY = 8;
    c.beginPath();
    c.arc(W / 2, medY, medR + 10, 0, Math.PI * 2);
    c.fillStyle = "#FFFDF6";
    c.fill();
    c.restore();

    c.beginPath();
    c.arc(W / 2, medY, medR, 0, Math.PI * 2);
    c.fillStyle = "#FAF2D6";
    c.fill();
    c.lineWidth = 3.2;
    c.strokeStyle = "#C99B48";
    c.stroke();

    c.save();
    c.setLineDash([7, 5]);
    c.beginPath();
    c.arc(W / 2, medY, medR - 10, 0, Math.PI * 2);
    c.lineWidth = 1.5;
    c.strokeStyle = "rgba(125, 83, 57, 0.45)";
    c.stroke();
    c.restore();

    try {
      const img = await ShareKit.loadSvgAsImage(Data.RANK_SVGS[s.rank.svgKey] || Data.RANK_SVGS.hero);
      c.save();
      c.beginPath();
      c.arc(W / 2, medY, medR - 14, 0, Math.PI * 2);
      c.clip();
      c.drawImage(img, W / 2 - 96, medY - 96, 192, 192);
      c.restore();
    } catch (e) {}

    // Tiny equipped Skin pearl badge on bottom-right rim of medallion!
    const sk = s.skin || Data.SKINS[0];
    const skX = W / 2 + 86;
    const skY = medY + 74;
    c.beginPath();
    c.arc(skX, skY, 28, 0, Math.PI * 2);
    c.fillStyle = "#FFFDF6";
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = "#C99B48";
    c.stroke();
    c.beginPath();
    c.arc(skX, skY + 3, 15, 0, Math.PI * 2);
    c.fillStyle = sk.bodyFill;
    c.fill();
    c.beginPath();
    c.moveTo(skX - 7, skY - 9);
    c.lineTo(skX, skY - 22);
    c.lineTo(skX + 7, skY - 9);
    c.closePath();
    c.fillStyle = sk.hatFill;
    c.fill();

    // 5. Title & Cause of Death Tag
    const titleStartY = medY + medR + 36;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = LATTE;
    c.font = `700 20px ${HAND}`;
    c.fillText("《新年 Flag 躲避球》評定稱號", W / 2, titleStartY);

    c.fillStyle = COCOA;
    c.font = `900 50px ${FONT}`;
    c.fillText(s.rank.name, W / 2, titleStartY + 52);

    const fatalLabel = `💀 本局破防：被「${s.fatalCause || "歲末毒 Flag"}」擊沉`;
    c.font = `800 19px ${FONT}`;
    const pillW = Math.min(cw - 110, Math.ceil(c.measureText(fatalLabel).width) + 48);
    drawRoundRect(c, (W - pillW) / 2, titleStartY + 84, pillW, 40, 20);
    c.fillStyle = "#FDF0EE";
    c.fill();
    c.lineWidth = 1.8;
    c.strokeStyle = "#E89995";
    c.stroke();
    c.fillStyle = "#A23A3E";
    c.fillText(fatalLabel, W / 2, titleStartY + 104);

    const md = s.mostDodged && s.mostDodged.count > 0
      ? `🛡️ 本局閃最多：「${s.mostDodged.text}」（共閃 ${s.mostDodged.count} 次）`
      : "💨 本局開局就中招，還沒閃掉任何毒 Flag";
    c.font = `800 19px ${FONT}`;
    const mdW = Math.min(cw - 110, Math.ceil(c.measureText(md).width) + 48);
    drawRoundRect(c, (W - mdW) / 2, titleStartY + 132, mdW, 40, 20);
    c.fillStyle = "#F1F7EC";
    c.fill();
    c.lineWidth = 1.8;
    c.strokeStyle = "#9EC08A";
    c.stroke();
    c.fillStyle = "#3A5A28";
    c.fillText(md, W / 2, titleStartY + 152);

    // 6. Sculpted 2x2 Stat Tiles with colored top accent strips
    const sy = titleStartY + 190;
    const bw = (cw - 136) / 2;
    const tileH = 104;
    const cells = [
      { icon: "🎯", label: "跨年總分", val: `${s.score}`, bar: "#E88C8E" },
      { icon: "⏱️", label: "撐過時間", val: `${s.seconds}s`, bar: "#DFB462" },
      { icon: "🚩", label: "閃避 Flag 數", val: `${s.dodged}`, bar: "#8CA776" },
      { icon: "🔥", label: "最高 Combo", val: `${s.maxCombo}`, bar: "#9B87BD" }
    ];
    cells.forEach((cell, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = cx + 58 + col * (bw + 20);
      const by = sy + row * (tileH + 12);

      c.save();
      c.shadowColor = "rgba(67, 50, 41, 0.05)";
      c.shadowBlur = 10;
      c.shadowOffsetY = 4;
      drawRoundRect(c, bx, by, bw, tileH, 22);
      c.fillStyle = "#FAF4EC";
      c.fill();
      c.restore();

      c.save();
      drawRoundRect(c, bx, by, bw, tileH, 22);
      c.clip();
      c.fillStyle = cell.bar;
      c.fillRect(bx, by, bw, 6);
      c.restore();

      drawRoundRect(c, bx, by, bw, tileH, 22);
      c.lineWidth = 1.5;
      c.strokeStyle = pal.border;
      c.stroke();

      c.fillStyle = COCOA;
      c.font = `900 36px ${FONT}`;
      c.fillText(cell.val, bx + bw / 2, by + 42);
      c.fillStyle = LATTE;
      c.font = `700 18px ${FONT}`;
      c.fillText(`${cell.icon} ${cell.label}`, bx + bw / 2, by + 80);
    });

    // 7. Editorial Comment Parchment Plaque
    const qy = sy + 234;
    const qw = cw - 116;
    const qh = 118;
    drawRoundRect(c, cx + 58, qy, qw, qh, 22);
    c.fillStyle = "#FBF3DA";
    c.fill();
    c.lineWidth = 1.6;
    c.strokeStyle = "#E2C98A";
    c.stroke();

    c.fillStyle = "rgba(182, 132, 76, 0.35)";
    c.font = `900 44px ${FONT}`;
    c.fillText("“", cx + 88, qy + 34);
    c.fillText("”", cx + cw - 88, qy + qh - 24);

    c.fillStyle = "#69481B";
    c.font = `700 21px ${FONT}`;
    const cLines = wrapLines(c, s.rank.comment, qw - 92).slice(0, 3);
    const qStart = qy + qh / 2 - ((cLines.length - 1) * 32) / 2;
    cLines.forEach((l, i) => c.fillText(l, W / 2, qStart + i * 32));

    // 8. Ticket-stub Perforated Divider + QR Challenge Footer
    const divY = qy + qh + 22;
    c.save();
    c.setLineDash([7, 7]);
    c.beginPath();
    c.moveTo(cx + 38, divY);
    c.lineTo(cx + cw - 38, divY);
    c.strokeStyle = pal.border;
    c.lineWidth = 1.8;
    c.stroke();
    c.restore();

    [cx, cx + cw].forEach((nx) => {
      c.beginPath();
      c.arc(nx, divY, 13, 0, Math.PI * 2);
      c.fillStyle = pal.bg;
      c.fill();
    });

    ShareKit.drawQrStrip(c, {
      cardX: cx,
      cardWidth: cw,
      y: divY + 18,
      height: 92,
      shareUrl: window.location.href.startsWith("http") ? window.location.origin + window.location.pathname : "https://bobamind.com/games/flag-dodge",
      titleText: "掃描 QR Code 挑戰你能撐過第幾秒",
      subText: "bobamind.com/games/flag-dodge · Boba Mind 跨年限定",
      borderColor: pal.border
    });

    return new Promise((res) => canvas.toBlob((b) => res(b), "image/png"));
  }

  const shareCtrl = ShareKit
    ? ShareKit.createShareController({
        els,
        getPayload: () => {
          const s = state.lastSummary;
          if (!s) return null;
          const playUrl = window.location.href.startsWith("http") ? window.location.origin + window.location.pathname : "https://bobamind.com/games/flag-dodge";
          const dodgeDetail = s.mostDodged && s.mostDodged.count > 0
            ? `最常閃過「${s.mostDodged.text}」（${s.mostDodged.count} 次）・`
            : "";
          const copyText = `🎊 我在 Boba Mind《新年 Flag 躲避球》撐過 ${s.seconds} 秒、拿下 ${s.score} 分，獲頒【${s.rank.name}】！\n閃掉 ${s.dodged} 個毒 Flag・${dodgeDetail}最高 Combo x${s.maxCombo}\n快來試試你能閃掉幾個新年毒誓 👉 bobamind.com/games/flag-dodge`;
          return {
            filename: `bobamind-flag-dodge-${s.rank.id}.png`,
            title: `${s.rank.name}｜新年 Flag 躲避球`,
            playUrl,
            socialText: copyText + "\n#BobaMind #新年Flag躲避球 #跨年限定",
            copyLinkText: copyText
          };
        },
        generateBlob: generate4x5ScorecardBlob
      })
    : null;

  function init() {
    if (els.introVisual) els.introVisual.innerHTML = Data.RANK_SVGS.hero;
    syncSoundBtn();
    renderSkinPicker();
    renderStartBestBanner();
    renderRankCatalog();
    wireControls();

    window.addEventListener("bobamind:passport-reset", () => {
      renderSkinPicker();
      renderStartBestBanner();
      renderRankCatalog();
    });

    if (els.soundToggleBtn) {
      els.soundToggleBtn.addEventListener("click", () => {
        if (AudioFX) AudioFX.toggleMute();
        syncSoundBtn();
      });
    }
    if (els.startBtn) els.startBtn.addEventListener("click", startGame);
    if (els.playAgainBtn) els.playAgainBtn.addEventListener("click", startGame);
    if (els.deathNextBtn) els.deathNextBtn.addEventListener("click", finishDeathToGameOver);
    if (els.arenaSkipBtn) els.arenaSkipBtn.addEventListener("click", skipToSettlementCard);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
