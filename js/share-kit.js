/* Boba Mind - 全站共用分享模組（4:5 Canvas QR Code 工具、手機存相簿彈窗、IG 連結貼紙彈窗、Threads/FB/原分享） */
(function () {
  "use strict";

  const FONT = '"Zen Maru Gothic", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const STORY_FONT = '"LXGW WenKai TC", "Kiwi Maru", "Klee One", "Zen Maru Gothic", "Noto Sans TC", sans-serif';
  const DISPLAY_FONT = '"Kiwi Maru", "LXGW WenKai TC", "Zen Maru Gothic", "Noto Sans TC", sans-serif';
  const ARTISAN_SERIF_FONT = '"Noto Serif TC", "LXGW WenKai TC", "Zen Maru Gothic", serif';
  const ARTISAN_HAND_FONT = '"LXGW WenKai TC", "Klee One", "Zen Maru Gothic", sans-serif';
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

  function tokenizeForWrap(str) {
    const raw = String(str || "");
    const tokens = [];
    // Keep "QR Code" paired plus ASCII words/tokens (letters, digits, +, ., -, /) atomic
    const re = /QR\s+Code|[A-Za-z0-9]+(?:[.+/\-][A-Za-z0-9]+)*|\n|./g;
    let m;
    while ((m = re.exec(raw)) !== null) {
      tokens.push(m[0]);
    }
    return tokens;
  }

  function wrapLines(ctx, text, maxWidth) {
    const noStartPunct = /^[），。！？、：；」』),.!?]/;
    const tokens = tokenizeForWrap(text);
    const lines = [];
    let current = "";
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok === "\n") {
        lines.push(current);
        current = "";
        continue;
      }
      const test = current + tok;
      if (ctx.measureText(test).width > maxWidth && current.length > 0 && !noStartPunct.test(tok)) {
        lines.push(current.trimEnd());
        current = tok === " " ? "" : tok;
      } else {
        current = test;
      }
    }
    if (current.trim().length > 0) lines.push(current.trimEnd());
    return lines;
  }

  function extractImageSrc(svgOrHtmlOrUrl) {
    const raw = String(svgOrHtmlOrUrl || "").trim();
    if (/^<img\b/i.test(raw)) {
      const match = raw.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
      if (match && match[1]) return match[1];
    }
    if (/^(?:\/|https?:|data:image\/)/i.test(raw)) return raw;
    if (raw.startsWith("<svg")) {
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(raw);
    }
    return null;
  }

  function cropArtworkToCanvas(img, padRatio) {
    if (!img) return null;
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    if (!w || !h) return null;
    try {
      const tmp = document.createElement("canvas");
      tmp.width = w;
      tmp.height = h;
      const tctx = tmp.getContext("2d", { willReadFrequently: true });
      tctx.drawImage(img, 0, 0, w, h);
      const data = tctx.getImageData(0, 0, w, h).data;
      const bgR = data[0];
      const bgG = data[1];
      const bgB = data[2];
      const bgA = data[3];
      let minX = w, minY = h, maxX = -1, maxY = -1;
      for (let y = 0; y < h; y += 2) {
        const rowOff = y * w * 4;
        for (let x = 0; x < w; x += 2) {
          const i = rowOff + x * 4;
          const a = data[i + 3];
          if (bgA < 20) {
            if (a > 24) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          } else if (a > 20) {
            const diff = Math.abs(data[i] - bgR) + Math.abs(data[i + 1] - bgG) + Math.abs(data[i + 2] - bgB);
            if (diff > 22) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }
      }
      if (maxX <= minX || maxY <= minY) return null;
      const bw = maxX - minX + 2;
      const bh = maxY - minY + 2;
      const ratio = typeof padRatio === "number" ? padRatio : 0.06;
      const side = Math.min(Math.max(w, h), Math.round(Math.max(bw, bh) * (1 + ratio * 2)));
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      const sx = Math.max(0, Math.min(w - side, Math.round(cx - side / 2)));
      const sy = Math.max(0, Math.min(h - side, Math.round(cy - side / 2)));
      const sw = Math.min(side, w - sx);
      const sh = Math.min(side, h - sy);
      const out = document.createElement("canvas");
      out.width = sw;
      out.height = sh;
      const octx = out.getContext("2d");
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
      return out;
    } catch (e) {
      return null;
    }
  }

  function loadSvgAsImage(svgOrHtmlOrUrl) {
    return new Promise((resolve, reject) => {
      const raw = String(svgOrHtmlOrUrl || "").trim();
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;

      if (/^<img\b/i.test(raw)) {
        const match = raw.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
        if (match && match[1]) {
          if (/^https?:/i.test(match[1]) || match[1].startsWith("/")) {
            img.crossOrigin = "anonymous";
          }
          img.src = match[1];
          return;
        }
      }
      if (/^(?:\/|https?:|data:image\/)/i.test(raw)) {
        if (/^(?:\/|https?:)/i.test(raw)) img.crossOrigin = "anonymous";
        img.src = raw;
        return;
      }
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(raw);
    });
  }

  function drawQrStrip(ctx, opts) {
    const { cardX, cardWidth, y, height, shareUrl, titleText, subText, borderColor } = opts;
    const qrBoxSize = 96;
    const qrBoxX = cardX + cardWidth - 46 - qrBoxSize;
    const textMaxW = qrBoxX - (cardX + 46) - 24;
    const qrMatrix = window.BobaQR ? window.BobaQR.makeMatrix(shareUrl) : null;

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = COCOA;
    const headline = titleText || "長按或掃描 QR Code 立即來玩";
    let headSize = 20;
    while (headSize > 16) {
      ctx.font = `700 ${headSize}px ${FONT}`;
      if (ctx.measureText(headline).width <= textMaxW) break;
      headSize -= 1;
    }
    ctx.fillText(headline, cardX + 46, y + 34);

    ctx.fillStyle = "#8C7669";
    const subline = subText || "bobamind.com · Boba Mind 療癒系人格誌";
    let subSize = 17;
    while (subSize > 14) {
      ctx.font = `500 ${subSize}px ${FONT}`;
      if (ctx.measureText(subline).width <= textMaxW) break;
      subSize -= 1;
    }
    ctx.fillText(subline, cardX + 46, y + 66);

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

    function wireEls(elsMap) {
      const m = elsMap || {};
      const bind = (el, key, fn) => {
        if (!el || el[`__bobaBound_${key}`]) return;
        el[`__bobaBound_${key}`] = true;
        el.addEventListener("click", fn);
      };
      bind(m.downloadCardBtn, "dl", handleDownloadClick);
      bind(m.shareIgBtn, "ig", handleIgShare);
      bind(m.shareThreadsBtn, "th", handleThreadsShare);
      bind(m.shareFbBtn, "fb", handleFbShare);
      bind(m.copyLinkBtn, "cp", handleCopyLink);
    }

    wireEls(cfg.els);

    return {
      precache,
      resetCache,
      wireEls,
      handleDownloadClick,
      handleIgShare,
      handleThreadsShare,
      handleFbShare,
      handleCopyLink
    };
  }

  function drawBookplateShell(ctx, opts) {
    const o = opts || {};
    const W = o.width || 1080;
    const H = o.height || 1350;
    const SERIF = ARTISAN_SERIF_FONT || FONT;
    const SEPIA = o.borderColor || "#7D5339";
    const COCOA = o.titleColor || "#3B2316";

    ctx.fillStyle = o.paperBg || "#FAF0C8";
    ctx.fillRect(0, 0, W, H);
    if (o.tintBg) {
      ctx.save();
      ctx.globalAlpha = typeof o.tintAlpha === "number" ? o.tintAlpha : 0.26;
      ctx.fillStyle = o.tintBg;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    ctx.strokeStyle = o.outerFrameColor || "rgba(125, 83, 57, 0.40)";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    const drawCrossTick = (tx, ty, sz, col) => {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(tx - sz, ty); ctx.lineTo(tx + sz, ty);
      ctx.moveTo(tx, ty - sz); ctx.lineTo(tx, ty + sz);
      ctx.stroke();
      ctx.restore();
    };
    const tickCol = o.isDarkNight ? "#D9B062" : SEPIA;
    drawCrossTick(24, 24, 7, tickCol);
    drawCrossTick(W - 24, 24, 7, tickCol);
    drawCrossTick(24, H - 24, 7, tickCol);
    drawCrossTick(W - 24, H - 24, 7, tickCol);

    [
      [36, 360, "#CE6B5F"], [W - 36, 480, "#7BA35D"],
      [38, 920, "#DFA94D"], [W - 36, 1020, "#CE6B5F"]
    ].forEach(([dx, dy, col]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, 4, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.globalAlpha = 0.55;
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    const cx = o.cx || 54;
    const cy = o.cy || 52;
    const cw = W - cx * 2;
    const ch = H - cy * 2;

    ctx.save();
    ctx.shadowColor = "rgba(59, 35, 22, 0.14)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 9;
    drawRoundRect(ctx, cx, cy, cw, ch, 22);
    ctx.fillStyle = o.cardBg || "#FFFDF6";
    ctx.fill();
    ctx.restore();

    drawRoundRect(ctx, cx, cy, cw, ch, 22);
    ctx.lineWidth = o.outerBorderWidth || 2.4;
    ctx.strokeStyle = SEPIA;
    ctx.stroke();

    drawRoundRect(ctx, cx + 11, cy + 11, cw - 22, ch - 22, 14);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = o.innerRuleColor || "rgba(125, 83, 57, 0.42)";
    ctx.stroke();

    if (o.showBow !== false) {
      ctx.save();
      ctx.translate(W / 2, cy);
      drawRoundRect(ctx, -64, -14, 128, 24, 5);
      ctx.fillStyle = o.ribbonFill || "#7BA35D";
      ctx.fill();
      ctx.strokeStyle = o.ribbonStroke || "#4D6E37";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(-24, -24, -38, -6, -22, 4);
      ctx.bezierCurveTo(-12, 10, -4, 3, 0, -1);
      ctx.bezierCurveTo(4, 3, 12, 10, 22, 4);
      ctx.bezierCurveTo(38, -6, 24, -24, 0, -4);
      ctx.fillStyle = o.bowFill || "#8BB36E";
      ctx.fill();
      ctx.strokeStyle = "#3B2316";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -2, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = o.bowKnotFill || "#5B8042";
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (o.headerLeft) {
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = SEPIA;
      ctx.font = `700 21px ${SERIF}`;
      ctx.fillText(o.headerLeft, cx + 44, cy + 56);
    }

    if (o.serialText) {
      ctx.font = `700 20px ${SERIF}`;
      const pillW = Math.max(118, Math.round(ctx.measureText(o.serialText).width + 38));
      drawRoundRect(ctx, cx + cw - 44 - pillW, cy + 35, pillW, 42, 8);
      ctx.fillStyle = o.serialBg || "#FAF0D1";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = SEPIA;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = COCOA;
      ctx.fillText(o.serialText, cx + cw - 44 - pillW / 2, cy + 57);
    }

    if (o.headerLeft || o.serialText) {
      ctx.beginPath();
      ctx.moveTo(cx + 44, cy + 96);
      ctx.lineTo(cx + cw - 44, cy + 96);
      ctx.strokeStyle = "rgba(125, 83, 57, 0.36)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    return { W, H, cx, cy, cw, ch, SEPIA, COCOA };
  }

  function drawBookplateArtwork(ctx, artImg, opts) {
    const o = opts || {};
    const ax = o.ax;
    const ay = o.ay;
    const size = o.size || 288;
    const SEPIA = o.borderColor || "#7D5339";
    const SERIF = ARTISAN_SERIF_FONT || FONT;
    const HAND = ARTISAN_HAND_FONT || FONT;

    drawRoundRect(ctx, ax - 10, ay - 10, size + 20, size + 20, 18);
    ctx.fillStyle = o.matBg || "#F7EBD2";
    ctx.fill();

    drawRoundRect(ctx, ax, ay, size, size, 14);
    ctx.fillStyle = "#FAF2D6";
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = SEPIA;
    ctx.stroke();

    drawRoundRect(ctx, ax + 8, ay + 8, size - 16, size - 16, 10);
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = "rgba(125, 83, 57, 0.35)";
    ctx.stroke();

    if (artImg) {
      try {
        ctx.save();
        drawRoundRect(ctx, ax + 11, ay + 11, size - 22, size - 22, 10);
        ctx.clip();
        ctx.drawImage(artImg, ax + 11, ay + 11, size - 22, size - 22);
        ctx.restore();
      } catch (e) {}
    }

    const drawPhotoCorner = (px, py, dx, dy) => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + dx * 26, py);
      ctx.lineTo(px, py + dy * 26);
      ctx.closePath();
      ctx.fillStyle = o.cornerFill || "#7BA35D";
      ctx.fill();
      ctx.strokeStyle = o.cornerStroke || "#4D6E37";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    };
    drawPhotoCorner(ax - 2, ay - 2, 1, 1);
    drawPhotoCorner(ax + size + 2, ay + size + 2, -1, -1);

    if (o.noteTop) {
      ctx.save();
      ctx.strokeStyle = SEPIA;
      ctx.lineWidth = 2.1;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(ax + size + 62, ay + 80);
      ctx.bezierCurveTo(ax + size + 40, ay + 62, ax + size + 24, ay + 92, ax + size + 40, ay + 102);
      ctx.bezierCurveTo(ax + size + 54, ay + 110, ax + size + 20, ay + 118, ax + size + 10, ay + 114);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ax + size + 22, ay + 104);
      ctx.lineTo(ax + size + 8, ay + 114);
      ctx.lineTo(ax + size + 20, ay + 124);
      ctx.stroke();
      ctx.textAlign = "left";
      ctx.fillStyle = SEPIA;
      ctx.font = `700 20px ${HAND}`;
      ctx.fillText(o.noteTop, ax + size + 26, ay + 28);
      if (o.noteSub) {
        ctx.font = `500 17px ${SERIF}`;
        ctx.fillText(o.noteSub, ax + size + 26, ay + 52);
      }
      ctx.restore();
    }
  }

  function drawRuledQuoteBox(ctx, opts) {
    const o = opts || {};
    const qx = o.x;
    const qy = o.y;
    const qw = o.w;
    const qh = o.h;
    const SEPIA = o.borderColor || "#7D5339";
    const HAND = ARTISAN_HAND_FONT || FONT;

    drawRoundRect(ctx, qx, qy, qw, qh, o.radius || 12);
    ctx.fillStyle = o.bg || "#FAF2D8";
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = SEPIA;
    ctx.stroke();

    ctx.save();
    ctx.strokeStyle = "rgba(138, 93, 65, 0.14)";
    ctx.lineWidth = 1;
    const step = o.lineStep || 36;
    for (let ry = qy + step + 2; ry < qy + qh - 14; ry += step) {
      ctx.beginPath();
      ctx.moveTo(qx + 22, ry);
      ctx.lineTo(qx + qw - 22, ry);
      ctx.stroke();
    }
    ctx.restore();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = o.ink || "#7D3B32";
    ctx.font = `700 ${o.fontSize || 24}px ${HAND}`;
    const lines = wrapLines(ctx, o.text || "", qw - 76).slice(0, o.maxLines || 3);
    const lineH = o.lineHeight || 34;
    const startY = qy + qh / 2 - ((lines.length - 1) * lineH) / 2;
    lines.forEach((l, i) => {
      ctx.fillText(l, qx + qw / 2, startY + i * lineH);
    });
  }

  function drawRubberStamp(ctx, opts) {
    const o = opts || {};
    const SERIF = ARTISAN_SERIF_FONT || FONT;
    const col = o.color || "#B85247";
    const r = o.radius || 54;
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.rotate(typeof o.angle === "number" ? o.angle : -0.22);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 250, 242, 0.94)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = col;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r - 9, 0, Math.PI * 2);
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const fitStampText = (txt, weight, startSize, maxW) => {
      let sz = startSize;
      while (sz > 8) {
        ctx.font = `${weight} ${sz}px ${SERIF}`;
        if (ctx.measureText(txt).width <= maxW) break;
        sz -= 1;
      }
      return sz;
    };
    ctx.fillStyle = col;
    const topStr = String(o.topText || "CERTIFIED");
    const mainStr = String(o.mainText || "已認證");
    const botStr = String(o.bottomText || "");
    fitStampText(topStr, 700, 12, (r - 12) * 1.48);
    ctx.fillText(topStr, 0, -Math.round(r * 0.37));
    fitStampText(mainStr, 900, 20, (r - 12) * 1.82);
    ctx.fillText(mainStr, 0, 1);
    if (botStr) {
      fitStampText(botStr, 700, 12, (r - 12) * 1.48);
      ctx.fillText(botStr, 0, Math.round(r * 0.39));
    }
    ctx.restore();
  }

  window.BobaShareKit = {
    FONT,
    STORY_FONT,
    DISPLAY_FONT,
    ARTISAN_SERIF_FONT,
    ARTISAN_HAND_FONT,
    COCOA,
    LATTE,
    drawRoundRect,
    wrapLines,
    extractImageSrc,
    cropArtworkToCanvas,
    loadSvgAsImage,
    drawQrStrip,
    drawBookplateShell,
    drawBookplateArtwork,
    drawRuledQuoteBox,
    drawRubberStamp,
    downloadBlob,
    blobToDataUrl,
    getDeviceEnv,
    canSharePngFiles,
    tryShareCardFile,
    createShareController
  };
})();
