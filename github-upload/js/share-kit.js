/* Boba Mind - 全站共用分享模組（4:5 Canvas QR Code 工具、手機存相簿彈窗、IG 連結貼紙彈窗、Threads/FB/原分享） */
(function () {
  "use strict";

  const FONT = '"Zen Maru Gothic", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const COCOA = "#433229";
  const LATTE = "#7D675B";

  function showToast(msg) {
    if (window.BobaSite) window.BobaSite.showToast(msg);
  }

  function playCopyFx() {
    if (window.BreadQuizAudio && typeof window.BreadQuizAudio.playCopy === "function") {
      window.BreadQuizAudio.playCopy();
    }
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
    const str = String(text || "");
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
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

  function drawQrStrip(ctx, opts) {
    const { cardX, cardWidth, y, height, shareUrl, titleText, subText, borderColor } = opts;
    const qrBoxSize = 96;
    const qrBoxX = cardX + cardWidth - 56 - qrBoxSize;
    const qrMatrix = window.BobaQR ? window.BobaQR.makeMatrix(shareUrl) : null;

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = COCOA;
    ctx.font = `700 20px ${FONT}`;
    ctx.fillText(titleText || "長按或掃描 QR Code 立即來玩", cardX + 60, y + 33);

    ctx.fillStyle = "#8C7669";
    ctx.font = `500 17px ${FONT}`;
    ctx.fillText(subText || "bobamind.com · Boba Mind 療癒系人格誌", cardX + 60, y + 64);

    if (qrMatrix) {
      const qy = y + (height - qrBoxSize) / 2;
      drawRoundRect(ctx, qrBoxX, qy, qrBoxSize, qrBoxSize, 12);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = borderColor || "#D5C7B6";
      ctx.stroke();

      const n = qrMatrix.length;
      const innerPad = 8;
      const drawArea = qrBoxSize - innerPad * 2;
      const mod = drawArea / n;
      ctx.fillStyle = COCOA;
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (qrMatrix[r][c]) {
            ctx.fillRect(qrBoxX + innerPad + c * mod, qy + innerPad + r * mod, mod + 0.25, mod + 0.25);
          }
        }
      }
    }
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

  function createShareController(cfg) {
    const cache = { blob: null, dataUrl: null, objUrl: null, activeId: 0 };

    function closeSavePhotoModal() {
      const m = document.getElementById("savePhotoModal");
      if (m) m.hidden = true;
    }

    function closeIgShareModal() {
      const m = document.getElementById("igShareModal");
      if (m) m.hidden = true;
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
            <img id="savePhotoImg" class="save-photo-img" alt="專屬 4:5 圖卡預覽" />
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
        const p = cfg.getPayload();
        if (!cache.blob || !p) return;
        const res = await tryShareCardFile(cache.blob, p.filename, p.title);
        if (res === "shared") {
          showToast("點選選單內的「儲存影像」就會直接進相簿囉 📸");
        } else if (res === "unsupported") {
          showToast("目前瀏覽器不支援系統分享，請直接長按上方圖片儲存即可！");
        }
      });

      document.getElementById("savePhotoDownloadBtn").addEventListener("click", () => {
        const p = cfg.getPayload();
        if (!cache.blob || !p) return;
        downloadBlob(cache.blob, p.filename);
        showToast("已觸發 PNG 檔案下載！");
      });
    }

    function ensureIgShareModal() {
      if (document.getElementById("igShareModal")) return;
      const modal = document.createElement("div");
      modal.id = "igShareModal";
      modal.className = "passport-modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "分享圖卡至 Instagram");
      modal.hidden = true;

      modal.innerHTML = `
        <div class="ig-modal-sheet">
          <button id="closeIgModalBtn" class="passport-modal-close" type="button" aria-label="關閉視窗">✕</button>
          <span class="eyebrow-pill is-rose">INSTAGRAM SHARE</span>
          <h3 class="ig-modal-title">分享到 IG 限動 / 貼文</h3>
          <p class="ig-modal-sub">圖卡右下角已附上專屬 <strong>QR Code</strong>！若要加上可點擊連結，請點下方複製「<strong>純網址</strong>」，進 IG 限動點貼紙 ➕ → 選「<strong>連結</strong>」貼上即可（連結貼紙只能貼純網址喔）。</p>
          <div class="ig-preview-wrap">
            <img id="igPreviewImg" alt="4:5 分享圖卡預覽" />
          </div>
          <div id="igPureUrlBox" class="ig-url-chip" title="分享純網址"></div>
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
        const p = cfg.getPayload();
        if (!p) return;
        playCopyFx();
        if (window.BobaSite) {
          window.BobaSite.copyTextSyncFirst(p.playUrl).then((ok) => {
            if (ok) {
              const btn = document.getElementById("igModalCopyUrlBtn");
              const span = btn && btn.querySelector("span");
              if (span) {
                span.textContent = "已複製純網址 ✓（可貼 IG 連結貼紙）";
                setTimeout(() => {
                  span.textContent = "🔗 複製純網址（貼 IG 連結貼紙用）";
                }, 2000);
              }
              showToast("已複製純網址！進 IG 點『連結貼紙』貼上即可 🔗");
            } else {
              showToast("複製失敗，請長按上方網址手動複製");
            }
          });
        }
      });

      document.getElementById("igModalDownloadBtn").addEventListener("click", () => {
        if (cache.blob) saveCardSmart(cache.blob, true);
      });

      document.getElementById("igModalCopyBtn").addEventListener("click", () => {
        const p = cfg.getPayload();
        if (!p || !window.BobaSite) return;
        window.BobaSite.copyTextSyncFirst(p.socialText).then((ok) => {
          showToast(ok ? "已複製 IG 文案與標籤！前往貼上即可 ✨" : "複製失敗，請手動長按複製");
        });
      });
    }

    async function openSavePhotoModal(blob, dataUrl) {
      ensureSavePhotoModal();
      const imgEl = document.getElementById("savePhotoImg");
      const finalUrl = dataUrl || (await blobToDataUrl(blob));
      if (finalUrl && imgEl) {
        cache.dataUrl = finalUrl;
        imgEl.src = finalUrl;
      } else if (blob && imgEl) {
        if (cache.objUrl) URL.revokeObjectURL(cache.objUrl);
        cache.objUrl = URL.createObjectURL(blob);
        imgEl.src = cache.objUrl;
      }
      const nativeBtn = document.getElementById("savePhotoNativeBtn");
      const env = getDeviceEnv();
      if (nativeBtn) nativeBtn.hidden = !(env.isMobile && canSharePngFiles());
      const modal = document.getElementById("savePhotoModal");
      if (modal) modal.hidden = false;
    }

    function openIgShareModal(blob) {
      ensureIgShareModal();
      const p = cfg.getPayload();
      const urlChip = document.getElementById("igPureUrlBox");
      if (urlChip && p) urlChip.textContent = p.playUrl;

      const imgEl = document.getElementById("igPreviewImg");
      if (blob && imgEl) {
        if (cache.dataUrl) {
          imgEl.src = cache.dataUrl;
        } else {
          if (cache.objUrl) URL.revokeObjectURL(cache.objUrl);
          cache.objUrl = URL.createObjectURL(blob);
          imgEl.src = cache.objUrl;
          blobToDataUrl(blob).then((u) => {
            if (u) {
              cache.dataUrl = u;
              imgEl.src = u;
            }
          });
        }
      }
      const modal = document.getElementById("igShareModal");
      if (modal) modal.hidden = false;
    }

    async function saveCardSmart(blob, hasGesture) {
      const p = cfg.getPayload();
      if (!p || !blob) return;
      const env = getDeviceEnv();

      if (env.isInApp) {
        closeIgShareModal();
        await openSavePhotoModal(blob, cache.dataUrl);
        showToast("在 App 內請直接長按上方圖片 → 儲存到照片 📸");
        return;
      }

      if (env.isIOS) {
        if (hasGesture && canSharePngFiles()) {
          const res = await tryShareCardFile(blob, p.filename, p.title);
          if (res === "shared") {
            showToast("點選選單內的「儲存影像」就會直接進 iPhone 相簿囉 📸");
            return;
          }
          if (res === "aborted") return;
        }
        closeIgShareModal();
        await openSavePhotoModal(blob, cache.dataUrl);
        showToast("長按上方圖卡 → 選「儲存到照片」即可進相簿 📸");
        return;
      }

      downloadBlob(blob, p.filename);
      showToast(
        env.isAndroid
          ? "已存好 4:5 圖卡！請到手機「相簿／下載」查看 📸"
          : "已下載高畫質 4:5 圖卡！快發 IG 限動或貼文吧 📸"
      );
    }

    async function handleDownloadClick() {
      const p = cfg.getPayload();
      if (!p) return;
      playCopyFx();

      if (cache.blob) {
        await saveCardSmart(cache.blob, true);
        return;
      }

      const btn = cfg.els.downloadCardBtn;
      if (btn) btn.disabled = true;
      try {
        const blob = await cfg.generateBlob();
        if (blob) {
          cache.blob = blob;
          cache.dataUrl = await blobToDataUrl(blob);
          await saveCardSmart(blob, false);
        } else {
          showToast("圖卡產出失敗，請直接手機截圖上方卡片！");
        }
      } catch (e) {
        showToast("圖卡產出失敗，請直接手機截圖上方卡片！");
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    async function handleNativeShare() {
      const p = cfg.getPayload();
      if (!p) return;
      playCopyFx();
      const copied = window.BobaSite ? window.BobaSite.copyTextSyncNow(p.socialText) : false;

      if (cache.blob) {
        const res = await tryShareCardFile(cache.blob, p.filename, p.title, p.socialText);
        if (res === "shared" || res === "aborted") return;
      }
      if (navigator.share) {
        try {
          await navigator.share({ title: p.title, text: p.socialText, url: p.playUrl });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      const blob = cache.blob || (await cfg.generateBlob().catch(() => null));
      if (blob) {
        cache.blob = blob;
        if (!cache.dataUrl) cache.dataUrl = await blobToDataUrl(blob);
        downloadBlob(blob, p.filename);
        openIgShareModal(blob);
        showToast("已存好 4:5 圖卡並複製文案！");
      } else if (copied) {
        showToast("已複製！可以直接貼到 LINE 或 Threads 囉");
      }
    }

    async function handleIgShare() {
      const p = cfg.getPayload();
      if (!p) return;
      playCopyFx();
      if (window.BobaSite) window.BobaSite.copyTextSyncNow(p.socialText);

      const env = getDeviceEnv();
      if (env.isMobile && !env.isInApp && cache.blob) {
        const res = await tryShareCardFile(cache.blob, p.filename, p.title, p.socialText);
        if (res === "shared" || res === "aborted") return;
      }

      const blob = cache.blob || (await cfg.generateBlob().catch(() => null));
      if (blob) {
        cache.blob = blob;
        if (!cache.dataUrl) cache.dataUrl = await blobToDataUrl(blob);
        if (!env.isIOS && !env.isInApp) {
          downloadBlob(blob, p.filename);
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

    function handleThreadsShare() {
      const p = cfg.getPayload();
      if (!p) return;
      playCopyFx();
      if (window.BobaSite) window.BobaSite.copyTextSyncNow(p.socialText);
      window.open(`https://www.threads.net/intent/post?text=${encodeURIComponent(p.socialText)}`, "_blank", "noopener,noreferrer");
      showToast("已複製！可以直接貼到 Threads 或 LINE 囉");
    }

    function handleFbShare() {
      const p = cfg.getPayload();
      if (!p) return;
      playCopyFx();
      if (window.BobaSite) window.BobaSite.copyTextSyncNow(p.socialText);
      const host = window.location.hostname || "";
      if (p.playUrl.startsWith("http") && host !== "localhost" && host !== "127.0.0.1") {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(p.playUrl)}&quote=${encodeURIComponent(p.socialText)}`, "_blank", "noopener,noreferrer");
      } else {
        window.open("https://www.facebook.com/", "_blank", "noopener,noreferrer");
      }
      showToast("已複製分享文案，在 Facebook 貼上即可分享！");
    }

    function handleCopyLink() {
      const p = cfg.getPayload();
      if (!p) return;
      playCopyFx();
      if (window.BobaSite) {
        window.BobaSite.copyTextSyncFirst(p.copyLinkText).then((ok) => {
          showToast(ok ? "已複製！可以直接貼到 LINE 或 Threads 囉" : "複製失敗，請複製網址列分享");
        });
      }
    }

    function resetCache() {
      cache.activeId += 1;
      cache.blob = null;
      cache.dataUrl = null;
    }

    function precache() {
      const token = ++cache.activeId;
      cache.blob = null;
      cache.dataUrl = null;
      cfg
        .generateBlob()
        .then(async (blob) => {
          if (!blob || token !== cache.activeId) return;
          cache.blob = blob;
          const u = await blobToDataUrl(blob);
          if (token === cache.activeId) cache.dataUrl = u;
        })
        .catch(() => {});
    }

    const els = cfg.els || {};
    if (els.downloadCardBtn) els.downloadCardBtn.addEventListener("click", handleDownloadClick);
    if (els.nativeShareBtn) els.nativeShareBtn.addEventListener("click", handleNativeShare);
    if (els.shareIgBtn) els.shareIgBtn.addEventListener("click", handleIgShare);
    if (els.shareThreadsBtn) els.shareThreadsBtn.addEventListener("click", handleThreadsShare);
    if (els.shareFbBtn) els.shareFbBtn.addEventListener("click", handleFbShare);
    if (els.copyLinkBtn) els.copyLinkBtn.addEventListener("click", handleCopyLink);

    return {
      precache,
      resetCache,
      handleDownloadClick,
      handleNativeShare,
      handleIgShare,
      handleThreadsShare,
      handleFbShare,
      handleCopyLink
    };
  }

  window.BobaShareKit = {
    FONT,
    COCOA,
    LATTE,
    drawRoundRect,
    wrapLines,
    loadSvgAsImage,
    drawQrStrip,
    downloadBlob,
    blobToDataUrl,
    getDeviceEnv,
    canSharePngFiles,
    tryShareCardFile,
    createShareController
  };
})();
