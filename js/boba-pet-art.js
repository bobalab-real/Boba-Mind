/* Boba Mind - 專屬波霸小寵物統一水彩手繪向量渲染庫
 * 全品項（茶底色／頭飾／眼鏡／隨身小物／獨立眼睛／獨立嘴巴）採用一致的暖可可手繪線條 (#433229) 與莫蘭迪柔和粉彩水彩漸層，
 * 同時支援主舞台即時 Q 彈變形繪製與衣櫥／解鎖通知小縮圖預覽。
 */
(function () {
  "use strict";

  const INK = "#433229";
  const CREAM = "#FFF8EB";

  function drawCircle(ctx, x, y, r, fill, stroke, lw) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 2;
      ctx.stroke();
    }
  }

  function drawEllipse(ctx, x, y, rx, ry, rot, fill, stroke, lw) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 2;
      ctx.stroke();
    }
  }

  function drawRoundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawStar(ctx, x, y, r, fill, stroke) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4 - Math.PI / 2;
      const rad = i % 2 === 0 ? r : r * 0.42;
      const px = x + Math.cos(ang) * rad;
      const py = y + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  }

  function drawHat(ctx, hatId, PEARL_R) {
    if (!hatId || hatId === "none") return;
    const s = PEARL_R / 64;
    ctx.save();
    ctx.scale(s, s);
    ctx.translate(0, -61);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;

    if (hatId === "sprout") {
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.quadraticCurveTo(2, -13, -1, -22);
      ctx.strokeStyle = "#6C503B";
      ctx.stroke();
      ctx.strokeStyle = INK;
      drawEllipse(ctx, -13, -18, 12, 6, -0.45, "#9BB87A", INK, 2);
      drawEllipse(ctx, 12, -20, 12, 6, 0.42, "#87A566", INK, 2);
      ctx.beginPath();
      ctx.moveTo(-19, -20); ctx.lineTo(-8, -16);
      ctx.moveTo(18, -22); ctx.lineTo(7, -18);
      ctx.strokeStyle = "#647E49";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    } else if (hatId === "hat-pineapple") {
      drawEllipse(ctx, 0, -4, 34, 18, 0, "#ECC271", INK, 2.2);
      ctx.beginPath();
      ctx.ellipse(0, 5, 35, 6, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#D49B4B"; ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-20, -14); ctx.lineTo(-4, 0);
      ctx.moveTo(-4, -20); ctx.lineTo(14, -1);
      ctx.moveTo(14, -16); ctx.lineTo(-8, 1);
      ctx.moveTo(-16, -2); ctx.lineTo(6, -19);
      ctx.strokeStyle = "#A86C2B"; ctx.lineWidth = 1.6; ctx.stroke();
    } else if (hatId === "hat-baguette") {
      ctx.save();
      ctx.rotate(-0.18);
      drawRoundRectPath(ctx, -38, -18, 76, 22, 11);
      ctx.fillStyle = "#DFAC63"; ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-18, -14); ctx.quadraticCurveTo(-14, -6, -10, -4);
      ctx.moveTo(-2, -14); ctx.quadraticCurveTo(2, -6, 6, -4);
      ctx.moveTo(14, -14); ctx.quadraticCurveTo(18, -6, 22, -4);
      ctx.strokeStyle = "#FAF0D4"; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.restore();
    } else if (hatId === "hat-strawberry") {
      drawRoundRectPath(ctx, -26, -26, 52, 28, 8);
      ctx.fillStyle = "#FAF2DF"; ctx.fill(); ctx.stroke();
      drawRoundRectPath(ctx, -21, -20, 42, 17, 5);
      ctx.fillStyle = "#E58D94"; ctx.fill();
      drawCircle(ctx, 0, -25, 6, "#DE6770", INK, 1.8);
      drawEllipse(ctx, -5, -31, 4, 2, -0.4, "#8CA773", INK, 1.3);
    } else if (hatId === "hat-bagel") {
      drawEllipse(ctx, 0, -7, 30, 15, 0, "#E3AE63", INK, 2.2);
      drawEllipse(ctx, 0, -8, 10, 5, 0, "#FFF8EB", INK, 1.8);
      ctx.beginPath();
      ctx.moveTo(-24, -10);
      ctx.quadraticCurveTo(-10, -2, 0, -11);
      ctx.quadraticCurveTo(12, -1, 24, -9);
      ctx.strokeStyle = "#F7D35E"; ctx.lineWidth = 5; ctx.stroke();
    } else if (hatId === "hat-crust") {
      drawRoundRectPath(ctx, -32, -14, 64, 15, 7);
      ctx.fillStyle = "#C68F59"; ctx.fill(); ctx.stroke();
      drawRoundRectPath(ctx, -22, -10, 44, 7, 3);
      ctx.fillStyle = "#F3E2C5"; ctx.fill();
    } else if (hatId === "hat-garlic") {
      drawEllipse(ctx, 0, -6, 31, 14, -0.06, "#EDD08D", INK, 2.1);
      ctx.fillStyle = "#7D9C63";
      [[-12, -8], [4, -11], [14, -5], [-4, -3]].forEach(([x, y]) => drawCircle(ctx, x, y, 2.1, "#7D9C63"));
      drawRoundRectPath(ctx, -8, -22, 16, 12, 3);
      ctx.fillStyle = "#FCE78D"; ctx.fill(); ctx.stroke();
    } else if (hatId === "hat-croissant") {
      drawEllipse(ctx, -18, -3, 13, 9, -0.35, "#D99B4E", INK, 2);
      drawEllipse(ctx, 18, -3, 13, 9, 0.35, "#D99B4E", INK, 2);
      drawEllipse(ctx, -9, -9, 14, 11, -0.15, "#E8B165", INK, 2);
      drawEllipse(ctx, 9, -9, 14, 11, 0.15, "#E8B165", INK, 2);
      drawEllipse(ctx, 0, -13, 14, 13, 0, "#F4C57D", INK, 2.2);
    } else if (hatId === "hat-cream") {
      drawEllipse(ctx, 0, -4, 30, 14, 0, "#E0A55B", INK, 2.2);
      ctx.beginPath();
      ctx.ellipse(0, -14, 18, 9, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#FDF2BA"; ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -23, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#FFF8DA"; ctx.fill(); ctx.stroke();
    } else if (hatId === "hat-multigrain") {
      drawEllipse(ctx, 0, -6, 32, 15, 0, "#755240", INK, 2.2);
      ctx.fillStyle = "#EAD6B5";
      [[-14, -9], [-4, -14], [10, -12], [18, -6], [2, -4]].forEach(([x, y]) => drawCircle(ctx, x, y, 2, "#EAD6B5"));
    } else if (hatId === "hat-porkfloss") {
      drawEllipse(ctx, 0, -6, 32, 15, 0, "#E29B56", INK, 2.2);
      ctx.strokeStyle = "#B86E2B"; ctx.lineWidth = 1.6;
      for (let i = -20; i <= 20; i += 8) {
        ctx.beginPath(); ctx.moveTo(i, -14); ctx.lineTo(i + 4, -8); ctx.stroke();
      }
      ctx.save(); ctx.translate(25, -18); ctx.rotate(0.2);
      drawRoundRectPath(ctx, -10, -7, 22, 14, 4);
      ctx.fillStyle = "#FBE278"; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#C04D42"; ctx.font = "bold 8px sans-serif"; ctx.textAlign = "center"; ctx.fillText("65", 1, 3);
      ctx.restore();
    } else if (hatId === "hat-whitetost") {
      drawRoundRectPath(ctx, -23, -24, 46, 26, 7);
      ctx.fillStyle = "#FFFDF6"; ctx.fill(); ctx.stroke();
      drawRoundRectPath(ctx, -18, -19, 36, 16, 4);
      ctx.fillStyle = "#F6EBD4"; ctx.fill();
    } else if (hatId === "hat-donut") {
      drawEllipse(ctx, 0, -6, 31, 14, 0, "#DFAC69", INK, 2.2);
      drawEllipse(ctx, 0, -9, 28, 10, 0, "#F9E2E6", INK, 1.8);
      drawEllipse(ctx, 0, -9, 9, 4, 0, "#FFF8EB", INK, 1.6);
      drawCircle(ctx, -14, -10, 2, "#8FA776");
      drawCircle(ctx, 13, -9, 2, "#E86F68");
      drawCircle(ctx, 4, -14, 2, "#F6C95E");
    } else if (hatId === "hat-rye") {
      drawEllipse(ctx, 0, -6, 33, 16, 0, "#634638", INK, 2.3);
      ctx.strokeStyle = "#EFE0CB"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(14, -2); ctx.moveTo(14, -12); ctx.lineTo(-16, -2); ctx.stroke();
    } else if (hatId === "hat-redbean") {
      drawEllipse(ctx, 0, -6, 31, 14, 0, "#E3B277", INK, 2.2);
      drawCircle(ctx, 0, -10, 7, "#9D484B", INK, 1.6);
      ctx.fillStyle = "#433229";
      drawCircle(ctx, -3, -12, 1.3, INK);
      drawCircle(ctx, 3, -9, 1.3, INK);
    } else if (hatId === "hat-butterroll") {
      drawEllipse(ctx, 0, -6, 30, 14, 0, "#F2CA7B", INK, 2.2);
      drawRoundRectPath(ctx, -8, -22, 16, 10, 3);
      ctx.fillStyle = "#FFF0A6"; ctx.fill(); ctx.stroke();
      drawStar(ctx, 24, -18, 5.5, "#FCE38A", INK);
    } else if (hatId === "hat-flag-ribbon") {
      drawEllipse(ctx, -13, -11, 13, 8, -0.35, "#E88B8C", INK, 2);
      drawEllipse(ctx, 13, -11, 13, 8, 0.35, "#E88B8C", INK, 2);
      drawCircle(ctx, 0, -10, 5.5, "#F2B8BA", INK, 2);
    } else if (hatId === "hat-headband") {
      drawRoundRectPath(ctx, -34, -11, 68, 12, 6);
      ctx.fillStyle = "#8FA776"; ctx.fill(); ctx.stroke();
      drawStar(ctx, 0, -6, 7.5, "#FDF1BA", INK);
    } else if (hatId === "hat-firework") {
      ctx.beginPath();
      ctx.arc(0, 8, 34, Math.PI * 1.15, Math.PI * 1.85);
      ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(-18, -32);
      ctx.moveTo(14, -18); ctx.lineTo(18, -32);
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      drawStar(ctx, -19, -35, 8, "#F7CF6D", INK);
      drawStar(ctx, 19, -35, 7, "#F2A7AA", INK);
    } else if (hatId === "hat-party-cone") {
      ctx.beginPath();
      ctx.moveTo(-21, -2); ctx.lineTo(0, -40); ctx.lineTo(21, -2); ctx.closePath();
      ctx.fillStyle = "#E89396"; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-11, -20); ctx.lineTo(11, -20);
      ctx.strokeStyle = "#FBE9C4"; ctx.lineWidth = 3.5; ctx.stroke();
      drawCircle(ctx, 0, -42, 6.5, "#FAF0D4", INK, 2);
    } else if (hatId === "hat-ny-crown") {
      ctx.beginPath();
      ctx.moveTo(-25, 0);
      ctx.lineTo(-27, -26);
      ctx.lineTo(-11, -13);
      ctx.lineTo(0, -32);
      ctx.lineTo(11, -13);
      ctx.lineTo(27, -26);
      ctx.lineTo(25, 0);
      ctx.closePath();
      ctx.fillStyle = "#F5CF74"; ctx.fill(); ctx.stroke();
      drawCircle(ctx, 0, -11, 4.2, "#E58B92", INK, 1.5);
    }
    ctx.restore();
  }

  // 所有眼鏡均採無鏡柄設計，僅保留鼻橋與圓／心／金邊純粹鏡框
  function drawGlass(ctx, glassId, PEARL_R) {
    if (!glassId || glassId === "none") return;
    const s = PEARL_R / 64;
    ctx.save();
    ctx.scale(s, s);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const ey = -4;

    const bridge = (color, lw, arcY) => {
      ctx.beginPath();
      ctx.arc(0, arcY || (ey + 1), 6.5, Math.PI * 1.12, Math.PI * 1.88);
      ctx.strokeStyle = color || INK;
      ctx.lineWidth = lw || 2.5;
      ctx.stroke();
    };

    const twinCircles = (r, stroke, lw, fill, shineAlpha) => {
      [-21, 21].forEach((cx) => {
        drawCircle(ctx, cx, ey, r, fill, stroke, lw);
        if (shineAlpha) {
          ctx.beginPath();
          ctx.moveTo(cx - r * 0.45, ey - r * 0.32);
          ctx.lineTo(cx - r * 0.15, ey - r * 0.56);
          ctx.strokeStyle = `rgba(255,252,245,${shineAlpha})`;
          ctx.lineWidth = 2.4;
          ctx.stroke();
        }
      });
    };

    if (glassId === "round") {
      twinCircles(15.5, "#7A4C2C", 3.2, "rgba(255,248,232,0.16)", 0.55);
      bridge("#7A4C2C", 2.8);
    } else if (glassId === "glass-lv0") {
      twinCircles(16, "#FAF2DF", 4, "rgba(232,242,250,0.28)", 0.65);
      twinCircles(16, INK, 1.5, null);
      bridge(INK, 2.2);
    } else if (glassId === "glass-lv1") {
      twinCircles(15.5, "#DE7E82", 4.2, "rgba(255,235,238,0.2)", 0.55);
      twinCircles(15.5, INK, 1.5, null);
      bridge("#DE7E82", 3);
    } else if (glassId === "glass-lv2") {
      twinCircles(15, "#6E92A8", 2.8, "rgba(202,226,242,0.28)", 0.65);
      bridge("#6E92A8", 2.4);
      drawCircle(ctx, -31, ey + 13, 3.2, "#A6D2EE", "#6E92A8", 1.4);
    } else if (glassId === "glass-lv3") {
      [-21, 21].forEach((cx) => {
        drawRoundRectPath(ctx, cx - 15.5, ey - 12.5, 31, 25, 6);
        ctx.fillStyle = "rgba(250,242,224,0.18)"; ctx.fill();
        ctx.strokeStyle = "#8B5E3C"; ctx.lineWidth = 3.2; ctx.stroke();
      });
      bridge("#8B5E3C", 2.6);
    } else if (glassId === "glass-lv4") {
      [-21, 21].forEach((cx) => {
        drawCircle(ctx, cx, ey, 15, "rgba(218,236,204,0.24)", INK, 1.8);
        ctx.beginPath();
        ctx.arc(cx, ey, 15, Math.PI * 1.08, Math.PI * 1.92);
        ctx.strokeStyle = "#7D9C63"; ctx.lineWidth = 4.2; ctx.stroke();
      });
      bridge("#7D9C63", 2.5);
    } else if (glassId === "glass-lv5") {
      twinCircles(15.5, "#6E4A35", 3.8, "rgba(246,225,176,0.22)", 0.55);
      ctx.fillStyle = "#D49B4B";
      [[-32, ey - 8], [-12, ey + 8], [12, ey - 9], [31, ey + 7]].forEach(([x, y]) => drawCircle(ctx, x, y, 1.8, "#D49B4B"));
      bridge("#6E4A35", 2.8);
    } else if (glassId === "glass-lv6") {
      [-21, 21].forEach((cx) => {
        drawEllipse(ctx, cx, ey, 16, 12.5, 0, "rgba(255,250,236,0.18)", "#B88C46", 2.4);
      });
      bridge("#B88C46", 2.2);
    } else if (glassId === "glass-lv7") {
      [-21, 21].forEach((cx) => {
        drawRoundRectPath(ctx, cx - 16, ey - 12, 32, 24, 9);
        ctx.fillStyle = "rgba(86,62,50,0.42)"; ctx.fill();
        ctx.strokeStyle = "#4A2E1B"; ctx.lineWidth = 3.6; ctx.stroke();
      });
      bridge("#4A2E1B", 3);
    } else if (glassId === "glass-lv8") {
      [-21, 21].forEach((cx) => {
        drawEllipse(ctx, cx, ey, 16, 13, 0, "rgba(216,204,236,0.34)", "#695682", 2.8);
        ctx.beginPath(); ctx.moveTo(cx - 8, ey - 5); ctx.lineTo(cx - 2, ey - 8);
        ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 2.2; ctx.stroke();
      });
      bridge("#695682", 2.4);
    } else if (glassId === "glass-lv9") {
      // 傳奇單片金色眼鏡（配小吊墜彎鍊，零鏡柄）
      drawCircle(ctx, 21, ey, 16.5, "rgba(252,232,168,0.22)", "#C89538", 3.4);
      drawCircle(ctx, 21, ey, 16.5, null, INK, 1.3);
      ctx.beginPath();
      ctx.moveTo(36, ey + 5);
      ctx.quadraticCurveTo(44, ey + 24, 34, ey + 40);
      ctx.strokeStyle = "#C89538";
      ctx.setLineDash([2.5, 3]);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawProp(ctx, propId, PEARL_R) {
    if (!propId || propId === "none") return;
    const s = PEARL_R / 64;
    ctx.save();
    ctx.scale(s, s);
    ctx.translate(48, 28);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;

    const miniBowl = (bowlColor, soupColor, garnishFn) => {
      ctx.beginPath();
      ctx.arc(0, -2, 19, 0, Math.PI);
      ctx.closePath();
      ctx.fillStyle = bowlColor; ctx.fill(); ctx.stroke();
      drawEllipse(ctx, 0, -2, 19, 7, 0, soupColor, INK, 2);
      if (garnishFn) garnishFn();
    };

    if (propId === "boba-straw") {
      ctx.save();
      ctx.translate(-8, -28);
      ctx.rotate(0.45);
      drawRoundRectPath(ctx, -4, -24, 8, 46, 3);
      ctx.fillStyle = "#FFF8EE"; ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#7A9D65"; ctx.lineWidth = 3;
      [-14, -2, 10].forEach((y) => { ctx.beginPath(); ctx.moveTo(-3, y); ctx.lineTo(3, y - 3); ctx.stroke(); });
      ctx.restore();
    } else if (propId === "prop-taro-bowl") {
      miniBowl("#EEDEC2", "#52423D", () => {
        drawCircle(ctx, -6, -3, 4, "#F2C45E", INK, 1.4);
        drawCircle(ctx, 4, -2, 4, "#C4A3CF", INK, 1.4);
        drawCircle(ctx, -1, -6, 3.5, "#FAF0DC", INK, 1.3);
      });
    } else if (propId === "prop-hot-jelly") {
      miniBowl("#F2DDD4", "#4A332B", () => {
        drawCircle(ctx, -5, -3, 3.2, "#E8BA6B", INK, 1.2);
        ctx.strokeStyle = "#C9A58D"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(-5, -14); ctx.quadraticCurveTo(-8, -22, -4, -28);
        ctx.moveTo(6, -14); ctx.quadraticCurveTo(9, -22, 5, -28); ctx.stroke();
      });
    } else if (propId === "prop-tofu-boba") {
      miniBowl("#DCE8D3", "#FAF5E8", () => {
        [[-7, -2], [-1, -4], [6, -1], [1, 1]].forEach(([x, y]) => drawCircle(ctx, x, y, 2.5, "#4E3427"));
      });
    } else if (propId === "prop-tangyuan") {
      miniBowl("#F6E0E2", "#8E4347", () => {
        drawCircle(ctx, -5, -3, 4.8, "#F7C5CA", INK, 1.4);
        drawCircle(ctx, 5, -3, 4.8, "#FFFBF2", INK, 1.4);
      });
    } else if (propId === "prop-peanut") {
      miniBowl("#EFE2C8", "#ECDAB8", () => {
        [[-6, -3], [0, -5], [6, -2], [2, 1]].forEach(([x, y]) => drawEllipse(ctx, x, y, 3, 2, 0.3, "#FFFDF5", INK, 1.1));
      });
    } else if (propId === "prop-mango") {
      drawRoundRectPath(ctx, -13, -24, 26, 30, 6);
      ctx.fillStyle = "#FAD670"; ctx.fill(); ctx.stroke();
      drawEllipse(ctx, 0, -24, 13, 5, 0, "#FFF3D4", INK, 1.8);
      drawCircle(ctx, -4, -24, 3, "#E87A7A", INK, 1.2);
      drawCircle(ctx, 4, -23, 2.5, "#FAF5EA", INK, 1.1);
    } else if (propId === "prop-mungbean") {
      miniBowl("#E9D6AE", "#B5853E", () => {
        drawCircle(ctx, -4, -3, 2.2, "#F2DFB4");
        drawCircle(ctx, 5, -2, 2.4, "#F2DFB4");
      });
    } else if (propId === "prop-ginger") {
      miniBowl("#DFC5A4", "#C98D42", () => {
        drawRoundRectPath(ctx, -8, -7, 10, 7, 2); ctx.fillStyle = "#F4A24E"; ctx.fill(); ctx.stroke();
        drawCircle(ctx, 6, -3, 3.8, "#FCE292", INK, 1.3);
      });
    } else if (propId === "prop-lotus") {
      miniBowl("#F8F2FA", "#F2EBF5", () => {
        drawCircle(ctx, -4, -3, 3.2, "#FFFDF8", INK, 1.2);
        drawCircle(ctx, 5, -3, 3, "#F2D49C", INK, 1.2);
      });
    } else if (propId === "prop-aiyu") {
      miniBowl("#E8F2E4", "#F4D573", () => {
        drawCircle(ctx, -5, -3, 4.5, "#E9D965", INK, 1.3);
        drawCircle(ctx, 6, -2, 3.6, "#FFF2A2", INK, 1.2);
      });
    } else if (propId === "prop-low-bat") {
      drawRoundRectPath(ctx, -14, -22, 28, 34, 6);
      ctx.fillStyle = "#FAF2DF"; ctx.fill(); ctx.stroke();
      drawRoundRectPath(ctx, -6, -26, 12, 5, 2);
      ctx.fillStyle = "#C8B29C"; ctx.fill(); ctx.stroke();
      drawRoundRectPath(ctx, -9, -1, 18, 8, 2);
      ctx.fillStyle = "#E56F6E"; ctx.fill();
    } else if (propId === "prop-cat-sticker") {
      drawRoundRectPath(ctx, -16, -20, 32, 26, 9);
      ctx.fillStyle = "#FFFDF8"; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-10, -20); ctx.lineTo(-14, -27); ctx.lineTo(-4, -20);
      ctx.moveTo(4, -20); ctx.lineTo(14, -27); ctx.lineTo(10, -20);
      ctx.fillStyle = "#FFFDF8"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK; ctx.font = "bold 9px sans-serif"; ctx.textAlign = "center"; ctx.fillText("收到", 0, -4);
    } else if (propId === "prop-taichi-fan") {
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.arc(0, 6, 24, Math.PI * 1.15, Math.PI * 1.85);
      ctx.closePath();
      ctx.fillStyle = "#F5EBDC"; ctx.fill(); ctx.stroke();
      drawCircle(ctx, -5, -8, 3.5, INK);
      drawCircle(ctx, 5, -8, 3.5, CREAM, INK, 1.4);
    } else if (propId === "prop-dnd-badge") {
      drawCircle(ctx, 0, -8, 17, "#C2B0D8", INK, 2);
      ctx.beginPath();
      ctx.arc(3, -10, 8, 0.5, Math.PI * 1.85);
      ctx.fillStyle = "#FDF4BA"; ctx.fill();
    }
    ctx.restore();
  }

  function drawEyes(ctx, eyeId, darkBody, inkColor, gx, gy, blinking, stretched) {
    ctx.save();
    ctx.strokeStyle = inkColor;
    ctx.fillStyle = inkColor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.6;

    const dotEye = (x, y, hi) => {
      drawCircle(ctx, x + gx, y + gy, 5.1, inkColor);
      if (hi) {
        drawCircle(ctx, x + gx - 1.5, y + gy - 1.8, 1.8, darkBody ? "#523222" : "#FFFFFF");
      }
    };

    if (blinking) {
      [-20, 20].forEach((ex) => {
        ctx.beginPath();
        ctx.moveTo(ex - 6, -4);
        ctx.quadraticCurveTo(ex, -1, ex + 6, -4);
        ctx.stroke();
      });
      ctx.restore();
      return;
    }

    if (stretched) {
      ctx.beginPath();
      ctx.moveTo(-25, -8); ctx.lineTo(-16, -4); ctx.lineTo(-25, 0);
      ctx.moveTo(25, -8); ctx.lineTo(16, -4); ctx.lineTo(25, 0);
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (eyeId === "sleepy") {
      [-20, 20].forEach((ex) => {
        ctx.beginPath();
        ctx.arc(ex, -5, 6, Math.PI * 0.12, Math.PI * 0.88);
        ctx.stroke();
      });
    } else if (eyeId === "eye-sloth") {
      [-20, 20].forEach((ex) => {
        ctx.beginPath();
        ctx.arc(ex, -5, 5.5, 0, Math.PI);
        ctx.fill();
        ctx.beginPath(); ctx.moveTo(ex - 7, -5); ctx.lineTo(ex + 7, -5); ctx.stroke();
      });
    } else if (eyeId === "eye-poet") {
      [-20, 20].forEach((ex) => {
        drawCircle(ctx, ex + gx, -5 + gy, 6.1, inkColor);
        drawCircle(ctx, ex + gx - 1.8, -7 + gy, 2.3, "#FFFFFF");
        drawCircle(ctx, ex + gx + 1.8, -3 + gy, 1.4, "#D7EEFF");
      });
    } else if (eyeId === "eye-delivery") {
      [-20, 20].forEach((ex) => {
        drawCircle(ctx, ex + gx, -5 + gy, 5.5, inkColor);
        drawStar(ctx, ex + gx - 1, -6 + gy, 2.8, "#F8D56E");
      });
    } else if (eyeId === "eye-energy") {
      [-20, 20].forEach((ex) => {
        drawStar(ctx, ex + gx * 0.5, -5 + gy * 0.5, 7.2, inkColor);
        drawCircle(ctx, ex + gx * 0.5 - 1.5, -6.5 + gy * 0.5, 1.6, "#FFF9EE");
      });
    } else if (eyeId === "eye-midnight") {
      [-20, 20].forEach((ex) => {
        ctx.beginPath();
        ctx.arc(ex, -3, 6, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      });
    } else if (eyeId === "eye-dizzy") {
      [-20, 20].forEach((ex) => {
        ctx.beginPath();
        ctx.arc(ex, -5, 5.5, 0, Math.PI * 1.75);
        ctx.stroke();
        drawCircle(ctx, ex, -5, 1.9, inkColor);
      });
    } else if (eyeId === "eye-wink") {
      dotEye(-20, -5, true);
      ctx.beginPath();
      ctx.moveTo(15, -8); ctx.lineTo(23, -5); ctx.lineTo(15, -1);
      ctx.stroke();
    } else if (eyeId === "eye-cool-half") {
      [-20, 20].forEach((ex) => {
        ctx.beginPath(); ctx.moveTo(ex - 7, -6); ctx.lineTo(ex + 7, -6); ctx.stroke();
        drawCircle(ctx, ex + gx * 0.4, -3.5 + gy * 0.4, 2.4, inkColor);
      });
    } else {
      dotEye(-20, -5, true);
      dotEye(20, -5, true);
    }
    ctx.restore();
  }

  function drawMouth(ctx, mouthId, darkBody, inkColor, stretched) {
    ctx.save();
    ctx.strokeStyle = inkColor;
    ctx.fillStyle = inkColor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.5;

    if (stretched) {
      drawCircle(ctx, 0, 8, 4.2, null, inkColor, 2.4);
      ctx.restore();
      return;
    }

    if (mouthId === "cat") {
      ctx.beginPath();
      ctx.moveTo(-7, 6);
      ctx.quadraticCurveTo(-3.5, 11, 0, 6);
      ctx.quadraticCurveTo(3.5, 11, 7, 6);
      ctx.stroke();
    } else if (mouthId === "mouth-kiss-heart") {
      ctx.beginPath();
      ctx.moveTo(-3, 5);
      ctx.quadraticCurveTo(2, 6.5, -1, 8.5);
      ctx.quadraticCurveTo(2, 10.5, -3, 12);
      ctx.stroke();
    } else if (mouthId === "mouth-yawn") {
      drawCircle(ctx, 0, 8.5, 3.8, "#DF898C", inkColor, 2.1);
    } else if (mouthId === "mouth-smirk") {
      ctx.beginPath();
      ctx.moveTo(-5, 8);
      ctx.quadraticCurveTo(2, 9, 7, 4);
      ctx.stroke();
    } else if (mouthId === "mouth-greedy") {
      ctx.beginPath();
      ctx.moveTo(-7, 6);
      ctx.quadraticCurveTo(0, 10, 7, 6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(3, 8.5, 3.5, 0, Math.PI);
      ctx.fillStyle = "#EC8E92"; ctx.fill(); ctx.stroke();
    } else if (mouthId === "mouth-straight") {
      ctx.beginPath();
      ctx.moveTo(-6, 7.5); ctx.lineTo(6, 7.5);
      ctx.stroke();
    } else if (mouthId === "mouth-wave") {
      ctx.beginPath();
      ctx.moveTo(-8, 7.5);
      ctx.quadraticCurveTo(-4, 4, 0, 7.5);
      ctx.quadraticCurveTo(4, 11, 8, 7.5);
      ctx.stroke();
    } else if (mouthId === "mouth-drool") {
      drawCircle(ctx, 0, 8, 3, inkColor);
      ctx.beginPath();
      ctx.moveTo(2, 11); ctx.quadraticCurveTo(6, 17, 2, 19); ctx.quadraticCurveTo(-1, 17, 2, 11);
      ctx.fillStyle = "#B8DDF2"; ctx.fill(); ctx.strokeStyle = "#6F94AA"; ctx.lineWidth = 1.3; ctx.stroke();
    } else if (mouthId === "mouth-ssr-laugh") {
      ctx.beginPath();
      ctx.moveTo(-7, 5);
      ctx.lineTo(7, 5);
      ctx.quadraticCurveTo(7, 14, 0, 14);
      ctx.quadraticCurveTo(-7, 14, -7, 5);
      ctx.closePath();
      ctx.fillStyle = "#E88B90"; ctx.fill(); ctx.stroke();
      drawStar(ctx, -35, 3, 4.5, "#FCE07C", INK);
      drawStar(ctx, 35, 3, 4.5, "#FCE07C", INK);
    } else {
      // default soft smile
      ctx.beginPath();
      ctx.arc(0, 4.5, 6.2, Math.PI * 0.16, Math.PI * 0.84);
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderSwatchThumb(canvasEl, category, item) {
    if (!canvasEl) return;
    const ctx = canvasEl.getContext("2d");
    const W = 76;
    const H = 76;
    canvasEl.width = W;
    canvasEl.height = H;
    ctx.clearRect(0, 0, W, H);

    if (item.id === "none") {
      ctx.strokeStyle = "#A58F7E";
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(38, 38, 16, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(27, 49); ctx.lineTo(49, 27); ctx.stroke();
      return;
    }

    if (category === "colors") {
      const p = item.palette;
      const gr = ctx.createRadialGradient(30, 28, 4, 40, 42, 30);
      gr.addColorStop(0, p.top);
      gr.addColorStop(0.55, p.mid);
      gr.addColorStop(1, p.deep);
      drawCircle(ctx, 38, 38, 22, gr, p.rim, 2.5);
      drawCircle(ctx, 31, 29, 4.5, "rgba(255,252,244,0.55)");
      return;
    }

    if (category === "hats") {
      ctx.save();
      ctx.translate(38, 58);
      ctx.scale(0.86, 0.86);
      ctx.translate(0, 61);
      drawHat(ctx, item.id, 64);
      ctx.restore();
      return;
    }

    if (category === "glasses") {
      ctx.save();
      ctx.translate(38, 41);
      ctx.scale(0.84, 0.84);
      drawGlass(ctx, item.id, 64);
      ctx.restore();
      return;
    }

    if (category === "props") {
      ctx.save();
      ctx.translate(38, 44);
      ctx.scale(1.06, 1.06);
      ctx.translate(-48, -28);
      drawProp(ctx, item.id, 64);
      ctx.restore();
      return;
    }

    if (category === "eyes") {
      ctx.save();
      ctx.translate(38, 42);
      ctx.scale(0.88, 0.88);
      drawEyes(ctx, item.id, false, INK, 0, 0, false, false);
      ctx.restore();
      return;
    }

    if (category === "mouths") {
      ctx.save();
      ctx.translate(38, 32);
      ctx.scale(1.25, 1.25);
      drawMouth(ctx, item.id, false, INK, false);
      ctx.restore();
    }
  }

  window.BobaPetArt = {
    drawHat,
    drawGlass,
    drawProp,
    drawEyes,
    drawMouth,
    renderSwatchThumb
  };
})();
