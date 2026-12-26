/* Boba Mind - Web Audio API 輕快烘焙音效系統（支援手機端解鎖、iOS 靜音鍵相容與靜音切換） */
window.BreadQuizAudio = (function () {
  const STORAGE_KEY = "what_bread_today_muted";
  // Canonical 46-byte 1-sample silent PCM WAV to unlock iOS Playback audio channel on first touch
  const SILENT_WAV = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQIAAAAAAA==";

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
      if (!silentAudioEl) {
        silentAudioEl = new Audio(SILENT_WAV);
        silentAudioEl.setAttribute("playsinline", "");
        silentAudioEl.volume = 0.01;
      }
      const p = silentAudioEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          unlocked = true;
          unlockPending = false;
          try {
            silentAudioEl.pause();
            silentAudioEl.currentTime = 0;
          } catch (e) {}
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
    gain.gain.linearRampToValueAtTime(opts.volume, startTime + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.025);
  }

  function playTone(freq, duration, options) {
    if (muted) return;
    const audioCtx = createOrGetContext();
    if (!audioCtx) return;

    const opts = Object.assign(
      {
        type: "triangle",
        volume: 0.24,
        delay: 0,
        endFreq: null
      },
      options || {}
    );

    if (audioCtx.state === "running") {
      scheduleNote(audioCtx, freq, duration, opts);
      return;
    }

    audioCtx
      .resume()
      .then(() => {
        if (!muted && audioCtx.state === "running") {
          scheduleNote(audioCtx, freq, duration, opts);
        }
      })
      .catch(() => {});
  }

  function playStart() {
    unlockOnGesture();
    playTone(523.25, 0.12, { type: "triangle", volume: 0.26, delay: 0 });
    playTone(659.25, 0.12, { type: "triangle", volume: 0.26, delay: 0.07 });
    playTone(783.99, 0.19, { type: "triangle", volume: 0.28, delay: 0.14 });
  }

  function playSelect(optionIdx) {
    unlockOnGesture();
    const pitches = [493.88, 523.25, 587.33, 659.25];
    const base = pitches[optionIdx % pitches.length] || 523.25;
    playTone(base, 0.1, { type: "triangle", volume: 0.25, endFreq: base * 1.18 });
  }

  function playBack() {
    unlockOnGesture();
    playTone(440, 0.08, { type: "triangle", volume: 0.2, delay: 0 });
    playTone(349.23, 0.11, { type: "triangle", volume: 0.2, delay: 0.05 });
  }

  function playTick() {
    playTone(880, 0.05, { type: "triangle", volume: 0.12 });
  }

  function playOvenDing() {
    playTone(1046.5, 0.45, { type: "sine", volume: 0.28, delay: 0 });
    playTone(2093.0, 0.35, { type: "sine", volume: 0.14, delay: 0 });
  }

  function playResultFanfare() {
    playTone(523.25, 0.13, { type: "triangle", volume: 0.26, delay: 0.08 });
    playTone(659.25, 0.13, { type: "triangle", volume: 0.26, delay: 0.17 });
    playTone(783.99, 0.13, { type: "triangle", volume: 0.28, delay: 0.26 });
    playTone(1046.5, 0.3, { type: "triangle", volume: 0.3, delay: 0.35 });
  }

  function playCopy() {
    unlockOnGesture();
    playTone(783.99, 0.09, { type: "triangle", volume: 0.22, delay: 0 });
    playTone(987.77, 0.15, { type: "triangle", volume: 0.24, delay: 0.07 });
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
      playTone(659.25, 0.11, { type: "triangle", volume: 0.25 });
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
    isMuted,
    toggleMute
  };
})();
