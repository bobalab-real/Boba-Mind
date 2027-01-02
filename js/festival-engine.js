/* Boba Mind - 全站節慶氛圍自動套用與 60fps 輕量減壓特效引擎 */
(function () {
  "use strict";

  if (window.__bobaFestivalEngineInit) return;
  window.__bobaFestivalEngineInit = true;

  let animFrameId = null;
  let canvasEl = null;

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function stopCanvasEffects() {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
    if (canvasEl && canvasEl.parentNode) {
      canvasEl.parentNode.removeChild(canvasEl);
      canvasEl = null;
    }
  }

  function startCanvasEffects(effectType, accentColor) {
    stopCanvasEffects();
    if (!effectType || effectType === "none") return;
    if (prefersReducedMotion()) return;
    if (window.BobaFestivalsData && window.BobaFestivalsData.isEffectsDisabled()) return;

    canvasEl = document.createElement("canvas");
    canvasEl.id = "bobaFestivalCanvas";
    canvasEl.className = "festival-fx-canvas";
    canvasEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvasEl);

    const ctx = canvasEl.getContext("2d");
    let w = 0;
    let h = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvasEl.width = Math.floor(w * dpr);
      canvasEl.height = Math.floor(h * dpr);
      canvasEl.style.width = w + "px";
      canvasEl.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const palettes = {
      fireworks: [accentColor || "#D69B42", "#DF857C", "#E8C66D", "#9DB985"],
      lantern: ["#E59D54", "#D87368", "#F4CD78", "#E6B47B"],
      hearts: ["#DF8A93", "#E9A9AE", "#F0C4BE", "#D67782"],
      confetti: ["#DF8E82", "#9AB382", "#E5B95C", "#B49AC9"],
      snow: ["#FFFDF7", "#F2EAD9", "#E6DFD0"],
      spooky: ["#9F8CB8", "#E5B66E", "#DFC9E8", "#D68989"]
    };
    const colors = palettes[effectType] || palettes.confetti;
    const count = w < 600 ? 14 : 22;

    const particles = [];
    function spawn(idx, startAtEdge) {
      const isUp = effectType === "lantern";
      const fromSides = effectType === "fireworks" || effectType === "spooky";
      return {
        x: Math.random() * w,
        y: startAtEdge ? (isUp ? h + 20 + Math.random() * 60 : -20 - Math.random() * 60) : Math.random() * h,
        vx: (Math.random() - 0.5) * (fromSides ? 0.55 : 0.38),
        vy: isUp ? -(0.35 + Math.random() * 0.45) : (effectType === "snow" ? 0.4 + Math.random() * 0.45 : 0.45 + Math.random() * 0.55),
        size: effectType === "snow" ? 2.5 + Math.random() * 3.5 : 5 + Math.random() * 5.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.025,
        phase: Math.random() * Math.PI * 2,
        color: colors[idx % colors.length],
        alpha: 0.28 + Math.random() * 0.32
      };
    }

    for (let i = 0; i < count; i++) particles.push(spawn(i, false));

    let lastTs = performance.now();
    function tick(now) {
      animFrameId = requestAnimationFrame(tick);
      if (document.hidden) {
        lastTs = now;
        return;
      }
      const dt = Math.min(0.05, (now - lastTs) / 1000) * 60;
      lastTs = now;

      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += (p.vx + Math.sin(now * 0.001 + p.phase) * 0.16) * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;

        if (effectType === "lantern" && p.y < -40) {
          particles[i] = spawn(i, true);
        } else if (effectType !== "lantern" && p.y > h + 40) {
          particles[i] = spawn(i, true);
        }
        if (p.x < -30) p.x = w + 25;
        if (p.x > w + 30) p.x = -25;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (effectType === "hearts") {
          const s = p.size * 0.55;
          ctx.beginPath();
          ctx.moveTo(0, s);
          ctx.bezierCurveTo(-s * 1.6, -s * 0.4, -s * 0.8, -s * 1.7, 0, -s * 0.6);
          ctx.bezierCurveTo(s * 0.8, -s * 1.7, s * 1.6, -s * 0.4, 0, s);
          ctx.fill();
        } else if (effectType === "lantern") {
          ctx.beginPath();
          ctx.roundRect(-p.size * 0.62, -p.size * 0.78, p.size * 1.24, p.size * 1.55, p.size * 0.45);
          ctx.fill();
          ctx.fillStyle = "#FFF7DC";
          ctx.globalAlpha = p.alpha * 0.75;
          ctx.beginPath();
          ctx.arc(0, p.size * 0.12, p.size * 0.25, 0, Math.PI * 2);
          ctx.fill();
        } else if (effectType === "fireworks") {
          const tw = 0.5 + 0.5 * Math.sin(now * 0.004 + p.phase);
          ctx.globalAlpha = p.alpha * (0.4 + 0.6 * tw);
          ctx.beginPath();
          for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) / 2;
            ctx.lineTo(Math.cos(ang) * p.size, Math.sin(ang) * p.size);
            ctx.lineTo(Math.cos(ang + Math.PI / 4) * (p.size * 0.3), Math.sin(ang + Math.PI / 4) * (p.size * 0.3));
          }
          ctx.closePath();
          ctx.fill();
        } else if (effectType === "spooky") {
          if (i % 3 === 0) {
            // Soft cute mini ghost puff
            const s = p.size * 0.9;
            ctx.beginPath();
            ctx.arc(0, -s * 0.2, s * 0.7, Math.PI, 0);
            ctx.lineTo(s * 0.7, s * 0.7);
            ctx.lineTo(0, s * 0.42);
            ctx.lineTo(-s * 0.7, s * 0.7);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (effectType === "confetti") {
          ctx.beginPath();
          ctx.roundRect(-p.size * 0.65, -p.size * 0.32, p.size * 1.3, p.size * 0.64, 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
    animFrameId = requestAnimationFrame(tick);
  }

  function renderFestivalBanner(resolved) {
    const existing = document.getElementById("bobaFestivalBanner");
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

    const fest = resolved && resolved.festival;
    if (!fest) return;
    const isAdminPage = window.location.pathname.includes("/festivals");

    const header = document.querySelector(".site-header");
    if (!header || !header.parentNode) return;

    const bar = document.createElement("aside");
    bar.id = "bobaFestivalBanner";
    bar.className = "festival-banner-bar";
    bar.setAttribute("aria-label", fest.name + " 節慶氛圍公告");
    if (fest.themeVars && fest.themeVars.bannerBg) {
      bar.style.background = fest.themeVars.bannerBg;
    }

    const inner = document.createElement("div");
    inner.className = "container festival-banner-inner";

    const mainLink = document.createElement("a");
    mainLink.className = "festival-banner-link";
    mainLink.href = (fest.themeVars && fest.themeVars.bannerCtaHref) || "/tests";

    const textSpan = document.createElement("span");
    textSpan.className = "festival-banner-text";
    textSpan.textContent = ((fest.themeVars && fest.themeVars.badgeText) || fest.name).replace(/\s*→\s*$/, "");
    mainLink.appendChild(textSpan);

    if (fest.themeVars && fest.themeVars.bannerCtaLabel) {
      const ctaSpan = document.createElement("span");
      ctaSpan.className = "festival-banner-cta";
      ctaSpan.textContent = fest.themeVars.bannerCtaLabel + " →";
      mainLink.appendChild(ctaSpan);
    }

    const actions = document.createElement("div");
    actions.className = "festival-banner-actions";

    if (resolved.isPreview) {
      const restoreBtn = document.createElement("button");
      restoreBtn.type = "button";
      restoreBtn.className = "festival-mini-btn is-preview";
      restoreBtn.textContent = isAdminPage ? "預覽模式中" : "恢復自動偵測";
      restoreBtn.addEventListener("click", () => {
        window.BobaFestivalsData.setPreviewFestivalId("");
        applyFestivalTheme();
        if (window.BobaSite && window.BobaSite.showToast) {
          window.BobaSite.showToast("已恢復依今日日期自動偵測節慶");
        }
        window.dispatchEvent(new CustomEvent("boba:festival-changed"));
      });
      actions.appendChild(restoreBtn);
    }

    if (fest.effectType && fest.effectType !== "none") {
      const fxBtn = document.createElement("button");
      fxBtn.type = "button";
      fxBtn.className = "festival-mini-btn";
      const updateFxText = () => {
        const disabled = window.BobaFestivalsData.isEffectsDisabled();
        fxBtn.textContent = disabled ? "✨ 開啟節慶特效" : "🌙 關閉節慶特效";
        fxBtn.setAttribute("aria-pressed", String(!disabled));
      };
      updateFxText();
      fxBtn.addEventListener("click", () => {
        const nextDisabled = !window.BobaFestivalsData.isEffectsDisabled();
        window.BobaFestivalsData.setEffectsDisabled(nextDisabled);
        updateFxText();
        if (nextDisabled) {
          stopCanvasEffects();
          if (window.BobaSite && window.BobaSite.showToast) window.BobaSite.showToast("已暫停節慶漂浮特效");
        } else {
          startCanvasEffects(fest.effectType, fest.themeVars && fest.themeVars.accentColor);
          if (window.BobaSite && window.BobaSite.showToast) window.BobaSite.showToast("已開啟柔和節慶特效 ✨");
        }
      });
      actions.appendChild(fxBtn);
    }

    inner.appendChild(mainLink);
    inner.appendChild(actions);
    bar.appendChild(inner);

    header.parentNode.insertBefore(bar, header.nextSibling);
  }

  function syncHeroLimitedStrip(fest) {
    const heroStrip = document.getElementById("heroLimitedStrip");
    if (!heroStrip || !fest || !fest.themeVars) return;
    const textEl = heroStrip.querySelector(".hero-capsule-text");
    const ctaEl = heroStrip.querySelector(".hero-capsule-cta");
    const raw = (fest.themeVars.badgeText || "").replace(/\s*→\s*$/, "");
    const parts = raw.split("｜");
    const shortLead = parts.length > 1 ? `${parts[0]}｜${parts[1].slice(0, 18)}${parts[1].length > 18 ? "…" : ""}` : raw;
    if (textEl) textEl.textContent = fest.id === "new-year-eve" ? "🎊 跨年限定｜《2026 年度人生檢討報告》" : shortLead;
    if (ctaEl && fest.themeVars.bannerCtaLabel) ctaEl.textContent = fest.themeVars.bannerCtaLabel + " →";
    if (fest.themeVars.bannerCtaHref) heroStrip.setAttribute("href", fest.themeVars.bannerCtaHref);
  }

  function applyFestivalTheme() {
    const strayMg = document.getElementById("bobaFestivalMarginalia");
    if (strayMg && strayMg.parentNode) strayMg.parentNode.removeChild(strayMg);
    if (!window.BobaFestivalsData) return null;
    const resolved = window.BobaFestivalsData.resolveActiveFestival(new Date());
    const fest = resolved.festival;
    const root = document.documentElement;
    const body = document.body;

    if (fest) {
      root.setAttribute("data-festival", fest.id);
      if (body) body.setAttribute("data-festival", fest.id);
      const tv = fest.themeVars || {};
      if (tv.accentColor) root.style.setProperty("--fest-accent", tv.accentColor);
      if (tv.bannerBg) root.style.setProperty("--fest-banner-bg", tv.bannerBg);
      window.BobaActiveFestival = resolved;
      renderFestivalBanner(resolved);
      syncHeroLimitedStrip(fest);
      startCanvasEffects(fest.effectType, tv.accentColor);
    } else {
      root.setAttribute("data-festival", "none");
      if (body) body.setAttribute("data-festival", "none");
      root.style.removeProperty("--fest-accent");
      root.style.removeProperty("--fest-banner-bg");
      window.BobaActiveFestival = resolved;
      renderFestivalBanner(resolved);
      stopCanvasEffects();
    }

    if (window.BobaCatalog && typeof window.BobaCatalog.refreshFeaturedFestivalBadges === "function") {
      window.BobaCatalog.refreshFeaturedFestivalBadges();
    }
    return resolved;
  }

  window.BobaFestivalEngine = {
    applyFestivalTheme,
    stopCanvasEffects,
    startCanvasEffects
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyFestivalTheme);
  } else {
    applyFestivalTheme();
  }
})();
