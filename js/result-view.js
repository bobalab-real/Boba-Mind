/* Boba Mind - 全站共用完整結果頁元件（5 款心理測評＋2 款解壓小遊戲統一分層排版、主圖放大＋印章避讓＋英文不斷行＋圖鑑護照連動） */
(function () {
  "use strict";

  const RESULT_THEMES = {
    "strawberry-rose": {
      canvasBg: "#F9ECEE",
      cardBg: "#FFFDFC",
      cardBorder: "#D9A8AE",
      artBg: "#F8E2E5",
      boxBg: "#FCF2F3",
      pillBg: "#F7DFE3",
      quoteInk: "#9A434B",
      trackBg: "#EFE0E2",
      pairABg: "#ECF3E5",
      pairBBg: "#FAE6E9"
    },
    "butter-mango": {
      canvasBg: "#FBF3DA",
      cardBg: "#FFFEFA",
      cardBorder: "#D6B773",
      artBg: "#FAEDC5",
      boxBg: "#FCF7E8",
      pillBg: "#F8E8BA",
      quoteInk: "#8F6018",
      trackBg: "#EFE5C7",
      pairABg: "#EDF3E4",
      pairBBg: "#F9EAE3"
    },
    "matcha-sage": {
      canvasBg: "#EDF3E7",
      cardBg: "#FCFDF9",
      cardBorder: "#A3BA90",
      artBg: "#E3ECD9",
      boxBg: "#F3F7EE",
      pillBg: "#DFEBD4",
      quoteInk: "#436031",
      trackBg: "#DCE5D3",
      pairABg: "#E6EFE0",
      pairBBg: "#F6E7E7"
    },
    "taro-lavender": {
      canvasBg: "#F2ECF8",
      cardBg: "#FEFCFF",
      cardBorder: "#B9A3D1",
      artBg: "#EAE0F4",
      boxBg: "#F6F1FB",
      pillBg: "#E6DAF2",
      quoteInk: "#664882",
      trackBg: "#E4DAEE",
      pairABg: "#ECE6F4",
      pairBBg: "#F8E7EB"
    },
    "caramel-apricot": {
      canvasBg: "#F9ECE2",
      cardBg: "#FFFDFB",
      cardBorder: "#CFA489",
      artBg: "#F6E0D1",
      boxBg: "#FBF2EB",
      pillBg: "#F5DBCA",
      quoteInk: "#964E31",
      trackBg: "#EEDFD4",
      pairABg: "#EDF2E4",
      pairBBg: "#F7E4E2"
    },
    "cocoa-roast": {
      canvasBg: "#EFE6DD",
      cardBg: "#FDFBF8",
      cardBorder: "#B29B87",
      artBg: "#E6D7C9",
      boxBg: "#F5EFE9",
      pillBg: "#E4D4C5",
      quoteInk: "#6A4736",
      trackBg: "#E2D6CA",
      pairABg: "#EAF0E2",
      pairBBg: "#F4E4E2"
    },
    "oat-milk-minimal": {
      canvasBg: "#F4EFE8",
      cardBg: "#FFFEFC",
      cardBorder: "#BFB09E",
      artBg: "#EDE6DC",
      boxBg: "#F7F4EF",
      pillBg: "#EAE2D7",
      quoteInk: "#756051",
      trackBg: "#E5DDD2",
      pairABg: "#ECF1E4",
      pairBBg: "#F6E8E8"
    },
    "misty-sky-oat": {
      canvasBg: "#EAF2F7",
      cardBg: "#FCFEFF",
      cardBorder: "#9FB9CD",
      artBg: "#DCEAF4",
      boxBg: "#F1F6FA",
      pillBg: "#D7E7F3",
      quoteInk: "#3E6684",
      trackBg: "#D7E3EC",
      pairABg: "#E6EFEF",
      pairBBg: "#F5E7E9"
    },
    "redbean-plum": {
      canvasBg: "#F5EAEB",
      cardBg: "#FFFDFC",
      cardBorder: "#C59CA3",
      artBg: "#F0DCE0",
      boxBg: "#F9EFF1",
      pillBg: "#EED7DC",
      quoteInk: "#8A434B",
      trackBg: "#E8D7DA",
      pairABg: "#EBF1E4",
      pairBBg: "#F6E3E6"
    },
    "sunset-coral": {
      canvasBg: "#FCEEE7",
      cardBg: "#FFFDFB",
      cardBorder: "#D4A393",
      artBg: "#F9DFD4",
      boxBg: "#FCF2ED",
      pillBg: "#F7D9CC",
      quoteInk: "#A14B3C",
      trackBg: "#EFDDD5",
      pairABg: "#EDF2E6",
      pairBBg: "#F9E5E3"
    }
  };

  function getTheme(key, fallbackId) {
    if (key && RESULT_THEMES[key]) return RESULT_THEMES[key];
    const keys = Object.keys(RESULT_THEMES);
    if (!fallbackId) return RESULT_THEMES["caramel-apricot"];
    let hash = 0;
    for (let i = 0; i < fallbackId.length; i++) {
      hash = (hash * 31 + fallbackId.charCodeAt(i)) >>> 0;
    }
    return RESULT_THEMES[keys[hash % keys.length]];
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatSafeTextHtml(text) {
    const safe = escapeHtml(text);
    return safe.replace(/QR\s+Code|[A-Za-z0-9]+(?:[.+/\-][A-Za-z0-9]+)*/g, (tok) => {
      return `<span class="nowrap-token">${tok}</span>`;
    });
  }

  function renderArtworkMedallion(medallionEl, cfg) {
    medallionEl.innerHTML = "";
    medallionEl.classList.remove("is-img-fallback");

    const ShareKit = window.BobaShareKit;
    const raw = String(cfg.artHtmlOrUrl || "").trim();
    const imgSrc = ShareKit && ShareKit.extractImageSrc ? ShareKit.extractImageSrc(raw) : null;

    const applyFallback = () => {
      if (medallionEl.querySelector(".cover-fallback-box")) return;
      medallionEl.innerHTML = "";
      medallionEl.classList.add("is-img-fallback");
      const box = document.createElement("div");
      box.className = "cover-fallback-box";
      const emo = document.createElement("span");
      emo.className = "cover-fallback-emoji";
      emo.textContent = cfg.fallbackEmoji || "🧋";
      const t = document.createElement("span");
      t.className = "cover-fallback-title";
      t.textContent = cfg.title || "Boba Mind";
      box.appendChild(emo);
      box.appendChild(t);
      medallionEl.appendChild(box);
    };

    if (imgSrc && !imgSrc.startsWith("data:image/svg+xml")) {
      const img = document.createElement("img");
      img.className = "brv-art-img";
      img.alt = `${cfg.title || "結果"}插畫`;
      img.decoding = "async";
      img.addEventListener("error", applyFallback);
      img.addEventListener("load", () => {
        if (img.naturalWidth === 0) {
          applyFallback();
          return;
        }
        if (ShareKit && typeof ShareKit.cropArtworkToCanvas === "function" && !img.dataset.cropped) {
          const cropped = ShareKit.cropArtworkToCanvas(img, 0.06);
          if (cropped) {
            try {
              const croppedUrl = cropped.toDataURL("image/png");
              img.dataset.cropped = "1";
              img.src = croppedUrl;
            } catch (e) {
              // ignore cross-origin canvas export limits; keep original image
            }
          }
        }
      });
      img.src = imgSrc;
      medallionEl.appendChild(img);
      return;
    }

    if (raw.startsWith("<svg")) {
      medallionEl.innerHTML = raw;
      return;
    }

    applyFallback();
  }

  function render(mountEl, cfg) {
    if (!mountEl || !cfg) return null;
    const theme = cfg.theme || RESULT_THEMES["caramel-apricot"];
    const metrics = Array.isArray(cfg.metrics) ? cfg.metrics.slice(0, 3) : [];
    const tips = Array.isArray(cfg.tips) ? cfg.tips.slice(0, 2) : [];

    mountEl.innerHTML = "";
    const root = document.createElement("div");
    root.className = "brv-root";

    const card = document.createElement("article");
    card.className = "brv-card" + (cfg.isSsr ? " is-ssr" : "");
    card.setAttribute("aria-label", cfg.title || "測驗結果卡");
    card.style.setProperty("--brv-card-bg", theme.cardBg);
    card.style.setProperty("--brv-card-border", theme.cardBorder);
    card.style.setProperty("--brv-art-bg", theme.artBg);
    card.style.setProperty("--brv-box-bg", theme.boxBg);
    card.style.setProperty("--brv-pill-bg", theme.pillBg);
    card.style.setProperty("--brv-quote-ink", theme.quoteInk);
    card.style.setProperty("--brv-track-bg", theme.trackBg);
    card.style.setProperty("--brv-pair-a", theme.pairABg);
    card.style.setProperty("--brv-pair-b", theme.pairBBg);

    // 1. Compact Archive Header
    const topBar = document.createElement("div");
    topBar.className = "brv-top-bar";
    topBar.innerHTML = `
      <span class="brv-meta-left">${escapeHtml(cfg.metaLeft || "BOBA MIND")}</span>
      <span class="brv-serial-pill">${escapeHtml(cfg.serialText || "NO. 01")}</span>
    `;
    card.appendChild(topBar);

    // 2. Core Reveal Zone
    const hero = document.createElement("div");
    hero.className = "brv-hero";

    if (cfg.isSsr && cfg.ssrBadgeText) {
      const ssrBadge = document.createElement("div");
      ssrBadge.className = "brv-ssr-pill";
      ssrBadge.textContent = cfg.ssrBadgeText;
      hero.appendChild(ssrBadge);
    }

    const artStage = document.createElement("div");
    artStage.className = "brv-art-stage";
    const aura = document.createElement("div");
    aura.className = "brv-art-aura";
    aura.setAttribute("aria-hidden", "true");
    const frameWrap = document.createElement("div");
    frameWrap.className = "brv-art-frame-wrap";
    const medallion = document.createElement("div");
    medallion.className = "brv-art-medallion";
    renderArtworkMedallion(medallion, cfg);
    frameWrap.appendChild(medallion);
    artStage.appendChild(aura);
    artStage.appendChild(frameWrap);
    if (cfg.stamp) {
      const stampEl = document.createElement("div");
      stampEl.className = "brv-stamp";
      stampEl.setAttribute("aria-hidden", "true");
      stampEl.innerHTML = `
        <span class="brv-stamp-top">${escapeHtml(cfg.stamp.topText || "CERT")}</span>
        <strong>${escapeHtml(cfg.stamp.mainText || "已認證")}</strong>
        <span class="brv-stamp-bot">${escapeHtml(cfg.stamp.bottomText || "")}</span>
      `;
      artStage.appendChild(stampEl);
    }
    hero.appendChild(artStage);

    if (cfg.kickerText) {
      const kicker = document.createElement("div");
      kicker.className = "brv-kicker";
      kicker.textContent = cfg.kickerText;
      hero.appendChild(kicker);
    }

    const titleBand = document.createElement("div");
    titleBand.className = "brv-title-band";
    const titleEl = document.createElement("h2");
    titleEl.className = "brv-title";
    titleEl.innerHTML = formatSafeTextHtml(cfg.title || "");
    titleBand.appendChild(titleEl);
    hero.appendChild(titleBand);

    if (cfg.quote) {
      const quoteEl = document.createElement("p");
      quoteEl.className = "brv-quote";
      quoteEl.innerHTML = formatSafeTextHtml(cfg.quote);
      hero.appendChild(quoteEl);
    }

    const awardWrap = document.createElement("div");
    awardWrap.className = "brv-award-wrap";
    if (cfg.awardPill) {
      const pill = document.createElement("span");
      pill.className = "brv-award-pill";
      pill.innerHTML = formatSafeTextHtml(cfg.awardPill);
      awardWrap.appendChild(pill);
    }
    if (cfg.extraPill) {
      const ep = document.createElement("span");
      ep.className = "brv-extra-pill" + (cfg.extraPillDanger ? " is-alert" : "");
      ep.innerHTML = formatSafeTextHtml(cfg.extraPill);
      awardWrap.appendChild(ep);
    }
    hero.appendChild(awardWrap);

    if (Array.isArray(cfg.keywords) && cfg.keywords.length > 0) {
      const kwRow = document.createElement("div");
      kwRow.className = "brv-sub-chips";
      cfg.keywords.forEach((kw) => {
        const chip = document.createElement("span");
        chip.className = "brv-kw-chip";
        chip.innerHTML = formatSafeTextHtml(`#${kw}`);
        kwRow.appendChild(chip);
      });
      hero.appendChild(kwRow);
    }

    card.appendChild(hero);

    // Optional Level Progress Strip (e.g. Adult Level Lv.0-Lv.9)
    if (cfg.levelMeter) {
      const meter = document.createElement("div");
      meter.className = "brv-meter-strip";
      meter.innerHTML = `
        <div class="brv-meter-row">
          <span>${escapeHtml(cfg.levelMeter.leftLabel || "Lv.0")}</span>
          <div class="brv-meter-track"><div class="brv-meter-fill" style="width:${Math.max(8, Math.min(100, cfg.levelMeter.pct || 50))}%"></div></div>
          <span>${escapeHtml(cfg.levelMeter.rightLabel || "Lv.9 滿級")}</span>
        </div>
        ${cfg.levelMeter.caption ? `<div class="brv-meter-caption">${formatSafeTextHtml(cfg.levelMeter.caption)}</div>` : ""}
      `;
      card.appendChild(meter);
    }

    // 3. Metrics Zone (3 columns)
    if (metrics.length > 0) {
      const mGrid = document.createElement("div");
      mGrid.className = "brv-metrics-grid";
      metrics.forEach((m) => {
        const cell = document.createElement("div");
        cell.className = "brv-metric-cell";
        const valStr = String(m.value || "");
        const sizeCls = valStr.length >= 4 ? " is-sm" : valStr.length === 3 ? " is-md" : "";
        cell.innerHTML = `
          <span class="brv-metric-label">${formatSafeTextHtml(m.label || "")}</span>
          <span class="brv-metric-circle${sizeCls}" style="--brv-metric-col:${escapeHtml(m.color || "#B85C60")}">${escapeHtml(valStr)}</span>
          <span class="brv-metric-note">${formatSafeTextHtml(m.note || "")}</span>
        `;
        mGrid.appendChild(cell);
      });
      card.appendChild(mGrid);
    }

    // 4. Deep Analysis Zone (compact lined notebook card)
    if (cfg.analysisText || cfg.analysisExtraHtml) {
      const essay = document.createElement("div");
      essay.className = "brv-essay-card";
      const p = document.createElement("p");
      p.innerHTML = formatSafeTextHtml(cfg.analysisText || "");
      essay.appendChild(p);
      if (cfg.analysisExtraHtml) {
        const ex = document.createElement("div");
        ex.className = "brv-essay-extra";
        ex.innerHTML = cfg.analysisExtraHtml;
        essay.appendChild(ex);
      }
      card.appendChild(essay);
    }

    // 5. Advice & Collection Zone
    if (tips.length > 0) {
      const tGrid = document.createElement("div");
      tGrid.className = "brv-tips-grid";
      tips.forEach((t) => {
        const tCard = document.createElement("div");
        tCard.className = `brv-tip-card ${t.tone === "b" ? "is-b" : "is-a"}`;
        tCard.innerHTML = `
          <div class="brv-tip-label">${escapeHtml(t.label || "")}</div>
          <div class="brv-tip-text">${formatSafeTextHtml(t.text || "")}</div>
        `;
        tGrid.appendChild(tCard);
      });
      card.appendChild(tGrid);
    }

    if (cfg.luckyStrip && cfg.luckyStrip.text) {
      const lucky = document.createElement("div");
      lucky.className = "brv-lucky-strip";
      lucky.innerHTML = `<strong>${escapeHtml(cfg.luckyStrip.label || "✨ 小提醒：")}</strong>${formatSafeTextHtml(cfg.luckyStrip.text)}`;
      card.appendChild(lucky);
    }

    // Collection + Passport Status Integrated Card
    const Passport = window.BobaPassport;
    const pData = Passport && typeof Passport.loadPassport === "function" ? Passport.loadPassport() : {};
    const pTotal = Passport && Array.isArray(Passport.QUIZ_SLOTS) ? Passport.QUIZ_SLOTS.length : 5;
    const pDone = Passport && Array.isArray(Passport.QUIZ_SLOTS)
      ? Passport.QUIZ_SLOTS.filter((s) => pData[s.quizKey] && pData[s.quizKey].id).length
      : 0;

    if (cfg.collection) {
      const col = document.createElement("div");
      col.className = "brv-collection-card";
      const unlocked = cfg.collection.unlockedCount || 0;
      const total = cfg.collection.totalCount || 1;
      const pct = Math.min(100, Math.max(4, Math.round((unlocked / total) * 100)));
      col.innerHTML = `
        <div class="brv-collection-top">
          <span class="brv-collection-title">${escapeHtml(cfg.collection.title || "🏆 稱號收集圖鑑")}</span>
          <span class="brv-collection-pill">已解鎖 ${unlocked} / ${total} 款</span>
        </div>
        <div class="brv-progress-track">
          <div class="brv-progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="brv-passport-row">
          <span>📖 我的護照：${escapeHtml(cfg.collection.passportNote || `已點亮 ${pDone} / ${pTotal} 篇測驗印章`)}</span>
          <button type="button" class="brv-passport-btn" data-brv-passport>查看護照 →</button>
        </div>
      `;
      const pBtn = col.querySelector("[data-brv-passport]");
      if (pBtn && Passport && typeof Passport.openPassportModal === "function") {
        pBtn.addEventListener("click", () => Passport.openPassportModal());
      }
      card.appendChild(col);
    }

    const foot = document.createElement("div");
    foot.className = "brv-card-foot";
    foot.innerHTML = `
      <span>${escapeHtml(cfg.footerDomain || "bobamind.com")}</span>
      <span>${escapeHtml(cfg.footerNote || "Boba Mind 療癒系人格誌")}</span>
    `;
    card.appendChild(foot);
    root.appendChild(card);

    // 若本次結果剛解鎖專屬波波小寵物造型，在圖卡下方／按鈕區上方顯示專屬通知橫幅
    const pendingUnlock = window.__bobaPendingPetUnlock;
    if (pendingUnlock && Array.isArray(pendingUnlock.items) && pendingUnlock.items.length > 0) {
      window.__bobaPendingPetUnlock = null;
      const unlockBanner = document.createElement("div");
      unlockBanner.className = "brv-pet-unlock-banner";
      unlockBanner.setAttribute("role", "status");
      unlockBanner.setAttribute("aria-live", "polite");

      const first = pendingUnlock.items[0];
      const extraCount = pendingUnlock.items.length - 1;
      const thumbWrap = document.createElement("div");
      thumbWrap.className = "brv-pet-unlock-thumb-wrap";
      const thumbCanvas = document.createElement("canvas");
      thumbCanvas.className = "brv-pet-unlock-thumb";
      thumbCanvas.width = 76;
      thumbCanvas.height = 76;
      if (window.BobaPetArt && typeof window.BobaPetArt.renderSwatchThumb === "function") {
        window.BobaPetArt.renderSwatchThumb(thumbCanvas, first.category, first.item);
      }
      thumbWrap.appendChild(thumbCanvas);

      const copyBox = document.createElement("div");
      copyBox.className = "brv-pet-unlock-copy";
      const kickerText = pendingUnlock.items.length > 1
        ? `🎉 解鎖 ${pendingUnlock.items.length} 款新波波造型！`
        : "🎉 解鎖專屬波波新造型！";
      const titleText = extraCount > 0
        ? `${first.item.name} 等 ${pendingUnlock.items.length} 款`
        : first.item.name;
      const subText = `${first.categoryLabel}｜已收進小波霸更衣室，隨時可自由試穿`;
      copyBox.innerHTML = `
        <span class="brv-pet-unlock-kicker">${escapeHtml(kickerText)}</span>
        <strong class="brv-pet-unlock-name">${escapeHtml(titleText)}</strong>
        <span class="brv-pet-unlock-sub">${escapeHtml(subText)}</span>
      `;

      const ctaLink = document.createElement("a");
      ctaLink.className = "btn-editorial btn-matcha brv-pet-unlock-cta";
      ctaLink.href = "/pet";
      ctaLink.textContent = "🎨 立即去試穿 →";

      unlockBanner.appendChild(thumbWrap);
      unlockBanner.appendChild(copyBox);
      unlockBanner.appendChild(ctaLink);
      root.appendChild(unlockBanner);
    }

    // Cleanly Grouped Action Buttons
    const actionsWrap = document.createElement("div");
    actionsWrap.className = "brv-actions-wrap";

    const shareGroup = document.createElement("div");
    shareGroup.className = "brv-action-group";
    shareGroup.innerHTML = `
      <div class="brv-action-group-title">保存 4:5 專屬圖卡（含 QR Code）或複製分享給朋友</div>
      <button type="button" class="btn-editorial btn-rose brv-btn-full" data-brv-el="downloadCardBtn">
        <span>${escapeHtml(cfg.downloadLabel || "📥 下載 4:5 小卡（存進相簿）")}</span>
      </button>
      <div class="brv-btn-pair">
        <button type="button" class="btn-editorial btn-soft" data-brv-el="copyLinkBtn">📋 複製分享文案</button>
        <button type="button" class="plat-btn" data-brv-el="shareIgBtn">📸 IG 限動貼紙</button>
      </div>
      <div class="brv-social-mini-row">
        <button type="button" class="plat-btn" data-brv-el="shareThreadsBtn">@ Threads</button>
        <button type="button" class="plat-btn" data-brv-el="shareFbBtn">👍 Facebook</button>
        <button type="button" class="plat-btn" data-brv-open-passport-mini>📖 護照 (${pDone}/${pTotal})</button>
      </div>
    `;
    actionsWrap.appendChild(shareGroup);

    const navGroup = document.createElement("div");
    navGroup.className = "brv-action-group";
    navGroup.innerHTML = `
      <div class="brv-btn-pair">
        <button type="button" class="btn-editorial btn-soft" data-brv-retake>${escapeHtml(cfg.retakeLabel || "🔄 再測一次")}</button>
        <a class="btn-editorial btn-soft" href="${escapeHtml(cfg.backHref || "/tests")}">${escapeHtml(cfg.backLabel || "← 回心理測評區")}</a>
      </div>
      ${
        cfg.altRouteHref
          ? `<a class="btn-editorial btn-matcha brv-btn-full" href="${escapeHtml(cfg.altRouteHref)}">${escapeHtml(cfg.altRouteLabel || "🎮 去玩解壓小遊戲")}</a>`
          : ""
      }
    `;
    actionsWrap.appendChild(navGroup);
    root.appendChild(actionsWrap);

    if (Array.isArray(cfg.roastEasterEgg) && cfg.roastEasterEgg.length > 0) {
      const egg = document.createElement("details");
      egg.className = "brv-easter-egg";
      const sum = document.createElement("summary");
      sum.textContent = "💌 作答直覺小彩蛋（點擊展開這次的偷偷紀錄）";
      egg.appendChild(sum);
      const list = document.createElement("div");
      list.className = "brv-easter-list";
      cfg.roastEasterEgg.forEach((item) => {
        const row = document.createElement("div");
        row.className = "brv-easter-item";
        row.innerHTML = `
          <div class="brv-easter-q">${escapeHtml(item.question)} → <strong>${escapeHtml(item.answer)}</strong></div>
          <div class="brv-easter-fb">${formatSafeTextHtml(item.feedback)}</div>
        `;
        list.appendChild(row);
      });
      egg.appendChild(list);
      root.appendChild(egg);
    }

    mountEl.appendChild(root);

    const passMini = actionsWrap.querySelector("[data-brv-open-passport-mini]");
    if (passMini && Passport && typeof Passport.openPassportModal === "function") {
      passMini.addEventListener("click", () => Passport.openPassportModal());
    }

    const retakeEl = actionsWrap.querySelector("[data-brv-retake]");
    if (retakeEl && typeof cfg.onRetake === "function") {
      retakeEl.addEventListener("click", cfg.onRetake);
    }

    return {
      els: {
        downloadCardBtn: actionsWrap.querySelector('[data-brv-el="downloadCardBtn"]'),
        copyLinkBtn: actionsWrap.querySelector('[data-brv-el="copyLinkBtn"]'),
        shareIgBtn: actionsWrap.querySelector('[data-brv-el="shareIgBtn"]'),
        shareThreadsBtn: actionsWrap.querySelector('[data-brv-el="shareThreadsBtn"]'),
        shareFbBtn: actionsWrap.querySelector('[data-brv-el="shareFbBtn"]')
      }
    };
  }

  window.BobaResultView = {
    RESULT_THEMES,
    getTheme,
    formatSafeTextHtml,
    render
  };
})();
