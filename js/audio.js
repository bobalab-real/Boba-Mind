/* Boba Mind - 全站音效系統（Web Audio 合成＋手機解鎖＋PCM WAV 備援，支援靜音記憶） */
window.BreadQuizAudio = window.BobaAudio = (function () {
  const STORAGE_KEY = "what_bread_today_muted";
  // 20ms quiet 16-bit PCM WAV for iOS/WKWebView Playback audio channel unlock
  let cachedUnlockWavUrl = null;

  let ctx = null;
  let muted = false;
  let unlocked = false;
  let unlockPending = false;
  let silentAudioEl = null;

  try {
    muted = localStorage.getItem(STORAGE_KEY) === "1";
  } catch (e) {
    muted = false;
  }

  function buildPcmWavDataUrl(freq, durationSec, volume) {
    const sampleRate = 22050;
    const count = Math.max(256, Math.floor(sampleRate * durationSec));
    const buffer = new ArrayBuffer(44 + count * 2);
    const view = new DataView(buffer);
    const writeStr = (off, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + count * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, count * 2, true);

    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const env = freq > 0 ? Math.min(1, i / 180) * Math.max(0, 1 - i / count) : 0;
      const sample = freq > 0 ? Math.sin(2 * Math.PI * freq * t) * env * volume : 0;
      view.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, Math.round(sample * 32767))), true);
    }

    const bytes = new Uint8Array(buffer);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return "data:audio/wav;base64," + btoa(bin);
  }

  function enablePlaybackSession() {
    try {
      if (navigator.audioSession && navigator.audioSession.type !== "playback") {
        navigator.audioSession.type = "playback";
      }
    } catch (e) {
      // ignore on unsupported browsers
    }
  }

  function playSilentMediaUnlock() {
    if (unlocked || unlockPending || muted) return;
    unlockPending = true;
    try {
      if (!cachedUnlockWavUrl) {
        cachedUnlockWavUrl = buildPcmWavDataUrl(0, 0.02, 0);
      }
      if (!silentAudioEl) {
        silentAudioEl = new Audio(cachedUnlockWavUrl);
        silentAudioEl.setAttribute("playsinline", "");
        silentAudioEl.volume = 0.01;
      }
      const p = silentAudioEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          unlocked = true;
          unlockPending = false;
        }).catch(() => {
          unlockPending = false;
        });
      } else {
        unlockPending = false;
      }
    } catch (e) {
      unlockPending = false;
    }
  }

  function playWavFallback(freq, durationSec, volume) {
    if (muted) return;
    try {
      const wav = new Audio(buildPcmWavDataUrl(freq, durationSec, Math.min(0.6, volume)));
      wav.setAttribute("playsinline", "");
      wav.play().catch(() => {});
    } catch (e) {
      // ignore
    }
  }

  function createOrGetContext() {
    if (muted) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    enablePlaybackSession();
    if (!ctx) {
      ctx = new AudioCtx();
    }
    return ctx;
  }

  function unlockOnGesture() {
    if (muted) return;
    enablePlaybackSession();
    playSilentMediaUnlock();
    const audioCtx = createOrGetContext();
    if (!audioCtx) return;

    if (audioCtx.state !== "running") {
      audioCtx.resume().catch(() => {});
    }
    try {
      const buf = audioCtx.createBuffer(1, 1, 22050);
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      src.connect(audioCtx.destination);
      src.start(0);
    } catch (e) {
      // ignore
    }
  }

  ["touchstart", "pointerdown", "click", "keydown"].forEach((evt) => {
    window.addEventListener(evt, unlockOnGesture, { capture: true, passive: true });
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && ctx && !muted && ctx.state !== "running") {
      enablePlaybackSession();
      ctx.resume().catch(() => {});
    }
  });

  function scheduleNote(audioCtx, freq, duration, opts) {
    const startTime = audioCtx.currentTime + opts.delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = opts.type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (opts.endFreq) {
      osc.frequency.exponentialRampToValueAtTime(opts.endFreq, startTime + duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(opts.volume, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.025);
  }

  function playTone(freq, duration, options) {
    if (muted) return;
    const opts = Object.assign(
      {
        type: "triangle",
        volume: 0.4,
        delay: 0,
        endFreq: null
      },
      options || {}
    );

    const audioCtx = createOrGetContext();
    if (!audioCtx) {
      playWavFallback(freq, duration, opts.volume);
      return;
    }

    if (audioCtx.state === "running") {
      scheduleNote(audioCtx, freq, duration, opts);
      return;
    }

    audioCtx
      .resume()
      .then(() => {
        if (!muted && audioCtx.state === "running") {
          scheduleNote(audioCtx, freq, duration, opts);
        } else if (!muted && opts.delay === 0) {
          playWavFallback(freq, duration, opts.volume);
        }
      })
      .catch(() => {
        if (!muted && opts.delay === 0) playWavFallback(freq, duration, opts.volume);
      });
  }

  function getActiveTheme() {
    try {
      const attr = document.body && document.body.getAttribute("data-page-theme");
      if (attr) return attr;
      const p = window.location.pathname || "/";
      if (p.includes("bread-test")) return "bread";
      if (p.includes("sweet-soup")) return "sweet-soup";
      if (p.includes("weather-soul")) return "weather";
      if (p.includes("adult-level")) return "adult-level";
      if (p.includes("2026-review")) return "review-2026";
      if (p.includes("read-defense")) return "read-defense";
      if (p.includes("flag-dodge")) return "flag-dodge";
    } catch (e) {}
    return "journal";
  }

  function playQuizEvent(themeKey, kind, arg) {
    if (muted) return;
    const t = themeKey || getActiveTheme();

    if (t === "bread") {
      if (kind === "start") return playBreadStart();
      if (kind === "select") return playBreadSelect(arg);
      if (kind === "back") return playBreadBack();
      if (kind === "tick") return playBreadTick();
      if (kind === "ding") return playBreadDing();
      if (kind === "reveal") return playBreadReveal();
    }

    if (t === "sweet-soup") {
      // Teahouse warm simmer bubbles + porcelain spoon chimes (Pentatonic Major)
      if (kind === "start") {
        unlockOnGesture();
        playTone(440, 0.14, { type: "sine", volume: 0.3, endFreq: 587.33, delay: 0 });
        playTone(659.25, 0.16, { type: "sine", volume: 0.34, delay: 0.08 });
        playTone(880, 0.24, { type: "sine", volume: 0.3, delay: 0.16 });
        playTone(1318.5, 0.22, { type: "sine", volume: 0.16, delay: 0.2 });
        return;
      }
      if (kind === "select") {
        unlockOnGesture();
        const scale = [523.25, 587.33, 659.25, 783.99];
        const f = scale[(arg || 0) % scale.length];
        playTone(f * 0.65, 0.08, { type: "sine", volume: 0.24, endFreq: f * 1.15, delay: 0 });
        playTone(f * 1.5, 0.14, { type: "sine", volume: 0.18, delay: 0.03 });
        return;
      }
      if (kind === "back") {
        unlockOnGesture();
        playTone(659.25, 0.11, { type: "sine", volume: 0.26, endFreq: 493.88 });
        return;
      }
      if (kind === "tick") {
        playTone(380, 0.08, { type: "sine", volume: 0.22, endFreq: 760 });
        return;
      }
      if (kind === "ding") {
        playTone(1567.98, 0.44, { type: "sine", volume: 0.3, delay: 0 });
        playTone(2349.32, 0.36, { type: "sine", volume: 0.14, delay: 0.02 });
        return;
      }
      if (kind === "reveal") {
        [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((f, idx) => {
          playTone(f, 0.28, { type: "sine", volume: 0.26, delay: 0.04 + idx * 0.075 });
        });
        return;
      }
    }

    if (t === "weather") {
      // Misty wind breeze rustle + liquid raindrop plucks + glass wind chime
      if (kind === "start") {
        unlockOnGesture();
        playSoftBrushNoise(0.14, 2400, 0.075);
        playTone(698.46, 0.14, { type: "sine", volume: 0.28, delay: 0.02 });
        playTone(880, 0.16, { type: "sine", volume: 0.28, delay: 0.1 });
        playTone(1174.66, 0.26, { type: "sine", volume: 0.24, delay: 0.18 });
        return;
      }
      if (kind === "select") {
        unlockOnGesture();
        playSoftBrushNoise(0.045, 2900, 0.045);
        const drops = [587.33, 698.46, 783.99, 987.77];
        const f = drops[(arg || 0) % drops.length];
        playTone(f * 1.25, 0.06, { type: "sine", volume: 0.22, endFreq: f * 0.78, delay: 0 });
        playTone(f, 0.13, { type: "sine", volume: 0.26, endFreq: f * 1.18, delay: 0.035 });
        return;
      }
      if (kind === "back") {
        unlockOnGesture();
        playSoftBrushNoise(0.055, 2000, 0.04);
        playTone(783.99, 0.12, { type: "sine", volume: 0.22, endFreq: 523.25 });
        return;
      }
      if (kind === "tick") {
        playSoftBrushNoise(0.06, 2600, 0.04);
        playTone(1046.5, 0.09, { type: "sine", volume: 0.16, endFreq: 1396.91 });
        return;
      }
      if (kind === "ding") {
        playTone(1396.91, 0.45, { type: "sine", volume: 0.28, delay: 0 });
        playTone(1760, 0.42, { type: "sine", volume: 0.2, delay: 0.06 });
        return;
      }
      if (kind === "reveal") {
        playSoftBrushNoise(0.16, 3100, 0.05);
        [698.46, 880, 1046.5, 1318.51, 1567.98].forEach((f, idx) => {
          playTone(f, 0.32, { type: "sine", volume: 0.24, delay: 0.05 + idx * 0.08 });
        });
        return;
      }
    }

    if (t === "adult-level") {
      // Vintage office typewriter key taps + mahogany stamp + brass reception bell
      if (kind === "start") {
        unlockOnGesture();
        playSoftBrushNoise(0.03, 3000, 0.11);
        playTone(196, 0.08, { type: "triangle", volume: 0.32, delay: 0 });
        playTone(987.77, 0.22, { type: "sine", volume: 0.3, delay: 0.08 });
        playTone(1975.53, 0.18, { type: "sine", volume: 0.15, delay: 0.08 });
        return;
      }
      if (kind === "select") {
        unlockOnGesture();
        playSoftBrushNoise(0.025, 3100, 0.12);
        const notes = [392.0, 440.0, 493.88, 587.33];
        const f = notes[(arg || 0) % notes.length];
        playTone(175, 0.05, { type: "triangle", volume: 0.28, endFreq: 80, delay: 0 });
        playTone(f, 0.09, { type: "triangle", volume: 0.28, delay: 0.01 });
        return;
      }
      if (kind === "back") {
        unlockOnGesture();
        playSoftBrushNoise(0.025, 2500, 0.09);
        playTone(329.63, 0.09, { type: "triangle", volume: 0.28, endFreq: 246.94 });
        return;
      }
      if (kind === "tick") {
        playSoftBrushNoise(0.022, 3200, 0.09);
        playStampThud();
        return;
      }
      if (kind === "ding") {
        playStampThud();
        playTone(1174.66, 0.36, { type: "sine", volume: 0.34, delay: 0.04 });
        playTone(2349.32, 0.28, { type: "sine", volume: 0.15, delay: 0.04 });
        return;
      }
      if (kind === "reveal") {
        playStampThud();
        [392.0, 493.88, 587.33, 783.99].forEach((f, idx) => {
          playTone(f, 0.22, { type: "triangle", volume: 0.32, delay: 0.08 + idx * 0.075 });
        });
        return;
      }
    }

    if (t === "review-2026") {
      // Torn calendar notebook paper + wistful Rhodes chime + New Year sparkles
      if (kind === "start") {
        unlockOnGesture();
        playPaperTear();
        playTone(440, 0.14, { type: "triangle", volume: 0.32, delay: 0.04 });
        playTone(554.37, 0.14, { type: "triangle", volume: 0.32, delay: 0.12 });
        playTone(659.25, 0.24, { type: "sine", volume: 0.34, delay: 0.2 });
        return;
      }
      if (kind === "select") {
        unlockOnGesture();
        playSoftBrushNoise(0.045, 2200, 0.08);
        const notes = [587.33, 659.25, 739.99, 880.0];
        const f = notes[(arg || 0) % notes.length];
        playTone(f, 0.15, { type: "sine", volume: 0.3, delay: 0 });
        playTone(f * 1.5, 0.14, { type: "sine", volume: 0.12, delay: 0.02 });
        return;
      }
      if (kind === "back") {
        unlockOnGesture();
        playSoftBrushNoise(0.05, 1800, 0.06);
        playTone(587.33, 0.12, { type: "sine", volume: 0.28, endFreq: 440 });
        return;
      }
      if (kind === "tick") {
        playTone(987.77, 0.08, { type: "sine", volume: 0.22 });
        return;
      }
      if (kind === "ding") {
        playStampThud();
        return;
      }
      if (kind === "reveal") {
        [587.33, 739.99, 880.0, 1108.73, 1479.98].forEach((f, idx) => {
          playTone(f, 0.26, { type: "sine", volume: 0.28, delay: 0.05 + idx * 0.07 });
        });
        return;
      }
    }

    // Fallback default
    if (kind === "start") {
      unlockOnGesture();
      playTone(523.25, 0.14, { type: "triangle", volume: 0.42, delay: 0 });
      playTone(659.25, 0.14, { type: "triangle", volume: 0.42, delay: 0.08 });
      playTone(783.99, 0.22, { type: "triangle", volume: 0.45, delay: 0.16 });
    } else if (kind === "select") {
      unlockOnGesture();
      const pitches = [493.88, 523.25, 587.33, 659.25];
      const base = pitches[(arg || 0) % pitches.length] || 523.25;
      playTone(base, 0.12, { type: "triangle", volume: 0.4, endFreq: base * 1.18 });
    } else if (kind === "back") {
      unlockOnGesture();
      playTone(440, 0.1, { type: "triangle", volume: 0.36, delay: 0 });
      playTone(349.23, 0.13, { type: "triangle", volume: 0.36, delay: 0.06 });
    } else if (kind === "tick") {
      playTone(880, 0.07, { type: "triangle", volume: 0.22 });
    } else if (kind === "ding") {
      playTone(1046.5, 0.48, { type: "sine", volume: 0.42, delay: 0 });
      playTone(2093.0, 0.38, { type: "sine", volume: 0.22, delay: 0 });
    } else if (kind === "reveal") {
      playTone(523.25, 0.15, { type: "triangle", volume: 0.4, delay: 0.08 });
      playTone(659.25, 0.15, { type: "triangle", volume: 0.4, delay: 0.17 });
      playTone(783.99, 0.15, { type: "triangle", volume: 0.42, delay: 0.26 });
      playTone(1046.5, 0.32, { type: "triangle", volume: 0.45, delay: 0.35 });
    }
  }

  function playStart() {
    const t = getActiveTheme();
    if (t === "read-defense") {
      unlockOnGesture();
      playTone(880, 0.08, { type: "sine", volume: 0.34, delay: 0 });
      playTone(1108.73, 0.08, { type: "sine", volume: 0.34, delay: 0.07 });
      playTone(1318.51, 0.18, { type: "sine", volume: 0.36, delay: 0.14 });
      return;
    }
    if (t === "flag-dodge") {
      unlockOnGesture();
      playTone(392, 0.1, { type: "triangle", volume: 0.34, endFreq: 523.25, delay: 0 });
      playTone(587.33, 0.12, { type: "sine", volume: 0.34, delay: 0.08 });
      playTone(783.99, 0.14, { type: "sine", volume: 0.36, delay: 0.16 });
      playTone(1174.66, 0.24, { type: "sine", volume: 0.3, delay: 0.24 });
      return;
    }
    return playQuizEvent(t, "start");
  }

  function playSelect(optionIdx) {
    const t = getActiveTheme();
    if (t === "read-defense") {
      unlockOnGesture();
      playSoftBrushNoise(0.035, 2200, 0.07);
      playTone(620, 0.09, { type: "sine", volume: 0.34, endFreq: 860 });
      return;
    }
    if (t === "flag-dodge") {
      unlockOnGesture();
      playTone(310, 0.11, { type: "sine", volume: 0.34, endFreq: 640 });
      playTone(930, 0.09, { type: "sine", volume: 0.2, delay: 0.05 });
      return;
    }
    return playQuizEvent(t, "select", optionIdx);
  }

  function playBack() {
    return playQuizEvent(getActiveTheme(), "back");
  }

  function playTick() {
    return playQuizEvent(getActiveTheme(), "tick");
  }

  function playOvenDing() {
    return playQuizEvent(getActiveTheme(), "ding");
  }

  function playResultFanfare() {
    return playQuizEvent(getActiveTheme(), "reveal");
  }

  function playCopy() {
    unlockOnGesture();
    playTone(783.99, 0.11, { type: "triangle", volume: 0.38, delay: 0 });
    playTone(987.77, 0.18, { type: "triangle", volume: 0.4, delay: 0.07 });
  }

  function playSoftBrushNoise(durationSec, centerHz, volume) {
    const audioCtx = createOrGetContext();
    if (!audioCtx || audioCtx.state !== "running") return;
    try {
      const len = Math.max(256, Math.floor(audioCtx.sampleRate * durationSec));
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = centerHz;
      filter.Q.value = 1.6;
      const gain = audioCtx.createGain();
      const now = audioCtx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      src.start(now);
      src.stop(now + durationSec + 0.015);
    } catch (e) {}
  }

  function playBreadStart() {
    if (muted) return;
    unlockOnGesture();
    playSoftBrushNoise(0.08, 1200, 0.07);
    playTone(587.33, 0.13, { type: "sine", volume: 0.34, delay: 0 });
    playTone(739.99, 0.13, { type: "sine", volume: 0.34, delay: 0.08 });
    playTone(880.0, 0.18, { type: "triangle", volume: 0.36, delay: 0.16 });
    playTone(1174.66, 0.28, { type: "sine", volume: 0.26, delay: 0.23 });
  }

  function playBreadSelect(optionIdx) {
    if (muted) return;
    unlockOnGesture();
    playSoftBrushNoise(0.065, 1650, 0.065);
    const notes = [523.25, 587.33, 659.25, 783.99];
    const base = notes[(optionIdx || 0) % notes.length] || 523.25;
    playTone(base * 0.5, 0.07, { type: "sine", volume: 0.26, delay: 0, endFreq: base * 0.38 });
    playTone(base, 0.13, { type: "sine", volume: 0.34, delay: 0.015, endFreq: base * 1.04 });
    playTone(base * 1.5, 0.1, { type: "sine", volume: 0.14, delay: 0.025 });
  }

  function playBreadBack() {
    if (muted) return;
    unlockOnGesture();
    playSoftBrushNoise(0.055, 1400, 0.055);
    playTone(523.25, 0.09, { type: "sine", volume: 0.3, delay: 0 });
    playTone(392.0, 0.12, { type: "sine", volume: 0.28, delay: 0.05 });
  }

  function playBreadTick() {
    if (muted) return;
    playSoftBrushNoise(0.045, 980, 0.05);
    playTone(698.46, 0.07, { type: "sine", volume: 0.2, delay: 0 });
    playTone(1046.5, 0.06, { type: "sine", volume: 0.12, delay: 0.04 });
  }

  function playBreadDing() {
    if (muted) return;
    playTone(1318.51, 0.58, { type: "sine", volume: 0.36, delay: 0 });
    playTone(2637.02, 0.44, { type: "sine", volume: 0.18, delay: 0 });
    playTone(329.63, 0.24, { type: "triangle", volume: 0.2, delay: 0 });
  }

  function playBreadReveal() {
    if (muted) return;
    playTone(523.25, 0.15, { type: "sine", volume: 0.34, delay: 0.06 });
    playTone(659.25, 0.15, { type: "sine", volume: 0.34, delay: 0.14 });
    playTone(783.99, 0.16, { type: "sine", volume: 0.36, delay: 0.22 });
    playTone(987.77, 0.18, { type: "sine", volume: 0.34, delay: 0.3 });
    playTone(1046.5, 0.36, { type: "triangle", volume: 0.38, delay: 0.38 });
  }

  function playIncoming() {
    if (muted) return;
    // Crisp chat-alert twin bubble pop + subtle ping
    playTone(880, 0.08, { type: "sine", volume: 0.28, endFreq: 1318.5, delay: 0 });
    playTone(1318.5, 0.1, { type: "sine", volume: 0.22, delay: 0.055 });
  }

  function playKnockback() {
    if (muted) return;
    unlockOnGesture();
    playSoftBrushNoise(0.06, 1500, 0.11);
    playTone(460, 0.09, { type: "triangle", volume: 0.34, endFreq: 880.0 });
  }

  function playBestReply(comboCount) {
    if (muted) return;
    unlockOnGesture();
    const boost = Math.min(comboCount || 0, 8) * 35;
    playSoftBrushNoise(0.04, 2400, 0.05);
    playTone(587.33 + boost, 0.1, { type: "sine", volume: 0.34, delay: 0 });
    playTone(880 + boost, 0.16, { type: "triangle", volume: 0.38, delay: 0.055 });
    playTone(1318.5 + boost, 0.14, { type: "sine", volume: 0.18, delay: 0.09 });
  }

  function playHitDamage() {
    if (muted) return;
    unlockOnGesture();
    playTone(215.0, 0.13, { type: "sawtooth", volume: 0.2, endFreq: 118.0 });
    playTone(170.0, 0.18, { type: "triangle", volume: 0.36, endFreq: 96.0, delay: 0.03 });
  }

  function playTimeoutAlert() {
    if (muted) return;
    playTone(311.13, 0.11, { type: "square", volume: 0.16, delay: 0 });
    playTone(207.65, 0.18, { type: "square", volume: 0.18, delay: 0.11 });
  }

  function playGameOver() {
    if (muted) return;
    if (getActiveTheme() === "flag-dodge") {
      // Midnight NYE celebratory winding brass-and-sparkle finale
      [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((f, idx) => {
        playTone(f, 0.24, { type: "sine", volume: 0.28, delay: idx * 0.075 });
      });
      return;
    }
    // Read Defense: phone battery winding down into silence
    playTone(523.25, 0.12, { type: "sine", volume: 0.32, delay: 0 });
    playTone(440.0, 0.13, { type: "triangle", volume: 0.32, delay: 0.11 });
    playTone(349.23, 0.15, { type: "triangle", volume: 0.32, delay: 0.22 });
    playTone(220.0, 0.32, { type: "sine", volume: 0.34, endFreq: 130.81, delay: 0.34 });
  }

  function playPaperTear() {
    if (muted) return;
    unlockOnGesture();
    const audioCtx = createOrGetContext();
    if (!audioCtx || audioCtx.state !== "running") {
      playWavFallback(1900, 0.055, 0.09);
      return;
    }
    try {
      const dur = 0.115;
      const len = Math.max(256, Math.floor(audioCtx.sampleRate * dur));
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const src = audioCtx.createBufferSource();
      src.buffer = buf;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1850, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(3400, audioCtx.currentTime + dur);
      filter.Q.value = 2.1;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.16, audioCtx.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      src.start(audioCtx.currentTime);
      src.stop(audioCtx.currentTime + dur + 0.02);
    } catch (e) {
      playWavFallback(1900, 0.055, 0.09);
    }
  }

  function playStampThud() {
    if (muted) return;
    playTone(165, 0.12, { type: "triangle", volume: 0.44, endFreq: 56 });
    playTone(320, 0.055, { type: "sine", volume: 0.24, endFreq: 110 });
  }

  function playSsrSparkle() {
    if (muted) return;
    playTone(880, 0.14, { type: "sine", volume: 0.28, delay: 0 });
    playTone(1174.66, 0.14, { type: "sine", volume: 0.28, delay: 0.06 });
    playTone(1567.98, 0.18, { type: "sine", volume: 0.3, delay: 0.12 });
    playTone(2093.0, 0.32, { type: "sine", volume: 0.32, delay: 0.19 });
  }

  function playNearMiss() {
    if (muted) return;
    playTone(620, 0.09, { type: "triangle", volume: 0.22, endFreq: 1380 });
    const audioCtx = createOrGetContext();
    if (!audioCtx || audioCtx.state !== "running") return;
    try {
      const dur = 0.085;
      const len = Math.max(256, Math.floor(audioCtx.sampleRate * dur));
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(3800, audioCtx.currentTime + dur);
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.11, audioCtx.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      src.start(audioCtx.currentTime);
      src.stop(audioCtx.currentTime + dur + 0.015);
    } catch (e) {}
  }

  function playHealChime() {
    if (muted) return;
    playTone(523.25, 0.12, { type: "sine", volume: 0.32, delay: 0 });
    playTone(659.25, 0.13, { type: "sine", volume: 0.32, delay: 0.06 });
    playTone(783.99, 0.2, { type: "triangle", volume: 0.34, delay: 0.12 });
  }

  function playShieldBell() {
    if (muted) return;
    playTone(1318.51, 0.28, { type: "sine", volume: 0.28, delay: 0 });
    playTone(1975.53, 0.24, { type: "sine", volume: 0.2, delay: 0.02 });
    playTone(2637.02, 0.22, { type: "sine", volume: 0.14, delay: 0.05 });
  }

  function playFlagCrash() {
    if (muted) return;
    unlockOnGesture();
    playTone(145, 0.18, { type: "sawtooth", volume: 0.26, endFreq: 48 });
    playTone(110, 0.22, { type: "triangle", volume: 0.42, endFreq: 42 });
  }

  function playFireworkPop() {
    if (muted) return;
    playTone(420, 0.14, { type: "sine", volume: 0.22, endFreq: 1350 });
    playTone(1046.5, 0.18, { type: "sine", volume: 0.28, delay: 0.13 });
    playTone(1567.98, 0.26, { type: "triangle", volume: 0.3, delay: 0.18 });
    const audioCtx = createOrGetContext();
    if (!audioCtx || audioCtx.state !== "running") return;
    try {
      const dur = 0.22;
      const start = audioCtx.currentTime + 0.12;
      const len = Math.max(512, Math.floor(audioCtx.sampleRate * dur));
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const filter = audioCtx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 1800;
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      src.start(start);
      src.stop(start + dur + 0.02);
    } catch (e) {}
  }

  function playBossWarning() {
    if (muted) return;
    unlockOnGesture();
    playTone(587.33, 0.14, { type: "sawtooth", volume: 0.2, delay: 0, endFreq: 440 });
    playTone(587.33, 0.14, { type: "sawtooth", volume: 0.2, delay: 0.19, endFreq: 440 });
    playTone(220, 0.28, { type: "triangle", volume: 0.28, delay: 0.36, endFreq: 165 });
  }

  function playDeathJingle() {
    if (muted) return;
    unlockOnGesture();
    playTone(392.0, 0.16, { type: "triangle", volume: 0.32, delay: 0 });
    playTone(369.99, 0.16, { type: "triangle", volume: 0.3, delay: 0.16 });
    playTone(349.23, 0.18, { type: "triangle", volume: 0.28, delay: 0.32 });
    playTone(293.66, 0.36, { type: "sawtooth", volume: 0.22, delay: 0.48, endFreq: 196 });
  }

  function playBubblePop(pitchShift) {
    if (muted) return;
    unlockOnGesture();
    const base = 390 + (Number(pitchShift) || 0) * 38;
    playTone(base, 0.085, { type: "sine", volume: 0.22, endFreq: base * 1.48 });
    playTone(base * 1.25, 0.09, { type: "triangle", volume: 0.16, delay: 0.035, endFreq: base * 1.65 });
  }

  function playPageFlip() {
    if (muted) return;
    unlockOnGesture();
    playTone(466.16, 0.075, { type: "sine", volume: 0.18, endFreq: 587.33 });
    const audioCtx = createOrGetContext();
    if (!audioCtx || audioCtx.state !== "running") return;
    try {
      const dur = 0.09;
      const len = Math.max(256, Math.floor(audioCtx.sampleRate * dur));
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1750;
      filter.Q.value = 1.4;
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      src.start(audioCtx.currentTime);
      src.stop(audioCtx.currentTime + dur + 0.01);
    } catch (e) {}
  }

  function playThemeTransition(quizKey, subType) {
    if (muted) return;
    unlockOnGesture();
    if (quizKey === "bread") {
      playTone(340, 0.06, { type: "triangle", volume: 0.2, endFreq: 210 });
      playTone(540, 0.075, { type: "sine", volume: 0.16, delay: 0.055, endFreq: 690 });
    } else if (quizKey === "sweet-soup") {
      playTone(480, 0.09, { type: "sine", volume: 0.18, endFreq: 760 });
      playTone(620, 0.1, { type: "sine", volume: 0.14, delay: 0.065, endFreq: 880 });
    } else if (quizKey === "weather") {
      if (subType === "rain") {
        playTone(680, 0.065, { type: "sine", volume: 0.14, endFreq: 520 });
        playTone(590, 0.07, { type: "sine", volume: 0.13, delay: 0.055, endFreq: 440 });
      } else if (subType === "sun") {
        playTone(587.33, 0.09, { type: "triangle", volume: 0.17 });
        playTone(880, 0.12, { type: "sine", volume: 0.15, delay: 0.05 });
      } else {
        playTone(440, 0.1, { type: "sine", volume: 0.14, endFreq: 620 });
      }
    } else if (quizKey === "adult-level") {
      playTone(230, 0.07, { type: "triangle", volume: 0.24, endFreq: 110 });
      playTone(523.25, 0.08, { type: "sine", volume: 0.16, delay: 0.05 });
    } else {
      playPageFlip();
    }
  }

  function hashItemPitch(str) {
    let h = 0;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 12;
    return h;
  }

  function playPetSquish() {
    if (muted) return;
    unlockOnGesture();
    playTone(355, 0.09, { type: "sine", volume: 0.34, endFreq: 210 });
    playTone(560, 0.06, { type: "triangle", volume: 0.16, delay: 0.02, endFreq: 390 });
  }

  function playPetStretchTick(ratio) {
    if (muted) return;
    unlockOnGesture();
    const r = Math.max(0, Math.min(1, Number(ratio) || 0));
    const f = 310 + r * 340;
    playTone(f, 0.05, { type: "sine", volume: 0.2, endFreq: f * 1.16 });
  }

  function playPetBoing(intensity) {
    if (muted) return;
    unlockOnGesture();
    const pwr = Math.max(0, Math.min(1, Number(intensity) || 0.4));
    const startF = 240 + pwr * 60;
    const peakF = 520 + pwr * 210;
    playTone(startF, 0.11, { type: "sine", volume: 0.34, endFreq: peakF });
    playTone(peakF * 0.92, 0.13, { type: "triangle", volume: 0.24, delay: 0.065, endFreq: 360 + pwr * 80 });
    playTone(680 + pwr * 180, 0.09, { type: "sine", volume: 0.14, delay: 0.12 });
  }

  function playPetTapCombo(combo) {
    if (muted) return;
    unlockOnGesture();
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5];
    const base = notes[Math.min(notes.length - 1, Math.max(0, (Number(combo) || 1) - 1))];
    playTone(base * 0.72, 0.075, { type: "sine", volume: 0.28, endFreq: base });
    playTone(base, 0.11, { type: "triangle", volume: 0.24, delay: 0.025, endFreq: base * 1.12 });
  }

  function playPetWake() {
    if (muted) return;
    unlockOnGesture();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      playTone(f, 0.14, { type: "sine", volume: 0.26, delay: idx * 0.05 });
    });
  }

  function playPetLocked() {
    if (muted) return;
    unlockOnGesture();
    playTone(310, 0.07, { type: "triangle", volume: 0.26, endFreq: 250 });
    playTone(255, 0.09, { type: "triangle", volume: 0.24, delay: 0.075, endFreq: 195 });
  }

  function playPetRandom() {
    if (muted) return;
    unlockOnGesture();
    [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51].forEach((f, idx) => {
      playTone(f, 0.13, { type: "sine", volume: 0.24, delay: idx * 0.042 });
    });
  }

  function playPetDress(category, itemId) {
    if (muted) return;
    unlockOnGesture();
    if (itemId === "none") {
      playTone(620, 0.09, { type: "sine", volume: 0.24, endFreq: 392 });
      return;
    }
    const h = hashItemPitch(itemId);
    const step = Math.pow(2, (h % 7) / 12);

    if (category === "colors") {
      playSoftBrushNoise(0.075, 1150 + h * 75, 0.075);
      playTone(440 * step, 0.09, { type: "sine", volume: 0.26, endFreq: 660 * step, delay: 0 });
      playTone(587.33 * step, 0.11, { type: "sine", volume: 0.24, endFreq: 880 * step, delay: 0.05 });
      playTone(880 * step, 0.14, { type: "triangle", volume: 0.18, delay: 0.1 });
      return;
    }
    if (category === "hats") {
      playSoftBrushNoise(0.045, 1800, 0.06);
      const isRoyal = /crown|firework|party/.test(String(itemId));
      playTone(392 * step, 0.08, { type: "triangle", volume: 0.3, delay: 0, endFreq: 523.25 * step });
      playTone(659.25 * step, 0.13, { type: "sine", volume: 0.26, delay: 0.045 });
      if (isRoyal) {
        playTone(987.77 * step, 0.2, { type: "sine", volume: 0.22, delay: 0.095 });
      }
      return;
    }
    if (category === "glasses") {
      const f = 1046.5 * (0.9 + (h % 5) * 0.06);
      playTone(f, 0.15, { type: "sine", volume: 0.26, delay: 0 });
      playTone(f * 1.5, 0.2, { type: "sine", volume: 0.18, delay: 0.045 });
      return;
    }
    if (category === "props") {
      if (itemId === "boba-straw") {
        playTone(340, 0.1, { type: "sine", volume: 0.28, endFreq: 880, delay: 0 });
        playTone(640, 0.09, { type: "triangle", volume: 0.22, delay: 0.065, endFreq: 980 });
      } else if (/^prop-(low|cat|taichi|dnd)/.test(String(itemId))) {
        playSoftBrushNoise(0.035, 2500, 0.07);
        playTone(587.33 * step, 0.08, { type: "triangle", volume: 0.28, endFreq: 783.99 * step });
        playTone(1046.5, 0.12, { type: "sine", volume: 0.2, delay: 0.05 });
      } else {
        // Sweet soup ceramic porcelain tap + gentle warmth chime
        playTone(987.77 * step, 0.09, { type: "sine", volume: 0.28, delay: 0 });
        playTone(740 * step, 0.14, { type: "triangle", volume: 0.24, delay: 0.05, endFreq: 880 * step });
      }
      return;
    }
    if (category === "eyes") {
      const f = 783.99 * (0.92 + (h % 6) * 0.05);
      playTone(f, 0.075, { type: "sine", volume: 0.24, endFreq: f * 1.35, delay: 0 });
      playTone(f * 1.25, 0.11, { type: "sine", volume: 0.22, endFreq: f * 1.65, delay: 0.06 });
      return;
    }
    if (category === "mouths") {
      const f = 493.88 * (0.92 + (h % 6) * 0.05);
      playTone(f, 0.08, { type: "sine", volume: 0.28, endFreq: f * 1.45, delay: 0 });
      if (itemId === "mouth-ssr-laugh") {
        playTone(783.99, 0.12, { type: "sine", volume: 0.22, delay: 0.05 });
        playTone(1046.5, 0.18, { type: "triangle", volume: 0.22, delay: 0.1 });
      } else {
        playTone(f * 1.5, 0.09, { type: "triangle", volume: 0.18, delay: 0.05 });
      }
      return;
    }
    playPetChime();
  }

  function playPetChime() {
    if (muted) return;
    unlockOnGesture();
    playTone(587.33, 0.11, { type: "sine", volume: 0.28 });
    playTone(880.0, 0.15, { type: "sine", volume: 0.24, delay: 0.055 });
  }

  function isMuted() {
    return muted;
  }

  function toggleMute() {
    muted = !muted;
    try {
      localStorage.setItem(STORAGE_KEY, muted ? "1" : "0");
    } catch (e) {
      // ignore storage failure
    }
    if (!muted) {
      unlockOnGesture();
      playTone(659.25, 0.14, { type: "triangle", volume: 0.42 });
    }
    return muted;
  }

  return {
    getActiveTheme,
    playQuizEvent,
    playStart,
    playSelect,
    playBack,
    playTick,
    playOvenDing,
    playResultFanfare,
    playBreadStart,
    playBreadSelect,
    playBreadBack,
    playBreadTick,
    playBreadDing,
    playBreadReveal,
    playCopy,
    playIncoming,
    playKnockback,
    playBestReply,
    playHitDamage,
    playTimeoutAlert,
    playGameOver,
    playPaperTear,
    playStampThud,
    playSsrSparkle,
    playNearMiss,
    playHealChime,
    playShieldBell,
    playFlagCrash,
    playFireworkPop,
    playBossWarning,
    playDeathJingle,
    playBubblePop,
    playPageFlip,
    playThemeTransition,
    playPetSquish,
    playPetStretchTick,
    playPetBoing,
    playPetTapCombo,
    playPetWake,
    playPetLocked,
    playPetRandom,
    playPetDress,
    playPetChime,
    isMuted,
    toggleMute
  };
})();
