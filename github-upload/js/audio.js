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
    playCopy,
    playIncoming,
    playKnockback,
    playBestReply,
    playHitDamage,
    playTimeoutAlert,
    playGameOver,
    isMuted,
    toggleMute
  };
})();
