/* Boba Mind - 純前端測評護照 (localStorage 收集進度、首頁展示與全站護照抽屜) */
(function () {
  "use strict";

  const STORAGE_KEY = "bobamind_passport_v1";
  const LEGACY_STORAGE_KEY = "bobalab_passport_v1";
  const GAME_READ_DEFENSE_KEY = "bobamind_read_defense_best_v1";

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

  function resetPassport() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      localStorage.removeItem(GAME_READ_DEFENSE_KEY);
    } catch (e) {
      // ignore
    }
    refreshAllPassportViews();
    if (window.BobaSite) {
      window.BobaSite.showToast("已重設護照與遊戲成就紀錄，隨時都能重新收集 ♡");
    }
  }

  function getUnlockedCount(data) {
    return QUIZ_SLOTS.filter((s) => data[s.quizKey] && data[s.quizKey].id).length;
  }

  function resolveSvgForSlot(quizKey, entry) {
    const resultId = typeof entry === "string" ? entry : (entry && entry.id);
    if (quizKey === "bread" && window.BreadQuizIllustrations) {
      return window.BreadQuizIllustrations.getSvg(resultId);
    }
    if (quizKey === "sweet-soup" && window.BobaSweetSoupData) {
      return window.BobaSweetSoupData.svgs[resultId] || window.BobaSweetSoupData.svgs.hero;
    }
    if (quizKey === "weather" && window.BobaWeatherData) {
      return window.BobaWeatherData.svgs[resultId] || window.BobaWeatherData.svgs.hero;
    }
    if (entry && typeof entry === "object" && entry.svg) {
      return entry.svg;
    }
    // Lightweight fallback badge if full quiz bank isn't loaded on secondary pages (/about, /privacy, /contact)
    return `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="24" fill="#F5EDE2" stroke="#D5C7B6" stroke-width="2"/><path d="M24 33l5 5 11-12" stroke="#8FA776" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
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
    badge.textContent = unlocked ? "已蓋章" : "未解鎖";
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
    const rankSvg =
      gamePlayed && window.BobaCatalog && window.BobaCatalog.GAME_RANK_SVGS
        ? window.BobaCatalog.GAME_RANK_SVGS[gameBest.bestRankId || "dead-pro"]
        : null;
    const gameBlock = document.createElement("div");
    gameBlock.className = "passport-game-block";
    gameBlock.innerHTML = `
      <div class="passport-game-head">
        <span class="passport-game-kicker">🎮 解壓小遊戲成就徽章</span>
        <span class="passport-status ${gamePlayed ? "is-done" : ""}">${gamePlayed ? "已解鎖稱號" : "尚未挑戰"}</span>
      </div>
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
    `;
    container.appendChild(gameBlock);

    const foot = document.createElement("div");
    foot.className = "passport-foot";
    foot.innerHTML = `<span class="passport-note">資料僅保存於你的瀏覽器裝置內（無需登入）</span>`;

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "passport-reset-btn";
    resetBtn.textContent = "重設紀錄";
    resetBtn.disabled = count === 0 && !gamePlayed;
    resetBtn.addEventListener("click", resetPassport);

    foot.appendChild(resetBtn);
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
    resetPassport,
    openPassportModal,
    refreshAllPassportViews,
    QUIZ_SLOTS
  };
})();
