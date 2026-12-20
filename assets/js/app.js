/* Sultan Herawan Portfolio: Baseline Swiss Monochrome Interactive Engine
 * Difference-blend expanding cursor, 5 scroll-driven choreographies, Lenis smooth scroll
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const BASE = document.documentElement.dataset.base || "";
  const FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function shortUrlLabel(url, fallback) {
    if (!url) return fallback || "e6nola.github.io";
    return String(url).replace(/^https?:\/\//i, "").replace(/\/$/, "");
  }

  function stageHtml(opts) {
    const theme = opts.theme === "light" ? "stage-canvas--light" : "stage-canvas--dark";
    const extra = opts.extraClass ? " " + opts.extraClass : "";
    const winExtra = opts.compact ? " stage-window--compact" : "";
    const chromeExtra = opts.compact ? " stage-chrome--compact" : "";
    const tag = opts.tag ? '<span class="stage-chrome__tag">' + escapeHtml(opts.tag) + "</span>" : "";
    const lazy = opts.eager ? "" : ' loading="lazy"';
    return (
      '<div class="stage-canvas ' + theme + extra + '">' +
      '<div class="stage-parallax" data-stage-parallax>' +
      '<div class="stage-window' + winExtra + '">' +
      '<div class="stage-chrome' + chromeExtra + '">' +
      '<span class="stage-chrome__dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="stage-chrome__url">' + escapeHtml(opts.urlLabel || "e6nola.github.io") + "</span>" +
      tag +
      "</div>" +
      '<img src="' + escapeHtml(opts.src) + '" alt="' + escapeHtml(opts.alt || "") + '"' + lazy + ">" +
      "</div></div></div>"
    );
  }

  let currentLang = "en";
  let motionEnabled = true;
  try {
    const savedLang = localStorage.getItem("lang");
    if (savedLang === "id" || savedLang === "en") currentLang = savedLang;
    const savedMotion = localStorage.getItem("sultan.motion");
    if (savedMotion === "reduced") motionEnabled = false;
  } catch (_) {}

  let lenis = null;
  let lenisRaf = null;
  let activeDrawer = null;
  let lastTrigger = null;
  let archiveTab = "projects";
  let archiveQuery = "";
  let projCat = "all";
  let certCat = "all";
  let faqCategory = "internship";
  let statIndex = 0;
  let milestoneIndex = 0;
  let reelIndex = 0;
  let reelPaused = !motionEnabled;
  let reelTimer = null;
  let activeCaseIndex = 0;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function smoothstep(t) {
    const c = clamp(t, 0, 1);
    return c * c * (3 - 2 * c);
  }

  function easeOutQuart(t) {
    const c = clamp(t, 0, 1);
    return 1 - Math.pow(1 - c, 4);
  }

  function easeInOutQuart(t) {
    const c = clamp(t, 0, 1);
    return c < 0.5 ? 8 * c * c * c * c : 1 - Math.pow(-2 * c + 2, 4) / 2;
  }

  function resolvePath(p) {
    if (!p) return "";
    if (/^(https?:|mailto:|#)/i.test(p)) return p;
    return BASE + p;
  }

  function t(key) {
    const dict = DATA.i18n[currentLang] || DATA.i18n.en;
    return dict[key] !== undefined ? dict[key] : (DATA.i18n.en[key] || "");
  }

  function pick(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] || obj.en || obj.id || "";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function horizonBtnHtml(label, opts) {
    const o = opts || {};
    const variant = o.variant || "dark";
    const size = o.size ? " btn-horizon--" + o.size : "";
    const arrow = o.noArrow ? "" : '<span class="arrow-ne" aria-hidden="true">&#8599;</span>';
    const content = "<span>" + escapeHtml(label) + "</span>" + arrow;
    const inner =
      '<span class="btn-horizon__stack">' +
      '<span class="btn-horizon__base">' + content + "</span>" +
      '<span class="btn-horizon__reveal" aria-hidden="true">' + content + "</span>" +
      "</span>";
    const attrs = o.attrs || "";
    if (o.href) {
      const target = o.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      const dl = o.download ? " download" : "";
      return '<a class="btn-horizon btn-horizon--' + variant + size + '" href="' + escapeHtml(o.href) + '"' + target + dl + " " + attrs + ">" + inner + "</a>";
    }
    return '<button type="button" class="btn-horizon btn-horizon--' + variant + size + '" ' + attrs + ">" + inner + "</button>";
  }

  /* =========================================================
     1. GLOBAL ANTI-COLLISION TACTILE POINTER STATE MACHINE
     - Eliminates double-firing on tabs/chips/buttons
     - Silences hover while holding/dragging pointer down
     - Suppresses phantom hover ticks after DOM re-renders
     - Cancels cleanly when pressing a button, dragging off, and releasing
     ========================================================= */
  const CLICKABLE_SEL = 'a, button, [role="tab"], [role="button"], .systems-index__row, .faq-trigger, input[type="submit"], summary';
  const DETAILS_SEL = '.gallery-card__img-btn, [data-cursor="details"]';
  const CUSTOM_SOUND_SEL = '#sound-toggle, #lang-toggle, #motion-toggle, #reel-prev, #reel-next, #reel-toggle, #stat-prev, #stat-next, #ms-prev, #ms-next, .faq-tab, .faq-trigger, .filter-chip, [data-archive-tab], [data-gal-cat], [data-jump-case], [data-open-drawer], [data-close-overlay], .drawer__close, [data-copy], [data-scroll-top], #mobile-menu-open';

  let globalPointerDown = false;
  let globalPressedEl = null;
  let globalLastHoverKey = null;
  let suppressHoverUntil = 0;

  function hoverKeyOf(el) {
    if (!el) return null;
    if (el.dataset) {
      if (el.dataset.faqCat) return "faq:" + el.dataset.faqCat;
      if (el.dataset.filterCat) return "flt:" + el.dataset.filterCat;
      if (el.dataset.galCat) return "gal:" + el.dataset.galCat;
      if (el.dataset.archiveTab) return "tab:" + el.dataset.archiveTab;
      if (el.dataset.jumpCase) return "jmp:" + el.dataset.jumpCase;
    }
    if (el.id) return "id:" + el.id;
    return el;
  }

  let tactileWired = false;
  function initTactileAudioHandlers() {
    if (tactileWired) return;
    tactileWired = true;

    function resetPointerState() {
      globalPointerDown = false;
      globalPressedEl = null;
    }

    document.addEventListener("pointermove", function (e) {
      const target = e.target;
      const detailsEl = target && target.closest ? target.closest(DETAILS_SEL) : null;
      const interactiveEl = !detailsEl && target && target.closest ? target.closest(CLICKABLE_SEL) : null;
      const hoveredEl = detailsEl || interactiveEl || null;
      const key = hoverKeyOf(hoveredEl);

      // Never fire hover ticks while holding/dragging pointer down!
      if (globalPointerDown) {
        globalLastHoverKey = key;
        return;
      }
      // Never fire phantom hover ticks immediately after a click/DOM rebuild!
      if (performance.now() < suppressHoverUntil) {
        globalLastHoverKey = key;
        return;
      }

      if (hoveredEl && key !== globalLastHoverKey) {
        // Selected Systems rows have their own ultra-crisp rowTick() in renderTrackIndex()
        if (!hoveredEl.classList.contains("systems-index__row")) {
          if (detailsEl) {
            window.SiteSound && window.SiteSound.hoverDetails();
          } else {
            window.SiteSound && window.SiteSound.hover();
          }
        }
      }
      globalLastHoverKey = key;
    }, { passive: true });

    document.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      globalPointerDown = true;
      const target = e.target;
      if (target && target.closest && target.closest('input[type="range"]')) {
        globalPressedEl = null;
        return;
      }
      const el = target && target.closest ? target.closest(CLICKABLE_SEL + ", " + DETAILS_SEL) : null;
      globalPressedEl = el;
      // Standard buttons/links play crisp tactile pressDown; custom-sound controls play their dedicated click sound only!
      if (el && !el.closest(CUSTOM_SOUND_SEL)) {
        window.SiteSound && window.SiteSound.pressDown();
      }
    }, { passive: true });

    document.addEventListener("pointerup", function (e) {
      const target = e.target;
      const releaseEl = target && target.closest ? target.closest(CLICKABLE_SEL + ", " + DETAILS_SEL) : null;
      // ONLY play micro spring release if released cleanly on the EXACT SAME button that was pressed!
      if (globalPressedEl && releaseEl === globalPressedEl && !globalPressedEl.closest(CUSTOM_SOUND_SEL)) {
        window.SiteSound && window.SiteSound.pressUp();
      }
      // Sync hover key cleanly so releasing over a different element never triggers a weird hover tick
      globalLastHoverKey = hoverKeyOf(releaseEl);
      suppressHoverUntil = Math.max(suppressHoverUntil, performance.now() + 180);
      resetPointerState();
    }, { passive: true });

    document.addEventListener("click", function () {
      suppressHoverUntil = performance.now() + 240;
    }, true);

    document.addEventListener("pointercancel", resetPointerState, { passive: true });
    window.addEventListener("blur", resetPointerState);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) resetPointerState();
    });
  }

  /* =========================================================
     2. BASELINE DIFFERENCE-BLEND EXPANDING CURSOR (VISUAL ONLY)
     ========================================================= */
  let cursorCleanup = null;
  function initCursorLens() {
    if (cursorCleanup) {
      cursorCleanup();
      cursorCleanup = null;
    }
    const lens = document.getElementById("cursor-lens");
    if (!lens || !FINE_POINTER || !motionEnabled) {
      document.documentElement.classList.remove("has-cursor");
      if (lens) lens.classList.remove("is-visible");
      return;
    }

    document.documentElement.classList.add("has-cursor");

    let tx = -120, ty = -120, cx = -120, cy = -120;
    let targetScale = 0.25, curScale = 0.25;
    let isDown = false;
    let rafId = null;

    function loop() {
      cx += (tx - cx) * 0.26;
      cy += (ty - cy) * 0.26;
      const desired = isDown ? targetScale * 0.84 : targetScale;
      curScale += (desired - curScale) * 0.22;
      lens.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0) scale(" + curScale.toFixed(3) + ")";
      if (Math.abs(tx - cx) > 0.15 || Math.abs(ty - cy) > 0.15 || Math.abs(desired - curScale) > 0.004) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }

    function kick() {
      if (!rafId) rafId = requestAnimationFrame(loop);
    }

    function onMove(e) {
      tx = e.clientX;
      ty = e.clientY;
      lens.classList.add("is-visible");
      const target = e.target;
      const isDetails = Boolean(target && target.closest && target.closest(DETAILS_SEL));
      const isInteractive = !isDetails && Boolean(target && target.closest && target.closest(CLICKABLE_SEL));
      const isTextInput = Boolean(target && target.closest && target.closest('input[type="search"], input[type="text"], textarea'));

      lens.classList.toggle("is-details", isDetails);
      lens.classList.toggle("is-interactive", isInteractive);

      if (isDetails) {
        targetScale = 1.45;
      } else if (isInteractive) {
        targetScale = 1.0;
      } else if (isTextInput) {
        targetScale = 0.18;
      } else {
        targetScale = 0.25;
      }
      kick();
    }

    function onDown() {
      isDown = true;
      kick();
    }

    function onUp() {
      isDown = false;
      kick();
    }

    function onLeave() {
      lens.classList.remove("is-visible");
    }

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointercancel", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    cursorCleanup = function () {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onUp);
      document.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }

  /* =========================================================
     3. LENIS SMOOTH SCROLL
     ========================================================= */
  function initLenis() {
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
    if (lenisRaf) {
      cancelAnimationFrame(lenisRaf);
      lenisRaf = null;
    }
    if (!motionEnabled || typeof window.Lenis !== "function") return;
    lenis = new window.Lenis({
      duration: 1.12,
      easing: function (x) { return Math.min(1, 1.001 - Math.pow(2, -10 * x)); },
      smoothWheel: true,
      touchMultiplier: 1.35,
      prevent: function (node) {
        return Boolean(node && node.closest && node.closest(".drawer, .mobile-nav, .lightbox"));
      },
    });
    function raf(time) {
      if (lenis) lenis.raf(time);
      lenisRaf = requestAnimationFrame(raf);
    }
    lenisRaf = requestAnimationFrame(raf);
  }

  function scrollToTarget(target) {
    if (typeof target === "number") {
      if (lenis && motionEnabled) {
        lenis.scrollTo(target, { offset: 0 });
      } else {
        window.scrollTo({ top: target, behavior: motionEnabled ? "smooth" : "auto" });
      }
      return;
    }
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return;
    const smt = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    if (lenis && motionEnabled) {
      lenis.scrollTo(el, { offset: -smt });
    } else {
      el.scrollIntoView({ behavior: motionEnabled ? "smooth" : "auto" });
    }
  }

  /* =========================================================
     4. WORD-SCRUB & WORD-CONVERGENCE DOM BUILDERS
     ========================================================= */
  let mainScrubWords = [];
  let mirrorScrubWords = [];
  let aboutConvergeWords = [];

  function buildWordChoreographyDOM() {
    // Dark section word-by-word illumination statement + sticky left rail mirror
    const fullDark = t("dark_statement_a") + t("dark_statement_b");
    const tokens = fullDark.trim().split(/\s+/);
    const wordsHtml = tokens.map(function (w) {
      return '<span class="scrub-word">' + escapeHtml(w) + " </span>";
    }).join("");

    const mainStmt = document.getElementById("scrub-statement");
    const mirrorStmt = document.getElementById("rail-mirror-copy");
    if (mainStmt) {
      mainStmt.innerHTML = wordsHtml;
      mainScrubWords = Array.from(mainStmt.querySelectorAll(".scrub-word"));
    }
    if (mirrorStmt) {
      mirrorStmt.innerHTML = wordsHtml;
      mirrorScrubWords = Array.from(mirrorStmt.querySelectorAll(".scrub-word"));
    }

    // Expanding White About statement: exact Baseline spacer + bold/muted spans for waterfall wave
    const aboutStmt = document.getElementById("about-converge-statement");
    if (aboutStmt) {
      const wave = t("about_wave");
      if (Array.isArray(wave)) {
        let html = '<span class="about-spacer" aria-hidden="true"></span>';
        wave.forEach(function (seg) {
          const words = seg.t.trim().split(/\s+/);
          const cls = seg.s ? "about-word about-word--strong" : "about-word";
          html += words.map(function (w) {
            return '<span class="' + cls + '">' + escapeHtml(w) + "</span>";
          }).join(" ") + " ";
        });
        aboutStmt.innerHTML = html;
      }
      aboutConvergeWords = Array.from(aboutStmt.querySelectorAll(".about-word"));
    }
  }

  /* =========================================================
     5. ALL 5 SCROLL-DRIVEN BASELINE CHOREOGRAPHIES (60FPS RAF)
     ========================================================= */
  function initScrollChoreographies() {
    const siteHeader = document.getElementById("site-header");
    const descriptor = document.getElementById("header-descriptor");
    const heroRunway = document.getElementById("hero-runway");
    const heroStage = document.getElementById("hero-stage");
    const darkIntro = document.getElementById("dark-intro");
    const workSection = document.getElementById("work-section");
    const workRail = workSection ? workSection.querySelector(".work-rail") : null;
    const expandStage = document.getElementById("expanding-stage");
    const expandSheet = document.getElementById("expanding-sheet");
    const prefooterEl = document.getElementById("prefooter-section");
    const prefooterStatus = document.getElementById("prefooter-status");
    const prefooterClock = document.getElementById("prefooter-live-clock");
    const footerBottom = document.getElementById("footer-bottom");

    let ticking = false;
    let lastScrollY = window.scrollY || 0;
    let hasScrolledOnce = false;
    let wasMorphedDark = false;
    let lastRatchetBucket = -1;
    let lastWaveSettled = -1;
    let wasSheetFull = false;
    let wasCurtainOpen = false;

    function updateFrame() {
      ticking = false;
      const y = window.scrollY || window.pageYOffset;
      const scrollDelta = Math.abs(y - lastScrollY);
      const scrollVel = clamp(scrollDelta / 65, 0, 1);
      if (scrollDelta > 2) hasScrolledOnce = true;
      lastScrollY = y;
      const vh = window.innerHeight || 900;
      const vw = window.innerWidth || 1440;
      const isDesktop = vw > 1024;

      // Header descriptor swap on scroll
      if (descriptor) {
        if (y > 420) {
          descriptor.innerHTML = '<span class="header-descriptor__dot" aria-hidden="true"></span>' + escapeHtml(t("descriptor_scroll"));
        } else {
          descriptor.textContent = t("descriptor_top");
        }
      }

      // CHOREOGRAPHY 1: Golden Ratio Pinned Hero -> Dark Morph (0.0px handoff to Dark Rail!)
      if (heroRunway && heroStage) {
        if (isDesktop && motionEnabled) {
          const rect = heroRunway.getBoundingClientRect();
          const travel = Math.max(1, rect.height - vh);
          const p = clamp(-rect.top / travel, 0, 1);

          // Text & H1 fade early (0 -> 0.34)
          const textFade = 1 - smoothstep(p / 0.34);
          heroStage.style.setProperty("--hero-text-op", textFade.toFixed(3));
          heroStage.style.setProperty("--hero-text-y", (-20 * (1 - textFade)).toFixed(1) + "px");

          // KPIs stagger fade right -> left (64 -> 31 -> 3.52)
          heroStage.style.setProperty("--kpi-3-op", (1 - smoothstep((p - 0.02) / 0.22)).toFixed(3));
          heroStage.style.setProperty("--kpi-2-op", (1 - smoothstep((p - 0.11) / 0.22)).toFixed(3));
          heroStage.style.setProperty("--kpi-1-op", (1 - smoothstep((p - 0.20) / 0.22)).toFixed(3));

          // Background RGB crossfade #d0d0d0 (208) -> #131313 (19)
          const bgP = smoothstep((p - 0.14) / 0.54);
          const cVal = Math.round(208 - bgP * (208 - 19));
          heroStage.style.setProperty("--stage-bg", cVal + "," + cVal + "," + cVal);
          const isNowDark = bgP > 0.45;
          if (hasScrolledOnce && isNowDark !== wasMorphedDark) {
            window.SiteSound && window.SiteSound.morphLock();
          }
          wasMorphedDark = isNowDark;
          heroStage.classList.toggle("is-morphed-dark", isNowDark);
          heroStage.style.setProperty("--stage-line", isNowDark ? "rgba(255,255,255,0.13)" : "rgba(17,17,17,0.16)");
          heroStage.style.setProperty("--stage-cross", isNowDark ? "rgba(255,255,255,0.62)" : "#2a2a2a");

          // Exact Golden Section (61.803%, 61.803vh) -> exact live Dark Rail width & 152px horizontal line!
          const gP = easeOutQuart((p - 0.10) / 0.78);
          const railPx = Math.max(316, Math.min(412, vw * 0.23607));
          const targetColLPct = (railPx / vw) * 100;
          const colL = 61.803 + gP * (targetColLPct - 61.803);
          const colR = 100 - colL;
          const startRowPx = vh * 0.61803;
          const endRowPx = 152;
          const rowPx = startRowPx + gP * (endRowPx - startRowPx);

          // As copy fades out, dock CTA buttons down smoothly to sit 20px above the 152px horizontal line (matching rail-top-dock!)
          const copyEl = heroStage.querySelector(".hero-copy-layer");
          const copyDrop = copyEl ? (copyEl.offsetHeight + 20) : 140;
          const ctaDockY = gP * copyDrop;

          heroStage.style.setProperty("--col-l", colL.toFixed(3) + "%");
          heroStage.style.setProperty("--col-r", colR.toFixed(3) + "%");
          heroStage.style.setProperty("--row-t", rowPx.toFixed(1) + "px");
          heroStage.style.setProperty("--cta-dock-y", ctaDockY.toFixed(1) + "px");
        } else {
          heroStage.style.setProperty("--stage-bg", "208,208,208");
          heroStage.classList.remove("is-morphed-dark");
          heroStage.style.setProperty("--col-l", "61.803%");
          heroStage.style.setProperty("--col-r", "38.197%");
          heroStage.style.setProperty("--row-t", "61.803svh");
          heroStage.style.setProperty("--cta-dock-y", "0px");
          heroStage.style.setProperty("--hero-text-op", "1");
          heroStage.style.setProperty("--hero-text-y", "0px");
          heroStage.style.setProperty("--kpi-1-op", "1");
          heroStage.style.setProperty("--kpi-2-op", "1");
          heroStage.style.setProperty("--kpi-3-op", "1");
        }
      }

      // CHOREOGRAPHY 2: Word-by-Word Scroll Illumination in Dark Section (Frames 6-7)
      if (darkIntro && mainScrubWords.length) {
        if (motionEnabled) {
          const rect = darkIntro.getBoundingClientRect();
          const scrubSpan = Math.max(1, rect.height * 0.52);
          const sp = clamp((vh * 0.42 - rect.top) / scrubSpan, 0.08, 1);
          const litCount = Math.round(sp * mainScrubWords.length);
          const bucket = Math.floor(litCount / 4);
          if (hasScrolledOnce && scrollDelta > 1 && bucket !== lastRatchetBucket && sp > 0.09 && sp < 0.99) {
            window.SiteSound && window.SiteSound.scrollRatchet(scrollVel);
          }
          lastRatchetBucket = bucket;
          for (let i = 0; i < mainScrubWords.length; i++) {
            const on = i < litCount;
            mainScrubWords[i].classList.toggle("is-lit", on);
            if (mirrorScrubWords[i]) mirrorScrubWords[i].classList.toggle("is-lit", on);
          }
        } else {
          for (let i = 0; i < mainScrubWords.length; i++) {
            mainScrubWords[i].classList.add("is-lit");
            if (mirrorScrubWords[i]) mirrorScrubWords[i].classList.add("is-lit");
          }
        }
      }

      // CHOREOGRAPHY 3: Work Left Rail GPU Collapse on Exit (Frames 8-10, 0 layout reflow!)
      if (workSection && workRail) {
        const workStream = document.getElementById("work-stream");
        if (isDesktop && motionEnabled) {
          const rect = workSection.getBoundingClientRect();
          const exitP = easeInOutQuart((vh * 1.05 - rect.bottom) / (vh * 0.65));
          workRail.style.setProperty("--rail-shift", (-102 * exitP).toFixed(1) + "%");
          workRail.style.setProperty("--rail-opacity", (1 - exitP * 1.15).toFixed(3));
          if (workStream) workStream.style.setProperty("--stream-shift", (-16 * exitP).toFixed(2) + "%");
        } else {
          workRail.style.setProperty("--rail-shift", "0%");
          workRail.style.setProperty("--rail-opacity", "1");
          if (workStream) workStream.style.setProperty("--stream-shift", "0%");
        }
      }

      // CHOREOGRAPHY 4: Expanding White Sheet (61.803% -> 100%) + Exact Baseline Waterfall Word Wave
      if (expandStage && expandSheet) {
        if (isDesktop && motionEnabled) {
          const rect = expandStage.getBoundingClientRect();
          const sheetP = smoothstep((vh * 0.98 - rect.top) / (vh * 0.65));
          const pct = 61.803 + sheetP * 38.197;
          expandSheet.style.setProperty("--sheet-width", pct.toFixed(3) + "%");
          const isSheetNowFull = sheetP >= 0.96;
          if (hasScrolledOnce && isSheetNowFull && !wasSheetFull) {
            window.SiteSound && window.SiteSound.sheetSettle();
          }
          wasSheetFull = isSheetNowFull;

          // Exact GSAP timeline translation: stagger 0.024, wordDur 0.42, ease power4.inOut, x: innerWidth -> 0
          const wordProg = clamp((vh * 1.0 - rect.top) / (vh * 0.96), 0, 1);
          const total = aboutConvergeWords.length;
          const wordDur = 0.42;
          const stagger = 0.024;
          const totalTime = wordDur + Math.max(0, total - 1) * stagger;
          const curTime = wordProg * totalTime;
          let settledCount = 0;
          for (let i = 0; i < total; i++) {
            const localU = clamp((curTime - i * stagger) / wordDur, 0, 1);
            if (localU >= 0.90) settledCount++;
            const dx = (1 - easeInOutQuart(localU)) * vw;
            aboutConvergeWords[i].style.transform = dx > 0.4 ? "translate3d(" + dx.toFixed(1) + "px,0,0)" : "none";
          }
          // Synchronized O-Haptics word-landing cascade!
          if (hasScrolledOnce && scrollDelta > 1 && lastWaveSettled >= 0 && settledCount !== lastWaveSettled && wordProg > 0.02 && wordProg < 0.995) {
            const dir = settledCount > lastWaveSettled ? 1 : -1;
            const landIdx = clamp(dir > 0 ? settledCount - 1 : settledCount, 0, Math.max(0, total - 1));
            const landEl = aboutConvergeWords[landIdx];
            const isStrong = Boolean(landEl && landEl.classList.contains("about-word--strong"));
            window.SiteSound && window.SiteSound.waveSnap(landIdx, isStrong, dir);
          }
          lastWaveSettled = settledCount;
        } else {
          expandSheet.style.setProperty("--sheet-width", "100%");
          for (let i = 0; i < aboutConvergeWords.length; i++) {
            aboutConvergeWords[i].style.transform = "none";
          }
        }
      }

      // CHOREOGRAPHY 5: Uncropped 2D Studio Stage Vertical Glide
      const stageNodes = document.querySelectorAll("[data-stage-parallax]");
      for (let i = 0; i < stageNodes.length; i++) {
        const inner = stageNodes[i];
        const canvas = inner.parentElement;
        if (!canvas) continue;
        if (motionEnabled) {
          const r = canvas.getBoundingClientRect();
          if (r.bottom > -80 && r.top < vh + 80) {
            const norm = clamp((vh - r.top) / (vh + r.height) * 2 - 1, -1, 1);
            const yPx = -11 * norm;
            inner.style.setProperty("--stage-y", yPx.toFixed(1) + "px");
          }
        } else {
          inner.style.setProperty("--stage-y", "0px");
        }
      }

      // CHOREOGRAPHY 6: Pre-Footer Curtain Reveal, Header Hide, Status Glide Left, Live Clock Fade (Images 1 & 2)
      if (prefooterEl && isDesktop) {
        const r = prefooterEl.getBoundingClientRect();
        // Curtain progress: 0 when prefooter hits top; 1 once scrolled 34vh into curtain lift
        const curtainP = smoothstep((-r.top) / (vh * 0.34));
        const isCurtainNowOpen = curtainP >= 0.25;
        if (hasScrolledOnce && isCurtainNowOpen && !wasCurtainOpen) {
          window.SiteSound && window.SiteSound.curtainReveal();
        }
        wasCurtainOpen = isCurtainNowOpen;
        if (siteHeader) {
          siteHeader.classList.toggle("is-in-prefooter", r.top < vh * 0.48);
          siteHeader.classList.toggle("is-hidden-footer", r.top < -20);
        }
        if (prefooterStatus) {
          const shiftVw = (1 - curtainP) * 28;
          prefooterStatus.style.setProperty("--status-shift", shiftVw.toFixed(2) + "vw");
        }
        if (prefooterClock) {
          prefooterClock.style.setProperty("--clock-op", curtainP.toFixed(3));
          prefooterClock.style.setProperty("--clock-y", ((1 - curtainP) * 10).toFixed(1) + "px");
        }
        // Trigger footer signature & bar wordmark as soon as curtain begins lifting!
        if (footerBottom && r.bottom < vh * 1.15) {
          footerBottom.classList.add("is-visible");
        }
      } else if (prefooterEl && siteHeader) {
        const r = prefooterEl.getBoundingClientRect();
        siteHeader.classList.remove("is-in-prefooter");
        siteHeader.classList.toggle("is-hidden-footer", r.bottom < 120);
      } else if (siteHeader) {
        siteHeader.classList.remove("is-in-prefooter");
        const footerEl = document.querySelector("footer.surface-footer");
        const hideOnSubFooter = Boolean(!isDesktop && footerEl && footerEl.getBoundingClientRect().top < 96);
        siteHeader.classList.toggle("is-hidden-footer", hideOnSubFooter);
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateFrame);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateFrame();

    // Footer Signature & Massive Bar Wordmark Intersection Observer
    if (footerBottom && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            footerBottom.classList.add("is-visible");
          }
        });
      }, { threshold: 0.14 });
      io.observe(footerBottom);
    } else if (footerBottom) {
      footerBottom.classList.add("is-visible");
    }

    window.__refreshScrollChoreo = updateFrame;
  }

  /* =========================================================
     6. HERO INTERACTIVE LIVE SYSTEMS REEL
     ========================================================= */
  function renderHeroReel() {
    const stage = document.getElementById("hero-reel-stage");
    if (!stage) return;
    const slidesHtml = DATA.flagships.map(function (item, idx) {
      return (
        '<div class="hero-reel__slide' + (idx === reelIndex ? " is-active" : "") + '" data-reel-slide="' + idx + '">' +
        '<div class="hero-reel__slide-frame">' +
        '<img src="' + resolvePath(item.heroImg) + '" alt="' + escapeHtml(pick(item.title)) + '" loading="' + (idx === 0 ? "eager" : "lazy") + '">' +
        "</div>" +
        "</div>"
      );
    }).join("");

    const active = DATA.flagships[reelIndex];
    stage.innerHTML =
      '<div class="hero-reel__topbar">' +
      '<span class="hero-reel__badge">' + escapeHtml(t("reel_badge")) + " · " + active.index + "/05</span>" +
      '<div class="hero-reel__controls">' +
      '<button type="button" class="hero-reel__ctrl" id="reel-prev" aria-label="Previous system">&#8592;</button>' +
      '<button type="button" class="hero-reel__ctrl" id="reel-toggle" aria-label="' + (reelPaused ? "Play reel" : "Pause reel") + '">' + (reelPaused ? "&#9654;" : "&#10074;&#10074;") + "</button>" +
      '<button type="button" class="hero-reel__ctrl" id="reel-next" aria-label="Next system">&#8594;</button>' +
      "</div>" +
      "</div>" +
      '<div class="hero-reel__viewport">' + slidesHtml + "</div>" +
      '<div class="hero-reel__bottombar">' +
      '<div class="hero-reel__meta">' +
      '<div class="hero-reel__meta-title">' + escapeHtml(pick(active.title)) + "</div>" +
      '<div class="hero-reel__meta-sub">' + escapeHtml(active.domain) + "</div>" +
      "</div>" +
      '<a class="hero-reel__open" href="' + resolvePath("case-study/?slug=" + active.slug) + '">' + escapeHtml(t("reel_open")) + " &#8599;</a>" +
      "</div>" +
      '<div class="hero-reel__progress"><div class="hero-reel__progress-bar' + (!reelPaused && motionEnabled ? " is-running" : "") + '"></div></div>';

    document.getElementById("reel-prev").addEventListener("click", function () {
      window.SiteSound && window.SiteSound.confirm();
      reelIndex = (reelIndex - 1 + DATA.flagships.length) % DATA.flagships.length;
      renderHeroReel();
      scheduleReel();
    });
    document.getElementById("reel-next").addEventListener("click", function () {
      window.SiteSound && window.SiteSound.confirm();
      reelIndex = (reelIndex + 1) % DATA.flagships.length;
      renderHeroReel();
      scheduleReel();
    });
    document.getElementById("reel-toggle").addEventListener("click", function () {
      window.SiteSound && window.SiteSound.tabStep(reelPaused ? 2 : 0);
      reelPaused = !reelPaused;
      renderHeroReel();
      scheduleReel();
    });
  }

  function scheduleReel() {
    clearTimeout(reelTimer);
    if (reelPaused || !motionEnabled || !document.getElementById("hero-reel-stage")) return;
    reelTimer = setTimeout(function () {
      reelIndex = (reelIndex + 1) % DATA.flagships.length;
      renderHeroReel();
      scheduleReel();
    }, 4800);
  }

  /* =========================================================
     7. DARK SECTION: STAT PAGER, TRACK INDEX & STICKY CASE STUDIES
     ========================================================= */
  function renderStatPager() {
    const numEl = document.getElementById("stat-pager-num");
    const descEl = document.getElementById("stat-pager-desc");
    const idxEl = document.getElementById("stat-pager-idx");
    const fillEl = document.getElementById("stat-pager-fill");
    if (!numEl) return;
    const isFirst = statIndex === 0;
    numEl.textContent = isFirst ? t("stat1_num") : t("stat2_num");
    descEl.textContent = isFirst ? t("stat1_desc") : t("stat2_desc");
    idxEl.textContent = (statIndex + 1) + " / 2";
    if (fillEl) fillEl.style.transform = isFirst ? "translateX(0%)" : "translateX(100%)";
  }

  function renderTrackIndex() {
    const list = document.getElementById("systems-index");
    const markEl = document.getElementById("preview-monogram");
    const subEl = document.getElementById("preview-sub");
    if (!list) return;

    list.innerHTML = DATA.trackIndex.map(function (row, i) {
      const ext = /^https?:/.test(row.href) ? ' target="_blank" rel="noopener noreferrer"' : "";
      return (
        '<li><a class="systems-index__row' + (i === 0 ? " is-active" : "") + '" href="' + resolvePath(row.href) + '"' + ext +
        ' data-monogram="' + escapeHtml(row.monogram) + '" data-domain="' + escapeHtml(row.domain) + '">' +
        '<span class="systems-index__name">' + escapeHtml(row.name) + "</span>" +
        '<span class="systems-index__domain">' + escapeHtml(row.domain) + "</span>" +
        "</a></li>"
      );
    }).join("");

    const rows = Array.from(list.querySelectorAll(".systems-index__row"));
    const previewBox = markEl ? markEl.closest(".systems-preview-box") : null;
    let lastHoveredRowIdx = -1;

    function activateRow(el, idx, playAudio) {
      rows.forEach(function (r) { r.classList.remove("is-active"); });
      el.classList.add("is-active");
      if (markEl) markEl.textContent = el.dataset.monogram;
      if (subEl) subEl.textContent = el.dataset.domain;
      if (previewBox && idx !== lastHoveredRowIdx) {
        previewBox.style.transform = "scale(0.95)";
        requestAnimationFrame(function () {
          previewBox.style.transform = "scale(1)";
        });
      }
      if (playAudio && idx !== lastHoveredRowIdx && !globalPointerDown) {
        window.SiteSound && window.SiteSound.rowTick(idx);
      }
      lastHoveredRowIdx = idx;
    }

    list.addEventListener("mouseleave", function () {
      lastHoveredRowIdx = -1;
    });

    rows.forEach(function (r, idx) {
      r.addEventListener("mouseenter", function () { activateRow(r, idx, true); });
      r.addEventListener("focus", function () { activateRow(r, idx, true); });
    });
  }

  function renderWorkSection() {
    const stream = document.getElementById("work-stream");
    const jumpWrap = document.getElementById("work-rail-jump");
    if (!stream) return;

    stream.innerHTML = DATA.flagships.map(function (cs, idx) {
      const pills = cs.disciplines.map(function (d) {
        return '<span class="discipline-pill">' + escapeHtml(d) + "</span>";
      }).join("");

      const metricsHtml = cs.metrics.map(function (m) {
        return (
          "<div>" +
          '<div class="case-metric__val">' + escapeHtml(m.value) + "</div>" +
          '<div class="case-metric__sub">' + escapeHtml(pick(m.label)) + "</div>" +
          "</div>"
        );
      }).join("");

      return (
        '<article class="case-block" id="case-' + cs.slug + '" data-case-index="' + idx + '">' +
        '<div class="case-block__mobile-head">' +
        '<span class="section-kicker">' + cs.index + " / 05 · " + escapeHtml(cs.domain) + "</span>" +
        '<h3 class="work-rail__title">' + escapeHtml(pick(cs.title)) + "</h3>" +
        '<p class="work-rail__desc">' + escapeHtml(pick(cs.shortDesc)) + "</p>" +
        '<div class="work-rail__links">' +
        horizonBtnHtml(t("btn_case_study"), { variant: "light", size: "sm", href: resolvePath("case-study/?slug=" + cs.slug) }) +
        horizonBtnHtml(t("btn_live_demo"), { variant: "ghost-dark", size: "sm", href: cs.demo, external: true }) +
        "</div>" +
        "</div>" +
        '<div class="case-media-row">' +
        '<figure class="case-frame">' +
        stageHtml({
          theme: "dark",
          src: resolvePath(cs.heroImg),
          alt: pick(cs.title),
          urlLabel: shortUrlLabel(cs.demo, cs.slug),
          tag: cs.index + " / 05",
        }) +
        "</figure>" +
        '<div class="case-side-copy">' +
        "<p>" + escapeHtml(pick(cs.sideNarrative)) + "</p>" +
        '<div class="discipline-pills">' + pills + "</div>" +
        "</div>" +
        "</div>" +
        '<div class="case-result-row">' +
        '<figure class="case-frame">' +
        stageHtml({
          theme: "dark",
          src: resolvePath(cs.detailImg),
          alt: cs.detailCaption,
          urlLabel: cs.detailCaption,
          tag: "LIVE UI",
        }) +
        "</figure>" +
        '<div class="case-metrics">' +
        '<div class="case-metric__kicker">' + (currentLang === "id" ? "ARSITEKTUR & CAKUPAN" : "ARCHITECTURE & SCOPE") + "</div>" +
        metricsHtml +
        "</div>" +
        "</div>" +
        "</article>"
      );
    }).join("");

    if (jumpWrap) {
      jumpWrap.innerHTML = DATA.flagships.map(function (cs, idx) {
        return '<button type="button" class="work-jump-dot' + (idx === activeCaseIndex ? " is-active" : "") + '" data-jump-case="' + idx + '">' + cs.index + "</button>";
      }).join("");
      jumpWrap.querySelectorAll("[data-jump-case]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const idx = Number(btn.dataset.jumpCase);
          window.SiteSound && window.SiteSound.dialDetent(idx);
          const el = document.querySelector('[data-case-index="' + idx + '"]');
          if (el) scrollToTarget(el);
        });
      });
    }

    updateWorkRail(activeCaseIndex);
    observeCaseBlocks();
  }

  function updateWorkRail(idx) {
    activeCaseIndex = idx;
    const cs = DATA.flagships[idx];
    if (!cs) return;
    const counter = document.getElementById("rail-counter");
    const title = document.getElementById("rail-title");
    const desc = document.getElementById("rail-desc");
    const links = document.getElementById("rail-links");
    const fill = document.getElementById("rail-progress-fill");
    if (counter) counter.textContent = cs.index + " / 0" + DATA.flagships.length + " · " + cs.domain;
    if (title) title.textContent = pick(cs.title);
    if (desc) desc.textContent = pick(cs.shortDesc);
    if (links) {
      links.innerHTML =
        horizonBtnHtml(t("btn_case_study"), { variant: "light", size: "sm", href: resolvePath("case-study/?slug=" + cs.slug) }) +
        horizonBtnHtml(t("btn_live_demo"), { variant: "ghost-dark", size: "sm", href: cs.demo, external: true }) +
        horizonBtnHtml(t("btn_source"), { variant: "ghost-dark", size: "sm", href: cs.repo, external: true });
    }
    if (fill) fill.style.width = ((idx + 1) / DATA.flagships.length) * 100 + "%";
    document.querySelectorAll("[data-jump-case]").forEach(function (b) {
      b.classList.toggle("is-active", Number(b.dataset.jumpCase) === idx);
    });
  }

  let caseObserver = null;
  function observeCaseBlocks() {
    if (caseObserver) caseObserver.disconnect();
    const blocks = document.querySelectorAll(".case-block");
    if (!blocks.length || !("IntersectionObserver" in window)) return;
    caseObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.caseIndex);
          if (!Number.isNaN(idx) && idx !== activeCaseIndex) {
            updateWorkRail(idx);
            window.SiteSound && window.SiteSound.dialDetent(idx);
          }
        }
      });
    }, { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 });
    blocks.forEach(function (b) { caseObserver.observe(b); });
  }

  /* =========================================================
     8. MILESTONES, FAQ, DRAWERS & SUBPAGES
     ========================================================= */
  function renderMilestone() {
    const m = DATA.milestones[milestoneIndex];
    const kicker = document.getElementById("milestone-kicker");
    const idxEl = document.getElementById("milestone-idx");
    const quote = document.getElementById("milestone-quote");
    const src = document.getElementById("milestone-source");
    const sub = document.getElementById("milestone-sub");
    if (!quote || !m) return;
    kicker.textContent = pick(m.kicker);
    idxEl.textContent = (milestoneIndex + 1) + " / " + DATA.milestones.length;
    quote.textContent = pick(m.quote);
    src.textContent = m.source;
    sub.textContent = pick(m.sub);
  }

  function renderFaq() {
    const tabsWrap = document.getElementById("faq-tabs");
    const listWrap = document.getElementById("faq-list");
    if (!tabsWrap || !listWrap) return;

    const cats = [
      { id: "internship", label: t("faq_tab_internship") },
      { id: "technical", label: t("faq_tab_technical") },
      { id: "projects", label: t("faq_tab_projects") },
      { id: "availability", label: t("faq_tab_availability") },
    ];

    tabsWrap.innerHTML = cats.map(function (c) {
      return '<button type="button" class="faq-tab" role="tab" aria-selected="' + (c.id === faqCategory ? "true" : "false") + '" data-faq-cat="' + c.id + '">' + escapeHtml(c.label) + "</button>";
    }).join("");

    tabsWrap.querySelectorAll(".faq-tab").forEach(function (btn, tabIdx) {
      btn.addEventListener("click", function () {
        window.SiteSound && window.SiteSound.tabStep(tabIdx);
        faqCategory = btn.dataset.faqCat;
        renderFaq();
      });
    });

    const items = DATA.faqs[faqCategory] || [];
    listWrap.innerHTML = items.map(function (item, idx) {
      const open = idx === 0;
      return (
        '<div class="faq-item' + (open ? " is-open" : "") + '">' +
        '<button type="button" class="faq-trigger" aria-expanded="' + (open ? "true" : "false") + '">' +
        "<span>" + escapeHtml(pick(item.q)) + "</span>" +
        '<span class="faq-trigger__icon" aria-hidden="true"></span>' +
        "</button>" +
        '<div class="faq-panel"><div class="faq-panel__inner"><p>' + escapeHtml(pick(item.a)) + "</p></div></div>" +
        "</div>"
      );
    }).join("");

    listWrap.querySelectorAll(".faq-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const item = btn.closest(".faq-item");
        const willOpen = !item.classList.contains("is-open");
        window.SiteSound && window.SiteSound.tabStep(willOpen ? 3 : 0);
        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
    });
  }

  function openDrawer(name, triggerEl) {
    const scrim = document.getElementById("drawer-scrim");
    const target = document.getElementById("drawer-" + name);
    if (!target || !scrim) return;
    closeAllOverlays(true);
    const fromMobileNav = Boolean(triggerEl && triggerEl.closest && triggerEl.closest("#mobile-nav"));
    lastTrigger = fromMobileNav ? (document.getElementById("mobile-menu-open") || null) : (triggerEl || document.activeElement);
    activeDrawer = target;
    scrim.classList.add("is-open");
    target.classList.add("is-open");
    target.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    window.SiteSound && window.SiteSound.drawer();

    if (name === "archive") renderArchiveBody();
    if (name === "contact") renderContactBody();

    const closeBtn = target.querySelector(".drawer__close");
    if (closeBtn) closeBtn.focus();
    const lens = document.getElementById("cursor-lens");
    if (lens) lens.classList.remove("is-details", "is-interactive");
  }

  function closeAllOverlays(silent) {
    const scrim = document.getElementById("drawer-scrim");
    const hadOpen = Boolean(document.querySelector(".drawer.is-open, .mobile-nav.is-open, .lightbox.is-open"));
    if (scrim) scrim.classList.remove("is-open");
    document.querySelectorAll(".drawer, .mobile-nav, .lightbox").forEach(function (el) {
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    if (!silent && hadOpen) {
      window.SiteSound && window.SiteSound.drawerClose();
    }
    if (!silent && lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    activeDrawer = null;
  }

  function renderArchiveBody() {
    const body = document.getElementById("drawer-archive-body");
    if (!body) return;
    const isProj = archiveTab === "projects";

    const projCats = [
      { id: "all", label: currentLang === "id" ? "Semua (31)" : "All (31)" },
      { id: "systems", label: currentLang === "id" ? "Sistem & ERP" : "Systems & ERP" },
      { id: "data", label: currentLang === "id" ? "Data & BI" : "Data & BI" },
      { id: "web", label: "Web Apps" },
    ];
    const certCats = [
      { id: "all", label: currentLang === "id" ? "Semua (64)" : "All (64)" },
      { id: "data", label: "Data & BI (35)" },
      { id: "keamanan", label: currentLang === "id" ? "Keamanan TI (16)" : "Security (16)" },
      { id: "marketing", label: "Digital & E-Com (8)" },
      { id: "enterprise", label: "Enterprise (5)" },
    ];
    const chips = isProj ? projCats : certCats;
    const activeCat = isProj ? projCat : certCat;

    body.innerHTML =
      '<div class="drawer-tabs" role="tablist">' +
      '<button type="button" class="faq-tab" role="tab" aria-selected="' + (isProj ? "true" : "false") + '" data-archive-tab="projects">' + escapeHtml(t("tab_projects")) + "</button>" +
      '<button type="button" class="faq-tab" role="tab" aria-selected="' + (!isProj ? "true" : "false") + '" data-archive-tab="certs">' + escapeHtml(t("tab_certs")) + "</button>" +
      "</div>" +
      '<input type="search" id="archive-search" class="drawer-search" placeholder="' + escapeHtml(isProj ? t("search_projects") : t("search_certs")) + '" aria-label="Search archive">' +
      '<div class="drawer-filters">' +
      chips.map(function (c) {
        return '<button type="button" class="filter-chip' + (c.id === activeCat ? " is-active" : "") + '" data-filter-cat="' + c.id + '">' + escapeHtml(c.label) + "</button>";
      }).join("") +
      "</div>" +
      '<div id="archive-count" class="section-kicker section-kicker--light"></div>' +
      '<div id="archive-list" class="archive-list"></div>';

    body.querySelectorAll("[data-archive-tab]").forEach(function (b, tabIdx) {
      b.addEventListener("click", function () {
        window.SiteSound && window.SiteSound.tabStep(tabIdx);
        archiveTab = b.dataset.archiveTab;
        archiveQuery = "";
        renderArchiveBody();
      });
    });

    body.querySelectorAll("[data-filter-cat]").forEach(function (b, chipIdx) {
      b.addEventListener("click", function () {
        window.SiteSound && window.SiteSound.tabStep(chipIdx);
        if (isProj) projCat = b.dataset.filterCat;
        else certCat = b.dataset.filterCat;
        renderArchiveBody();
      });
    });

    const input = document.getElementById("archive-search");
    input.value = archiveQuery;
    input.addEventListener("input", function () {
      archiveQuery = input.value;
      paintArchiveRows(archiveQuery);
    });
    paintArchiveRows(archiveQuery);
  }

  function paintArchiveRows(query) {
    const list = document.getElementById("archive-list");
    const countEl = document.getElementById("archive-count");
    if (!list) return;
    const q = (query || "").trim().toLowerCase();

    if (archiveTab === "projects") {
      const items = DATA.projects.filter(function (p) {
        if (projCat !== "all" && p.cat !== projCat) return false;
        if (!q) return true;
        const hay = (p.title.en + " " + p.title.id + " " + p.summary.en + " " + p.summary.id + " " + p.tags.join(" ")).toLowerCase();
        return hay.includes(q);
      });
      countEl.textContent = items.length + " / " + DATA.projects.length + (currentLang === "id" ? " proyek ditampilkan" : " projects shown");
      list.innerHTML = items.map(function (p) {
        const flagship = DATA.flagships.find(function (f) { return f.repo && f.repo === p.repo; });
        let links = "";
        if (flagship) links += '<a href="' + resolvePath("case-study/?slug=" + flagship.slug) + '">' + escapeHtml(t("btn_case_study")) + " &#8599;</a>";
        if (p.demo) links += '<a href="' + escapeHtml(p.demo) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t("btn_live_demo")) + " &#8599;</a>";
        if (p.repo) links += '<a href="' + escapeHtml(p.repo) + '" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>';
        const tags = p.tags.slice(0, 4).map(function (tg) {
          return '<span class="discipline-pill discipline-pill--light">' + escapeHtml(tg) + "</span>";
        }).join("");
        return (
          '<article class="archive-row">' +
          '<div class="archive-row__top"><h4 class="archive-row__title"><span class="archive-row__idx">' + p.index + "</span>" + escapeHtml(pick(p.title)) + "</h4></div>" +
          '<p class="archive-row__desc">' + escapeHtml(pick(p.summary)) + "</p>" +
          '<div class="archive-row__foot"><div class="discipline-pills">' + tags + '</div><div class="archive-row__links">' + links + "</div></div>" +
          "</article>"
        );
      }).join("");
    } else {
      const items = DATA.certificates.filter(function (c) {
        if (certCat !== "all" && c.category !== certCat) return false;
        if (!q) return true;
        const hay = (c.title + " " + c.issuer + " " + c.type + " " + c.date).toLowerCase();
        return hay.includes(q);
      });
      countEl.textContent = items.length + " / " + DATA.certificates.length + (currentLang === "id" ? " sertifikat ditampilkan" : " certificates shown");
      list.innerHTML = items.map(function (c) {
        return (
          '<article class="archive-row">' +
          '<div class="archive-row__top"><h4 class="archive-row__title"><span class="archive-row__idx">' + c.index + "</span>" + escapeHtml(c.title) + "</h4></div>" +
          '<div class="archive-row__foot"><span class="archive-row__desc">' + escapeHtml(c.issuer) + (c.date ? " · " + escapeHtml(c.date) : "") + "</span>" +
          (c.url ? '<div class="archive-row__links"><a href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener noreferrer">Verify &#8599;</a></div>' : "") +
          "</div></article>"
        );
      }).join("");
    }
  }

  function renderContactBody() {
    const body = document.getElementById("drawer-contact-body");
    if (!body) return;
    const p = DATA.profile;
    const wib = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());

    body.innerHTML =
      '<div class="contact-block">' +
      '<div class="contact-block__kicker">' + (currentLang === "id" ? "UNDUH CV TERBARU (PDF)" : "LATEST CV DOWNLOADS (PDF)") + "</div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:10px">' +
      horizonBtnHtml("CV English (ATS PDF)", { variant: "dark", size: "sm", href: resolvePath(p.cv.en), download: true }) +
      horizonBtnHtml("CV Bahasa Indonesia (ATS PDF)", { variant: "ghost-light", size: "sm", href: resolvePath(p.cv.id), download: true }) +
      horizonBtnHtml("CV Formal + Photo (PDF)", { variant: "ghost-light", size: "sm", href: resolvePath(p.cv.photo), download: true }) +
      "</div></div>" +
      '<div class="contact-block">' +
      '<div class="contact-block__kicker">' + (currentLang === "id" ? "EMAIL LANGSUNG" : "DIRECT EMAIL") + "</div>" +
      '<div class="contact-row"><div><div style="font-weight:600;font-size:14.5px">' + escapeHtml(p.email) + '</div><div style="font-size:12.5px;color:#595959">' + (currentLang === "id" ? "Email utama (respons cepat)" : "Primary email") + '</div></div><button type="button" class="copy-btn" data-copy="' + escapeHtml(p.email) + '">' + escapeHtml(t("copy")) + "</button></div>" +
      '<div class="contact-row"><div><div style="font-weight:600;font-size:14.5px">' + escapeHtml(p.campusEmail) + '</div><div style="font-size:12.5px;color:#595959">' + (currentLang === "id" ? "Email akademik UDINUS" : "UDINUS academic email") + '</div></div><button type="button" class="copy-btn" data-copy="' + escapeHtml(p.campusEmail) + '">' + escapeHtml(t("copy")) + "</button></div>" +
      "</div>" +
      '<div class="contact-block">' +
      '<div class="contact-block__kicker">' + (currentLang === "id" ? "PROFIL & LOKASI" : "PROFILES & LOCATION") + "</div>" +
      '<div class="contact-row"><span>LinkedIn</span><a href="' + escapeHtml(p.linkedin) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-family:var(--font-mono);font-size:12px">muhammad-sultan-hafidz-herawan &#8599;</a></div>' +
      '<div class="contact-row"><span>GitHub</span><a href="' + escapeHtml(p.github) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-family:var(--font-mono);font-size:12px">github.com/E6nola &#8599;</a></div>' +
      '<div class="contact-row"><span>' + (currentLang === "id" ? "Domisili & Waktu" : "Location & Local Time") + '</span><span style="font-family:var(--font-mono);font-size:12px">Semarang · ' + wib + " WIB</span></div>" +
      "</div>";

    body.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const val = btn.dataset.copy;
        window.SiteSound && window.SiteSound.confirm();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(function () {});
        }
        btn.textContent = t("copied");
        setTimeout(function () { btn.textContent = t("copy"); }, 1600);
      });
    });
  }

  function renderGalleryPage() {
    const grid = document.getElementById("gallery-grid");
    const filters = document.getElementById("gallery-filters");
    if (!grid) return;

    let activeCat = "all";
    const cats = [
      { id: "all", label: currentLang === "id" ? "Semua (10)" : "All (10)" },
      { id: "systems", label: currentLang === "id" ? "Sistem & Audit" : "Systems & Audit" },
      { id: "data", label: "Data & SQL" },
      { id: "web", label: "Web Apps" },
    ];

    function paint() {
      if (filters) {
        filters.innerHTML = cats.map(function (c) {
          return '<button type="button" class="discipline-pill" style="cursor:pointer;background:' + (c.id === activeCat ? "#ffffff" : "transparent") + ";color:" + (c.id === activeCat ? "#111111" : "#c8c8c8") + '" data-gal-cat="' + c.id + '">' + escapeHtml(c.label) + "</button>";
        }).join("");
        filters.querySelectorAll("[data-gal-cat]").forEach(function (b, chipIdx) {
          b.addEventListener("click", function () {
            window.SiteSound && window.SiteSound.tabStep(chipIdx);
            activeCat = b.dataset.galCat;
            paint();
          });
        });
      }
      const items = DATA.gallery.filter(function (g) { return activeCat === "all" || g.cat === activeCat; });
      grid.innerHTML = items.map(function (g, i) {
        return (
          '<article class="gallery-card">' +
          '<button type="button" class="gallery-card__img-btn" data-cursor="details" data-lb-src="' + resolvePath(g.img) + '" data-lb-cap="' + escapeHtml(pick(g.title)) + '">' +
          stageHtml({
            theme: "dark",
            extraClass: "stage-canvas--compact",
            compact: true,
            src: resolvePath(g.img),
            alt: pick(g.title),
            urlLabel: shortUrlLabel(g.demo, g.title.en),
            tag: String(i + 1).padStart(2, "0"),
          }) +
          "</button>" +
          '<div class="gallery-card__meta">' +
          '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px">' +
          '<h3 class="gallery-card__title">' + escapeHtml(pick(g.title)) + "</h3>" +
          '<span class="section-kicker">' + String(i + 1).padStart(2, "0") + "</span>" +
          "</div>" +
          '<p class="gallery-card__desc">' + escapeHtml(pick(g.desc)) + "</p>" +
          '<div class="work-rail__links">' +
          (g.caseStudy ? horizonBtnHtml(t("btn_case_study"), { variant: "light", size: "sm", href: resolvePath(g.caseStudy) }) : "") +
          horizonBtnHtml(t("btn_live_demo"), { variant: "ghost-dark", size: "sm", href: g.demo, external: true }) +
          horizonBtnHtml(t("btn_source"), { variant: "ghost-dark", size: "sm", href: g.repo, external: true }) +
          "</div></div></article>"
        );
      }).join("");

      grid.querySelectorAll("[data-lb-src]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          openLightbox(btn.dataset.lbSrc, btn.dataset.lbCap, btn);
        });
      });
    }

    paint();
  }

  function openLightbox(src, caption, triggerEl) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-cap");
    if (!lb || !img) return;
    lastTrigger = triggerEl || document.activeElement;
    img.src = src;
    img.alt = caption || "";
    if (cap) cap.textContent = caption || "";
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    window.SiteSound && window.SiteSound.drawerOpen();
    const lbClose = lb.querySelector("[data-close-overlay]");
    if (lbClose) lbClose.focus();
    const lens = document.getElementById("cursor-lens");
    if (lens) lens.classList.remove("is-details", "is-interactive");
  }

  function renderCaseStudyPage() {
    const mount = document.getElementById("cs-mount");
    if (!mount) return;
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug") || DATA.flagships[0].slug;
    const idx = Math.max(0, DATA.flagships.findIndex(function (f) { return f.slug === slug; }));
    const cs = DATA.flagships[idx];
    const nextCs = DATA.flagships[(idx + 1) % DATA.flagships.length];

    document.title = pick(cs.title) + " | Sultan Herawan";
    const heroTitle = document.getElementById("cs-title");
    const heroLead = document.getElementById("cs-lead");
    const heroKicker = document.getElementById("cs-kicker");
    const heroActions = document.getElementById("cs-hero-actions");

    if (heroKicker) heroKicker.textContent = "CASE STUDY " + cs.index + " / 05 · " + cs.domain.toUpperCase();
    if (heroTitle) heroTitle.textContent = pick(cs.title);
    if (heroLead) heroLead.textContent = pick(cs.shortDesc);
    if (heroActions) {
      heroActions.innerHTML =
        horizonBtnHtml(t("btn_live_demo"), { variant: "light", size: "lg", href: cs.demo, external: true }) +
        horizonBtnHtml("GitHub Repository", { variant: "ghost-dark", size: "lg", href: cs.repo, external: true });
    }

    const pills = cs.disciplines.map(function (d) {
      return '<span class="discipline-pill discipline-pill--light">' + escapeHtml(d) + "</span>";
    }).join("");

    const bullets = pick(cs.deepDive.highlights).map(function (b) {
      return "<li>" + escapeHtml(b) + "</li>";
    }).join("");

    const metrics = cs.metrics.map(function (m) {
      return (
        '<div class="spec-card">' +
        '<div style="font-family:var(--font-tight);font-size:26px;font-weight:600;letter-spacing:-0.03em">' + escapeHtml(m.value) + "</div>" +
        '<div class="spec-card__meta" style="margin-top:6px">' + escapeHtml(pick(m.label)) + "</div>" +
        "</div>"
      );
    }).join("");

    mount.innerHTML =
      '<aside class="cs-sidebar">' +
      '<div class="cs-fact"><div class="cs-fact__label">' + (currentLang === "id" ? "PERAN" : "ROLE") + '</div><div class="cs-fact__val">' + escapeHtml(pick(cs.deepDive.role)) + "</div></div>" +
      '<div class="cs-fact"><div class="cs-fact__label">STACK</div><div class="cs-fact__val">' + escapeHtml(cs.deepDive.stack) + "</div></div>" +
      '<div class="cs-fact"><div class="cs-fact__label">' + (currentLang === "id" ? "BIDANG" : "DISCIPLINES") + '</div><div class="discipline-pills" style="margin-top:8px">' + pills + "</div></div>" +
      '<div class="cs-fact"><div class="cs-fact__label">' + (currentLang === "id" ? "TAUTAN" : "LINKS") + '</div><div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;font-family:var(--font-mono);font-size:12.5px">' +
      '<a href="' + escapeHtml(cs.demo) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline">' + escapeHtml(t("btn_live_demo")) + " &#8599;</a>" +
      '<a href="' + escapeHtml(cs.repo) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline">GitHub Repo &#8599;</a>' +
      '<a href="' + BASE + '#work" style="text-decoration:underline">' + (currentLang === "id" ? "Kembali ke semua studi kasus" : "Back to all case studies") + "</a>" +
      "</div></div></aside>" +
      '<div class="cs-main">' +
      '<figure class="case-frame">' +
      stageHtml({
        theme: "light",
        eager: true,
        src: resolvePath(cs.heroImg),
        alt: pick(cs.title),
        urlLabel: shortUrlLabel(cs.demo, cs.slug),
        tag: "01",
      }) +
      "</figure>" +
      '<section class="cs-section"><h2>' + (currentLang === "id" ? "01. Masalah Operasional" : "01. Operational Problem") + "</h2><p>" + escapeHtml(pick(cs.deepDive.problem)) + "</p></section>" +
      '<section class="cs-section"><h2>' + (currentLang === "id" ? "02. Arsitektur & Model Data" : "02. Architecture & Data Model") + "</h2><p>" + escapeHtml(pick(cs.deepDive.architecture)) + '</p><div class="spec-grid">' + metrics + "</div></section>" +
      '<figure class="case-frame">' +
      stageHtml({
        theme: "light",
        src: resolvePath(cs.detailImg),
        alt: cs.detailCaption,
        urlLabel: cs.detailCaption,
        tag: "02",
      }) +
      "</figure>" +
      '<section class="cs-section"><h2>' + (currentLang === "id" ? "03. Poin Implementasi Kunci" : "03. Key Implementation Details") + '</h2><ul class="cs-bullets">' + bullets + "</ul></section>" +
      '<div style="padding-top:28px;border-top:1px solid var(--line-on-white);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">' +
      '<div><div class="section-kicker section-kicker--light">' + (currentLang === "id" ? "STUDI KASUS BERIKUTNYA" : "NEXT CASE STUDY") + '</div><div style="font-size:22px;font-weight:600;margin-top:4px">' + escapeHtml(pick(nextCs.title)) + "</div></div>" +
      horizonBtnHtml(currentLang === "id" ? "Buka Studi Kasus" : "Read Next", { variant: "dark", size: "lg", href: resolvePath("case-study/?slug=" + nextCs.slug) }) +
      "</div></div>";
  }

  /* =========================================================
     9. MOTION & LANGUAGE CONTROLLERS
     ========================================================= */
  function applyMotionMode() {
    document.documentElement.dataset.motion = motionEnabled ? "full" : "reduced";
    try { localStorage.setItem("sultan.motion", motionEnabled ? "full" : "reduced"); } catch (_) {}
    const mBtn = document.getElementById("motion-toggle");
    if (mBtn) {
      mBtn.setAttribute("aria-pressed", motionEnabled ? "true" : "false");
      mBtn.querySelector("span").textContent = motionEnabled ? "FX" : "OFF";
    }
    reelPaused = !motionEnabled;
    initLenis();
    initCursorLens();
    renderHeroReel();
    scheduleReel();
    if (typeof window.__refreshScrollChoreo === "function") window.__refreshScrollChoreo();
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    try { localStorage.setItem("lang", currentLang); } catch (_) {}

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const val = t(el.dataset.i18n);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-en][data-id]").forEach(function (el) {
      const val = currentLang === "id" ? el.dataset.id : el.dataset.en;
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-btn]").forEach(function (el) {
      const val = t(el.dataset.i18nBtn);
      if (val) {
        el.querySelectorAll(".btn-horizon__base > span:first-child, .btn-horizon__reveal > span:first-child").forEach(function (sp) {
          sp.textContent = val;
        });
      }
    });

    const activeCv = resolvePath(DATA.profile.cv[currentLang] || DATA.profile.cv.en);
    document.querySelectorAll("[data-cv-link]").forEach(function (a) {
      a.setAttribute("href", activeCv);
    });

    ["step1", "step2", "step3"].forEach(function (prefix) {
      const wrap = document.getElementById(prefix + "-pills");
      const pills = t(prefix + "_pills");
      if (wrap && Array.isArray(pills)) {
        wrap.innerHTML = pills.map(function (p) {
          return '<span class="discipline-pill discipline-pill--light">' + escapeHtml(p) + "</span>";
        }).join("");
      }
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.querySelector("span").textContent = currentLang === "en" ? "EN / ID" : "ID / EN";
      langBtn.setAttribute("aria-label", currentLang === "en" ? "Switch to Bahasa Indonesia" : "Switch to English");
    }

    buildWordChoreographyDOM();
    renderHeroReel();
    renderStatPager();
    renderWorkSection();
    renderMilestone();
    renderFaq();
    renderGalleryPage();
    renderCaseStudyPage();
    if (activeDrawer && activeDrawer.id === "drawer-archive") renderArchiveBody();
    if (activeDrawer && activeDrawer.id === "drawer-contact") renderContactBody();
    if (typeof window.__refreshScrollChoreo === "function") window.__refreshScrollChoreo();
  }

  function wireControls() {
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        window.SiteSound && window.SiteSound.tick();
        currentLang = currentLang === "en" ? "id" : "en";
        applyLanguage();
      });
    }

    const motionBtn = document.getElementById("motion-toggle");
    if (motionBtn) {
      motionBtn.addEventListener("click", function () {
        window.SiteSound && window.SiteSound.tick();
        motionEnabled = !motionEnabled;
        applyMotionMode();
      });
    }

    const soundControl = document.getElementById("sound-control");
    const soundBtn = document.getElementById("sound-toggle");
    const soundPopover = document.getElementById("sound-popover");
    const soundSlider = document.getElementById("sound-volume");
    const soundValEl = document.getElementById("sound-vol-val");

    if (soundBtn && window.SiteSound) {
      let popOpen = false;
      let idleTimer = null;
      let leaveTimer = null;
      let isDraggingSlider = false;
      let lastTickStep = -1;

      function clearPopTimers() {
        clearTimeout(idleTimer);
        clearTimeout(leaveTimer);
      }

      function hideSoundPopover() {
        if (!popOpen || !soundPopover) return;
        popOpen = false;
        isDraggingSlider = false;
        clearPopTimers();
        soundPopover.classList.remove("is-open");
        soundPopover.setAttribute("aria-hidden", "true");
      }

      function scheduleIdleHide(ms) {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(function () {
          if (!isDraggingSlider) hideSoundPopover();
        }, ms || 2600);
      }

      function showSoundPopover() {
        if (!soundPopover) return;
        popOpen = true;
        clearPopTimers();
        soundPopover.classList.add("is-open");
        soundPopover.setAttribute("aria-hidden", "false");
        scheduleIdleHide(2600);
      }

      function syncVolUi(vol) {
        const pct = Math.round(vol * 100);
        if (soundSlider) soundSlider.value = String(pct);
        if (soundValEl) soundValEl.textContent = pct + "%";
      }

      soundBtn.setAttribute("aria-pressed", window.SiteSound.isEnabled() ? "true" : "false");
      syncVolUi(window.SiteSound.getVolume());

      soundBtn.addEventListener("click", function () {
        const on = window.SiteSound.toggle();
        soundBtn.setAttribute("aria-pressed", on ? "true" : "false");
        if (on) {
          showSoundPopover();
        } else {
          hideSoundPopover();
        }
      });

      if (soundControl && soundPopover) {
        soundControl.addEventListener("pointerenter", function () {
          if (!popOpen) return;
          clearPopTimers();
        });
        soundControl.addEventListener("pointerleave", function () {
          if (!popOpen || isDraggingSlider) return;
          clearTimeout(leaveTimer);
          leaveTimer = setTimeout(hideSoundPopover, 420);
        });
        window.addEventListener("scroll", hideSoundPopover, { passive: true });
        window.addEventListener("wheel", hideSoundPopover, { passive: true });
        document.addEventListener("pointerdown", function (e) {
          if (popOpen && !soundControl.contains(e.target)) {
            hideSoundPopover();
          }
        }, true);
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && popOpen) hideSoundPopover();
        });
      }

      if (soundSlider) {
        soundSlider.addEventListener("pointerdown", function () {
          isDraggingSlider = true;
          clearPopTimers();
        });
        soundSlider.addEventListener("input", function () {
          const pct = Number(soundSlider.value);
          const vol = pct / 100;
          window.SiteSound.setVolume(vol);
          syncVolUi(vol);
          const stepBucket = Math.floor(pct / 6);
          if (stepBucket !== lastTickStep) {
            lastTickStep = stepBucket;
            window.SiteSound.volumeTick(vol);
          }
        });
        soundSlider.addEventListener("change", function () {
          isDraggingSlider = false;
          scheduleIdleHide(2000);
        });
        window.addEventListener("pointerup", function () {
          if (isDraggingSlider) {
            isDraggingSlider = false;
            scheduleIdleHide(2000);
          }
        }, { passive: true });
      }
    }

    initTactileAudioHandlers();

    document.querySelectorAll("[data-open-drawer]").forEach(function (el) {
      el.addEventListener("click", function () {
        const which = el.dataset.openDrawer;
        if (el.dataset.archiveTab) archiveTab = el.dataset.archiveTab;
        openDrawer(which, el);
      });
    });

    const scrim = document.getElementById("drawer-scrim");
    if (scrim) scrim.addEventListener("click", function () { closeAllOverlays(); });

    const lightbox = document.getElementById("lightbox");
    if (lightbox) {
      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) closeAllOverlays();
      });
    }

    document.querySelectorAll(".drawer__close, [data-close-overlay]").forEach(function (btn) {
      btn.addEventListener("click", function () { closeAllOverlays(); });
    });

    const mobileOpen = document.getElementById("mobile-menu-open");
    const mobileNav = document.getElementById("mobile-nav");
    if (mobileOpen && mobileNav) {
      mobileOpen.addEventListener("click", function () {
        window.SiteSound && window.SiteSound.drawer();
        lastTrigger = mobileOpen;
        mobileNav.classList.add("is-open");
        mobileNav.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        if (lenis) lenis.stop();
      });
    }

    document.querySelectorAll("[data-scroll-top]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.SiteSound && window.SiteSound.tick();
        scrollToTarget(0);
      });
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        const id = a.getAttribute("href");
        if (id && id.length > 1) {
          const target = document.querySelector(id);
          if (target) {
            e.preventDefault();
            closeAllOverlays(true);
            scrollToTarget(target);
          }
        }
      });
    });

    const spPrev = document.getElementById("stat-prev");
    const spNext = document.getElementById("stat-next");
    if (spPrev) spPrev.addEventListener("click", function () { statIndex = (statIndex + 1) % 2; window.SiteSound && window.SiteSound.tabStep(statIndex * 2); renderStatPager(); });
    if (spNext) spNext.addEventListener("click", function () { statIndex = (statIndex + 1) % 2; window.SiteSound && window.SiteSound.tabStep(statIndex * 2); renderStatPager(); });

    const msPrev = document.getElementById("ms-prev");
    const msNext = document.getElementById("ms-next");
    if (msPrev) msPrev.addEventListener("click", function () { milestoneIndex = (milestoneIndex - 1 + DATA.milestones.length) % DATA.milestones.length; window.SiteSound && window.SiteSound.tabStep(milestoneIndex); renderMilestone(); });
    if (msNext) msNext.addEventListener("click", function () { milestoneIndex = (milestoneIndex + 1) % DATA.milestones.length; window.SiteSound && window.SiteSound.tabStep(milestoneIndex); renderMilestone(); });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllOverlays();
    });

    const clockEl = document.getElementById("footer-clock");
    const liveTimeEl = document.getElementById("live-clock-time");
    const liveDateEl = document.getElementById("live-clock-date");
    if (clockEl || liveTimeEl) {
      const fmtTime = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      const fmtDate = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Jakarta",
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      function updateClock() {
        const d = new Date();
        const tStr = fmtTime.format(d);
        const dStr = fmtDate.format(d);
        if (liveTimeEl) liveTimeEl.textContent = "Semarang, Indonesia, " + tStr;
        if (liveDateEl) liveDateEl.textContent = dStr + " (GMT +07)";
        if (clockEl) clockEl.textContent = "Semarang · " + tStr + " WIB";
      }
      updateClock();
      setInterval(updateClock, 1000);
    }
  }

  function boot() {
    renderTrackIndex();
    wireControls();
    applyLanguage();
    initScrollChoreographies();
    applyMotionMode();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
