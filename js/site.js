/* Boba Mind 全站共用導覽列切換、剪貼簿、圖片容錯備援與節慶引擎啟動器 */
(function () {
  "use strict";

  const menuBtn = document.getElementById("navMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  function applyFallbackVisual(imgEl, opts) {
    if (!imgEl || !imgEl.parentNode) return;
    const container = imgEl.parentNode;
    if (container.querySelector(".cover-fallback-box")) return;
    imgEl.style.display = "none";
    const info = opts || {};
    const tone = info.tone || "apricot";
    container.classList.add("is-img-fallback", `is-fallback-${tone}`);

    const box = document.createElement("div");
    box.className = "cover-fallback-box";
    const emojiEl = document.createElement("span");
    emojiEl.className = "cover-fallback-emoji";
    emojiEl.textContent = info.emoji || "🧋";
    const titleEl = document.createElement("span");
    titleEl.className = "cover-fallback-title";
    titleEl.textContent = info.title || "Boba Mind";
    box.appendChild(emojiEl);
    box.appendChild(titleEl);
    container.appendChild(box);
  }

  function attachImgFallback(imgEl, opts) {
    if (!imgEl || imgEl.__bobaFallbackBound) return;
    imgEl.__bobaFallbackBound = true;
    imgEl.addEventListener("error", () => applyFallbackVisual(imgEl, opts));
    if (imgEl.complete && imgEl.naturalWidth === 0) {
      applyFallbackVisual(imgEl, opts);
    }
  }

  function ensureFestivalRuntime() {
    if (window.BobaFestivalEngine) return;
    const loadScript = (src) =>
      new Promise((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const s = document.createElement("script");
        s.src = src;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.head.appendChild(s);
      });

    if (!window.BobaFestivalsData) {
      loadScript("/js/festivals-data.js").then(() => {
        if (!window.BobaFestivalEngine) loadScript("/js/festival-engine.js");
      });
    } else {
      loadScript("/js/festival-engine.js");
    }
  }

  function waitForExistingScript(src, globalCheck, timeoutMs) {
    return new Promise((resolve) => {
      if (typeof globalCheck === "function" && globalCheck()) {
        resolve(true);
        return;
      }
      const existing = document.querySelector(`script[src="${src}"]`);
      if (!existing) {
        resolve(false);
        return;
      }
      let settled = false;
      const start = Date.now();
      const finish = (ok) => {
        if (settled) return;
        settled = true;
        clearInterval(poll);
        resolve(ok);
      };
      const poll = setInterval(() => {
        if (typeof globalCheck === "function" && globalCheck()) {
          finish(true);
        } else if (Date.now() - start >= (timeoutMs || 2500)) {
          finish(Boolean(typeof globalCheck === "function" && globalCheck()));
        }
      }, 45);
      existing.addEventListener("load", () => finish(true), { once: true });
      existing.addEventListener("error", () => finish(false), { once: true });
    });
  }

  function ensurePetRuntime() {
    if (document.getElementById("bobaPetStudio") && window.__bobaPetStudioBooted) return;
    if (window.BobaPetData && document.getElementById("bobaFloatingCompanion")) return;
    if (window.__bobaPetBooting) return;
    window.__bobaPetBooting = true;

    const loadScript = (src, globalCheck) =>
      waitForExistingScript(src, globalCheck, 2200).then((alreadyReady) => {
        if (alreadyReady || (typeof globalCheck === "function" && globalCheck())) return;
        return new Promise((resolve) => {
          const s = document.createElement("script");
          s.src = src;
          s.async = false;
          s.onload = () => resolve();
          s.onerror = () => resolve();
          document.head.appendChild(s);
        });
      });

    const pAudio = window.BobaAudio ? Promise.resolve() : loadScript("/js/audio.js", () => Boolean(window.BobaAudio));
    pAudio
      .then(() => (window.BobaPetArt ? Promise.resolve() : loadScript("/js/boba-pet-art.js", () => Boolean(window.BobaPetArt))))
      .then(() => (window.BobaPetData ? Promise.resolve() : loadScript("/js/boba-pet-data.js", () => Boolean(window.BobaPetData))))
      .then(() => {
        if (document.getElementById("bobaFloatingCompanion") || window.__bobaPetStudioBooted) return;
        return loadScript("/js/boba-pet.js", () => Boolean(window.__bobaPetLoaded));
      })
      .finally(() => {
        window.__bobaPetBooting = false;
      });
  }

  function ensurePetNavLink() {
    const normPath = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
    const desktopNav = document.querySelector(".nav-links");
    if (desktopNav && !desktopNav.querySelector('a[href="/pet"]')) {
      const a = document.createElement("a");
      a.className = "nav-item" + (normPath === "/pet" ? " is-active" : "");
      a.href = "/pet";
      a.textContent = "波波造型";
      const aboutEl = desktopNav.querySelector('a[href="/about"]');
      if (aboutEl) desktopNav.insertBefore(a, aboutEl);
      else desktopNav.appendChild(a);
    }

    const drawer = document.getElementById("mobileDrawer");
    if (drawer && !drawer.querySelector('a[href="/pet"]')) {
      const aMob = document.createElement("a");
      aMob.className = "nav-item" + (normPath === "/pet" ? " is-active" : "");
      aMob.href = "/pet";
      aMob.textContent = "🧋 波波造型更衣室";
      const aboutMob = drawer.querySelector('a[href="/about"]');
      if (aboutMob) drawer.insertBefore(aMob, aboutMob);
      else drawer.appendChild(aMob);
    }
  }

  function spawnTapHalo(el, clientX, clientY) {
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = typeof clientX === "number" && clientX > 0 ? clientX - rect.left : rect.width / 2;
    const y = typeof clientY === "number" && clientY > 0 ? clientY - rect.top : rect.height / 2;

    if (getComputedStyle(el).position === "static") {
      el.style.position = "relative";
    }
    el.classList.add("has-boba-ripple");
    const halo = document.createElement("span");
    halo.className = "boba-tap-halo";
    const size = Math.max(rect.width, rect.height) * 0.72;
    halo.style.width = size + "px";
    halo.style.height = size + "px";
    halo.style.left = x + "px";
    halo.style.top = y + "px";
    el.appendChild(halo);
    setTimeout(() => {
      if (halo.parentNode) halo.parentNode.removeChild(halo);
    }, 460);
  }

  function bindGlobalTactileFeedback() {
    document.addEventListener("pointerdown", (e) => {
      const target = e.target && e.target.closest
        ? e.target.closest("button, .btn-primary, .btn-secondary, .hub-btn, .hero-limited-capsule, .option-card")
        : null;
      if (!target || target.disabled) return;
      spawnTapHalo(target, e.clientX, e.clientY);
      if (target.classList.contains("option-card") || target.hasAttribute("data-quiet-click")) return;
      if (window.BobaAudio && typeof window.BobaAudio.playBubblePop === "function") {
        window.BobaAudio.playBubblePop(0);
      }
    }, { passive: true });
  }

  window.BobaSite = {
    spawnTapHalo,
    showToast: function (msg) {
      const el = document.getElementById("toastNotice");
      if (!el) return;
      el.textContent = msg;
      el.hidden = false;
      clearTimeout(window.__bobaToastTimer);
      window.__bobaToastTimer = setTimeout(() => {
        el.hidden = true;
      }, 2400);
    },
    copyTextSyncNow: function (text) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {
        ok = false;
      }
      document.body.removeChild(textarea);
      if (!ok && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      return ok;
    },
    copyTextSyncFirst: async function (text) {
      if (this.copyTextSyncNow(text)) return true;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch (e) {
          return false;
        }
      }
      return false;
    },
    attachImgFallback,
    applyFallbackVisual
  };

  ensureFestivalRuntime();
  bindGlobalTactileFeedback();

  const onReady = () => {
    ensurePetNavLink();
    ensurePetRuntime();
    const heroImg = document.querySelector(".hero-art-img");
    if (heroImg) {
      attachImgFallback(heroImg, { emoji: "🧋", title: "Boba Mind 療癒午茶誌", tone: "apricot" });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }
  window.addEventListener("load", ensurePetRuntime);
})();
