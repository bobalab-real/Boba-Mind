/* Boba Mind - 專屬波霸小寵物（Boba Pet Engine v2）
 * - 除造型工坊專頁（/pet）外，全站所有頁面底部中央常駐「單純一顆可點擊拖曳的波霸小寵物」，可一邊答題一邊互動！
 * - /pet 分頁提供完整的六大分類（茶底色／帽子／無柄眼鏡／隨身小物／眼睛／嘴巴）全手繪水彩風自由混搭，
 *   全部 70 款測驗結果與小遊戲稱號皆有專屬紀念配件。
 */
(function () {
  "use strict";

  window.__bobaPetLoaded = true;
  const STORAGE_KEY = "bobamind_pet_v1";
  const TUCK_KEY = "bobamind_pet_tucked_v1";
  const LONELY_MS = 4 * 60 * 60 * 1000;
  const PAGE_IDLE_SLEEP_MS = 24000;

  function migrateLegacyExpr(exprId) {
    switch (exprId) {
      case "sleepy":
        return { eyeId: "sleepy", mouthId: "mouth-yawn" };
      case "sparkle":
        return { eyeId: "eye-poet", mouthId: "smile" };
      case "tsundere":
        return { eyeId: "eye-cool-half", mouthId: "cat" };
      case "zen":
        return { eyeId: "sleepy", mouthId: "mouth-straight" };
      case "party":
        return { eyeId: "eye-energy", mouthId: "mouth-ssr-laugh" };
      case "cozy":
      default:
        return { eyeId: "cozy", mouthId: "smile" };
    }
  }

  function loadPetState() {
    const fallback = {
      name: "小波霸",
      colorId: "amber-brown",
      hatId: "sprout",
      glassId: "none",
      propId: "none",
      eyeId: "cozy",
      mouthId: "smile",
      patCount: 0,
      lastPetAt: Date.now()
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const p = JSON.parse(raw);
      const migrated = migrateLegacyExpr(p.exprId);
      return {
        name: typeof p.name === "string" && p.name.trim() ? p.name.trim().slice(0, 12) : fallback.name,
        colorId: p.colorId || fallback.colorId,
        hatId: p.hatId || fallback.hatId,
        glassId: p.glassId || fallback.glassId,
        propId: p.propId || fallback.propId,
        eyeId: p.eyeId || migrated.eyeId,
        mouthId: p.mouthId || migrated.mouthId,
        patCount: Math.max(0, Number(p.patCount) || 0),
        lastPetAt: Number(p.lastPetAt) || fallback.lastPetAt
      };
    } catch (e) {
      return fallback;
    }
  }

  function savePetState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function createBobaEngine(canvas, opts) {
    const dataLib = window.BobaPetData;
    const artLib = window.BobaPetArt;
    const cfg = opts || {};
    const LOGICAL_W = cfg.logicalW || 340;
    const LOGICAL_H = cfg.logicalH || 290;
    const REST_X = cfg.restX || LOGICAL_W / 2;
    const REST_Y = cfg.restY || 184;
    const PEARL_R = cfg.pearlR || 64;
    const SHOW_COASTER = Boolean(cfg.showCoaster);
    const hitTarget = cfg.hitTarget || canvas;
    const ctx = canvas.getContext("2d");

    const reducedMotionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    const isReduced = () => Boolean(reducedMotionQuery && reducedMotionQuery.matches);

    let progress = dataLib.evaluateProgress();
    let petState = loadPetState();

    function sanitizeEquipped() {
      const pickValid = (list, currentId, defId) => {
        const found = list.find((x) => x.id === currentId);
        if (found && dataLib.isItemUnlocked(found, progress)) return currentId;
        return defId;
      };
      petState.colorId = pickValid(dataLib.COLORS, petState.colorId, "amber-brown");
      petState.hatId = pickValid(dataLib.HATS, petState.hatId, "sprout");
      petState.glassId = pickValid(dataLib.GLASSES, petState.glassId, "none");
      petState.propId = pickValid(dataLib.PROPS, petState.propId, "none");
      petState.eyeId = pickValid(dataLib.EYES, petState.eyeId, "cozy");
      petState.mouthId = pickValid(dataLib.MOUTHS, petState.mouthId, "smile");
    }
    sanitizeEquipped();

    const sim = {
      time: 0,
      lastFrame: performance.now(),
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      sx: 1,
      sy: 1,
      vsx: 0,
      vsy: 0,
      tilt: 0,
      vtilt: 0,
      dragging: false,
      pointerDownAt: 0,
      pointerStartX: 0,
      pointerStartY: 0,
      pullX: 0,
      pullY: 0,
      blinkLeft: 0,
      nextBlinkAt: 2.6,
      doubleBlinkPending: false,
      gazeX: 0,
      gazeY: 0,
      targetGazeX: 0,
      targetGazeY: 0,
      nextGazeAt: 2.0,
      nextWiggleAt: 9.0,
      hovering: false,
      happyTimer: 0,
      tempExpr: "",
      comboCount: 0,
      lastTapAt: 0,
      isSleepy: Date.now() - petState.lastPetAt > LONELY_MS,
      pageIdleMs: 0,
      particles: [],
      rings: [],
      zzzTimer: 0,
      lastUnlockAlertAt: 0,
      tempReactTimer: 0,
      tempEyeId: "",
      tempMouthId: "",
      tempBlush: 1,
      lastStretchSfxAt: 0,
      lastStretchDist: 0,
      hatDropY: 0,
      hatDropV: 0,
      propScale: 1,
      propScaleV: 0,
      glassFlash: 0,
      dressLabel: "",
      dressLabelTimer: 0
    };

    let canvasBufW = 0;
    let canvasBufH = 0;
    let canvasBufDpr = 0;

    function setupCanvasSize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const nextW = Math.round(LOGICAL_W * dpr);
      const nextH = Math.round(LOGICAL_H * dpr);
      if (canvasBufW !== nextW || canvasBufH !== nextH || canvasBufDpr !== dpr) {
        canvasBufW = nextW;
        canvasBufH = nextH;
        canvasBufDpr = dpr;
        canvas.width = nextW;
        canvas.height = nextH;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return true;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return false;
    }
    setupCanvasSize();

    function playPetSfx(kind, a, b) {
      const AudioLib = window.BobaAudio || window.BreadQuizAudio;
      if (!AudioLib) return;
      if (kind === "squish" && typeof AudioLib.playPetSquish === "function") {
        AudioLib.playPetSquish();
      } else if (kind === "stretch" && typeof AudioLib.playPetStretchTick === "function") {
        AudioLib.playPetStretchTick(a);
      } else if (kind === "boing" && typeof AudioLib.playPetBoing === "function") {
        AudioLib.playPetBoing(a);
      } else if (kind === "tap" && typeof AudioLib.playPetTapCombo === "function") {
        AudioLib.playPetTapCombo(a);
      } else if (kind === "wake" && typeof AudioLib.playPetWake === "function") {
        AudioLib.playPetWake();
      } else if (kind === "locked" && typeof AudioLib.playPetLocked === "function") {
        AudioLib.playPetLocked();
      } else if (kind === "random" && typeof AudioLib.playPetRandom === "function") {
        AudioLib.playPetRandom();
      } else if (kind === "dress" && typeof AudioLib.playPetDress === "function") {
        AudioLib.playPetDress(a, b);
      } else if (kind === "chime" && typeof AudioLib.playPetChime === "function") {
        AudioLib.playPetChime();
      } else if (typeof AudioLib.playBubblePop === "function") {
        AudioLib.playBubblePop(1);
      }
    }

    function spawnParticles(count, kind, ox, oy, custom) {
      if (isReduced()) return;
      const px = typeof ox === "number" ? ox : REST_X + sim.dx;
      const py = typeof oy === "number" ? oy : REST_Y + sim.dy - PEARL_R * 0.45;
      const extra = custom || {};
      const defaultSyms = kind === "heart" ? ["♡", "🩷", "✨"] : kind === "sleep" ? ["Zzz", "☁️"] : ["✦", "🫧", "•"];
      const symbols = extra.symbols || defaultSyms;
      const defaultCol = kind === "heart" ? "#D5747B" : kind === "sleep" ? "#9B8676" : "#C99848";
      const colors = extra.colors || [defaultCol];
      const scaleF = PEARL_R / 64;
      for (let i = 0; i < count; i++) {
        const ang = typeof extra.spread === "number"
          ? -Math.PI / 2 + (Math.random() - 0.5) * extra.spread
          : -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const baseSpd = kind === "sleep" ? 16 + Math.random() * 12 : (extra.speed || 42) + Math.random() * 58;
        const spd = baseSpd * (0.75 + 0.25 * scaleF);
        sim.particles.push({
          x: px + (Math.random() - 0.5) * (extra.jitterX || 28) * scaleF,
          y: py + (Math.random() - 0.5) * 16 * scaleF,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - (kind === "sleep" ? 12 : 8),
          gravity: typeof extra.gravity === "number" ? extra.gravity : (symbols[i % symbols.length] === "Zzz" ? -6 : 62),
          life: kind === "sleep" ? 1.4 : (extra.life || 0.85) + Math.random() * 0.35,
          maxLife: kind === "sleep" ? 1.4 : (extra.life || 1.05),
          sym: symbols[i % symbols.length],
          color: colors[i % colors.length],
          size: Math.round((kind === "sleep" ? 11 : (extra.size || 12) + Math.random() * 3) * (0.82 + 0.18 * scaleF))
        });
      }
      if (sim.particles.length > 32) sim.particles.splice(0, sim.particles.length - 32);
    }

    function spawnRing(ox, oy, maxR, color, lw) {
      if (isReduced()) return;
      sim.rings.push({
        x: ox,
        y: oy,
        r: 6,
        maxR: maxR || PEARL_R * 1.55,
        color: color || "#D4886A",
        lw: lw || 3,
        life: 0.48,
        maxLife: 0.48
      });
    }

    function triggerDressFx(category, item) {
      const s = PEARL_R / 64;
      const itemId = (item && item.id) || "";
      sim.happyTimer = 1.45;
      sim.dressLabelTimer = 2.0;

      if (itemId === "none") {
        sim.dressLabel = "✨ 恢復乾淨清爽";
        sim.vsy += 1.6;
        sim.vsx -= 1.4;
        spawnRing(REST_X, REST_Y, PEARL_R * 1.25, "#BFA68F", 2);
        spawnParticles(4, "sparkle", REST_X, REST_Y - 12 * s, { symbols: ["•", "🫧"], colors: ["#A58F7E"] });
        return { accent: "#BFA68F", label: sim.dressLabel };
      }

      if (category === "colors") {
        const pal = (item && item.palette) || {};
        sim.dressLabel = "🫧 茶色暈染融合中";
        sim.vtilt = 5.4;
        sim.vsx += 3.5;
        sim.vsy -= 3.1;
        spawnRing(REST_X, REST_Y, PEARL_R * 1.65, pal.mid || "#8B6F56", 3.5);
        setTimeout(() => spawnRing(REST_X, REST_Y, PEARL_R * 1.9, pal.top || "#D8C2A8", 2), 90);
        const syms = pal.sparkly ? ["❄️", "✦", "🫧"] : itemId === "col-thunderstorm" ? ["⚡", "💧", "✦"] : ["●", "🫧", "✨"];
        spawnParticles(9, "sparkle", REST_X, REST_Y - 10 * s, {
          symbols: syms,
          colors: [pal.mid || "#9B7B62", pal.deep || "#684C37", pal.rim || "#C99848"],
          spread: Math.PI * 1.8,
          speed: 55
        });
        return { accent: pal.mid || "#9B7B62", label: sim.dressLabel };
      }

      if (category === "hats") {
        sim.dressLabel = "👒 新頭飾空降著裝";
        sim.hatDropY = -38;
        sim.hatDropV = 230;
        sim.vy = -48;
        sim.vsx += 2.6;
        sim.vsy -= 3.2;
        const headY = REST_Y - PEARL_R * 0.92;
        const isRoyal = /crown|firework|party/.test(itemId);
        const isLeaf = itemId === "sprout" || itemId === "hat-garlic";
        const ringColor = isRoyal ? "#E6B44C" : isLeaf ? "#87A566" : "#DF9B57";
        spawnRing(REST_X, headY, PEARL_R * 1.15, ringColor, 2.6);
        spawnParticles(isRoyal ? 10 : 7, "sparkle", REST_X, headY, {
          symbols: isRoyal ? ["★", "✦", "🎉", "✨"] : isLeaf ? ["🌿", "✨", "•"] : ["✨", "🥐", "✦", "•"],
          colors: isRoyal ? ["#F0B94A", "#DF7578", "#87A566"] : isLeaf ? ["#87A566", "#B8CAA6"] : ["#D99B4E", "#DF7A7E", "#FAF0D4"],
          spread: Math.PI * 1.5,
          speed: 58,
          gravity: isRoyal ? 45 : 70
        });
        return { accent: ringColor, label: sim.dressLabel };
      }

      if (category === "glasses") {
        sim.dressLabel = "👓 鏡框閃亮戴上囉";
        sim.glassFlash = 1.0;
        sim.vy = -76;
        sim.tilt = -0.14;
        sim.vtilt = 1.4;
        const eyeY = REST_Y - 5 * s;
        const isGold = itemId === "glass-lv6" || itemId === "glass-lv9";
        const isCool = itemId === "glass-lv7" || itemId === "glass-lv8" || itemId === "glass-lv2";
        const glCol = isGold ? "#D9A441" : isCool ? "#7A8CB8" : "#D48286";
        spawnRing(REST_X - 20 * s, eyeY, 26 * s, glCol, 2.2);
        spawnRing(REST_X + 20 * s, eyeY, 26 * s, glCol, 2.2);
        spawnParticles(6, "sparkle", REST_X + 18 * s, eyeY - 6 * s, {
          symbols: ["✦", "✨", "•"],
          colors: [glCol, "#F7CF6D"],
          spread: Math.PI * 1.3
        });
        return { accent: glCol, label: sim.dressLabel };
      }

      if (category === "props") {
        sim.dressLabel = "🥣 隨身小物登場";
        sim.propScale = 0.2;
        sim.propScaleV = 7.4;
        sim.vx = -22;
        sim.vy = -72;
        const propX = REST_X + 46 * s;
        const propY = REST_Y + 18 * s;
        const isDefense = /^prop-(low|cat|taichi|dnd)/.test(itemId);
        const isStraw = itemId === "boba-straw";
        const prCol = isDefense ? "#8E7BA8" : isStraw ? "#7BA35D" : "#E0977B";
        spawnRing(propX, propY, 34 * s, prCol, 2.4);
        spawnParticles(7, "sparkle", propX, propY - 12 * s, {
          symbols: isStraw ? ["🫧", "•", "✨"] : isDefense ? ["⚡", "✦", "🌙"] : ["♨️", "•", "♡", "✨"],
          colors: [prCol, "#F4C57D", "#D88C8E"],
          spread: 1.25,
          gravity: -14
        });
        return { accent: prCol, label: sim.dressLabel };
      }

      if (category === "eyes") {
        sim.dressLabel = "👀 換上靈動新眼神";
        sim.blinkLeft = 0.09;
        sim.doubleBlinkPending = true;
        sim.vy = -68;
        const eyeY = REST_Y - 5 * s;
        const sleepyEye = itemId === "sleepy" || itemId === "eye-sloth";
        const eCol = sleepyEye ? "#9A8CB0" : "#D68A5C";
        spawnRing(REST_X - 20 * s, eyeY, 22 * s, eCol, 2);
        spawnRing(REST_X + 20 * s, eyeY, 22 * s, eCol, 2);
        spawnParticles(6, sleepyEye ? "sleep" : "sparkle", REST_X, eyeY - 10 * s, {
          symbols: sleepyEye ? ["☁️", "Zzz", "•"] : ["✦", "★", "✨"],
          colors: [eCol, "#F2C45E", "#DF8A8E"]
        });
        return { accent: eCol, label: sim.dressLabel };
      }

      if (category === "mouths") {
        sim.dressLabel = "💬 小嘴表情超有戲";
        sim.tempBlush = 1.48;
        sim.tempReactTimer = Math.max(sim.tempReactTimer, 0.9);
        sim.vsx += 2.6;
        sim.vsy -= 3.2;
        const mouthY = REST_Y + 8 * s;
        const isHeart = itemId === "mouth-kiss-heart" || itemId === "cat" || itemId === "smile";
        const isSsr = itemId === "mouth-ssr-laugh";
        const mCol = isSsr ? "#E59A46" : "#DF7A82";
        spawnRing(REST_X, mouthY, 32 * s, mCol, 2.2);
        spawnParticles(isSsr ? 9 : 6, isHeart ? "heart" : "sparkle", REST_X, mouthY, {
          symbols: isSsr ? ["🎉", "★", "♡", "✨"] : isHeart ? ["♡", "🩷", "✨"] : ["🫧", "•", "✦"],
          colors: [mCol, "#F5CF74", "#9BB87A"]
        });
        return { accent: mCol, label: sim.dressLabel };
      }

      return { accent: "#C96458", label: "🩷 換裝完成" };
    }

    function pickLine(category) {
      const list = dataLib.LINES[category] || dataLib.LINES.idle;
      return list[Math.floor(Math.random() * list.length)];
    }

    function emitStateChange(payload) {
      if (typeof cfg.onStateChange === "function") {
        cfg.onStateChange({ petState, progress, sim, ...(payload || {}) });
      }
    }

    function wakeIfSleepy() {
      sim.pageIdleMs = 0;
      if (!sim.isSleepy) return false;
      sim.isSleepy = false;
      sim.vy = -125;
      sim.vsy += 1.6;
      sim.vsx -= 1.2;
      spawnParticles(5, "heart");
      emitStateChange({ speech: pickLine("wake") });
      return true;
    }

    function toLogicalCoords(ev) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return { x: REST_X, y: REST_Y };
      return {
        x: ((ev.clientX - rect.left) / rect.width) * LOGICAL_W,
        y: ((ev.clientY - rect.top) / rect.height) * LOGICAL_H
      };
    }

    const preventLongPressMenu = (ev) => {
      ev.preventDefault();
    };
    hitTarget.addEventListener("contextmenu", preventLongPressMenu);
    if (canvas !== hitTarget) canvas.addEventListener("contextmenu", preventLongPressMenu);

    hitTarget.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      try {
        hitTarget.setPointerCapture(ev.pointerId);
      } catch (e) {}
      const pt = toLogicalCoords(ev);
      const woke = wakeIfSleepy();
      sim.dragging = true;
      sim.pointerDownAt = performance.now();
      sim.pointerStartX = pt.x;
      sim.pointerStartY = pt.y;
      sim.pullX = 0;
      sim.pullY = 0;
      sim.vsx += 2.6;
      sim.vsy -= 2.8;
      sim.lastStretchSfxAt = performance.now();
      sim.lastStretchDist = 0;
      playPetSfx(woke ? "wake" : "squish");
      emitStateChange({ speech: woke ? pickLine("wake") : "噗啾～被捏住臉頰啦 🫧" });
    });

    const moveTarget = hitTarget === canvas ? canvas : window;
    const handlePointerMove = (ev) => {
      if (!sim.dragging) {
        if (ev.target === hitTarget || ev.target === canvas) {
          const pt = toLogicalCoords(ev);
          sim.hovering = true;
          const rx = (pt.x - REST_X) / 120;
          const ry = (pt.y - REST_Y) / 100;
          sim.targetGazeX = Math.max(-1, Math.min(1, rx)) * 4.2;
          sim.targetGazeY = Math.max(-1, Math.min(1, ry)) * 3.4;
        }
        return;
      }

      sim.pageIdleMs = 0;
      const pt = toLogicalCoords(ev);
      const rawX = pt.x - sim.pointerStartX;
      const rawY = pt.y - sim.pointerStartY;
      const dist = Math.hypot(rawX, rawY);
      const maxStretch = PEARL_R * 1.12;
      const softLimit = maxStretch * Math.tanh(dist / (maxStretch * 1.32));
      const nx = dist > 0.01 ? (rawX / dist) * softLimit : 0;
      const ny = dist > 0.01 ? (rawY / dist) * softLimit : 0;
      sim.pullX = nx;
      sim.pullY = ny > 18 ? 18 + (ny - 18) * 0.25 : ny;
      sim.tilt = Math.max(-0.28, Math.min(0.28, sim.pullX * 0.0052));

      const nowMs = performance.now();
      if (dist > 14 && nowMs - sim.lastStretchSfxAt > 115 && Math.abs(dist - sim.lastStretchDist) > 10) {
        sim.lastStretchSfxAt = nowMs;
        sim.lastStretchDist = dist;
        playPetSfx("stretch", Math.min(1, dist / maxStretch));
      }
      if (dist > 28 && Math.random() < 0.06) spawnParticles(1, "sparkle");
      if (dist > 22 && sim.tempExpr !== "stretch") {
        sim.tempExpr = "stretch";
        emitStateChange({ speech: pickLine("stretch") });
      }
    };

    const handlePointerUp = (ev) => {
      if (!sim.dragging) return;
      sim.dragging = false;
      sim.tempExpr = "";
      try {
        if (ev && hitTarget.hasPointerCapture && hitTarget.hasPointerCapture(ev.pointerId)) {
          hitTarget.releasePointerCapture(ev.pointerId);
        }
      } catch (e) {}

      const elapsed = performance.now() - sim.pointerDownAt;
      const moved = Math.hypot(sim.pullX, sim.pullY);
      const now = Date.now();
      petState.patCount += 1;
      petState.lastPetAt = now;
      savePetState(petState);

      sim.comboCount = now - sim.lastTapAt < 650 ? sim.comboCount + 1 : 1;
      sim.lastTapAt = now;
      sim.happyTimer = 1.6;

      let msg;
      if (moved > 14) {
        sim.vx = -sim.pullX * 6.5;
        sim.vy = -sim.pullY * 6.5 - 32;
        sim.vsx += 4.2;
        sim.vsy -= 4.4;
        sim.vtilt = -sim.tilt * 7.5;
        playPetSfx("boing", Math.min(1, moved / (PEARL_R * 0.95)));
        spawnParticles(5, "sparkle");
        msg = pickLine("boing");
      } else {
        sim.vy = -110;
        sim.vx = (Math.random() - 0.5) * 24;
        sim.vsx += 3.5;
        sim.vsy -= 3.7;
        playPetSfx("tap", sim.comboCount);
        if (sim.comboCount >= 5) {
          spawnParticles(6, "heart");
          msg = pickLine("combo");
        } else {
          spawnParticles(3, "heart");
          msg = elapsed > 320 ? "呼～這樣輕輕揉頭好療癒喔 ♡" : pickLine("tap");
        }
      }
      sim.pullX = 0;
      sim.pullY = 0;
      emitStateChange({ speech: msg });
    };

    hitTarget.addEventListener("pointermove", handlePointerMove);
    if (moveTarget !== hitTarget) moveTarget.addEventListener("pointermove", handlePointerMove);
    hitTarget.addEventListener("pointerup", handlePointerUp);
    hitTarget.addEventListener("pointercancel", handlePointerUp);
    if (moveTarget !== hitTarget) {
      window.addEventListener("pointerup", handlePointerUp);
      window.addEventListener("pointercancel", handlePointerUp);
    }
    hitTarget.addEventListener("pointerleave", () => {
      sim.hovering = false;
    });

    hitTarget.addEventListener("keydown", (ev) => {
      if (ev.key === " " || ev.key === "Enter") {
        ev.preventDefault();
        wakeIfSleepy();
        petState.patCount += 1;
        petState.lastPetAt = Date.now();
        savePetState(petState);
        sim.vy = -105;
        sim.vsx += 3.3;
        sim.vsy -= 3.5;
        sim.happyTimer = 1.4;
        sim.comboCount = (sim.comboCount || 0) + 1;
        playPetSfx("tap", sim.comboCount);
        spawnParticles(4, "heart");
        emitStateChange({ speech: pickLine("tap") });
      }
    });

    function drawCoaster() {
      if (!SHOW_COASTER) return;
      ctx.save();
      ctx.translate(REST_X, REST_Y + 42);
      ctx.beginPath();
      ctx.ellipse(0, 4, 118, 30, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(182, 152, 118, 0.14)";
      ctx.fill();

      const coasterGrad = ctx.createRadialGradient(-18, -6, 12, 0, 0, 118);
      coasterGrad.addColorStop(0, "#FFF9EA");
      coasterGrad.addColorStop(0.75, "#F6EBD3");
      coasterGrad.addColorStop(1, "#EADAC0");
      ctx.beginPath();
      ctx.ellipse(0, 0, 114, 27, 0, 0, Math.PI * 2);
      ctx.fillStyle = coasterGrad;
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = "rgba(125, 83, 57, 0.34)";
      ctx.stroke();

      ctx.beginPath();
      ctx.setLineDash([4, 5]);
      ctx.ellipse(0, 0, 102, 22, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(165, 118, 86, 0.32)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    function drawCastShadow(stretchLen) {
      const s = PEARL_R / 64;
      const liftFactor = Math.max(0.55, 1 - Math.abs(sim.dy) / 130 - stretchLen * 0.0025);
      ctx.save();
      ctx.translate(REST_X + sim.dx * 0.65, REST_Y + PEARL_R * 0.78);
      ctx.beginPath();
      ctx.ellipse(0, 0, 52 * s * liftFactor * sim.sx, 12 * s * liftFactor, 0, 0, Math.PI * 2);
      ctx.fillStyle = SHOW_COASTER ? "rgba(88, 56, 39, 0.18)" : "rgba(74, 46, 27, 0.22)";
      ctx.fill();
      ctx.restore();
    }

    function drawUnifiedFace(colorItem, eyeId, mouthId) {
      const s = PEARL_R / 64;
      const pal = colorItem.palette;
      const darkBody = Boolean(pal.darkBody);
      const inkColor = darkBody ? "#FFF6EA" : "#3E271C";
      const gx = sim.gazeX;
      const gy = sim.gazeY;

      const reactBlush = sim.tempReactTimer > 0 ? (sim.tempBlush || 1) : 1;
      const blushBoost = (sim.dragging || sim.happyTimer > 0 ? 1.25 : 1) * reactBlush;
      ctx.save();
      ctx.scale(s, s);
      ctx.fillStyle = pal.cheek;
      ctx.beginPath();
      ctx.ellipse(-30, 8, 9 * blushBoost, 5.5 * blushBoost, 0, 0, Math.PI * 2);
      ctx.ellipse(30, 8, 9 * blushBoost, 5.5 * blushBoost, 0, 0, Math.PI * 2);
      ctx.fill();

      const stretched = sim.tempExpr === "stretch";
      const reacting = !sim.isSleepy && sim.tempReactTimer > 0;
      const activeEye = sim.isSleepy ? "sleepy" : (reacting && sim.tempEyeId ? sim.tempEyeId : eyeId);
      const activeMouth = sim.isSleepy ? "mouth-yawn" : (reacting && sim.tempMouthId ? sim.tempMouthId : mouthId);
      const blinking = sim.blinkLeft > 0;

      if (artLib) {
        artLib.drawEyes(ctx, activeEye, darkBody, inkColor, gx, gy, blinking, stretched);
        artLib.drawMouth(ctx, activeMouth, darkBody, inkColor, stretched);
      } else {
        ctx.fillStyle = inkColor;
        ctx.beginPath();
        ctx.arc(-20 + gx, -5 + gy, 5, 0, Math.PI * 2);
        ctx.arc(20 + gx, -5 + gy, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawPetBody(colorItem, hatItem, glassItem, propItem) {
      const pal = colorItem.palette;
      const pullMag = Math.hypot(sim.pullX, sim.pullY);
      const centerX = REST_X + sim.dx + sim.pullX * 0.85;
      const centerY = REST_Y + sim.dy + sim.pullY * 0.85;

      const pullAngle = Math.atan2(sim.pullY, sim.pullX);
      const stretchScale = sim.dragging && pullMag > 4 ? 1 + Math.min(0.4, pullMag / (PEARL_R * 2.25)) : 1;
      const stretchPerp = 1 / Math.sqrt(stretchScale);

      const pressDown = sim.dragging && sim.pullY > 10 ? Math.min(0.22, (sim.pullY - 10) / 80) : 0;
      const breath = !isReduced() && !sim.dragging ? Math.sin(sim.time * 2.05) * 0.022 : 0;

      const finalSx = sim.sx * (1 + pressDown) * (1 - breath * 0.85);
      const finalSy = sim.sy * (1 - pressDown * 0.8) * (1 + breath);

      ctx.save();
      ctx.translate(centerX, centerY);

      ctx.beginPath();
      ctx.arc(0, 0, PEARL_R + 12, 0, Math.PI * 2);
      ctx.fillStyle = pal.aura;
      ctx.fill();

      ctx.rotate(sim.tilt);
      ctx.scale(finalSx, finalSy);

      if (stretchScale > 1.01) {
        ctx.rotate(pullAngle);
        ctx.scale(stretchScale, stretchPerp);
        ctx.rotate(-pullAngle);
      }

      const bodyGrad = ctx.createRadialGradient(-PEARL_R * 0.28, -PEARL_R * 0.34, 6, 4, 8, PEARL_R + 10);
      bodyGrad.addColorStop(0, pal.top);
      bodyGrad.addColorStop(0.55, pal.mid);
      bodyGrad.addColorStop(1, pal.deep);

      ctx.beginPath();
      ctx.moveTo(0, -PEARL_R);
      ctx.bezierCurveTo(PEARL_R * 0.68, -PEARL_R, PEARL_R * 1.05, -PEARL_R * 0.45, PEARL_R * 1.03, 4);
      ctx.bezierCurveTo(PEARL_R * 1.02, PEARL_R * 0.72, PEARL_R * 0.56, PEARL_R * 0.98, 0, PEARL_R * 0.97);
      ctx.bezierCurveTo(-PEARL_R * 0.56, PEARL_R * 0.98, -PEARL_R * 1.02, PEARL_R * 0.72, -PEARL_R * 1.03, 4);
      ctx.bezierCurveTo(-PEARL_R * 1.05, -PEARL_R * 0.45, -PEARL_R * 0.68, -PEARL_R, 0, -PEARL_R);
      ctx.closePath();
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      ctx.lineWidth = Math.max(2, 2.5 * (PEARL_R / 64));
      ctx.strokeStyle = pal.rim;
      ctx.stroke();

      ctx.save();
      ctx.rotate(-0.55);
      ctx.beginPath();
      ctx.ellipse(-PEARL_R * 0.12, -PEARL_R * 0.64, PEARL_R * 0.23, PEARL_R * 0.095, 0, 0, Math.PI * 2);
      ctx.fillStyle = pal.shine;
      ctx.globalAlpha = 0.56;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(PEARL_R * 0.20, -PEARL_R * 0.61, PEARL_R * 0.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (pal.sparkly) {
        ctx.save();
        ctx.fillStyle = "#FFF8DF";
        ctx.globalAlpha = 0.55 + Math.sin(sim.time * 4) * 0.35;
        ctx.beginPath();
        ctx.arc(-PEARL_R * 0.68, PEARL_R * 0.31, 2.4, 0, Math.PI * 2);
        ctx.arc(PEARL_R * 0.70, -PEARL_R * 0.36, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      drawUnifiedFace(colorItem, petState.eyeId, petState.mouthId);

      // 統一水彩手繪眼鏡層＋配戴掃光動畫
      if (glassItem && glassItem.id !== "none" && artLib) {
        artLib.drawGlass(ctx, glassItem.id, PEARL_R);
        if (sim.glassFlash > 0 && !isReduced()) {
          const s = PEARL_R / 64;
          const prog = 1 - sim.glassFlash;
          const sweepX = (-48 + prog * 96) * s;
          ctx.save();
          ctx.beginPath();
          ctx.rect(-42 * s, -22 * s, 84 * s, 36 * s);
          ctx.clip();
          ctx.translate(sweepX, -4 * s);
          ctx.rotate(0.45);
          ctx.fillStyle = `rgba(255, 253, 244, ${Math.min(0.75, sim.glassFlash * 0.9)})`;
          ctx.fillRect(-7 * s, -28 * s, 14 * s, 56 * s);
          ctx.restore();
        }
      }

      // 統一水彩手繪帽飾層＋空降彈跳動畫
      if (hatItem && hatItem.id !== "none" && artLib) {
        ctx.save();
        const s = PEARL_R / 64;
        if (Math.abs(sim.hatDropY) > 0.2 && !isReduced()) {
          ctx.translate(0, sim.hatDropY * s);
        }
        artLib.drawHat(ctx, hatItem.id, PEARL_R);
        ctx.restore();
      }

      // 統一水彩手繪隨身小物／甜湯碗／防禦道具層＋Q彈縮放出現動畫
      if (propItem && propItem.id !== "none" && artLib) {
        ctx.save();
        const s = PEARL_R / 64;
        if (Math.abs(sim.propScale - 1) > 0.01 && !isReduced()) {
          ctx.translate(48 * s, 28 * s);
          ctx.scale(sim.propScale, sim.propScale);
          ctx.translate(-48 * s, -28 * s);
        }
        artLib.drawProp(ctx, propItem.id, PEARL_R);
        ctx.restore();
      }

      ctx.restore();
    }

    function drawRings() {
      sim.rings.forEach((rg) => {
        const progressRatio = 1 - rg.life / rg.maxLife;
        const rad = rg.r + (rg.maxR - rg.r) * (1 - Math.pow(1 - progressRatio, 2));
        ctx.save();
        ctx.globalAlpha = Math.max(0, (rg.life / rg.maxLife) * 0.65);
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = rg.lw * (rg.life / rg.maxLife);
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
    }

    function drawParticles() {
      sim.particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.font = `700 ${p.size}px "Zen Maru Gothic", sans-serif`;
        ctx.fillStyle = p.color;
        ctx.textAlign = "center";
        ctx.fillText(p.sym, p.x, p.y);
        ctx.restore();
      });
    }

    function stepFrame(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - sim.lastFrame) / 1000));
      sim.lastFrame = now;
      sim.time += dt;

      if (!sim.dragging) {
        sim.pageIdleMs += dt * 1000;
        if (!sim.isSleepy && sim.pageIdleMs > PAGE_IDLE_SLEEP_MS) {
          sim.isSleepy = true;
          emitStateChange({ speech: pickLine("sleepy"), autoHide: false });
        }
      }

      if (sim.happyTimer > 0) {
        sim.happyTimer = Math.max(0, sim.happyTimer - dt);
        if (sim.happyTimer === 0) emitStateChange();
      }
      if (sim.dressLabelTimer > 0) {
        sim.dressLabelTimer = Math.max(0, sim.dressLabelTimer - dt);
        if (sim.dressLabelTimer === 0) {
          sim.dressLabel = "";
          emitStateChange();
        }
      }
      if (sim.tempReactTimer > 0) {
        sim.tempReactTimer = Math.max(0, sim.tempReactTimer - dt);
        if (sim.tempReactTimer === 0) {
          sim.tempEyeId = "";
          sim.tempMouthId = "";
          sim.tempBlush = 1;
        }
      }
      if (sim.glassFlash > 0) {
        sim.glassFlash = Math.max(0, sim.glassFlash - dt * 2.2);
      }

      if (isReduced()) {
        sim.dx = 0; sim.dy = 0; sim.sx = 1; sim.sy = 1; sim.tilt = 0;
        sim.hatDropY = 0; sim.hatDropV = 0; sim.propScale = 1; sim.propScaleV = 0;
      } else {
        const kHat = 260, dHat = 14;
        sim.hatDropV += (-kHat * sim.hatDropY - dHat * sim.hatDropV) * dt;
        sim.hatDropY += sim.hatDropV * dt;
        const kProp = 290, dProp = 15;
        sim.propScaleV += (-kProp * (sim.propScale - 1) - dProp * sim.propScaleV) * dt;
        sim.propScale += sim.propScaleV * dt;
        const kPos = 220, dPos = 12;
        sim.vx += (-kPos * sim.dx - dPos * sim.vx) * dt;
        sim.vy += (-kPos * sim.dy - dPos * sim.vy) * dt;
        sim.dx += sim.vx * dt;
        sim.dy += sim.vy * dt;

        const groundSquish = sim.dy > 4 ? Math.min(0.16, (sim.dy - 4) * 0.015) : 0;
        const kScale = 260, dScale = 11.5;
        const targetSx = sim.dragging ? 1.04 : 1 + groundSquish;
        const targetSy = sim.dragging ? 0.96 : 1 - groundSquish * 0.85;
        sim.vsx += (-kScale * (sim.sx - targetSx) - dScale * sim.vsx) * dt;
        sim.vsy += (-kScale * (sim.sy - targetSy) - dScale * sim.vsy) * dt;
        sim.sx += sim.vsx * dt;
        sim.sy += sim.vsy * dt;

        if (!sim.dragging) {
          sim.vtilt += (-200 * sim.tilt - 13 * sim.vtilt) * dt;
          sim.tilt += sim.vtilt * dt;
        }
      }

      if (!isReduced()) {
        if (sim.blinkLeft > 0) {
          sim.blinkLeft -= dt;
          if (sim.blinkLeft <= 0 && sim.doubleBlinkPending) {
            sim.doubleBlinkPending = false;
            sim.nextBlinkAt = sim.time + 0.12;
          }
        } else if (sim.time >= sim.nextBlinkAt) {
          sim.blinkLeft = 0.14;
          sim.doubleBlinkPending = Math.random() < 0.24;
          sim.nextBlinkAt = sim.time + 2.6 + Math.random() * 3.2;
        }

        if (!sim.hovering && sim.time >= sim.nextGazeAt) {
          const spots = [[0, 0], [-3.6, -0.5], [3.6, -0.5], [2.2, -2.2], [-2.2, 1.0], [0, 0]];
          const pick = spots[Math.floor(Math.random() * spots.length)];
          sim.targetGazeX = pick[0];
          sim.targetGazeY = pick[1];
          sim.nextGazeAt = sim.time + 2.8 + Math.random() * 2.8;
        }
        sim.gazeX += (sim.targetGazeX - sim.gazeX) * Math.min(1, dt * 5.2);
        sim.gazeY += (sim.targetGazeY - sim.gazeY) * Math.min(1, dt * 5.2);

        if (!sim.dragging && !sim.isSleepy && sim.time >= sim.nextWiggleAt) {
          sim.vsx += 0.9;
          sim.vsy -= 0.95;
          sim.nextWiggleAt = sim.time + 8.5 + Math.random() * 6.5;
        }

        if (sim.isSleepy) {
          sim.zzzTimer += dt;
          if (sim.zzzTimer > 2.4) {
            sim.zzzTimer = 0;
            spawnParticles(1, "sleep", REST_X + PEARL_R * 0.65, REST_Y - PEARL_R * 0.85);
          }
        }
      }

      for (let i = sim.particles.length - 1; i >= 0; i--) {
        const p = sim.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += (typeof p.gravity === "number" ? p.gravity : (p.sym === "Zzz" ? -6 : 62)) * dt;
        p.life -= dt;
        if (p.life <= 0) sim.particles.splice(i, 1);
      }
      for (let i = sim.rings.length - 1; i >= 0; i--) {
        sim.rings[i].life -= dt;
        if (sim.rings[i].life <= 0) sim.rings.splice(i, 1);
      }

      renderCanvasNow();
      requestAnimationFrame(stepFrame);
    }

    function renderCanvasNow() {
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      drawCoaster();
      drawCastShadow(Math.hypot(sim.pullX, sim.pullY));
      drawRings();

      const colorItem = dataLib.findItem("colors", petState.colorId);
      const hatItem = dataLib.findItem("hats", petState.hatId);
      const glassItem = dataLib.findItem("glasses", petState.glassId);
      const propItem = dataLib.findItem("props", petState.propId);
      drawPetBody(colorItem, hatItem, glassItem, propItem);
      drawParticles();
    }

    window.addEventListener("resize", () => {
      if (setupCanvasSize()) renderCanvasNow();
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        sim.lastFrame = performance.now();
        setupCanvasSize();
        renderCanvasNow();
      }
    });

    renderCanvasNow();
    requestAnimationFrame(stepFrame);

    return {
      getState: () => petState,
      getProgress: () => progress,
      setField: (field, id, meta) => {
        wakeIfSleepy();
        petState[field] = id;
        petState.lastPetAt = Date.now();
        savePetState(petState);
        const catMeta = dataLib.CATEGORIES.find((c) => c.stateField === field);
        const category = (meta && meta.category) || (catMeta && catMeta.key) || "colors";
        const item = (meta && meta.item) || dataLib.findItem(category, id);
        playPetSfx("dress", category, id);
        const dressFx = triggerDressFx(category, item);
        emitStateChange({ dressFx });
        return dressFx;
      },
      rename: (nextName) => {
        petState.name = nextName;
        savePetState(petState);
        playPetSfx("chime");
        spawnParticles(5, "heart");
        emitStateChange();
      },
      randomLook: () => {
        wakeIfSleepy();
        const pickUnlocked = (list) => {
          const pool = list.filter((it) => dataLib.isItemUnlocked(it, progress));
          return pool[Math.floor(Math.random() * pool.length)] || list[0];
        };
        petState.colorId = pickUnlocked(dataLib.COLORS).id;
        petState.hatId = pickUnlocked(dataLib.HATS).id;
        petState.glassId = pickUnlocked(dataLib.GLASSES).id;
        petState.propId = pickUnlocked(dataLib.PROPS).id;
        petState.eyeId = pickUnlocked(dataLib.EYES).id;
        petState.mouthId = pickUnlocked(dataLib.MOUTHS).id;
        savePetState(petState);
        sim.vy = -105;
        sim.vsx += 3.4;
        sim.vsy -= 3.6;
        sim.hatDropY = -30;
        sim.hatDropV = 210;
        sim.propScale = 0.25;
        sim.propScaleV = 7.2;
        sim.glassFlash = 1.0;
        sim.happyTimer = 1.5;
        sim.dressLabel = "🎲 隨機混搭大變身！";
        sim.dressLabelTimer = 2.0;
        playPetSfx("random");
        spawnRing(REST_X, REST_Y, PEARL_R * 1.7, "#D4886A", 3);
        spawnParticles(9, "heart", REST_X, REST_Y - PEARL_R * 0.4, {
          symbols: ["✦", "♡", "✨", "🫧"],
          colors: ["#D5747B", "#E5B454", "#87A566"]
        });
        const fx = { accent: "#D5747B", label: sim.dressLabel };
        emitStateChange({ dressFx: fx });
        return fx;
      },
      reactQuiz: (detail) => {
        wakeIfSleepy();
        progress = dataLib.evaluateProgress();
        sanitizeEquipped();
        sim.happyTimer = 1.6;
        if (detail && detail.kind === "result") {
          if (performance.now() - sim.lastUnlockAlertAt < 1500) {
            return;
          }
          sim.vy = -125;
          sim.vsx += 3.2;
          sim.vsy -= 3.4;
          spawnParticles(6, "heart");
          emitStateChange({ speech: "新測驗印章 get！有空來『🎨 換裝』試穿新造型喔 ✨" });
          return;
        }

        const sc = (detail && detail.scores) || {};
        let mood = (detail && detail.bobaMood) || "";
        if (!mood) {
          if ((sc.sloth || 0) >= 4 || (sc.chill || 0) >= 20) mood = "melt";
          else if ((sc.chaos || 0) >= 18 || (sc.anxiety || 0) >= 4) mood = "dizzy";
          else if ((sc.romance || 0) >= 3 || (sc.sweet || 0) >= 18) mood = "shy";
          else if ((sc.hard || 0) >= 18 || (sc.clarity || 0) >= 24 || (sc.taichi || 0) >= 16 || (sc.guard || 0) >= 25) mood = "cool";
          else if ((sc.energy || 0) >= 4 || (sc.heat || 0) >= 24 || (sc.social || 0) >= 18 || (sc.survival || 0) >= 16) mood = "hype";
          else mood = "cozy";
        }

        sim.tempReactTimer = 1.95;
        sim.tempBlush = 1;
        if (mood === "melt") {
          sim.vy = 24;
          sim.vsx += 3.6;
          sim.vsy -= 3.8;
          sim.vtilt = 0.4;
          sim.tempEyeId = "eye-sloth";
          sim.tempMouthId = "mouth-yawn";
          spawnParticles(2, "sleep");
        } else if (mood === "hype") {
          sim.vy = -122;
          sim.vsx += 3.0;
          sim.vsy -= 3.5;
          sim.tempEyeId = "eye-energy";
          sim.tempMouthId = "mouth-ssr-laugh";
          spawnParticles(5, "sparkle");
        } else if (mood === "dizzy") {
          sim.vy = -66;
          sim.vx = (Math.random() < 0.5 ? 1 : -1) * 42;
          sim.vtilt = (Math.random() < 0.5 ? 1 : -1) * 8.5;
          sim.tempEyeId = "eye-dizzy";
          sim.tempMouthId = "mouth-wave";
          spawnParticles(4, "sparkle");
        } else if (mood === "shy") {
          sim.vy = -78;
          sim.tilt = 0.14;
          sim.vtilt = -1.2;
          sim.tempBlush = 1.38;
          sim.tempEyeId = "eye-poet";
          sim.tempMouthId = "cat";
          spawnParticles(5, "heart");
        } else if (mood === "cool") {
          sim.vy = -88;
          sim.tilt = -0.11;
          sim.vsx += 2.2;
          sim.vsy -= 2.4;
          sim.tempEyeId = "eye-wink";
          sim.tempMouthId = "mouth-smirk";
          spawnParticles(3, "sparkle");
        } else {
          sim.vy = -84;
          sim.vsx += 2.4;
          sim.vsy -= 2.6;
          sim.tempEyeId = "eye-midnight";
          sim.tempMouthId = "smile";
          spawnParticles(3, "heart");
        }

        sim.targetGazeX = (Math.random() - 0.5) * 3.6;
        sim.targetGazeY = mood === "shy" ? 1.2 : -2.6;

        const customReply = (detail && (detail.bobaReply || detail.feedback)) || "";
        const quizLines = {
          bread: ["這個選擇很香脆喔 🥐", "剛出爐的直覺最準！", "小心別烤太焦囉～"],
          "sweet-soup": ["微糖剛剛好甜～🫧", "這題很有戀愛直覺呢", "呼嚕～曖昧升溫中"],
          weather: ["感應到靈魂微氣候了 🌤️", "雲朵正在飄過來～", "今天適合慢步調"],
          "adult-level": ["好成熟的大人決定 🪪", "辛苦偽裝中，抱抱你", "又解鎖一關生活考驗！"],
          "review-2026": ["輕輕撕下這一頁吧 📄", "2026 真的辛苦了～", "翻頁順便摸一下小波霸 ♡"]
        };
        const pool = quizLines[detail && detail.quizKey] || dataLib.LINES.tap;
        const msg = customReply || pool[Math.floor(Math.random() * pool.length)];
        emitStateChange({ speech: msg, autoHideMs: 3800 });
      },
      unlockAlert: (detail) => {
        wakeIfSleepy();
        progress = dataLib.evaluateProgress();
        const items = (detail && detail.items) || [];
        if (!items.length) return;
        sim.lastUnlockAlertAt = performance.now();
        sim.vy = -140;
        sim.vsx += 3.8;
        sim.vsy -= 4.0;
        sim.happyTimer = 2.2;
        playPetSfx("chime");
        spawnParticles(8, "heart");
        const names = items.map((m) => `【${m.item.name}】`).join("、");
        emitStateChange({
          speech: `🎉 剛解鎖專屬造型 ${names}！點擊下方『🎨 換裝』馬上試穿 ♡`,
          autoHideMs: 5600
        });
      },
      syncProgress: () => {
        progress = dataLib.evaluateProgress();
        petState = loadPetState();
        sanitizeEquipped();
        savePetState(petState);
        emitStateChange();
      },
      shakeLocked: () => {
        wakeIfSleepy();
        playPetSfx("locked");
      },
      pickLine
    };
  }

  // ==================== /pet 專屬造型工坊專頁模式 ====================
  function initStudioMode() {
    const studioRoot = document.getElementById("bobaPetStudio");
    const canvas = document.getElementById("bobaPetCanvas");
    const swatchGrid = document.getElementById("petSwatchGrid");
    const dataLib = window.BobaPetData;
    const artLib = window.BobaPetArt;
    if (!studioRoot || !canvas || !swatchGrid || !dataLib) return false;
    window.__bobaPetStudioBooted = true;

    const tabBtns = document.querySelectorAll("[data-pet-tab]");
    const speechTextEl = document.getElementById("petSpeechText");
    const unlockCtaEl = document.getElementById("petUnlockLink");
    const patCountEl = document.getElementById("petPatCount");
    const unlockCountEl = document.getElementById("petUnlockSummary");
    const nameBadgeEl = document.getElementById("petNameDisplay");
    const renameBtn = document.getElementById("petRenameBtn");
    const renameForm = document.getElementById("petRenameForm");
    const renameInput = document.getElementById("petRenameInput");
    const randomBtn = document.getElementById("petRandomLookBtn");
    const stagePillEl = document.getElementById("petMoodTag");
    const stageColEl = studioRoot.querySelector(".pet-stage-col");
    const soundToggleBtn = document.getElementById("petSoundToggleBtn");
    const soundLabelEl = document.getElementById("petSoundLabel");

    function flashStageBorder(fxInfo) {
      if (!stageColEl) return;
      if (fxInfo && fxInfo.accent) {
        stageColEl.style.setProperty("--dress-accent", fxInfo.accent);
      }
      stageColEl.classList.remove("is-dress-flash");
      void stageColEl.offsetWidth;
      stageColEl.classList.add("is-dress-flash");
    }

    function syncSoundBtn() {
      const AudioLib = window.BobaAudio || window.BreadQuizAudio;
      if (!soundToggleBtn || !soundLabelEl || !AudioLib) return;
      const mutedNow = AudioLib.isMuted();
      soundToggleBtn.classList.toggle("is-muted", mutedNow);
      soundToggleBtn.setAttribute("aria-pressed", String(!mutedNow));
      soundLabelEl.textContent = mutedNow ? "🔇 音效已靜音" : "🔊 可愛音效";
    }
    if (soundToggleBtn) {
      soundToggleBtn.addEventListener("click", () => {
        const AudioLib = window.BobaAudio || window.BreadQuizAudio;
        if (AudioLib && typeof AudioLib.toggleMute === "function") {
          AudioLib.toggleMute();
          syncSoundBtn();
        }
      });
      syncSoundBtn();
    }

    let activeTab = "colors";

    function setSpeech(text, unlockItem) {
      if (speechTextEl && text) {
        speechTextEl.textContent = text;
        speechTextEl.classList.remove("is-popped");
        void speechTextEl.offsetWidth;
        speechTextEl.classList.add("is-popped");
      }
      if (unlockCtaEl) {
        if (unlockItem && unlockItem.unlockRule) {
          const src = dataLib.SOURCE_META[unlockItem.unlockRule.collection];
          if (src) {
            unlockCtaEl.href = src.href;
            unlockCtaEl.textContent = `前往 ${src.label} 解鎖 →`;
            unlockCtaEl.hidden = false;
            return;
          }
        }
        unlockCtaEl.hidden = true;
      }
    }

    const engine = createBobaEngine(canvas, {
      logicalW: 340,
      logicalH: 290,
      restX: 170,
      restY: 184,
      pearlR: 64,
      showCoaster: true,
      onStateChange: (info) => {
        updateMetaUI(info.petState, info.progress, info.sim);
        if (info.speech) setSpeech(info.speech);
      }
    });

    function updateMetaUI(st, prog, sim) {
      if (nameBadgeEl) nameBadgeEl.textContent = st.name;
      if (patCountEl) patCountEl.textContent = String(st.patCount);
      if (unlockCountEl) {
        const stats = dataLib.countAllUnlocked(prog);
        unlockCountEl.textContent = `已解鎖 ${stats.unlocked} / ${stats.total} 款造型`;
      }
      if (stagePillEl && sim) {
        stagePillEl.textContent = sim.dressLabelTimer > 0 && sim.dressLabel
          ? sim.dressLabel
          : sim.isSleepy
            ? "💤 偷打瞌睡中"
            : sim.dragging
              ? "🫧 Ｑ彈拉伸中"
              : sim.happyTimer > 0
                ? "🩷 幸福發酵中"
                : "☕ 安靜陪你中";
      }
      tabBtns.forEach((b) => {
        const cat = b.getAttribute("data-pet-tab");
        const countSpan = b.querySelector("[data-tab-count]");
        if (cat && countSpan) {
          const c = dataLib.countCategoryUnlocked(cat, prog);
          countSpan.textContent = `${c.unlocked}/${c.total}`;
        }
      });
    }

    function createSwatchThumb(category, item, unlocked) {
      const box = document.createElement("span");
      box.className = "pet-swatch-thumb";
      box.setAttribute("aria-hidden", "true");
      if (artLib && typeof artLib.renderSwatchThumb === "function") {
        const thumbCanvas = document.createElement("canvas");
        thumbCanvas.className = "pet-swatch-canvas";
        thumbCanvas.width = 76;
        thumbCanvas.height = 76;
        artLib.renderSwatchThumb(thumbCanvas, category, item);
        box.appendChild(thumbCanvas);
      } else if (item.id === "none") {
        box.textContent = "∅";
        box.classList.add("is-none-icon");
      } else {
        box.textContent = "🧋";
      }
      if (!unlocked) {
        const lock = document.createElement("span");
        lock.className = "pet-lock-pip";
        lock.textContent = "🔒";
        box.appendChild(lock);
      }
      return box;
    }

    function getCategoryConfig(tab) {
      const found = dataLib.CATEGORIES.find((c) => c.key === tab) || dataLib.CATEGORIES[0];
      return { list: dataLib.getCategoryList(found.key), field: found.stateField };
    }

    function renderSwatches() {
      const cfg = getCategoryConfig(activeTab);
      const st = engine.getState();
      const prog = engine.getProgress();
      swatchGrid.innerHTML = "";

      // 已解鎖品項優先呈現，尚未解鎖品項接續於後方方便覽圖鑑
      const sorted = [...cfg.list].sort((a, b) => {
        const ua = dataLib.isItemUnlocked(a, prog) ? 0 : 1;
        const ub = dataLib.isItemUnlocked(b, prog) ? 0 : 1;
        return ua - ub;
      });

      sorted.forEach((item) => {
        const unlocked = dataLib.isItemUnlocked(item, prog);
        const active = st[cfg.field] === item.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pet-swatch-btn" + (active ? " is-active" : "") + (unlocked ? "" : " is-locked");
        btn.setAttribute("data-quiet-click", "");
        btn.setAttribute("data-swatch-id", item.id);
        btn.setAttribute("aria-pressed", String(active));
        btn.appendChild(createSwatchThumb(activeTab, item, unlocked));

        const txt = document.createElement("span");
        txt.className = "pet-swatch-meta";
        const nm = document.createElement("strong");
        nm.textContent = item.name;
        const sb = document.createElement("small");
        sb.textContent = unlocked ? (active ? "✓ 已穿戴" : (item.tag || "可使用")) : (item.tag || "測評解鎖");
        txt.appendChild(nm);
        txt.appendChild(sb);
        btn.appendChild(txt);

        btn.addEventListener("click", () => {
          if (!unlocked) {
            btn.classList.remove("is-locked-shake");
            void btn.offsetWidth;
            btn.classList.add("is-locked-shake");
            engine.shakeLocked();
            setSpeech(`「${item.name}」還沒解鎖：${item.unlockText || "快去逛逛對應測評吧～"}`, item);
            return;
          }
          const fxInfo = engine.setField(cfg.field, item.id, { category: activeTab, item });
          flashStageBorder(fxInfo);
          setSpeech(`換上【${item.name}】啦，全站頁面底部的我也同步換好了 ♡`);
          renderSwatches();
          updateMetaUI(engine.getState(), engine.getProgress());
        });
        swatchGrid.appendChild(btn);
      });
    }

    tabBtns.forEach((tBtn) => {
      tBtn.addEventListener("click", () => {
        const nextTab = tBtn.getAttribute("data-pet-tab");
        if (!nextTab) return;
        activeTab = nextTab;
        tabBtns.forEach((b) => {
          const on = b === tBtn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", String(on));
        });
        renderSwatches();
      });
    });

    if (randomBtn) {
      randomBtn.addEventListener("click", () => {
        const fxInfo = engine.randomLook();
        flashStageBorder(fxInfo);
        setSpeech("搭啦～換好專屬今日心情混搭，帶我回去答題吧 ✨");
        renderSwatches();
        updateMetaUI(engine.getState(), engine.getProgress());
      });
    }

    if (renameBtn && renameForm && renameInput) {
      renameBtn.addEventListener("click", () => {
        renameForm.hidden = false;
        renameInput.value = engine.getState().name;
        renameInput.focus();
        renameInput.select();
      });
      renameForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nextName = (renameInput.value || "").trim().slice(0, 12);
        if (nextName) {
          engine.rename(nextName);
          updateMetaUI(engine.getState(), engine.getProgress());
          setSpeech(`以後就叫我「${nextName}」吧！多多指教喔 ♡`);
        }
        renameForm.hidden = true;
      });
      const cancelBtn = document.getElementById("petRenameCancelBtn");
      if (cancelBtn) cancelBtn.addEventListener("click", () => { renameForm.hidden = true; });
    }

    const bringBtn = document.getElementById("petBringAlongBtn");
    // 進入造型更衣室專頁或點擊「帶去答題」時，自動解除暫時收起狀態，確保切回測評時波波會出來陪玩
    try {
      sessionStorage.removeItem(TUCK_KEY);
    } catch (e) {}
    if (bringBtn) {
      bringBtn.addEventListener("click", () => {
        try {
          sessionStorage.removeItem(TUCK_KEY);
        } catch (e) {}
      });
    }

    const syncHandler = () => {
      engine.syncProgress();
      renderSwatches();
      updateMetaUI(engine.getState(), engine.getProgress());
    };
    window.addEventListener("bobamind:passport-reset", syncHandler);
    window.addEventListener("bobamind:passport-updated", syncHandler);
    window.addEventListener("focus", syncHandler);
    window.addEventListener("pageshow", syncHandler);

    renderSwatches();
    updateMetaUI(engine.getState(), engine.getProgress());
    setSpeech(engine.pickLine("idle"));
    return true;
  }

  // ==================== 全站底部中央常駐懸浮波波寵物模式 ====================
  function initFloatingCompanion() {
    const dataLib = window.BobaPetData;
    if (!dataLib || document.getElementById("bobaFloatingCompanion")) return;

    const dock = document.createElement("div");
    dock.id = "bobaFloatingCompanion";
    dock.className = "pet-floating-dock";
    dock.innerHTML = `
      <div id="bobaFloatSpeech" class="pet-float-speech" role="status" aria-live="polite" hidden>
        <p id="bobaFloatSpeechText"></p>
      </div>
      <div class="pet-float-tray">
        <a class="pet-float-pill is-wardrobe" href="/pet" title="前往獨立分頁幫波霸更換造型" aria-label="前往波波更衣室換裝">🎨 換裝</a>
        <div class="pet-float-stage">
          <canvas id="bobaFloatCanvas" class="pet-float-canvas" width="220" height="196" aria-hidden="true"></canvas>
          <div
            id="bobaPetHitbox"
            class="pet-float-hitbox"
            tabindex="0"
            role="button"
            aria-label="專屬波霸小寵物：輕拍、長按拖曳拉長或放手彈回"
          ></div>
        </div>
        <button id="bobaFloatTuckBtn" class="pet-float-pill is-tuck" type="button" title="暫時隱藏到底部（可隨時按 ▴ 叫回）" aria-label="暫時隱藏波霸小寵物" data-quiet-click>▾ <span class="tuck-label">收起</span></button>
      </div>
    `;
    document.body.appendChild(dock);

    const restoreBtn = document.createElement("button");
    restoreBtn.id = "bobaFloatRestoreBtn";
    restoreBtn.type = "button";
    restoreBtn.className = "pet-float-restore";
    restoreBtn.title = "召喚專屬波霸小寵物回來";
    restoreBtn.setAttribute("aria-label", "展開底部中央波霸小寵物");
    restoreBtn.setAttribute("data-quiet-click", "");
    restoreBtn.innerHTML = `<span class="pet-restore-arrow" aria-hidden="true">▴</span> <span>召喚波波</span>`;
    restoreBtn.hidden = true;
    document.body.appendChild(restoreBtn);
    document.body.classList.add("has-boba-dock");

    const canvas = document.getElementById("bobaFloatCanvas");
    const hitbox = document.getElementById("bobaPetHitbox");
    const speechBox = document.getElementById("bobaFloatSpeech");
    const speechText = document.getElementById("bobaFloatSpeechText");
    const tuckBtn = document.getElementById("bobaFloatTuckBtn");

    let speechHideTimer = null;
    function showBriefSpeech(msg, autoHideMs) {
      if (!speechBox || !speechText || !msg) return;
      speechText.textContent = msg;
      speechBox.hidden = false;
      speechBox.classList.remove("is-popped");
      void speechBox.offsetWidth;
      speechBox.classList.add("is-popped");
      clearTimeout(speechHideTimer);
      if (autoHideMs !== 0) {
        speechHideTimer = setTimeout(() => {
          speechBox.hidden = true;
        }, autoHideMs || 2600);
      }
    }

    const engine = createBobaEngine(canvas, {
      logicalW: 220,
      logicalH: 196,
      restX: 110,
      restY: 146,
      pearlR: 38,
      showCoaster: false,
      hitTarget: hitbox,
      onStateChange: (info) => {
        if (info.speech) {
          showBriefSpeech(info.speech, info.autoHideMs || (info.autoHide === false ? 3000 : 2500));
        }
      }
    });

    function isUserTucked() {
      try {
        return sessionStorage.getItem(TUCK_KEY) === "1";
      } catch (e) {
        return false;
      }
    }

    function syncVisualViewportPin() {
      const vv = window.visualViewport;
      if (!vv) return;
      const bottomGap = Math.max(0, Math.round(window.innerHeight - (vv.offsetTop + vv.height)));
      const kbOpen = bottomGap > 140;
      const chromeGap = kbOpen ? 0 : Math.min(110, bottomGap);
      dock.style.setProperty("--boba-vv-offset", `${chromeGap}px`);
      restoreBtn.style.setProperty("--boba-vv-offset", `${chromeGap}px`);
      dock.classList.toggle("is-kb-hidden", kbOpen);
      restoreBtn.classList.toggle("is-kb-hidden", kbOpen);
    }

    function syncGameplayYield() {
      const playView = document.getElementById("viewGamePlay");
      const playingNow = Boolean(playView && !playView.hidden);
      const userTucked = isUserTucked();
      const shouldHideDock = userTucked || playingNow;
      dock.hidden = shouldHideDock;
      restoreBtn.hidden = !shouldHideDock;
      restoreBtn.classList.toggle("is-gameplay-corner", playingNow && !userTucked);
      document.body.classList.toggle("is-boba-tucked", shouldHideDock);
    }

    function applyTucked(tucked) {
      try {
        sessionStorage.setItem(TUCK_KEY, tucked ? "1" : "0");
      } catch (e) {}
      syncGameplayYield();
    }
    syncGameplayYield();
    syncVisualViewportPin();

    tuckBtn.addEventListener("click", () => applyTucked(true));
    restoreBtn.addEventListener("click", () => {
      applyTucked(false);
      showBriefSpeech("我又跳出來陪你啦 🫧", 2200);
    });

    const playViewEl = document.getElementById("viewGamePlay");
    if (playViewEl && typeof MutationObserver === "function") {
      const obs = new MutationObserver(syncGameplayYield);
      obs.observe(playViewEl, { attributes: true, attributeFilter: ["hidden"] });
    }

    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", syncVisualViewportPin, { passive: true });
      window.visualViewport.addEventListener("scroll", syncVisualViewportPin, { passive: true });
    }
    window.addEventListener("scroll", syncVisualViewportPin, { passive: true });
    window.addEventListener("orientationchange", () => {
      setTimeout(syncVisualViewportPin, 120);
    });

    window.addEventListener("bobamind:quiz-react", (ev) => {
      engine.reactQuiz((ev && ev.detail) || {});
    });
    window.addEventListener("bobamind:pet-item-unlocked", (ev) => {
      engine.unlockAlert((ev && ev.detail) || {});
    });
    window.addEventListener("bobamind:passport-reset", () => engine.syncProgress());
    window.addEventListener("bobamind:passport-updated", () => engine.syncProgress());
    window.addEventListener("focus", () => {
      engine.syncProgress();
      syncVisualViewportPin();
    });
    window.addEventListener("pageshow", () => {
      engine.syncProgress();
      syncGameplayYield();
      syncVisualViewportPin();
    });
    window.addEventListener("storage", (ev) => {
      if (ev && ev.key === STORAGE_KEY) engine.syncProgress();
    });
  }

  function boot() {
    if (!window.BobaPetData) return;
    const isStudioPage = initStudioMode();
    if (!isStudioPage) {
      initFloatingCompanion();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
  window.addEventListener("load", boot);
})();
