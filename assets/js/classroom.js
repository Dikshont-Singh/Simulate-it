/* ==========================================================================
   Simulate It
   Shared Classroom Helpers, Projector Mode & Dynamic Catalog Loader
   ========================================================================== */

(function () {
  "use strict";

  const PROJECTOR_STORAGE_KEY = "student-hope-projector-mode";
  const THEME_STORAGE_KEY = "simulate-it-theme";

  const ID_ICON_MAP = {
    "chemistry-ch01-unit-cells": "lattice",
    "chemistry-ch03-electrochemistry": "electrochem",
    "chemistry-ch04-vsepr": "molecule",
    "chemistry-ch07-titration": "titration",
    "math-ch10-vectors-products": "vectors",
    "math-ch11-conic-sections": "conic",
    "math-ch11-vectors-3d": "axes",
    "physics-ch04-magnetic-field": "magnet",
    "physics-ch10-ydse": "waves",
    "physics-ch11-photoelectric": "photon",
    "physics-ch12-carnot-engine": "carnot",
    "physics-ch12-rutherford": "atom",
    "physics-ch14-pn-diode": "diode",
    "physics-ch14-rectifier": "diode"
  };

  const DEFAULT_HELP = {
    title: "Welcome to Simulate It",
    explanation:
      "A concise classroom summary of the selected simulation will appear here.",
    derivation:
      "Key equations and step-by-step derivations for the selected topic will be displayed in this box.",
    conceptPlaceholder:
      "Bulleted key takeaways will appear here once you choose a card."
  };

  /* Minimal monochrome SVG icons for 16:9 placeholder thumbnails */
  const THUMB_ICONS = {
    diode:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="4" y1="24" x2="16" y2="24" />' +
      '<polygon points="16,13 30,24 16,35" />' +
      '<line x1="30" y1="13" x2="30" y2="35" />' +
      '<line x1="30" y1="24" x2="44" y2="24" />' +
      "</svg>",
    magnet:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M14 10v16a10 10 0 0 0 20 0V10" />' +
      '<line x1="10" y1="10" x2="18" y2="10" />' +
      '<line x1="30" y1="10" x2="38" y2="10" />' +
      '<path d="M18 18h-8" />' +
      '<path d="M38 18h-8" />' +
      "</svg>",
    molecule:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="24" cy="24" r="5" />' +
      '<circle cx="11" cy="14" r="3.5" />' +
      '<circle cx="37" cy="14" r="3.5" />' +
      '<circle cx="24" cy="39" r="3.5" />' +
      '<line x1="20" y1="21" x2="14" y2="16" />' +
      '<line x1="28" y1="21" x2="34" y2="16" />' +
      '<line x1="24" y1="29" x2="24" y2="35.5" />' +
      "</svg>",
    axes:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="24" y1="8" x2="24" y2="28" />' +
      '<line x1="24" y1="28" x2="40" y2="34" />' +
      '<line x1="24" y1="28" x2="8" y2="36" />' +
      '<polyline points="19,13 24,8 29,13" />' +
      '<polygon points="24,18 35,23 24,28 13,23" stroke-dasharray="3 3" />' +
      "</svg>",
    photon:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="36" y1="12" x2="36" y2="36" />' +
      '<path d="M8 18c3-4 6 4 9 0s6 4 9 0" />' +
      '<polyline points="21,14 27,18 21,22" />' +
      '<circle cx="29" cy="31" r="3" fill="currentColor" />' +
      '<line x1="24" y1="31" x2="12" y2="31" />' +
      '<polyline points="16,27 11,31 16,35" />' +
      "</svg>",
    waves:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="15" y1="8" x2="15" y2="16" />' +
      '<line x1="15" y1="21" x2="15" y2="27" />' +
      '<line x1="15" y1="32" x2="15" y2="40" />' +
      '<path d="M18 14a8 8 0 0 1 0 10" />' +
      '<path d="M21 10a13 13 0 0 1 0 18" />' +
      '<path d="M18 24a8 8 0 0 1 0 10" />' +
      '<path d="M21 20a13 13 0 0 1 0 18" />' +
      '<line x1="38" y1="8" x2="38" y2="40" />' +
      "</svg>",
    atom:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="24" cy="24" r="3.5" fill="currentColor" />' +
      '<ellipse cx="24" cy="24" rx="17" ry="6.5" />' +
      '<ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(60 24 24)" />' +
      '<ellipse cx="24" cy="24" rx="17" ry="6.5" transform="rotate(-60 24 24)" />' +
      "</svg>",
    lattice:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="10" y="16" width="20" height="20" rx="1" />' +
      '<rect x="18" y="10" width="20" height="20" rx="1" stroke-dasharray="2.5 2.5" />' +
      '<line x1="10" y1="16" x2="18" y2="10" />' +
      '<line x1="30" y1="16" x2="38" y2="10" />' +
      '<line x1="30" y1="36" x2="38" y2="30" />' +
      '<line x1="10" y1="36" x2="18" y2="30" stroke-dasharray="2.5 2.5" />' +
      '<circle cx="10" cy="16" r="2.6" fill="currentColor" stroke="none" />' +
      '<circle cx="30" cy="16" r="2.6" fill="currentColor" stroke="none" />' +
      '<circle cx="10" cy="36" r="2.6" fill="currentColor" stroke="none" />' +
      '<circle cx="30" cy="36" r="2.6" fill="currentColor" stroke="none" />' +
      '<circle cx="38" cy="10" r="2.6" fill="currentColor" stroke="none" />' +
      '<circle cx="38" cy="30" r="2.6" fill="currentColor" stroke="none" />' +
      '<circle cx="24" cy="23" r="3.4" fill="currentColor" stroke="none" />' +
      "</svg>",
    electrochem:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 24v13a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3V24" />' +
      '<path d="M26 24v13a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3V24" />' +
      '<line x1="5" y1="30" x2="22" y2="30" />' +
      '<line x1="26" y1="30" x2="43" y2="30" />' +
      '<line x1="10" y1="16" x2="10" y2="34" />' +
      '<line x1="38" y1="16" x2="38" y2="34" />' +
      '<path d="M10 16V9h28v7" />' +
      '<path d="M18 33V20a6 6 0 0 1 12 0v13" />' +
      "</svg>",
    titration:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="20" y="5" width="8" height="12" rx="1" />' +
      '<line x1="24" y1="17" x2="24" y2="23" />' +
      '<line x1="18" y1="13" x2="30" y2="13" />' +
      '<circle cx="24" cy="26.5" r="1.5" fill="currentColor" stroke="none" />' +
      '<path d="M20 29v4l-8 10a2 2 0 0 0 1.6 3.2h20.8A2 2 0 0 0 36 43l-8-10v-4" />' +
      '<line x1="16.5" y1="38" x2="31.5" y2="38" />' +
      "</svg>",
    vectors:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="12" y1="36" x2="12" y2="9" />' +
      '<polyline points="8,14 12,9 16,14" />' +
      '<line x1="12" y1="36" x2="36" y2="36" />' +
      '<polyline points="31,32 36,36 31,40" />' +
      '<line x1="12" y1="36" x2="39" y2="18" />' +
      '<polyline points="33,17.5 39,18 37.5,24" />' +
      '<path d="M20 36v-4.5h4" stroke-width="2" />' +
      '<line x1="12" y1="36" x2="26" y2="20" stroke-dasharray="3 3" stroke-width="1.8" opacity="0.7" />' +
      "</svg>",
    conic:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="11" y1="8" x2="37" y2="40" />' +
      '<line x1="37" y1="8" x2="11" y2="40" />' +
      '<ellipse cx="24" cy="8" rx="13" ry="3.2" />' +
      '<ellipse cx="24" cy="40" rx="13" ry="3.2" />' +
      '<ellipse cx="24" cy="17" rx="8.8" ry="3.2" transform="rotate(-18 24 17)" stroke-width="2.8" />' +
      "</svg>",
    carnot:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="24" y1="6" x2="24" y2="18" />' +
      '<line x1="19" y1="6" x2="29" y2="6" />' +
      '<path d="M13 13v22h22V13" />' +
      '<rect x="13" y="18" width="22" height="5" fill="currentColor" fill-opacity="0.25" />' +
      '<circle cx="19" cy="29" r="1.4" fill="currentColor" stroke="none" />' +
      '<circle cx="26" cy="27" r="1.4" fill="currentColor" stroke="none" />' +
      '<circle cx="29" cy="31" r="1.4" fill="currentColor" stroke="none" />' +
      '<line x1="11" y1="40" x2="37" y2="40" stroke-width="3" />' +
      '<polyline points="20,44 24,41 28,44" stroke-width="2" />' +
      "</svg>",
    default:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="24,6 40,15 40,33 24,42 8,33 8,15" />' +
      '<polyline points="8,15 24,24 40,15" />' +
      '<line x1="24" y1="24" x2="24" y2="42" />' +
      "</svg>"
  };

  /* ------------------------------------------------------------------------
     Dark / Light Theme Mode (shared across pages via localStorage)
     ------------------------------------------------------------------------ */
  function readStoredTheme() {
    try {
      const value = window.localStorage.getItem(THEME_STORAGE_KEY);
      return value === "dark" ? "dark" : "light";
    } catch (_err) {
      return "light";
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme === "dark" ? "dark" : "light");
    } catch (_err) {
      /* Ignore storage errors in restricted browsing contexts */
    }
  }

  function applyTheme(theme) {
    const normalized = theme === "dark" ? "dark" : "light";
    const isDark = normalized === "dark";
    document.documentElement.setAttribute("data-theme", normalized);

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.classList.toggle("is-dark", isDark);
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      const iconEl = toggleBtn.querySelector(".theme-toggle__icon");
      const labelEl = toggleBtn.querySelector(".theme-toggle__label");
      if (iconEl) iconEl.textContent = isDark ? "☀️" : "🌙";
      if (labelEl) labelEl.textContent = isDark ? "Light Mode" : "Dark Mode";
    }

    window.dispatchEvent(
      new CustomEvent("theme-change", { detail: { theme: normalized, isDark: isDark } })
    );
  }

  function initThemeMode() {
    const initial = readStoredTheme();
    applyTheme(initial);

    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     Projector Mode (shared across pages via localStorage)
     ------------------------------------------------------------------------ */
  function readStoredProjectorMode() {
    try {
      return window.localStorage.getItem(PROJECTOR_STORAGE_KEY) === "true";
    } catch (_err) {
      return false;
    }
  }

  function saveProjectorMode(enabled) {
    try {
      window.localStorage.setItem(PROJECTOR_STORAGE_KEY, String(enabled));
    } catch (_err) {
      /* Ignore storage errors in restricted browsing contexts */
    }
  }

  function applyProjectorMode(enabled) {
    const isOn = Boolean(enabled);
    document.documentElement.setAttribute("data-projector", String(isOn));
    if (document.body) {
      document.body.classList.toggle("projector-mode", isOn);
    }

    const toggleBtn = document.getElementById("projector-toggle");
    const stateBadge = document.getElementById("projector-state");

    if (toggleBtn) {
      toggleBtn.classList.toggle("is-active", isOn);
      toggleBtn.setAttribute("aria-pressed", String(isOn));
    }
    if (stateBadge) {
      stateBadge.textContent = isOn ? "On" : "Off";
    }

    window.dispatchEvent(
      new CustomEvent("projector-mode-change", { detail: { enabled: isOn } })
    );
  }

  function initProjectorMode() {
    const initial = readStoredProjectorMode();
    applyProjectorMode(initial);

    const toggleBtn = document.getElementById("projector-toggle");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", function () {
      const current =
        document.documentElement.getAttribute("data-projector") === "true";
      const next = !current;
      applyProjectorMode(next);
      saveProjectorMode(next);
    });
  }

  /* ------------------------------------------------------------------------
     Slider Scale Sync (aligns scale labels to true slider track positions)
     ------------------------------------------------------------------------ */
  function parseLeadingNumber(text) {
    if (!text) return NaN;
    const normalized = String(text)
      .trim()
      .replace(/^\u2212/, "-")
      .replace(/\s*\u2212\s*/, "-");
    const match = normalized.match(/^[+-]?\d+(?:\.\d+)?/);
    return match ? parseFloat(match[0]) : NaN;
  }

  function initSliderScales() {
    const scales = document.querySelectorAll(".slider-scale");
    if (!scales || scales.length === 0) return;

    scales.forEach(function (scale) {
      const slider = scale.previousElementSibling;
      if (!slider || slider.tagName !== "INPUT" || slider.type !== "range") return;

      const min = parseFloat(slider.min);
      const max = parseFloat(slider.max);
      if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) return;

      const spans = Array.prototype.slice.call(scale.children).filter(function (el) {
        return el.tagName === "SPAN";
      });
      if (spans.length < 3) return;

      scale.classList.add("is-synced");

      for (let i = 1; i < spans.length - 1; i++) {
        const span = spans[i];
        span.classList.add("slider-scale__mid");

        const explicit = span.getAttribute("data-tick");
        const tickVal =
          explicit !== null && explicit !== ""
            ? parseFloat(explicit)
            : parseLeadingNumber(span.textContent);

        if (Number.isFinite(tickVal) && span.id !== "freq-readout") {
          const ratio = Math.max(0, Math.min(1, (tickVal - min) / (max - min)));
          span.style.setProperty("--tick-pos", ratio.toFixed(6));
          span.classList.add("slider-scale__tick");
        } else {
          span.style.setProperty("--tick-pos", "0.5");
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Simulation Fullscreen Mode (shared across all simulation pages)
     ------------------------------------------------------------------------ */
  const ICON_EXPAND =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="15 3 21 3 21 9" />' +
    '<polyline points="9 21 3 21 3 15" />' +
    '<line x1="21" y1="3" x2="14" y2="10" />' +
    '<line x1="3" y1="21" x2="10" y2="14" />' +
    "</svg>";

  const ICON_COLLAPSE =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="4 14 10 14 10 20" />' +
    '<polyline points="20 10 14 10 14 4" />' +
    '<line x1="14" y1="10" x2="21" y2="3" />' +
    '<line x1="3" y1="21" x2="10" y2="14" />' +
    "</svg>";

  function getNativeFullscreenElement() {
    return (
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      null
    );
  }

  function isSimFullscreen() {
    return document.documentElement.getAttribute("data-sim-fullscreen") === "true";
  }

  function updateFullscreenButton(btn, isOn) {
    if (!btn) return;
    btn.classList.toggle("is-active", isOn);
    btn.setAttribute("aria-pressed", String(isOn));
    btn.setAttribute(
      "aria-label",
      isOn ? "Exit fullscreen mode" : "Enter fullscreen mode"
    );
    btn.title = isOn ? "Exit Fullscreen (Esc)" : "Fullscreen (Esc to exit)";
    btn.innerHTML = isOn ? ICON_COLLAPSE : ICON_EXPAND;
  }

  function notifyStageResize() {
    window.dispatchEvent(new Event("resize"));
    window.requestAnimationFrame(function () {
      window.dispatchEvent(new Event("resize"));
    });
    window.setTimeout(function () {
      window.dispatchEvent(new Event("resize"));
    }, 120);
  }

  function setSimFullscreen(enabled, options) {
    const opts = options || {};
    const syncNative = opts.syncNative !== false;
    const isOn = Boolean(enabled);

    document.documentElement.setAttribute("data-sim-fullscreen", String(isOn));
    if (document.body) {
      document.body.classList.toggle("sim-fullscreen", isOn);
    }

    const btn = document.getElementById("fullscreen-btn");
    updateFullscreenButton(btn, isOn);

    if (syncNative) {
      if (isOn && !getNativeFullscreenElement()) {
        const el = document.documentElement;
        const req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (typeof req === "function") {
          try {
            const result = req.call(el);
            if (result && typeof result.catch === "function") {
              result.catch(function () {
                /* CSS fullscreen fallback stays active */
              });
            }
          } catch (_err) {
            /* CSS fullscreen fallback stays active */
          }
        }
      } else if (!isOn && getNativeFullscreenElement()) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (typeof exit === "function") {
          try {
            const result = exit.call(document);
            if (result && typeof result.catch === "function") {
              result.catch(function () {});
            }
          } catch (_err) {}
        }
      }
    }

    window.dispatchEvent(
      new CustomEvent("sim-fullscreen-change", { detail: { enabled: isOn } })
    );
    notifyStageResize();
  }

  function initSimFullscreen() {
    const stageCard = document.querySelector(".stage-card");
    if (!stageCard) return;

    const actionsContainer = stageCard.querySelector(".stage-actions");
    if (!actionsContainer) return;

    let btn = document.getElementById("fullscreen-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "fullscreen-btn";
      btn.className = "fullscreen-btn";
      actionsContainer.appendChild(btn);
    }

    updateFullscreenButton(btn, isSimFullscreen());

    btn.addEventListener("click", function () {
      setSimFullscreen(!isSimFullscreen());
    });

    function handleNativeFullscreenChange() {
      if (!getNativeFullscreenElement() && isSimFullscreen()) {
        setSimFullscreen(false, { syncNative: false });
      } else {
        notifyStageResize();
      }
    }

    document.addEventListener("fullscreenchange", handleNativeFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleNativeFullscreenChange);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isSimFullscreen() && !getNativeFullscreenElement()) {
        setSimFullscreen(false, { syncNative: false });
      }
    });
  }

  /* Export shared helpers for simulation pages */
  const classroomAPI = {
    isProjectorMode: function () {
      return document.documentElement.getAttribute("data-projector") === "true";
    },
    setProjectorMode: function (enabled) {
      applyProjectorMode(enabled);
      saveProjectorMode(Boolean(enabled));
    },
    getTheme: function () {
      return document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    },
    isDarkMode: function () {
      return document.documentElement.getAttribute("data-theme") === "dark";
    },
    setTheme: function (theme) {
      applyTheme(theme);
      saveTheme(theme);
    },
    isFullscreen: isSimFullscreen,
    setFullscreen: setSimFullscreen,
    toggleFullscreen: function () {
      setSimFullscreen(!isSimFullscreen());
    },
    getStageBackgroundHex: function () {
      if (document.documentElement.getAttribute("data-projector") === "true") {
        return 0xffffff;
      }
      return document.documentElement.getAttribute("data-theme") === "dark"
        ? 0x0b1120
        : 0xf1f5f9;
    }
  };

  window.SimulateItClassroom = classroomAPI;
  window.StudentHopeClassroom = classroomAPI;

  /* Apply persisted theme & projector attributes immediately to avoid flicker */
  applyTheme(readStoredTheme());
  applyProjectorMode(readStoredProjectorMode());

  /* ------------------------------------------------------------------------
     Catalog State & DOM References (Landing Page)
     ------------------------------------------------------------------------ */
  const state = {
    simulations: [],
    classLevel: "All",
    subject: "All",
    chapter: "All",
    topic: "All",
    selectedId: null
  };

  function getRefs() {
    return {
      grid: document.getElementById("sim-grid"),
      count: document.getElementById("catalog-count"),
      emptyState: document.getElementById("empty-state"),
      emptyTitle: document.getElementById("empty-state-title"),
      emptyText: document.getElementById("empty-state-text"),
      errorState: document.getElementById("error-state"),
      errorMessage: document.getElementById("error-message"),
      classSelect: document.getElementById("class-filter"),
      subjectTabs: document.querySelectorAll(".tab-btn[data-subject]"),
      chapterSelect: document.getElementById("chapter-filter"),
      topicSelect: document.getElementById("topic-filter"),
      topicField: document.getElementById("topic-field"),
      clearBtn: document.getElementById("clear-filters"),
      emptyClearBtn: document.getElementById("empty-clear-btn"),
      helpBar: document.getElementById("help-bar"),
      helpTitle: document.getElementById("help-title"),
      helpReset: document.getElementById("help-reset"),
      helpMeta: document.getElementById("help-meta"),
      helpChapter: document.getElementById("help-chapter"),
      helpStatus: document.getElementById("help-status"),
      helpWelcome: document.getElementById("help-welcome"),
      helpExplanation: document.getElementById("help-explanation"),
      helpDerivationText: document.getElementById("help-derivation-text"),
      helpConcepts: document.getElementById("help-concepts")
    };
  }

  function normalizeClassNumber(value) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string") {
      const match = value.match(/\d+/);
      if (match) return parseInt(match[0], 10);
    }
    return 999;
  }

  function formatClassLabel(sim) {
    const num = normalizeClassNumber(sim.class);
    if (num !== 999) return "Class " + num;
    return sim.class ? String(sim.class) : "";
  }

  function getChapterNumber(sim) {
    if (typeof sim.chapterNumber === "number" && Number.isFinite(sim.chapterNumber)) {
      return sim.chapterNumber;
    }
    if (typeof sim.chapter === "string") {
      const match = sim.chapter.match(/\d+/);
      if (match) return parseInt(match[0], 10);
    }
    return 999;
  }

  function sortSimulationsAscending(list) {
    return list.slice().sort(function (a, b) {
      const classDiff = normalizeClassNumber(a.class) - normalizeClassNumber(b.class);
      if (classDiff !== 0) return classDiff;
      const chDiff = getChapterNumber(a) - getChapterNumber(b);
      if (chDiff !== 0) return chDiff;
      return String(a.title || "").localeCompare(String(b.title || ""));
    });
  }

  function isLiveStatus(status) {
    return typeof status === "string" && status.toLowerCase() === "live";
  }

  function getStatusLabel(status) {
    if (isLiveStatus(status)) return "Live";
    return status || "Coming Soon";
  }

  function getStatusClass(status) {
    if (isLiveStatus(status)) return "status-pill--live";
    return status === "In Development" ? "status-pill--dev" : "status-pill--soon";
  }

  function formatChapterShort(sim) {
    const cls = formatClassLabel(sim);
    const classPart = cls ? cls + " · " : "";
    const chNum = getChapterNumber(sim);
    const chPart = chNum !== 999 ? "Ch. " + chNum : sim.chapter || "";
    return classPart + chPart;
  }

  function getUniqueValues(items, key) {
    const seen = new Set();
    const result = [];
    items.forEach(function (item) {
      const value = item[key];
      if (value && !seen.has(value)) {
        seen.add(value);
        result.push(value);
      }
    });
    return result;
  }

  function getSortedChapters(items) {
    const chapterMap = new Map();
    items.forEach(function (sim) {
      if (!sim.chapter) return;
      const num = getChapterNumber(sim);
      if (!chapterMap.has(sim.chapter)) {
        chapterMap.set(sim.chapter, num);
      } else if (num < chapterMap.get(sim.chapter)) {
        chapterMap.set(sim.chapter, num);
      }
    });
    return Array.from(chapterMap.entries())
      .sort(function (a, b) {
        if (a[1] !== b[1]) return a[1] - b[1];
        return a[0].localeCompare(b[0]);
      })
      .map(function (entry) {
        return entry[0];
      });
  }

  function populateSelect(selectEl, allLabel, values, currentValue) {
    if (!selectEl) return "All";
    selectEl.innerHTML = "";

    const allOption = document.createElement("option");
    allOption.value = "All";
    allOption.textContent = allLabel;
    selectEl.appendChild(allOption);

    values.forEach(function (value) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      selectEl.appendChild(option);
    });

    const nextValue = values.includes(currentValue) ? currentValue : "All";
    selectEl.value = nextValue;
    return nextValue;
  }

  function syncFilterOptions(refs) {
    const byClassAndSubject = state.simulations.filter(function (sim) {
      if (
        state.classLevel !== "All" &&
        normalizeClassNumber(sim.class) !== normalizeClassNumber(state.classLevel)
      ) {
        return false;
      }
      if (state.subject !== "All" && sim.subject !== state.subject) return false;
      return true;
    });

    const chapters = getSortedChapters(byClassAndSubject);
    state.chapter = populateSelect(
      refs.chapterSelect,
      "All Chapters",
      chapters,
      state.chapter
    );

    const byChapter = byClassAndSubject.filter(function (sim) {
      return state.chapter === "All" || sim.chapter === state.chapter;
    });

    const hasAnyTopics = state.simulations.some(function (sim) {
      return Boolean(sim.topic);
    });
    if (refs.topicField) {
      refs.topicField.hidden = !hasAnyTopics;
    }

    if (hasAnyTopics) {
      const topics = getUniqueValues(byChapter, "topic").sort(function (a, b) {
        return a.localeCompare(b);
      });
      state.topic = populateSelect(
        refs.topicSelect,
        "All Topics",
        topics,
        state.topic
      );
    } else {
      state.topic = "All";
    }

    const hasActiveFilter =
      state.classLevel !== "All" ||
      state.subject !== "All" ||
      state.chapter !== "All" ||
      state.topic !== "All";
    if (refs.clearBtn) {
      refs.clearBtn.hidden = !hasActiveFilter;
    }
  }

  function getFilteredSimulations() {
    const filtered = state.simulations.filter(function (sim) {
      if (
        state.classLevel !== "All" &&
        normalizeClassNumber(sim.class) !== normalizeClassNumber(state.classLevel)
      ) {
        return false;
      }
      if (state.subject !== "All" && sim.subject !== state.subject) return false;
      if (state.chapter !== "All" && sim.chapter !== state.chapter) return false;
      if (state.topic !== "All" && sim.topic !== state.topic) return false;
      return true;
    });
    return sortSimulationsAscending(filtered);
  }

  /* ------------------------------------------------------------------------
     Help Bar Rendering
     ------------------------------------------------------------------------ */
  function getOrCreateHelpLaunch(refs) {
    let launchBtn = document.getElementById("help-launch");
    if (!launchBtn && refs.helpMeta && refs.helpMeta.parentNode) {
      launchBtn = document.createElement("a");
      launchBtn.id = "help-launch";
      launchBtn.className = "help-launch-btn";
      launchBtn.textContent = "Launch 3D Simulation →";
      launchBtn.hidden = true;
      refs.helpMeta.parentNode.insertBefore(launchBtn, refs.helpMeta.nextSibling);
    }
    return launchBtn;
  }

  function renderHelpBar(refs, sim) {
    const launchBtn = getOrCreateHelpLaunch(refs);

    if (!sim) {
      refs.helpTitle.textContent = DEFAULT_HELP.title;
      refs.helpReset.hidden = true;
      refs.helpMeta.hidden = true;
      if (launchBtn) launchBtn.hidden = true;
      refs.helpWelcome.hidden = false;

      refs.helpExplanation.textContent = DEFAULT_HELP.explanation;
      refs.helpExplanation.classList.add("help-section__body--muted");

      refs.helpDerivationText.textContent = DEFAULT_HELP.derivation;

      refs.helpConcepts.innerHTML = "";
      const li = document.createElement("li");
      li.className = "concept-list__placeholder";
      li.textContent = DEFAULT_HELP.conceptPlaceholder;
      refs.helpConcepts.appendChild(li);
      return;
    }

    refs.helpTitle.textContent = sim.title;
    refs.helpReset.hidden = false;
    refs.helpMeta.hidden = false;
    refs.helpWelcome.hidden = true;

    refs.helpChapter.textContent = sim.subject + " · " + formatChapterShort(sim);
    refs.helpStatus.textContent = getStatusLabel(sim.status);
    refs.helpStatus.className = "status-pill " + getStatusClass(sim.status);

    if (launchBtn) {
      if (isLiveStatus(sim.status) && sim.path) {
        launchBtn.href = sim.path;
        launchBtn.hidden = false;
      } else {
        launchBtn.hidden = true;
      }
    }

    refs.helpExplanation.textContent =
      sim.explanation || "Overview coming soon for this chapter.";
    refs.helpExplanation.classList.remove("help-section__body--muted");

    refs.helpDerivationText.textContent =
      sim.derivation ||
      sim.derivationPlaceholder ||
      "Key formulas and derivations for this topic will be added soon.";

    refs.helpConcepts.innerHTML = "";
    const concepts = Array.isArray(sim.concepts) ? sim.concepts : [];
    if (concepts.length === 0) {
      const li = document.createElement("li");
      li.className = "concept-list__placeholder";
      li.textContent = "Key takeaways for this topic are coming soon.";
      refs.helpConcepts.appendChild(li);
    } else {
      concepts.forEach(function (point) {
        const li = document.createElement("li");
        li.textContent = point;
        refs.helpConcepts.appendChild(li);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Simulation Card Rendering
     ------------------------------------------------------------------------ */
  function createSimCard(sim, isSelected, onSelect) {
    const live = isLiveStatus(sim.status) && Boolean(sim.path);

    const card = document.createElement("article");
    card.className =
      "sim-card" + (isSelected ? " is-selected" : "") + (live ? " is-live" : "");
    card.dataset.id = sim.id;

    const selectBtn = document.createElement("button");
    selectBtn.type = "button";
    selectBtn.className = "sim-card__select";
    selectBtn.setAttribute("aria-pressed", String(isSelected));

    /* 16:9 Placeholder Thumbnail */
    const thumb = document.createElement("div");
    thumb.className = "sim-card__thumb";

    const subjectChip = document.createElement("span");
    subjectChip.className = "sim-card__subject-chip";
    subjectChip.textContent = sim.subject;

    const iconWrap = document.createElement("span");
    iconWrap.className = "sim-card__icon";
    const iconKey = sim.icon || ID_ICON_MAP[sim.id] || "default";
    iconWrap.innerHTML = THUMB_ICONS[iconKey] || THUMB_ICONS.default;

    const previewLabel = document.createElement("span");
    previewLabel.className =
      "sim-card__preview-label" + (live ? " is-live" : "");
    previewLabel.textContent = live ? "Interactive 3D Ready" : "Preview Coming Soon";

    thumb.appendChild(subjectChip);
    thumb.appendChild(iconWrap);
    thumb.appendChild(previewLabel);

    /* Card Body */
    const body = document.createElement("div");
    body.className = "sim-card__body";

    const title = document.createElement("h2");
    title.className = "sim-card__title";
    title.textContent = sim.title;

    const topic = document.createElement("p");
    topic.className = "sim-card__topic";
    topic.textContent = sim.description || sim.topic || "";

    const metaRow = document.createElement("div");
    metaRow.className = "sim-card__footer";

    const chapterBadge = document.createElement("span");
    chapterBadge.className = "badge badge--chapter";
    chapterBadge.textContent = formatChapterShort(sim);

    const statusPill = document.createElement("span");
    statusPill.className = "status-pill " + getStatusClass(sim.status);
    statusPill.textContent = getStatusLabel(sim.status);

    metaRow.appendChild(chapterBadge);
    metaRow.appendChild(statusPill);

    body.appendChild(title);
    body.appendChild(topic);
    body.appendChild(metaRow);

    selectBtn.appendChild(thumb);
    selectBtn.appendChild(body);

    selectBtn.addEventListener("click", function () {
      onSelect(sim);
    });

    card.appendChild(selectBtn);

    if (live) {
      const actionBar = document.createElement("div");
      actionBar.className = "sim-card__action";

      const launchLink = document.createElement("a");
      launchLink.className = "sim-card__launch";
      launchLink.href = sim.path;
      launchLink.textContent = "Launch 3D Simulation →";

      actionBar.appendChild(launchLink);
      card.appendChild(actionBar);
    }

    return card;
  }

  function renderCatalog(refs) {
    const filtered = getFilteredSimulations();

    if (
      state.selectedId &&
      !filtered.some(function (sim) {
        return sim.id === state.selectedId;
      })
    ) {
      state.selectedId = null;
    }

    const total = state.simulations.length;
    if (filtered.length === 1) {
      refs.count.textContent = "Showing 1 simulation";
    } else if (filtered.length === total) {
      refs.count.textContent = "Showing " + total + " simulations";
    } else {
      refs.count.textContent =
        "Showing " + filtered.length + " of " + total + " simulations";
    }

    refs.grid.innerHTML = "";

    if (filtered.length === 0) {
      if (refs.emptyTitle) {
        if (state.classLevel !== "All") {
          refs.emptyTitle.textContent = "Simulations for this class are coming soon!";
        } else if (state.chapter !== "All") {
          refs.emptyTitle.textContent = "Simulations for this chapter are coming soon!";
        } else {
          refs.emptyTitle.textContent = "No simulations match these filters.";
        }
      }
      if (refs.emptyText) {
        refs.emptyText.textContent =
          "Try selecting another class, subject, or chapter, or reset your filters to view live 3D simulations.";
      }
      refs.emptyState.hidden = false;
      renderHelpBar(refs, null);
      return;
    }

    refs.emptyState.hidden = true;

    filtered.forEach(function (sim) {
      const card = createSimCard(sim, sim.id === state.selectedId, function (selectedSim) {
        state.selectedId = selectedSim.id;
        updateSelectedCards(refs);
        renderHelpBar(refs, selectedSim);

        if (window.matchMedia("(max-width: 1024px)").matches && refs.helpBar) {
          refs.helpBar.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      refs.grid.appendChild(card);
    });

    const activeSim =
      filtered.find(function (sim) {
        return sim.id === state.selectedId;
      }) || null;
    renderHelpBar(refs, activeSim);
  }

  function updateSelectedCards(refs) {
    const cards = refs.grid.querySelectorAll(".sim-card");
    cards.forEach(function (card) {
      const isSelected = card.dataset.id === state.selectedId;
      card.classList.toggle("is-selected", isSelected);
      const selectBtn = card.querySelector(".sim-card__select");
      if (selectBtn) {
        selectBtn.setAttribute("aria-pressed", String(isSelected));
      }
    });
  }

  function resetAllFilters(refs) {
    state.classLevel = "All";
    state.subject = "All";
    state.chapter = "All";
    state.topic = "All";

    if (refs.classSelect) {
      refs.classSelect.value = "All";
    }

    refs.subjectTabs.forEach(function (btn) {
      const isAll = btn.dataset.subject === "All";
      btn.classList.toggle("is-active", isAll);
      btn.setAttribute("aria-pressed", String(isAll));
    });

    syncFilterOptions(refs);
    renderCatalog(refs);
  }

  function bindControls(refs) {
    if (refs.classSelect) {
      refs.classSelect.addEventListener("change", function () {
        state.classLevel = refs.classSelect.value || "All";
        syncFilterOptions(refs);
        renderCatalog(refs);
      });
    }

    refs.subjectTabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.subject = btn.dataset.subject || "All";
        refs.subjectTabs.forEach(function (tab) {
          const active = tab === btn;
          tab.classList.toggle("is-active", active);
          tab.setAttribute("aria-pressed", String(active));
        });
        syncFilterOptions(refs);
        renderCatalog(refs);
      });
    });

    if (refs.chapterSelect) {
      refs.chapterSelect.addEventListener("change", function () {
        state.chapter = refs.chapterSelect.value;
        syncFilterOptions(refs);
        renderCatalog(refs);
      });
    }

    if (refs.topicSelect) {
      refs.topicSelect.addEventListener("change", function () {
        state.topic = refs.topicSelect.value;
        syncFilterOptions(refs);
        renderCatalog(refs);
      });
    }

    if (refs.clearBtn) {
      refs.clearBtn.addEventListener("click", function () {
        resetAllFilters(refs);
      });
    }

    if (refs.emptyClearBtn) {
      refs.emptyClearBtn.addEventListener("click", function () {
        resetAllFilters(refs);
      });
    }

    if (refs.helpReset) {
      refs.helpReset.addEventListener("click", function () {
        state.selectedId = null;
        updateSelectedCards(refs);
        renderHelpBar(refs, null);
      });
    }
  }

  async function loadCatalog(refs) {
    try {
      const response = await fetch("data/sims.json", { cache: "no-cache" });
      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }
      const data = await response.json();
      const rawList = Array.isArray(data)
        ? data
        : data && Array.isArray(data.simulations)
          ? data.simulations
          : null;
      if (!rawList) {
        throw new Error("Invalid catalog format in data/sims.json");
      }

      state.simulations = sortSimulationsAscending(rawList);
      refs.errorState.hidden = true;
      syncFilterOptions(refs);
      renderCatalog(refs);
    } catch (err) {
      refs.count.textContent = "Catalog unavailable";
      refs.grid.innerHTML = "";
      refs.emptyState.hidden = true;
      refs.errorState.hidden = false;

      if (window.location.protocol === "file:") {
        refs.errorMessage.textContent =
          "Browsers block fetch() from file:// URLs. Open this folder with a local server (for example: python -m http.server or VS Code Live Server) so data/sims.json loads automatically.";
      } else {
        refs.errorMessage.textContent =
          "Could not read data/sims.json (" + err.message + "). Please check the file path and JSON syntax.";
      }
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initThemeMode();
    initProjectorMode();
    initSimFullscreen();
    initSliderScales();

    const refs = getRefs();
    if (!refs.grid) return;

    bindControls(refs);
    loadCatalog(refs);
  });
})();
