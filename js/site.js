/* Boba Mind 全站共用導覽列切換、剪貼簿與表單互動 */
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
    }
  };
})();
