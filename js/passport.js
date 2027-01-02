/* Boba Mind - 純前端測評護照 (localStorage 收集進度、首頁展示與全站護照抽屜) */
(function () {
  "use strict";

  const STORAGE_KEY = "bobamind_passport_v1";
  const LEGACY_STORAGE_KEY = "bobalab_passport_v1";
  const GAME_READ_DEFENSE_KEY = "bobamind_read_defense_best_v1";
  const GAME_FLAG_DODGE_KEY = "bobamind_flag_dodge_best_v1";
  const GAME_FLAG_DODGE_SKIN_KEY = "bobamind_flag_dodge_skin_v1";

  const QUIZ_SLOTS = [
    {
      quizKey: "bread",
      issue: "ISSUE 01",
      quizTitle: "麵包心理測評",
      route: "/bread-test",
      placeholderLabel: "還沒烤出你的靈魂麵包"
    },
    {
      quizKey: "sweet-soup",
      issue: "ISSUE 02",
      quizTitle: "甜湯曖昧測評",
      route: "/sweet-soup-test",
      placeholderLabel: "還沒熬出你的曖昧甜湯"
    },
    {
      quizKey: "weather",
      issue: "ISSUE 03",
      quizTitle: "靈魂天氣測評",
      route: "/weather-soul-test",
      placeholderLabel: "還沒觀測你的靈魂天氣"
    },
    {
      quizKey: "adult-level",
      issue: "ISSUE 04",
      quizTitle: "大人等級認證",
      route: "/adult-level-test",
      placeholderLabel: "還沒領取你的大人認證證書"
    },
    {
      quizKey: "review-2026",
      issue: "2026 跨年限定",
      quizTitle: "2026 年度檢討",
      route: "/2026-review",
      placeholderLabel: "還沒領取 2026 存活認證書"
    }
  ];

  function loadPassport() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        raw = localStorage.getItem(LEGACY_STORAGE_KEY);
      }
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveEntry(quizKey, item) {
    if (!quizKey || !item) return;
    const data = loadPassport();
    data[quizKey] = {
      id: item.id,
      name: item.name,
      badge: item.badge || "",
      quote: item.quote || item.resonanceQuote || "",
      serial: item.serial || "",
      svg: item.svg || "",
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      // ignore storage quota errors
    }
    try {
      window.dispatchEvent(new CustomEvent("bobamind:passport-updated", { detail: { quizKey } }));
    } catch (e) {}
    refreshAllPassportViews();
  }

  function loadGameBest() {
    try {
      const raw = localStorage.getItem(GAME_READ_DEFENSE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function loadFlagDodgeBest() {
    try {
      const raw = localStorage.getItem(GAME_FLAG_DODGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function getUnlockStorageKey(collectionKey) {
    if (collectionKey === "review-2026") return "bobamind_2026_unlocked_v1";
    if (collectionKey === "read-defense") return "bobamind_read_defense_unlocked_v1";
    return `bobamind_unlocked_${collectionKey}_v1`;
  }

  function getUnlockedList(collectionKey) {
    if (!collectionKey) return [];
    let list = [];
    try {
      const raw = localStorage.getItem(getUnlockStorageKey(collectionKey));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed.slice();
      }
    } catch (e) {
      list = [];
    }
    // Seed smoothly from existing Passport / game high-score entry if user played prior to unlock-list upgrade
    if (collectionKey === "read-defense") {
      const gb = loadGameBest();
      if (gb && gb.bestRankId && !list.includes(gb.bestRankId)) {
        list.push(gb.bestRankId);
      }
    } else if (collectionKey === "flag-dodge") {
      const fb = loadFlagDodgeBest();
      if (fb && fb.bestRankId && !list.includes(fb.bestRankId)) {
        list.push(fb.bestRankId);
      }
    } else {
      const pd = loadPassport();
      if (pd[collectionKey] && pd[collectionKey].id && !list.includes(pd[collectionKey].id)) {
        list.push(pd[collectionKey].id);
      }
    }
    return list;
  }

  function recordUnlock(collectionKey, itemId) {
    if (!collectionKey || !itemId) return [];
    const list = getUnlockedList(collectionKey);
    if (!list.includes(itemId)) {
      list.push(itemId);
    }
    try {
      localStorage.setItem(getUnlockStorageKey(collectionKey), JSON.stringify(list));
    } catch (e) {
      // ignore storage errors
    }
    if (window.BobaPetData && typeof window.BobaPetData.recordAnnouncedForResult === "function") {
      try {
        const newlyUnlocked = window.BobaPetData.recordAnnouncedForResult(collectionKey, itemId);
        if (Array.isArray(newlyUnlocked) && newlyUnlocked.length > 0) {
          window.__bobaPendingPetUnlock = {
            items: newlyUnlocked,
            collectionKey,
            itemId,
            createdAt: Date.now()
          };
          window.dispatchEvent(new CustomEvent("bobamind:pet-item-unlocked", {
            detail: { items: newlyUnlocked, collectionKey, itemId }
          }));
        }
      } catch (e) {}
    }
    try {
      window.dispatchEvent(new CustomEvent("bobamind:passport-updated", { detail: { collectionKey, itemId } }));
    } catch (e) {}
    return list;
  }

  const MYSTERY_LOCKED_SVG = `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#FAF2D6" stroke="#B99C7C" stroke-width="2" stroke-dasharray="4 4"/><text x="32" y="39" text-anchor="middle" font-size="18" font-weight="700" font-family="serif" fill="#8C6D52">?</text></svg>`;

  function renderCollectibleCatalog(container, items, opts) {
    if (!container || !Array.isArray(items)) return;
    const cfg = opts || {};
    const unlockedSet = new Set(getUnlockedList(cfg.collectionKey));

    if (cfg.progressEl) {
      cfg.progressEl.textContent = `目前圖鑑收集進度：已解鎖 ${unlockedSet.size} / ${items.length} 款`;
    } else if (container.previousElementSibling && container.previousElementSibling.classList.contains("catalog-head")) {
      let pill = container.previousElementSibling.querySelector(".catalog-progress-pill");
      if (!pill) {
        pill = document.createElement("span");
        pill.className = "catalog-progress-pill";
        container.previousElementSibling.appendChild(pill);
      }
      pill.textContent = `🏆 目前圖鑑收集進度：已解鎖 ${unlockedSet.size} / ${items.length} 款`;
    }

    container.innerHTML = "";
    items.forEach((item) => {
      const unlocked = unlockedSet.has(item.id);
      const isSsr = Boolean(cfg.isSsrFn && cfg.isSsrFn(item));

      const card = document.createElement("article");
      card.className =
        "catalog-item" +
        (unlocked ? "" : " is-locked-entry") +
        (unlocked && isSsr ? " is-ssr-entry" : "");

      const top = document.createElement("div");
      top.className = "catalog-item-top";

      const thumb = document.createElement("div");
      thumb.className = "catalog-thumb";
      thumb.innerHTML = unlocked ? cfg.getSvg(item) : MYSTERY_LOCKED_SVG;

      const meta = document.createElement("div");
      const ser = document.createElement("div");
      ser.className = "catalog-serial";

      const serialLabel = cfg.getSerial ? cfg.getSerial(item, unlocked) : (item.serial || item.code || "");
      const serText = document.createElement("span");
      serText.textContent = serialLabel;
      const badge = document.createElement("span");
      badge.className = "catalog-status-badge" + (unlocked ? "" : " is-locked");
      badge.textContent = unlocked ? "✓ 已解鎖" : isSsr ? "🔒 SSR 隱藏" : "🔒 尚未解鎖";
      ser.appendChild(serText);
      ser.appendChild(badge);

      const name = document.createElement("h3");
      name.className = "catalog-name";
      name.textContent = unlocked
        ? (cfg.getName ? cfg.getName(item) : item.name || item.title)
        : (cfg.lockedTitle ? cfg.lockedTitle(item) : isSsr ? "？？？【隱藏稀有稱號】" : "？？？【尚未解鎖】");

      const sub = document.createElement("p");
      sub.className = "catalog-title";
      sub.textContent = unlocked
        ? (cfg.getSubtitle ? cfg.getSubtitle(item) : item.subtitle || item.quote || item.resonanceQuote || "")
        : (cfg.lockedSub ? cfg.lockedSub(item) : isSsr ? "達成特殊隱藏條件才會點亮…" : "完成測驗／挑戰後即可解鎖圖鑑");

      meta.appendChild(ser);
      meta.appendChild(name);
      meta.appendChild(sub);
      top.appendChild(thumb);
      top.appendChild(meta);

      const desc = document.createElement("p");
      desc.className = "catalog-desc";
      desc.textContent = unlocked
        ? (cfg.getDescription ? cfg.getDescription(item) : item.description || item.comment || "")
        : (cfg.lockedDesc ? cfg.lockedDesc(item) : "試著重新遊玩或嘗試不同選擇，點亮這格神秘圖鑑吧！");

      card.appendChild(top);
      card.appendChild(desc);
      container.appendChild(card);
    });
  }

  function resetPassport() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      localStorage.removeItem(GAME_READ_DEFENSE_KEY);
      localStorage.removeItem(GAME_FLAG_DODGE_KEY);
      localStorage.removeItem(GAME_FLAG_DODGE_SKIN_KEY);
      localStorage.removeItem(getUnlockStorageKey("read-defense"));
      localStorage.removeItem(getUnlockStorageKey("flag-dodge"));
      localStorage.removeItem(getUnlockStorageKey("review-2026"));
      localStorage.removeItem("bobamind_pet_announced_v1");
      QUIZ_SLOTS.forEach((s) => localStorage.removeItem(getUnlockStorageKey(s.quizKey)));
      window.__bobaPendingPetUnlock = null;
    } catch (e) {
      // ignore
    }
    refreshAllPassportViews();
    try {
      window.dispatchEvent(new CustomEvent("bobamind:passport-reset"));
    } catch (e) {}
    if (window.BobaSite) {
      window.BobaSite.showToast("已重設護照與所有圖鑑解鎖紀錄，隨時都能重新收集 ♡");
    }
  }

  function getUnlockedCount(data) {
    return QUIZ_SLOTS.filter((s) => data[s.quizKey] && data[s.quizKey].id).length;
  }

  function resolveSvgForSlot(quizKey, entry) {
    const resultId = typeof entry === "string" ? entry : (entry && entry.id);
    const safeId = /^[a-z0-9-]+$/i.test(String(resultId || "")) ? resultId : "hero";
    if (quizKey === "bread") {
      if (window.BreadQuizIllustrations) {
        return window.BreadQuizIllustrations.getSvg(resultId);
      }
      return `<img class="bread-art-img" src="/assets/bread/${safeId}.png" alt="Boba Mind 麵包圖鑑印章" decoding="async" />`;
    }
    if (quizKey === "sweet-soup") {
      if (window.BobaSweetSoupData && window.BobaSweetSoupData.svgs[resultId]) {
        return window.BobaSweetSoupData.svgs[resultId];
      }
      return `<img class="bread-art-img" src="/assets/sweet-soup/${safeId}.png" alt="Boba Mind 甜湯人格印章" decoding="async" />`;
    }
    if (quizKey === "weather") {
      if (window.BobaWeatherData && window.BobaWeatherData.svgs[resultId]) {
        return window.BobaWeatherData.svgs[resultId];
      }
      return `<img class="bread-art-img" src="/assets/weather/${safeId}.png" alt="Boba Mind 天氣靈魂印章" decoding="async" />`;
    }
    if (quizKey === "adult-level") {
      if (window.BobaAdultLevelData && window.BobaAdultLevelData.svgs[resultId]) {
        return window.BobaAdultLevelData.svgs[resultId];
      }
      return `<img class="bread-art-img" src="/assets/adult-level/${safeId}.png" alt="Boba Mind 大人等級印章" decoding="async" />`;
    }
    if (quizKey === "review-2026") {
      if (window.BobaReview2026Data && window.BobaReview2026Data.svgs[resultId]) {
        return window.BobaReview2026Data.svgs[resultId];
      }
      return `<img class="bread-art-img" src="/assets/review-2026/${safeId}.png" alt="Boba Mind 2026 回顧印章" decoding="async" />`;
    }
    if (entry && typeof entry === "object" && entry.svg) {
      return entry.svg;
    }
    return `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="24" fill="#FAF2D6" stroke="#C9B496" stroke-width="2"/><path d="M24 33l5 5 11-12" stroke="#7BA35D" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function buildSlotCard(slot, entry, compact) {
    const unlocked = Boolean(entry && entry.id);
    const card = document.createElement("div");
    card.className = "passport-slot" + (unlocked ? " is-unlocked" : " is-locked") + (compact ? " is-compact" : "");

    const top = document.createElement("div");
    top.className = "passport-slot-top";

    const issue = document.createElement("span");
    issue.className = "passport-issue";
    issue.textContent = `${slot.issue} · ${slot.quizTitle}`;
    top.appendChild(issue);

    const badge = document.createElement("span");
    badge.className = "passport-status" + (unlocked ? " is-done" : "");
    badge.textContent = unlocked ? (entry.badge ? `已蓋章・${entry.badge}` : "已蓋章") : "未解鎖";
    top.appendChild(badge);
    card.appendChild(top);

    const body = document.createElement("div");
    body.className = "passport-slot-body";

    const thumb = document.createElement("div");
    thumb.className = "passport-thumb";
    if (unlocked) {
      thumb.innerHTML = resolveSvgForSlot(slot.quizKey, entry);
    } else {
      thumb.innerHTML = `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="32" cy="32" r="22" stroke="#CBBBAE" stroke-width="2" stroke-dasharray="4 4"/><path d="M28 26a4 4 0 0 1 8 0c0 3-4 4-4 7" stroke="#9D887C" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="39" r="1.6" fill="#9D887C"/></svg>`;
    }
    body.appendChild(thumb);

    const info = document.createElement("div");
    info.className = "passport-info";
    if (unlocked) {
      const name = document.createElement("div");
      name.className = "passport-result-name";
      name.textContent = entry.name;

      const quote = document.createElement("div");
      quote.className = "passport-result-quote";
      quote.textContent = entry.quote || "";

      info.appendChild(name);
      info.appendChild(quote);
    } else {
      const empty = document.createElement("div");
      empty.className = "passport-empty-label";
      empty.textContent = slot.placeholderLabel;
      info.appendChild(empty);
    }
    body.appendChild(info);
    card.appendChild(body);

    const action = document.createElement("a");
    action.className = unlocked ? "passport-link is-revisit" : "passport-link is-unlock";
    action.href = unlocked ? `${slot.route}?result=${encodeURIComponent(entry.id)}` : slot.route;
    action.textContent = unlocked ? "查看或再測一次 →" : "去解鎖 →";
    card.appendChild(action);

    return card;
  }

  function renderPassportContainer(container, data, compact) {
    if (!container) return;
    const count = getUnlockedCount(data);
    const total = QUIZ_SLOTS.length;

    const comboSummary = QUIZ_SLOTS
      .map((s) => (data[s.quizKey] ? data[s.quizKey].name : "？"))
      .join(" × ");

    container.innerHTML = "";

    const header = document.createElement("div");
    header.className = "passport-head-row";

    const left = document.createElement("div");
    left.innerHTML = `
      <span class="eyebrow-pill is-rose">BOBA MIND PASSPORT</span>
      <h2 class="passport-title">我的療癒人格護照</h2>
      <p class="passport-sub">${count > 0 ? `目前組合：<strong>${comboSummary}</strong>` : "每完成一款測評，就會自動蓋上專屬人格印章喔！"}</p>
    `;

    const right = document.createElement("div");
    right.className = "passport-progress-meta";
    right.innerHTML = `<span class="passport-count-pill">已解鎖 ${count} / ${total} 款人格</span>`;

    header.appendChild(left);
    header.appendChild(right);
    container.appendChild(header);

    const barTrack = document.createElement("div");
    barTrack.className = "passport-bar-track";
    const barFill = document.createElement("div");
    barFill.className = "passport-bar-fill";
    barFill.style.width = `${Math.round((count / total) * 100)}%`;
    barTrack.appendChild(barFill);
    container.appendChild(barTrack);

    const grid = document.createElement("div");
    grid.className = compact ? "passport-grid is-compact" : "passport-grid";
    QUIZ_SLOTS.forEach((slot) => {
      grid.appendChild(buildSlotCard(slot, data[slot.quizKey], compact));
    });
    container.appendChild(grid);

    const gameBest = loadGameBest();
    const gamePlayed = Boolean(gameBest && typeof gameBest.gamesPlayed === "number" && gameBest.gamesPlayed > 0);
    const safeRdRankId = gamePlayed && /^[a-z0-9-]+$/i.test(String(gameBest.bestRankId || "")) ? gameBest.bestRankId : "dead-pro";
    const rankSvg = gamePlayed
      ? ((window.BobaCatalog && window.BobaCatalog.GAME_RANK_SVGS && window.BobaCatalog.GAME_RANK_SVGS[safeRdRankId]) ||
         `<img class="bread-art-img" src="/assets/games/rd-${safeRdRankId}.png" alt="已讀亂回防禦戰稱號印章" decoding="async" />`)
      : null;

    const flagBest = loadFlagDodgeBest();
    const flagPlayed = Boolean(flagBest && typeof flagBest.gamesPlayed === "number" && flagBest.gamesPlayed > 0);
    const safeFdRankId = flagPlayed && /^[a-z0-9-]+$/i.test(String(flagBest.bestRankId || "")) ? flagBest.bestRankId : "dodge-master-2027";
    const flagFallbackSvg = flagPlayed
      ? ((window.BobaFlagDodgeData && window.BobaFlagDodgeData.RANK_SVGS && window.BobaFlagDodgeData.RANK_SVGS[safeFdRankId]) ||
         `<img class="bread-art-img" src="/assets/games/fd-${safeFdRankId}.png" alt="新年 Flag 躲避球稱號印章" decoding="async" />`)
      : `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="#FAF2D6" stroke="#B99C7C" stroke-width="2" stroke-dasharray="4 4"/><text x="32" y="38" text-anchor="middle" font-size="16" font-weight="700" font-family="serif" fill="#8C6D52">?</text></svg>`;
    const anyGamePlayed = gamePlayed || flagPlayed;

    const gameBlock = document.createElement("div");
    gameBlock.className = "passport-game-block";
    gameBlock.innerHTML = `
      <div class="passport-game-head">
        <span class="passport-game-kicker">🎮 解壓小遊戲成就徽章</span>
        <span class="passport-status ${anyGamePlayed ? "is-done" : ""}">${anyGamePlayed ? "已解鎖稱號" : "尚未挑戰"}</span>
      </div>
      <div class="passport-game-grid">
        <div class="passport-slot ${gamePlayed ? "is-unlocked" : "is-locked"} is-compact">
          <div class="passport-slot-top">
            <span class="passport-issue">GAME 01 · 已讀亂回防禦戰</span>
            <span class="passport-status ${gamePlayed ? "is-done" : ""}">${gamePlayed ? `最高 ${gameBest.bestWaves} 波` : "30 秒開玩"}</span>
          </div>
          <div class="passport-slot-body">
            <div class="passport-thumb passport-game-emoji" aria-hidden="true">${rankSvg || (gamePlayed ? (gameBest.bestBadgeEmoji || "🛡️") : "📱")}</div>
            <div class="passport-info">
              ${
                gamePlayed
                  ? `<div class="passport-result-name">${gameBest.bestTitle}</div>
                     <div class="passport-result-quote">擋下最高 ${gameBest.bestWaves} 波訊息 ・ 最高連擊 ${gameBest.bestCombo} Combo</div>`
                  : `<div class="passport-empty-label">還沒在奪命連環訊下測試社交續命力</div>`
              }
            </div>
          </div>
          <a class="passport-link ${gamePlayed ? "is-revisit" : "is-unlock"}" href="/games/read-defense">${gamePlayed ? "再戰刷新紀錄 →" : "前往挑戰 →"}</a>
        </div>
        <div class="passport-slot ${flagPlayed ? "is-unlocked" : "is-locked"} is-compact">
          <div class="passport-slot-top">
            <span class="passport-issue">GAME 02 · 新年 Flag 躲避球</span>
            <span class="passport-status ${flagPlayed ? "is-done" : ""}">${flagPlayed ? "🏆 2027 躲避大師" : "跨年限定"}</span>
          </div>
          <div class="passport-slot-body">
            <div class="passport-thumb passport-game-emoji" aria-hidden="true">${flagFallbackSvg}</div>
            <div class="passport-info">
              ${
                flagPlayed
                  ? `<div class="passport-result-name">${flagBest.bestTitle}</div>
                     <div class="passport-result-quote">最高 ${flagBest.bestScore} 分 ・ 撐過 ${flagBest.bestSeconds}s ・ ${flagBest.bestCombo} Combo</div>`
                  : `<div class="passport-empty-label">還沒挑戰過跨年 Flag 躲避，快來把毒誓通通閃開</div>`
              }
            </div>
          </div>
          <a class="passport-link ${flagPlayed ? "is-revisit" : "is-unlock"}" href="/games/flag-dodge">${flagPlayed ? "再閃一次刷高分 →" : "前往躲 Flag →"}</a>
        </div>
      </div>
    `;
    container.appendChild(gameBlock);

    const foot = document.createElement("div");
    foot.className = "passport-foot";
    foot.innerHTML = `<span class="passport-note">資料僅保存於你的瀏覽器裝置內（無需登入）</span>`;

    const footActions = document.createElement("div");
    footActions.className = "passport-foot-actions";

    const petLink = document.createElement("a");
    petLink.className = "passport-pet-btn";
    petLink.href = "/pet";
    petLink.textContent = "🎨 去幫波波換裝";
    footActions.appendChild(petLink);

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "passport-reset-btn";
    resetBtn.textContent = "重設紀錄";
    resetBtn.disabled = count === 0 && !anyGamePlayed;
    resetBtn.addEventListener("click", resetPassport);

    footActions.appendChild(resetBtn);
    foot.appendChild(footActions);
    container.appendChild(foot);
  }

  function ensureModalExists() {
    if (document.getElementById("passportModal")) return;
    const modal = document.createElement("div");
    modal.id = "passportModal";
    modal.className = "passport-modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Boba Mind 測評護照");
    modal.hidden = true;

    modal.innerHTML = `
      <div class="passport-modal-sheet">
        <button id="closePassportModalBtn" class="passport-modal-close" type="button" aria-label="關閉護照">✕</button>
        <div id="passportModalBody"></div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("closePassportModalBtn").addEventListener("click", closePassportModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closePassportModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closePassportModal();
    });
  }

  function openPassportModal() {
    ensureModalExists();
    refreshAllPassportViews();
    const modal = document.getElementById("passportModal");
    if (modal) modal.hidden = false;
  }

  function closePassportModal() {
    const modal = document.getElementById("passportModal");
    if (modal) modal.hidden = true;
  }

  function refreshAllPassportViews() {
    const data = loadPassport();
    const count = getUnlockedCount(data);

    document.querySelectorAll("[data-passport-badge]").forEach((el) => {
      el.textContent = `${count}/${QUIZ_SLOTS.length}`;
    });

    const homeSlot = document.getElementById("homePassportCard");
    if (homeSlot) renderPassportContainer(homeSlot, data, false);

    const modalBody = document.getElementById("passportModalBody");
    if (modalBody) renderPassportContainer(modalBody, data, true);
  }

  function initPassport() {
    document.querySelectorAll("[data-open-passport]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const drawer = document.getElementById("mobileDrawer");
        const menuBtn = document.getElementById("navMenuBtn");
        if (drawer && !drawer.hidden) {
          drawer.hidden = true;
          if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
        }
        openPassportModal();
      });
    });

    refreshAllPassportViews();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPassport);
  } else {
    initPassport();
  }

  window.BobaPassport = {
    saveEntry,
    loadPassport,
    loadGameBest,
    loadFlagDodgeBest,
    getUnlockedList,
    recordUnlock,
    renderCollectibleCatalog,
    resetPassport,
    openPassportModal,
    refreshAllPassportViews,
    QUIZ_SLOTS
  };
})();
