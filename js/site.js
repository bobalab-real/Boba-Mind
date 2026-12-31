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

  window.BobaSite = {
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

  document.addEventListener("DOMContentLoaded", () => {
    const heroImg = document.querySelector(".hero-art-img");
    if (heroImg) {
      attachImgFallback(heroImg, { emoji: "🧋", title: "Boba Mind 療癒午茶誌", tone: "apricot" });
    }
  });
})();
