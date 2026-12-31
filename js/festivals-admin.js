/* Boba Mind - 節慶氛圍排程與預覽管理面板 (/festivals) */
(function () {
  "use strict";

  const FD = window.BobaFestivalsData;
  const FE = window.BobaFestivalEngine;
  if (!FD) return;

  const statusBox = document.getElementById("festStatusPanel");
  const listGrid = document.getElementById("festListGrid");
  const newForm = document.getElementById("newFestivalForm");
  const fxToggleBtn = document.getElementById("adminFxToggleBtn");
  const restoreAutoBtn = document.getElementById("restoreAutoBtn");
  const exportBtn = document.getElementById("exportJsonBtn");
  const copyJsonBtn = document.getElementById("copyJsonBtn");
  const importFileInput = document.getElementById("importJsonFile");
  const importTextBtn = document.getElementById("importJsonTextBtn");
  const importTextarea = document.getElementById("importJsonTextarea");
  const resetDefaultsBtn = document.getElementById("resetDefaultsBtn");

  function toast(msg) {
    if (window.BobaSite && window.BobaSite.showToast) window.BobaSite.showToast(msg);
  }

  function applyAndRefresh() {
    if (FE && FE.applyFestivalTheme) FE.applyFestivalTheme();
    renderAll();
  }

  function renderStatusPanel(resolved) {
    if (!statusBox) return;
    const now = new Date();
    const mmdd = FD.toMmDd(now);
    const fest = resolved.festival;
    const fxDisabled = FD.isEffectsDisabled();

    let statusHtml = `
      <div class="fest-status-top">
        <div>
          <span class="eyebrow-pill is-rose">FESTIVAL ENGINE STATUS</span>
          <h2 style="margin: 8px 0 4px; font-family: var(--font-serif);">目前全站節慶狀態</h2>
          <p style="margin: 0; font-size: 0.9rem; color: var(--ink-latte);">今日系統日期：<strong>${now.getFullYear()}-${mmdd}</strong>（依 MM-DD 自動比對優先序）</p>
        </div>
        <div class="fest-toolbar-actions" style="margin-top:0;">
          ${resolved.isPreview ? `<button type="button" class="fest-btn-sm is-rose" id="statusRestoreBtn">恢復自動偵測</button>` : ""}
          <button type="button" class="fest-btn-sm" id="statusFxBtn">${fxDisabled ? "✨ 開啟節慶特效" : "🌙 關閉節慶特效"}</button>
        </div>
      </div>
      <div class="fest-status-meta">
    `;

    if (fest) {
      const timing = FD.computeFestivalTiming(fest, now);
      const timingTxt = timing.isActive
        ? `距離結束還有 ${timing.daysRemaining} 天（${fest.startDate} ～ ${fest.endDate}）`
        : `非本週排程（起訖 ${fest.startDate} ～ ${fest.endDate} · 距下次開始約 ${timing.daysUntilStart} 天）`;
      statusHtml += `
        <span class="fest-chip ${resolved.isPreview ? "is-preview" : "is-live"}">
          ${resolved.isPreview ? "👀 強制預覽中：" : "✅ 自動生效中："}${fest.name}
        </span>
        <span class="fest-chip">🗓️ ${timingTxt}</span>
        <span class="fest-chip">🎨 特效：${FD.EFFECT_LABELS[fest.effectType] || fest.effectType}</span>
      `;
    } else {
      statusHtml += `
        <span class="fest-chip ${resolved.isPreview ? "is-preview" : ""}">
          ${resolved.isPreview ? "👀 目前預覽：平時日常無節慶狀態" : "☕ 目前無進行中的節慶（維持平時溫暖奶茶日常風格）"}
        </span>
      `;
    }
    statusHtml += `</div>`;
    statusBox.innerHTML = statusHtml;

    const rBtn = document.getElementById("statusRestoreBtn");
    if (rBtn) {
      rBtn.addEventListener("click", () => {
        FD.setPreviewFestivalId("");
        applyAndRefresh();
        toast("已恢復依今日日期自動偵測節慶");
      });
    }
    const fBtn = document.getElementById("statusFxBtn");
    if (fBtn) {
      fBtn.addEventListener("click", () => {
        FD.setEffectsDisabled(!FD.isEffectsDisabled());
        applyAndRefresh();
        toast(FD.isEffectsDisabled() ? "已關閉節慶動態特效" : "已開啟節慶動態特效 ✨");
      });
    }
  }

  function renderCards(resolved) {
    if (!listGrid) return;
    listGrid.innerHTML = "";
    const list = resolved.list || [];
    const activeId = resolved.festival ? resolved.festival.id : "";
    const now = new Date();

    list.forEach((fest, idx) => {
      const timing = FD.computeFestivalTiming(fest, now);
      const isCurrent = activeId === fest.id;
      const card = document.createElement("article");
      card.className = "fest-card" + (isCurrent ? " is-current" : "");

      const countdownText = timing.isActive
        ? `進行中・剩 ${timing.daysRemaining} 天`
        : `距開始還有 ${timing.daysUntilStart} 天`;

      const effOptions = Object.entries(FD.EFFECT_LABELS)
        .map(([val, lbl]) => `<option value="${val}" ${fest.effectType === val ? "selected" : ""}>${lbl}</option>`)
        .join("");

      const slugOptions = FD.FEATURED_ROUTE_OPTIONS
        .map((opt) => `<option value="${opt.slug}" ${fest.featuredSlug === opt.slug ? "selected" : ""}>${opt.label}</option>`)
        .join("");

      card.innerHTML = `
        <div class="fest-card-head">
          <div>
            <h3 class="fest-card-title">${fest.name}</h3>
            <span style="font-size:0.78rem; color:var(--ink-muted);">${countdownText}${isCurrent ? " · 目前套用中" : ""}</span>
          </div>
          <label style="display:inline-flex; align-items:center; gap:5px; font-size:0.82rem; font-weight:700; cursor:pointer;">
            <input type="checkbox" class="f-enabled" ${fest.enabled ? "checked" : ""} />
            <span>啟用</span>
          </label>
        </div>
        <div class="fest-field-row">
          <label class="fest-field">起始日 (MM-DD)
            <input class="fest-input f-start" type="text" maxlength="5" value="${fest.startDate}" />
          </label>
          <label class="fest-field">結束日 (MM-DD)
            <input class="fest-input f-end" type="text" maxlength="5" value="${fest.endDate}" />
          </label>
        </div>
        <div class="fest-field-row">
          <label class="fest-field">節慶動態特效
            <select class="fest-select f-effect">${effOptions}</select>
          </label>
          <label class="fest-field">節慶主推測評/遊戲
            <select class="fest-select f-slug">${slugOptions}</select>
          </label>
        </div>
        <label class="fest-field">溫柔橫幅文案
          <input class="fest-input f-badge" type="text" value="" />
        </label>
        <div class="fest-field-row">
          <label class="fest-field">按鈕文案
            <input class="fest-input f-ctalabel" type="text" value="" />
          </label>
          <label class="fest-field">點綴色碼
            <input class="fest-input f-color" type="color" value="${fest.themeVars.accentColor || "#C47D3B"}" style="height:36px; padding:2px;" />
          </label>
        </div>
        <div class="fest-card-foot">
          <button type="button" class="fest-btn-sm is-primary f-save">儲存設定</button>
          <button type="button" class="fest-btn-sm is-rose f-preview">👀 強制預覽</button>
          ${fest.isCustom ? `<button type="button" class="fest-btn-sm f-delete">刪除</button>` : ""}
        </div>
      `;

      card.querySelector(".f-badge").value = fest.themeVars.badgeText || "";
      card.querySelector(".f-ctalabel").value = fest.themeVars.bannerCtaLabel || "";

      const enabledEl = card.querySelector(".f-enabled");
      enabledEl.addEventListener("change", () => {
        const curList = FD.loadFestivalsConfig();
        if (curList[idx]) {
          curList[idx].enabled = enabledEl.checked;
          FD.saveFestivalsConfig(curList);
          applyAndRefresh();
          toast(enabledEl.checked ? `已啟用「${fest.name}」` : `已停用「${fest.name}」`);
        }
      });

      card.querySelector(".f-save").addEventListener("click", () => {
        const sDate = card.querySelector(".f-start").value.trim();
        const eDate = card.querySelector(".f-end").value.trim();
        if (!FD.isValidMmDd(sDate) || !FD.isValidMmDd(eDate)) {
          toast("請輸入正確的 MM-DD 日期格式（例如 12-28）");
          return;
        }
        const curList = FD.loadFestivalsConfig();
        const target = curList[idx];
        if (!target) return;
        const chosenSlug = card.querySelector(".f-slug").value;
        const matchedRoute = FD.FEATURED_ROUTE_OPTIONS.find((r) => r.slug === chosenSlug);

        target.startDate = sDate;
        target.endDate = eDate;
        target.effectType = card.querySelector(".f-effect").value;
        target.featuredSlug = chosenSlug;
        target.themeVars.badgeText = card.querySelector(".f-badge").value.trim() || target.themeVars.badgeText;
        target.themeVars.bannerCtaLabel = card.querySelector(".f-ctalabel").value.trim() || "來去看看";
        target.themeVars.accentColor = card.querySelector(".f-color").value || "#C47D3B";
        if (matchedRoute) target.themeVars.bannerCtaHref = matchedRoute.href;

        FD.saveFestivalsConfig(curList);
        applyAndRefresh();
        toast(`已儲存「${target.name}」設定`);
      });

      card.querySelector(".f-preview").addEventListener("click", () => {
        FD.setPreviewFestivalId(fest.id);
        applyAndRefresh();
        toast(`正在全站強制預覽：${fest.name}（可回首頁查看）`);
      });

      const delBtn = card.querySelector(".f-delete");
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          const curList = FD.loadFestivalsConfig().filter((x) => x.id !== fest.id);
          FD.saveFestivalsConfig(curList);
          if (FD.getPreviewFestivalId() === fest.id) FD.setPreviewFestivalId("");
          applyAndRefresh();
          toast(`已刪除自訂活動「${fest.name}」`);
        });
      }

      listGrid.appendChild(card);
    });
  }

  function renderAll() {
    const resolved = FD.resolveActiveFestival(new Date());
    renderStatusPanel(resolved);
    renderCards(resolved);
    if (fxToggleBtn) {
      fxToggleBtn.textContent = FD.isEffectsDisabled() ? "✨ 開啟節慶漂浮特效" : "🌙 關閉節慶漂浮特效";
    }
    if (restoreAutoBtn) {
      restoreAutoBtn.disabled = !resolved.isPreview;
    }
  }

  if (restoreAutoBtn) {
    restoreAutoBtn.addEventListener("click", () => {
      FD.setPreviewFestivalId("");
      applyAndRefresh();
      toast("已恢復自動日期偵測");
    });
  }

  const previewNoneBtn = document.getElementById("previewNoneBtn");
  if (previewNoneBtn) {
    previewNoneBtn.addEventListener("click", () => {
      FD.setPreviewFestivalId("none");
      applyAndRefresh();
      toast("已預覽「平日無節慶」乾淨外觀");
    });
  }

  if (fxToggleBtn) {
    fxToggleBtn.addEventListener("click", () => {
      FD.setEffectsDisabled(!FD.isEffectsDisabled());
      applyAndRefresh();
      toast(FD.isEffectsDisabled() ? "已關閉節慶特效" : "已開啟節慶特效 ✨");
    });
  }

  if (newForm) {
    newForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("nfName").value.trim();
      const startDate = document.getElementById("nfStart").value.trim();
      const endDate = document.getElementById("nfEnd").value.trim();
      const badgeText = document.getElementById("nfBadge").value.trim();
      const effectType = document.getElementById("nfEffect").value;
      const featuredSlug = document.getElementById("nfSlug").value;
      const accentColor = document.getElementById("nfColor").value || "#C47D3B";
      const matched = FD.FEATURED_ROUTE_OPTIONS.find((r) => r.slug === featuredSlug);

      if (!name || !FD.isValidMmDd(startDate) || !FD.isValidMmDd(endDate)) {
        toast("請填寫活動名稱與 MM-DD 格式起訖日");
        return;
      }

      const list = FD.loadFestivalsConfig();
      const slugId = "custom-" + Date.now();
      list.unshift(
        FD.normalizeFestivalItem({
          id: slugId,
          name,
          startDate,
          endDate,
          enabled: true,
          priority: 120,
          featuredSlug,
          effectType,
          isCustom: true,
          themeVars: {
            accentColor,
            bannerBg: "linear-gradient(90deg, #FDF2D6 0%, #F8E5E3 100%)",
            badgeText: badgeText || `✨ ${name}｜給自己一杯剛好的溫柔茶時間 →`,
            bannerCtaLabel: "立即看看",
            bannerCtaHref: matched ? matched.href : "/tests"
          }
        })
      );
      FD.saveFestivalsConfig(list);
      newForm.reset();
      applyAndRefresh();
      toast(`已新增自訂活動「${name}」`);
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const dataStr = JSON.stringify(FD.loadFestivalsConfig(), null, 2);
      const blob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "bobamind-festivals-config.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast("已匯出 bobamind-festivals-config.json");
    });
  }

  if (copyJsonBtn) {
    copyJsonBtn.addEventListener("click", () => {
      const dataStr = JSON.stringify(FD.loadFestivalsConfig(), null, 2);
      if (window.BobaSite && window.BobaSite.copyTextSyncNow(dataStr)) {
        toast("已複製完整節慶 JSON 設定");
      }
    });
  }

  function applyImportedJson(rawText) {
    try {
      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        toast("匯入失敗：JSON 必須是非空陣列");
        return;
      }
      FD.saveFestivalsConfig(parsed);
      applyAndRefresh();
      toast(`已成功匯入 ${parsed.length} 筆節慶設定！`);
    } catch (err) {
      toast("匯入失敗：JSON 格式錯誤");
    }
  }

  if (importFileInput) {
    importFileInput.addEventListener("change", () => {
      const file = importFileInput.files && importFileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => applyImportedJson(String(reader.result || ""));
      reader.readAsText(file);
    });
  }

  if (importTextBtn && importTextarea) {
    importTextBtn.addEventListener("click", () => {
      if (!importTextarea.value.trim()) {
        toast("請先貼上要匯入的 JSON 內容");
        return;
      }
      applyImportedJson(importTextarea.value);
    });
  }

  if (resetDefaultsBtn) {
    resetDefaultsBtn.addEventListener("click", () => {
      FD.resetFestivalsConfig();
      applyAndRefresh();
      toast("已還原預設 11 個節慶排程與自動偵測");
    });
  }

  window.addEventListener("boba:festival-changed", renderAll);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAll);
  } else {
    renderAll();
  }
})();
