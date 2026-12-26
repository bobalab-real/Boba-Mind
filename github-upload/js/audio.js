/* Web Audio API 輕快烘焙音效系統（支援靜音切換） */
window.BreadQuizAudio = (function () {
  const STORAGE_KEY = "what_bread_today_muted";
  let ctx = null;
  let muted = false;

  try {
    muted = localStorage.getItem(STORAGE_KEY) === "1";
  } catch (e) {
    muted = false;
  }

  function ensureContext() {
    if (muted) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, options) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const opts = Object.assign(
      {
        type: "triangle",
        volume: 0.14,
        delay: 0,
        endFreq: null
      },
      options || {}
    );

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
    osc.stop(startTime + duration + 0.02);
  }

  function playStart() {
    playTone(523.25, 0.11, { type: "triangle", volume: 0.15, delay: 0 });
    playTone(659.25, 0.11, { type: "triangle", volume: 0.15, delay: 0.07 });
    playTone(783.99, 0.18, { type: "triangle", volume: 0.16, delay: 0.14 });
  }

  function playSelect(optionIdx) {
    const pitches = [440, 493.88, 523.25, 587.33];
    const base = pitches[optionIdx % pitches.length] || 493.88;
    playTone(base, 0.09, { type: "sine", volume: 0.14, endFreq: base * 1.18 });
  }

  function playBack() {
    playTone(440, 0.07, { type: "sine", volume: 0.1, delay: 0 });
    playTone(349.23, 0.1, { type: "sine", volume: 0.1, delay: 0.05 });
  }

  function playTick() {
    playTone(880, 0.045, { type: "square", volume: 0.045 });
  }

  function playOvenDing() {
    playTone(1046.5, 0.45, { type: "sine", volume: 0.16, delay: 0 });
    playTone(2093.0, 0.35, { type: "sine", volume: 0.07, delay: 0 });
  }

  function playResultFanfare() {
    playTone(523.25, 0.12, { type: "triangle", volume: 0.15, delay: 0.08 });
    playTone(659.25, 0.12, { type: "triangle", volume: 0.15, delay: 0.17 });
    playTone(783.99, 0.12, { type: "triangle", volume: 0.16, delay: 0.26 });
    playTone(1046.5, 0.28, { type: "triangle", volume: 0.18, delay: 0.35 });
  }

  function playCopy() {
    playTone(783.99, 0.08, { type: "sine", volume: 0.12, delay: 0 });
    playTone(987.77, 0.14, { type: "sine", volume: 0.13, delay: 0.07 });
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
      playTone(659.25, 0.09, { type: "triangle", volume: 0.13 });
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
