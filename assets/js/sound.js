/* OPPO O-Haptics Inspired Crisp Linear-Motor Tactile Engine v2
 * - Master chain: voices -> DynamicsCompressor (brickwall anti-clip) -> 45Hz DC-blocker -> masterGain -> destination
 * - Polyphony cap (max 4 concurrent voices) + global micro-gate (zero collision on rapid spam)
 * - Crisp high-Q ceramic/glass transients for Selected Systems sweep, About Word Wave cascade, and tactile switches
 */
(function () {
  "use strict";

  const KEY_ON = "sultan.sound";
  const KEY_VOL = "sultan.soundVol";
  const MAX_VOICES = 4;

  let ctx = null;
  let busIn = null;
  let compressor = null;
  let dcBlocker = null;
  let masterGain = null;
  let crispNoiseBuf = null;
  let softNoiseBuf = null;

  let enabled = true;
  let volume = 0.72;
  let activeVoices = 0;
  let lastGlobalMs = 0;
  const lastFired = Object.create(null);

  try {
    const savedOn = localStorage.getItem(KEY_ON);
    if (savedOn === "off") enabled = false;
    const savedVol = parseFloat(localStorage.getItem(KEY_VOL));
    if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) {
      volume = savedVol;
    }
  } catch (_) {}

  function ensureContext(allowResume) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();

      busIn = ctx.createGain();
      busIn.gain.value = 1.0;

      // Brickwall anti-clipping compressor so rapid spamming NEVER distorts
      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -8;
      compressor.knee.value = 6;
      compressor.ratio.value = 14;
      compressor.attack.value = 0.001;
      compressor.release.value = 0.045;

      // 45Hz high-pass DC blocker removes sub-bass speaker pops
      dcBlocker = ctx.createBiquadFilter();
      dcBlocker.type = "highpass";
      dcBlocker.frequency.value = 45;
      dcBlocker.Q.value = 0.7;

      masterGain = ctx.createGain();
      masterGain.gain.value = enabled ? volume : 0;

      busIn.connect(compressor);
      compressor.connect(dcBlocker);
      dcBlocker.connect(masterGain);
      masterGain.connect(ctx.destination);

      buildNoiseBuffers();
    }
    if (allowResume && ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function buildNoiseBuffers() {
    if (!ctx || crispNoiseBuf) return;
    // Ultra-dry 12ms sharp transient impulse for crisp ceramic ticks
    const cLen = Math.floor(ctx.sampleRate * 0.014);
    crispNoiseBuf = ctx.createBuffer(1, cLen, ctx.sampleRate);
    const cd = crispNoiseBuf.getChannelData(0);
    for (let i = 0; i < cLen; i++) {
      cd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (cLen * 0.16));
    }

    // Smooth 60ms air texture for sheet settle / drawer whoosh
    const sLen = Math.floor(ctx.sampleRate * 0.065);
    softNoiseBuf = ctx.createBuffer(1, sLen, ctx.sampleRate);
    const sd = softNoiseBuf.getChannelData(0);
    for (let i = 0; i < sLen; i++) {
      sd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sLen * 0.34));
    }
  }

  function syncMaster() {
    if (!ctx || !masterGain) return;
    const t = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(t);
    masterGain.gain.setTargetAtTime(enabled ? volume : 0, t, 0.012);
  }

  function unlockOnGesture() {
    if (!enabled) return;
    const c = ensureContext(true);
    if (c && c.state === "running") syncMaster();
  }

  ["pointerdown", "keydown", "touchstart", "click"].forEach(function (ev) {
    window.addEventListener(ev, unlockOnGesture, { passive: true, capture: true });
  });

  function canFire(key, cooldownMs, globalGapMs) {
    if (!enabled || volume <= 0.005) return false;
    const c = ensureContext(false);
    if (!c || c.state !== "running") return false;
    if (activeVoices >= MAX_VOICES) return false;
    const nowMs = performance.now();
    const gGap = globalGapMs !== undefined ? globalGapMs : 14;
    if (gGap > 0 && (nowMs - lastGlobalMs) < gGap) return false;
    if (key && cooldownMs && lastFired[key] && (nowMs - lastFired[key]) < cooldownMs) return false;
    if (key) lastFired[key] = nowMs;
    lastGlobalMs = nowMs;
    return true;
  }

  /* Precision LRA Voice Synthesizer (dry, snappy, zero clipping, auto-tracked polyphony) */
  function voice(opts) {
    const c = ctx;
    if (!c || !busIn) return;
    const now = c.currentTime + (opts.delay || 0);
    const dur = opts.dur || 0.013;
    const gainVal = opts.gain || 0.14;

    activeVoices++;
    let released = false;
    function releaseVoice() {
      if (!released) {
        released = true;
        activeVoices = Math.max(0, activeVoices - 1);
      }
    }

    // 1. Crisp pitch-swept motor core
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = opts.type || "sine";
    osc.frequency.setValueAtTime(opts.fStart || 240, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(38, opts.fEnd || 72), now + dur);

    const atk = opts.attack || 0.0008;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(g);
    g.connect(busIn);
    osc.onended = releaseVoice;
    osc.start(now);
    osc.stop(now + dur + 0.004);

    // 2. High-Q ceramic/glass snap layer ("renyah")
    if (opts.snapGain && (crispNoiseBuf || softNoiseBuf)) {
      const src = c.createBufferSource();
      src.buffer = opts.softNoise ? softNoiseBuf : crispNoiseBuf;

      const bp = c.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(opts.snapFreq || 3600, now);
      bp.Q.setValueAtTime(opts.snapQ || 3.8, now);

      const ng = c.createGain();
      const sDur = opts.snapDur || 0.006;
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(opts.snapGain, now + 0.0006);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + sDur);

      src.connect(bp);
      bp.connect(ng);
      ng.connect(busIn);
      src.start(now);
      src.stop(now + sDur + 0.003);
    }

    // 3. Optional crisp upper harmonic ping (adds glassy precision)
    if (opts.pingFreq && opts.pingGain) {
      const pOsc = c.createOscillator();
      const pg = c.createGain();
      const pDur = opts.pingDur || 0.008;
      pOsc.type = "triangle";
      pOsc.frequency.setValueAtTime(opts.pingFreq, now);
      pOsc.frequency.exponentialRampToValueAtTime(opts.pingFreq * 0.62, now + pDur);
      pg.gain.setValueAtTime(0.0001, now);
      pg.gain.linearRampToValueAtTime(opts.pingGain, now + 0.0005);
      pg.gain.exponentialRampToValueAtTime(0.0001, now + pDur);
      pOsc.connect(pg);
      pg.connect(busIn);
      pOsc.start(now);
      pOsc.stop(now + pDur + 0.003);
    }
  }

  /* 1. Crisp standard hover on links & buttons (dry ceramic micro-tick) */
  function hover() {
    if (!canFire("hover", 48, 22)) return;
    voice({
      fStart: 1080, fEnd: 460, dur: 0.009, gain: 0.052,
      snapFreq: 3900, snapQ: 4.2, snapGain: 0.042, snapDur: 0.0045
    });
  }

  /* 2. Gallery details frame hover (deeper glass detent) */
  function hoverDetails() {
    if (!canFire("hoverDetails", 65, 22)) return;
    voice({
      fStart: 440, fEnd: 175, dur: 0.015, gain: 0.088,
      snapFreq: 2400, snapQ: 3.0, snapGain: 0.04, snapDur: 0.006
    });
  }

  /* 3. ULTRA-CRISP Selected Systems List Sweep (all 6 rows fire distinctly, pentatonic ladder!) */
  const ROW_LADDER = [1.0, 1.122, 1.260, 1.414, 1.587, 1.782, 2.0];
  function rowTick(idx) {
    // Tight 14ms cooldown + 10ms global gap so rapid zigzag sweeps hit ALL 6 rows cleanly!
    if (!canFire("row", 14, 10)) return;
    const mul = ROW_LADDER[Math.max(0, Math.min(ROW_LADDER.length - 1, idx || 0))];
    voice({
      fStart: 320 * mul, fEnd: 118 * mul, dur: 0.011, gain: 0.115,
      snapFreq: 3400 + (idx || 0) * 320, snapQ: 4.6, snapGain: 0.095, snapDur: 0.0055,
      pingFreq: 1650 * mul, pingGain: 0.032, pingDur: 0.007
    });
  }

  /* 4. Two-Stage Mechanical Press & Clean Release (anti-collision gated) */
  function pressDown() {
    if (!enabled || volume <= 0.005) return;
    const c = ensureContext(true);
    if (!c) return;
    const fire = function () {
      if (!canFire("down", 28, 12)) return;
      voice({
        fStart: 195, fEnd: 62, dur: 0.014, gain: 0.155,
        snapFreq: 3100, snapQ: 3.2, snapGain: 0.075, snapDur: 0.005
      });
    };
    if (c.state === "suspended") {
      c.resume().then(function () { syncMaster(); fire(); }).catch(function () {});
    } else {
      fire();
    }
  }

  function pressUp() {
    if (!canFire("up", 28, 12)) return;
    voice({
      fStart: 740, fEnd: 1020, dur: 0.007, gain: 0.038,
      snapFreq: 4200, snapQ: 4.5, snapGain: 0.025, snapDur: 0.0035
    });
  }

  /* 5. Crisp Pitch-Stepped Tab / Chip Click (single clean sound, zero double-fire on spam!) */
  function tabStep(idx) {
    if (!enabled || volume <= 0.005) return;
    const c = ensureContext(true);
    if (!c) return;
    const fire = function () {
      if (!canFire("tab", 38, 18)) return;
      const mul = ROW_LADDER[Math.max(0, Math.min(5, idx || 0))];
      voice({
        fStart: 245 * mul, fEnd: 86 * mul, dur: 0.013, gain: 0.135,
        snapFreq: 3150 * Math.min(1.4, mul), snapQ: 3.8, snapGain: 0.082, snapDur: 0.005,
        pingFreq: 1400 * mul, pingGain: 0.026, pingDur: 0.006
      });
    };
    if (c.state === "suspended") {
      c.resume().then(function () { syncMaster(); fire(); }).catch(function () {});
    } else {
      fire();
    }
  }

  /* 6. Synchronized Waterfall Word Wave Cascade (About Expanding White Sheet!) */
  function waveSnap(wordIdx, isStrong, dir) {
    if (!canFire("wave", 26, 18)) return;
    const progress = ((wordIdx || 0) % 12) / 12;
    const up = dir !== -1;
    if (isStrong) {
      // Bold emphasis words land with a crisp tactile ceramic accent
      const fBase = up ? (340 + progress * 90) : (390 - progress * 80);
      voice({
        fStart: fBase, fEnd: fBase * 0.36, dur: 0.013, gain: 0.115,
        snapFreq: 3500 + progress * 700, snapQ: 4.4, snapGain: 0.085, snapDur: 0.0055,
        pingFreq: 1750 + progress * 380, pingGain: 0.028, pingDur: 0.0065
      });
    } else {
      // Muted connector words land with a feather-light glassy pebble tick
      const fBase = up ? (1320 + progress * 340) : (1520 - progress * 280);
      voice({
        fStart: fBase, fEnd: fBase * 0.48, dur: 0.0075, gain: 0.048,
        snapFreq: 4200 + progress * 600, snapQ: 4.8, snapGain: 0.046, snapDur: 0.004
      });
    }
  }

  /* 7. Watch-crown micro-ratchet for Dark Intro word-by-word illumination */
  function scrollRatchet(velocity) {
    if (!canFire("ratchet", 36, 18)) return;
    const v = Math.min(1, Math.max(0, velocity || 0.35));
    voice({
      fStart: 1200 + v * 460, fEnd: 540 + v * 190, dur: 0.0075, gain: 0.042 + v * 0.024,
      snapFreq: 3600 + v * 900, snapQ: 4.5, snapGain: 0.042, snapDur: 0.004
    });
  }

  /* 8. Precision Rotary Dial Detent for Work Case Study 01 -> 05 */
  function dialDetent(stepIdx) {
    if (!canFire("dial", 120, 16)) return;
    const mul = ROW_LADDER[Math.max(0, Math.min(4, stepIdx || 0))];
    voice({
      fStart: 230 * mul, fEnd: 74 * mul, dur: 0.018, gain: 0.14,
      snapFreq: 2900 + (stepIdx || 0) * 260, snapQ: 3.6, snapGain: 0.072, snapDur: 0.006,
      pingFreq: 1320 * mul, pingGain: 0.024, pingDur: 0.007
    });
  }

  /* 9. Magnetic Rail Lock when Hero crosses into Dark mode */
  function morphLock() {
    if (!canFire("morph", 280, 20)) return;
    voice({
      fStart: 156, fEnd: 52, dur: 0.026, gain: 0.16,
      snapFreq: 2100, snapQ: 2.6, snapGain: 0.048, snapDur: 0.007
    });
  }

  /* 10. Airy Paper Settle when Expanding White Sheet opens full */
  function sheetSettle() {
    if (!canFire("sheet", 360, 20)) return;
    voice({
      fStart: 124, fEnd: 48, dur: 0.036, gain: 0.11,
      softNoise: true, snapFreq: 1650, snapQ: 1.4, snapGain: 0.052, snapDur: 0.026
    });
  }

  /* 11. Warm Bass Settle when Pre-Footer curtain lifts to reveal Footer */
  function curtainReveal() {
    if (!canFire("curtain", 420, 20)) return;
    voice({
      fStart: 128, fEnd: 46, dur: 0.044, gain: 0.14,
      softNoise: true, snapFreq: 1100, snapQ: 1.2, snapGain: 0.036, snapDur: 0.024
    });
  }

  /* 12. Drawer & Lightbox Open (clean upward magnetic slide) & Close (crisp downward damp) */
  function drawerOpen() {
    if (!canFire("drawerOpen", 120, 14)) return;
    voice({ fStart: 170, fEnd: 330, dur: 0.028, gain: 0.105, snapFreq: 2600, snapQ: 2.8, snapGain: 0.042, snapDur: 0.008 });
    voice({ delay: 0.026, fStart: 480, fEnd: 220, dur: 0.013, gain: 0.068, snapFreq: 3600, snapQ: 4.0, snapGain: 0.034, snapDur: 0.005 });
  }

  function drawerClose() {
    if (!canFire("drawerClose", 120, 14)) return;
    voice({ fStart: 300, fEnd: 112, dur: 0.026, gain: 0.105, snapFreq: 1950, snapQ: 2.6, snapGain: 0.036, snapDur: 0.007 });
  }

  /* 13. Iconic OPPO Double-Tap Confirmation Pulse */
  function confirm() {
    if (!enabled || volume <= 0.005) return;
    const c = ensureContext(true);
    if (!c) return;
    const fire = function () {
      if (!canFire("confirm", 90, 14)) return;
      voice({ fStart: 235, fEnd: 84, dur: 0.013, gain: 0.125, snapFreq: 3100, snapQ: 3.4, snapGain: 0.062, snapDur: 0.005 });
      voice({ delay: 0.058, fStart: 350, fEnd: 132, dur: 0.014, gain: 0.14, snapFreq: 3800, snapQ: 3.8, snapGain: 0.072, snapDur: 0.005 });
    };
    if (c.state === "suspended") {
      c.resume().then(function () { syncMaster(); fire(); }).catch(function () {});
    } else {
      fire();
    }
  }

  /* 14. Live Volume Slider Drag Ratchet */
  function volumeTick(vol) {
    if (!enabled) return;
    const c = ensureContext(true);
    if (!c || c.state !== "running") return;
    if (!canFire("volTick", 32, 14)) return;
    const v = Math.min(1, Math.max(0.05, vol));
    voice({
      fStart: 460 + v * 620, fEnd: 185 + v * 230, dur: 0.009, gain: 0.098,
      snapFreq: 2600 + v * 1600, snapQ: 4.0, snapGain: 0.055, snapDur: 0.0045
    });
  }

  function setVolume(v) {
    const clamped = Math.min(1, Math.max(0, Number(v) || 0));
    volume = clamped;
    try { localStorage.setItem(KEY_VOL, clamped.toFixed(2)); } catch (_) {}
    syncMaster();
    return volume;
  }

  function toggle() {
    enabled = !enabled;
    try { localStorage.setItem(KEY_ON, enabled ? "on" : "off"); } catch (_) {}
    const c = ensureContext(true);
    syncMaster();
    if (enabled && c) {
      if (c.state === "suspended") {
        c.resume().then(function () { syncMaster(); confirm(); }).catch(function () {});
      } else {
        confirm();
      }
    }
    return enabled;
  }

  window.SiteSound = {
    isEnabled: function () { return enabled; },
    getVolume: function () { return volume; },
    setVolume: setVolume,
    toggle: toggle,
    hover: hover,
    hoverDetails: hoverDetails,
    rowTick: rowTick,
    pressDown: pressDown,
    pressUp: pressUp,
    tabStep: tabStep,
    waveSnap: waveSnap,
    scrollRatchet: scrollRatchet,
    dialDetent: dialDetent,
    morphLock: morphLock,
    sheetSettle: sheetSettle,
    curtainReveal: curtainReveal,
    drawerOpen: drawerOpen,
    drawerClose: drawerClose,
    confirm: confirm,
    volumeTick: volumeTick,
    tick: pressDown,
    drawer: drawerOpen,
  };
})();
