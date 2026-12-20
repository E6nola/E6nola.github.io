/* Subtle opt-in Web Audio UI tactile synthesizer
 * Default OFF; only activates when visitor explicitly toggles sound on
 */
(function () {
  const STORAGE_KEY = "sultan.sound";
  let ctx = null;
  let enabled = false;

  try {
    enabled = sessionStorage.getItem(STORAGE_KEY) === "on";
  } catch (_) {
    enabled = false;
  }

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playTone(freq, dur, gainPeak, type) {
    if (!enabled) return;
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }

  window.SiteSound = {
    isEnabled: function () {
      return enabled;
    },
    toggle: function () {
      enabled = !enabled;
      try {
        sessionStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
      } catch (_) {}
      if (enabled) playTone(520, 0.045, 0.025, "triangle");
      return enabled;
    },
    tick: function () {
      playTone(640, 0.028, 0.018, "triangle");
    },
    drawer: function () {
      playTone(340, 0.06, 0.022, "sine");
    },
  };
})();
