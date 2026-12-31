/* Boba Mind - 全站共用 4:5 分享小卡產生器（1080x1350 SVG/Canvas 高畫質輸出，全測驗與小遊戲統一視覺規範） */
(function () {
  "use strict";

  function drawFallbackMedallion(ctx, W, centerY, medR, theme, emoji, labelText, FONT, isSsr) {
    ctx.save();
    ctx.shadowColor = isSsr ? "rgba(210, 158, 52, 0.34)" : "rgba(74, 46, 27, 0.14)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 8;
    ctx.beginPath();
    ctx.arc(W / 2, centerY, medR + 10, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.restore();

    const grad = ctx.createRadialGradient(W / 2, centerY - 24, 16, W / 2, centerY, medR);
    grad.addColorStop(0, "#FFFDF9");
    grad.addColorStop(1, theme.artBg || "#F5EDE2");
    ctx.beginPath();
    ctx.arc(W / 2, centerY, medR, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = isSsr ? 4 : 2;
    ctx.strokeStyle = isSsr ? "#D9A43E" : theme.cardBorder || "#D5C7B6";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 108px ${FONT}`;
    ctx.fillText(emoji || "🧋", W / 2, centerY - 12);

    ctx.fillStyle = "#433229";
    ctx.font = `700 22px ${FONT}`;
    ctx.fillText(labelText || "Boba Mind", W / 2, centerY + 78);
  }

  async function generateBlob(cfg) {
    const ShareKit = window.BobaShareKit;
    if (!ShareKit || !cfg) return null;

    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 420))]);
    }

    const drawRoundRect = ShareKit.drawRoundRect;
    const wrapLines = ShareKit.wrapLines;
    const FONT = ShareKit.FONT;
    const SERIF = ShareKit.ARTISAN_SERIF_FONT || FONT;
    const HAND = ShareKit.ARTISAN_HAND_FONT || FONT;

    const theme = cfg.theme || {};
    const COCOA = theme.inkCocoa || "#3B2316";
    const LATTE = theme.inkLatte || "#6E503B";
    const SEPIA = theme.cardBorder || "#7D5339";
    const isSsr = Boolean(cfg.isSsr);

    const W = 1080;
    const H = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // 1. Soft pastel margin background (respects Morandi milk-tea / lavender palette)
    ctx.fillStyle = isSsr ? "#FAF0D0" : (theme.canvasBg || "#F4EFE8");
    ctx.fillRect(0, 0, W, H);

    // Gentle ambient top/bottom wash
    const bgWash = ctx.createRadialGradient(W * 0.5, 280, 40, W * 0.5, 280, 620);
    bgWash.addColorStop(0, isSsr ? "rgba(255, 245, 205, 0.72)" : "rgba(255, 253, 248, 0.65)");
    bgWash.addColorStop(1, "rgba(255, 253, 248, 0)");
    ctx.fillStyle = bgWash;
    ctx.fillRect(0, 0, W, H);

    // Outer hairline margin tick marks (editorial print feel)
    ctx.strokeStyle = isSsr ? "rgba(184, 134, 42, 0.42)" : "rgba(125, 83, 57, 0.25)";
    ctx.lineWidth = 1.3;
    ctx.strokeRect(22, 22, W - 44, H - 44);

    // 2. Main card container
    const cx = 46;
    const cy = 38;
    const cw = W - 92;
    const ch = H - 76;

    ctx.save();
    ctx.shadowColor = isSsr ? "rgba(188, 136, 40, 0.22)" : "rgba(67, 50, 41, 0.12)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 10;
    drawRoundRect(ctx, cx, cy, cw, ch, 28);
    ctx.fillStyle = theme.cardBg || "#FFFDF8";
    ctx.fill();
    ctx.restore();

    drawRoundRect(ctx, cx, cy, cw, ch, 28);
    ctx.lineWidth = isSsr ? 3.2 : 2;
    ctx.strokeStyle = isSsr ? "#D49B35" : (theme.cardBorder || "#D5C7B6");
    ctx.stroke();

    // Inner delicate inset hairline (clean, zero heavy borders)
    drawRoundRect(ctx, cx + 11, cy + 11, cw - 22, ch - 22, 20);
    ctx.lineWidth = 1;
    ctx.strokeStyle = isSsr ? "rgba(212, 155, 53, 0.36)" : "rgba(125, 83, 57, 0.22)";
    ctx.stroke();

    // 3. Layer 1: Compact Archive Top Header (lower visual noise)
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#8C7669";
    ctx.font = `700 18px ${SERIF}`;
    ctx.fillText(cfg.metaLeft || "BOBA MIND · PERSONALITY JOURNAL", cx + 38, cy + 44);

    if (cfg.serialText) {
      ctx.font = `700 16px ${SERIF}`;
      const pillW = Math.max(96, Math.round(ctx.measureText(cfg.serialText).width + 30));
      drawRoundRect(ctx, cx + cw - 38 - pillW, cy + 27, pillW, 34, 17);
      ctx.fillStyle = isSsr ? "#F9E6AC" : (theme.pillBg || "#F5EDE2");
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = isSsr ? "#C8932F" : (theme.cardBorder || "#D5C7B6");
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = isSsr ? "#6B4509" : COCOA;
      ctx.fillText(cfg.serialText, cx + cw - 38 - pillW / 2, cy + 45);
    }

    ctx.beginPath();
    ctx.moveTo(cx + 38, cy + 74);
    ctx.lineTo(cx + cw - 38, cy + 74);
    ctx.strokeStyle = isSsr ? "rgba(212, 155, 53, 0.32)" : "rgba(125, 83, 57, 0.2)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // 4. Layer 2: Enlarged Centered Main Illustration Showcase (~68% of card width, zero thick border)
    const stageW = Math.round(cw * 0.68); // 674px (~68% of card width!)
    const stageH = 510;
    const stageX = (W - stageW) / 2;
    const stageY = cy + 84;
    const centerY = stageY + stageH / 2;

    // Soft pastel aura glow across the 68%-wide centered hero showcase
    const aura = ctx.createRadialGradient(W / 2, centerY, 48, W / 2, centerY, stageW * 0.54);
    aura.addColorStop(0, isSsr ? "rgba(247, 217, 134, 0.58)" : (theme.artBg || "rgba(234, 224, 244, 0.72)"));
    aura.addColorStop(0.66, isSsr ? "rgba(250, 240, 200, 0.36)" : "rgba(250, 242, 214, 0.36)");
    aura.addColorStop(1, "rgba(255, 253, 248, 0)");
    drawRoundRect(ctx, stageX, stageY, stageW, stageH, 42);
    ctx.fillStyle = aura;
    ctx.fill();

    // Optional subtle sparkle dots in hero glow stage for SSR / celebration feel
    if (isSsr) {
      [
        [stageX + 46, stageY + 62, 5],
        [stageX + stageW - 44, stageY + 76, 6],
        [stageX + 68, stageY + stageH - 58, 4],
        [stageX + stageW - 64, stageY + stageH - 52, 5]
      ].forEach(([sx, sy, sr]) => {
        ctx.save();
        ctx.fillStyle = "#E5AE3C";
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    // Crisp White Sticker Medallion (10px white sticker rim + gentle drop shadow + seamless #FAF2D6 interior)
    const medR = 242; // 484px diameter subject centerpiece inside 674px luminous halo
    let loadedImg = null;
    try {
      const rawSrc = ShareKit.extractImageSrc ? ShareKit.extractImageSrc(cfg.artHtmlOrUrl) : cfg.artHtmlOrUrl;
      if (rawSrc) {
        loadedImg = await ShareKit.loadSvgAsImage(rawSrc);
      }
    } catch (e) {
      loadedImg = null;
    }

    if (loadedImg) {
      const croppedCanvas = ShareKit.cropArtworkToCanvas
        ? ShareKit.cropArtworkToCanvas(loadedImg, 0.06)
        : null;
      const drawSource = croppedCanvas || loadedImg;

      ctx.save();
      ctx.shadowColor = isSsr ? "rgba(196, 142, 38, 0.30)" : "rgba(67, 50, 41, 0.14)";
      ctx.shadowBlur = 26;
      ctx.shadowOffsetY = 9;
      ctx.beginPath();
      ctx.arc(W / 2, centerY, medR + 10, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.restore();

      if (isSsr) {
        ctx.beginPath();
        ctx.arc(W / 2, centerY, medR + 10, 0, Math.PI * 2);
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = "#E5B44D";
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(W / 2, centerY, medR + 10, 0, Math.PI * 2);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = "rgba(213, 199, 182, 0.55)";
        ctx.stroke();
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(W / 2, centerY, medR, 0, Math.PI * 2);
      ctx.fillStyle = "#FAF2D6";
      ctx.fill();
      ctx.clip();

      const srcW = drawSource.width || drawSource.naturalWidth || 560;
      const srcH = drawSource.height || drawSource.naturalHeight || 560;
      const maxDraw = medR * 1.84;
      const scale = Math.min(maxDraw / srcW, maxDraw / srcH);
      const dw = srcW * scale;
      const dh = srcH * scale;
      ctx.drawImage(drawSource, W / 2 - dw / 2, centerY - dh / 2, dw, dh);
      ctx.restore();
    } else {
      drawFallbackMedallion(ctx, W, centerY, medR, theme, cfg.fallbackEmoji, cfg.title, FONT, isSsr);
    }

    // Non-blocking Tilted Stamp gently tucked at lower-right edge beside outer white rim (0% subject overlap)
    if (cfg.stamp && typeof ShareKit.drawRubberStamp === "function") {
      ShareKit.drawRubberStamp(ctx, {
        x: W / 2 + medR + 6,
        y: centerY + medR - 36,
        radius: 52,
        angle: -0.2,
        color: cfg.stamp.color || (isSsr ? "#B07D20" : "#B85247"),
        topText: cfg.stamp.topText || "CERTIFIED",
        mainText: cfg.stamp.mainText || "已認證",
        bottomText: cfg.stamp.bottomText || ""
      });
    }

    // 5. Core Reveal Lockup: Title -> Short Single-Line Quote -> Capsule Award Tag
    const lockupTopY = stageY + stageH + 10;

    if (cfg.kickerText) {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#8C7669";
      ctx.font = `700 18px ${HAND}`;
      ctx.fillText(cfg.kickerText, W / 2, lockupTopY + 8);
    }

    const titleY = lockupTopY + (cfg.kickerText ? 42 : 24);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = COCOA;
    let titleSize = 48;
    const maxTitleW = cw - 96; // full unobstructed card width since stamp hugs outer medallion rim!
    while (titleSize > 32) {
      ctx.font = `900 ${titleSize}px ${SERIF}`;
      if (ctx.measureText(cfg.title || "").width <= maxTitleW) break;
      titleSize -= 2;
    }
    ctx.fillText(cfg.title || "", W / 2, titleY);

    // Single crisp gentle quote right below title
    const quoteY = titleY + 42;
    const rawQuote = String(cfg.quote || "").trim();
    let quoteFontSize = 23;
    while (quoteFontSize > 17) {
      ctx.font = `700 ${quoteFontSize}px ${HAND}`;
      if (ctx.measureText(rawQuote).width <= cw - 96) break;
      quoteFontSize -= 1;
    }
    ctx.fillStyle = theme.quoteInk || "#7D3B32";
    const qLines = wrapLines(ctx, rawQuote, cw - 96).slice(0, 2);
    if (qLines.length <= 1) {
      ctx.fillText(qLines[0] || "", W / 2, quoteY);
    } else {
      ctx.fillText(qLines[0], W / 2, quoteY - 12);
      ctx.fillText(qLines[1], W / 2, quoteY + 14);
    }

    // Tight Capsule Award Tag directly below quote/title lockup
    const awardY = quoteY + (qLines.length > 1 ? 36 : 28);
    const pillsToRender = [];
    if (cfg.awardPill) pillsToRender.push({ text: cfg.awardPill, highlight: isSsr });
    if (cfg.extraPill) pillsToRender.push({ text: cfg.extraPill, softDanger: Boolean(cfg.extraPillDanger) });

    if (pillsToRender.length > 0) {
      ctx.font = `700 18px ${SERIF}`;
      const widths = pillsToRender.map((p) => Math.min(cw - 88, Math.round(ctx.measureText(p.text).width + 38)));
      const gapP = 12;
      const totalPW = widths.reduce((a, b) => a + b, 0) + gapP * (pillsToRender.length - 1);
      let px = (W - totalPW) / 2;
      pillsToRender.forEach((p, idx) => {
        const pw = widths[idx];
        drawRoundRect(ctx, px, awardY, pw, 36, 18);
        if (p.highlight) {
          ctx.fillStyle = "#F7DF9C";
          ctx.strokeStyle = "#C8932F";
        } else if (p.softDanger) {
          ctx.fillStyle = "#FCECE9";
          ctx.strokeStyle = "#DF9892";
        } else {
          ctx.fillStyle = theme.pillBg || "#F5EDE2";
          ctx.strokeStyle = SEPIA;
        }
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.fillStyle = p.highlight ? "#6E470A" : p.softDanger ? "#9A3936" : COCOA;
        ctx.fillText(p.text, px + pw / 2, awardY + 19);
        px += pw + gapP;
      });
    }

    // 6. Layer 3: 3 High-Contrast Round-Badge Metrics Grid
    const metrics = Array.isArray(cfg.metrics) ? cfg.metrics.slice(0, 3) : [];
    const mTopY = awardY + (pillsToRender.length > 0 ? 50 : 16);
    const mH = 154;
    const mGap = 16;
    const mLeft = cx + 38;
    const mAvailW = cw - 76;
    const mW = (mAvailW - mGap * 2) / 3;

    metrics.forEach((m, idx) => {
      const mx = mLeft + idx * (mW + mGap);
      drawRoundRect(ctx, mx, mTopY, mW, mH, 20);
      ctx.fillStyle = theme.boxBg || "#FAF6EE";
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = theme.cardBorder || "#D5C7B6";
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = LATTE;
      ctx.font = `700 17px ${SERIF}`;
      ctx.fillText(m.label || "", mx + mW / 2, mTopY + 24);

      const rcx = mx + mW / 2;
      const rcy = mTopY + 76;
      const rRad = 33;
      ctx.beginPath();
      ctx.arc(rcx, rcy, rRad, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = m.color || "#B85C60";
      ctx.stroke();

      const valStr = String(m.value || "");
      let vFont = 29;
      if (valStr.length >= 4) vFont = 22;
      else if (valStr.length === 3) vFont = 24;
      ctx.fillStyle = m.color || "#B85C60";
      ctx.font = `900 ${vFont}px ${SERIF}`;
      ctx.fillText(valStr, rcx, rcy + 1);

      ctx.fillStyle = COCOA;
      ctx.font = `700 17px ${SERIF}`;
      ctx.fillText(String(m.note || "").slice(0, 6), mx + mW / 2, mTopY + 131);
    });

    // 7. Layer 4: 2-Column Advice / Highlights Zone (with token-safe word wrapping)
    const tips = Array.isArray(cfg.tips) ? cfg.tips.slice(0, 2) : [];
    const tipTopY = mTopY + mH + 14;
    const tipH = 134;
    const tipGap = 16;
    const tipW = (mAvailW - tipGap) / 2;

    tips.forEach((tip, idx) => {
      const tx = mLeft + idx * (tipW + tipGap);
      drawRoundRect(ctx, tx, tipTopY, tipW, tipH, 18);
      ctx.fillStyle = tip.tone === "b" ? (theme.pairBBg || "#F9E4E7") : (theme.pairABg || "#EBF2E4");
      ctx.fill();
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = tip.tone === "b" ? "rgba(206, 107, 95, 0.36)" : "rgba(123, 163, 93, 0.38)";
      ctx.stroke();

      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#5C473C";
      ctx.font = `700 17px ${SERIF}`;
      ctx.fillText(tip.label || "", tx + 20, tipTopY + 28);

      const contentW = tipW - 40;
      let tFont = 19;
      let tLines = [];
      while (tFont >= 16) {
        ctx.font = `700 ${tFont}px ${FONT}`;
        tLines = wrapLines(ctx, String(tip.text || ""), contentW);
        if (tLines.length <= 3) break;
        tFont -= 1;
      }
      tLines = tLines.slice(0, 3);
      ctx.fillStyle = COCOA;
      tLines.forEach((line, li) => {
        ctx.fillText(line, tx + 20, tipTopY + 60 + li * (tFont + 7));
      });
    });

    // 8. Footer QR Strip + Collection Tag
    const footDivY = tipTopY + tipH + 16;
    ctx.beginPath();
    ctx.moveTo(mLeft, footDivY);
    ctx.lineTo(mLeft + mAvailW, footDivY);
    ctx.strokeStyle = "rgba(125, 83, 57, 0.28)";
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.setLineDash([]);

    const subFootText = cfg.collectionLabel
      ? `${cfg.subText || "bobamind.com"} · ${cfg.collectionLabel}`
      : (cfg.subText || "bobamind.com · Boba Mind 療癒系人格誌");

    ShareKit.drawQrStrip(ctx, {
      cardX: cx,
      cardWidth: cw,
      y: footDivY + 12,
      height: 102,
      shareUrl: cfg.shareUrl || "https://bobamind.com",
      titleText: cfg.qrTitleText || "長按或掃描 QR Code 立即來玩",
      subText: subFootText,
      borderColor: theme.cardBorder || "#D5C7B6"
    });

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), "image/png");
    });
  }

  window.BobaShareCard = {
    generateBlob
  };
})();
