/* Boba Mind - 全站音效系統（Web Audio 合成＋手機解鎖＋PCM WAV 備援，支援靜音記憶） */
window.BreadQuizAudio = (function () {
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

  function playStart() {
    unlockOnGesture();
    playTone(523.25, 0.14, { type: "triangle", volume: 0.42, delay: 0 });
    playTone(659.25, 0.14, { type: "triangle", volume: 0.42, delay: 0.08 });
    playTone(783.99, 0.22, { type: "triangle", volume: 0.45, delay: 0.16 });
  }

  function playSelect(optionIdx) {
    unlockOnGesture();
    const pitches = [493.88, 523.25, 587.33, 659.25];
    const base = pitches[optionIdx % pitches.length] || 523.25;
    playTone(base, 0.12, { type: "triangle", volume: 0.4, endFreq: base * 1.18 });
  }

  function playBack() {
    unlockOnGesture();
    playTone(440, 0.1, { type: "triangle", volume: 0.36, delay: 0 });
    playTone(349.23, 0.13, { type: "triangle", volume: 0.36, delay: 0.06 });
  }

  function playTick() {
    playTone(880, 0.07, { type: "triangle", volume: 0.22 });
  }

  function playOvenDing() {
    playTone(1046.5, 0.48, { type: "sine", volume: 0.42, delay: 0 });
    playTone(2093.0, 0.38, { type: "sine", volume: 0.22, delay: 0 });
  }

  function playResultFanfare() {
    playTone(523.25, 0.15, { type: "triangle", volume: 0.4, delay: 0.08 });
    playTone(659.25, 0.15, { type: "triangle", volume: 0.4, delay: 0.17 });
    playTone(783.99, 0.15, { type: "triangle", volume: 0.42, delay: 0.26 });
    playTone(1046.5, 0.32, { type: "triangle", volume: 0.45, delay: 0.35 });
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
    playTone(698.46, 0.11, { type: "triangle", volume: 0.34, endFreq: 987.77 });
  }

  function playKnockback() {
    unlockOnGesture();
    playTone(587.33, 0.1, { type: "triangle", volume: 0.42, endFreq: 880.0 });
  }

  function playBestReply(comboCount) {
    unlockOnGesture();
    const boost = Math.min(comboCount || 0, 8) * 35;
    playTone(587.33 + boost, 0.11, { type: "triangle", volume: 0.4, delay: 0 });
    playTone(880 + boost, 0.17, { type: "triangle", volume: 0.44, delay: 0.06 });
  }

  function playHitDamage() {
    unlockOnGesture();
    playTone(329.63, 0.15, { type: "sawtooth", volume: 0.24, endFreq: 164.81 });
    playTone(220.0, 0.18, { type: "triangle", volume: 0.4, endFreq: 146.83 });
  }

  function playTimeoutAlert() {
    playTone(261.63, 0.13, { type: "square", volume: 0.22, delay: 0 });
    playTone(196.0, 0.2, { type: "square", volume: 0.22, delay: 0.13 });
  }

  function playGameOver() {
    playTone(493.88, 0.14, { type: "triangle", volume: 0.4, delay: 0 });
    playTone(440.0, 0.14, { type: "triangle", volume: 0.4, delay: 0.12 });
    playTone(392.0, 0.16, { type: "triangle", volume: 0.4, delay: 0.24 });
    playTone(329.63, 0.34, { type: "triangle", volume: 0.44, delay: 0.36 });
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
    isMuted,
    toggleMute
  };
})();
