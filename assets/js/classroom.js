/* ==========================================================================
   Simulate It
   Shared Classroom Helpers, Projector Mode & Dynamic Catalog Loader
   ========================================================================== */

(function () {
  "use strict";

  const PROJECTOR_STORAGE_KEY = "student-hope-projector-mode";

  const DEFAULT_HELP = {
    title: "Welcome to Simulate It",
    explanation:
      "A concise classroom summary of the selected simulation will appear here.",
    derivation:
      "Key equations and step-by-step derivations for the selected topic will be displayed in this box.",
    conceptPlaceholder:
      "Bulleted NCERT takeaways will appear here once you choose a card."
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
    default:
      '<svg viewBox="0 0 48 48" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="24,6 40,15 40,33 24,42 8,33 8,15" />' +
      '<polyline points="8,15 24,24 40,15" />' +
      '<line x1="24" y1="24" x2="24" y2="42" />' +
      "</svg>"
  };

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

  /* Export small helper for future simulation pages */
  window.StudentHopeClassroom = {
    isProjectorMode: function () {
      return document.documentElement.getAttribute("data-projector") === "true";
    },
    setProjectorMode: function (enabled) {
      applyProjectorMode(enabled);
      saveProjectorMode(Boolean(enabled));
    }
  };

  /* ------------------------------------------------------------------------
     Catalog State & DOM References (Landing Page)
     ------------------------------------------------------------------------ */
  const state = {
    simulations: [],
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
      errorState: document.getElementById("error-state"),
      errorMessage: document.getElementById("error-message"),
      subjectTabs: document.querySelectorAll(".tab-btn[data-subject]"),
      chapterSelect: document.getElementById("chapter-filter"),
      topicSelect: document.getElementById("topic-filter"),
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
    const classPart = sim.class ? sim.class + " · " : "";
    const chNum =
      typeof sim.chapterNumber === "number" ? "Ch " + sim.chapterNumber : sim.chapter;
    return classPart + chNum;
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
    const bySubject = state.simulations.filter(function (sim) {
      return state.subject === "All" || sim.subject === state.subject;
    });

    const chapters = getUniqueValues(bySubject, "chapter");
    state.chapter = populateSelect(
      refs.chapterSelect,
      "All Chapters",
      chapters,
      state.chapter
    );

    const byChapter = bySubject.filter(function (sim) {
      return state.chapter === "All" || sim.chapter === state.chapter;
    });

    const topics = getUniqueValues(byChapter, "topic");
    state.topic = populateSelect(
      refs.topicSelect,
      "All Topics",
      topics,
      state.topic
    );

    const hasActiveFilter =
      state.subject !== "All" || state.chapter !== "All" || state.topic !== "All";
    if (refs.clearBtn) {
      refs.clearBtn.hidden = !hasActiveFilter;
    }
  }

  function getFilteredSimulations() {
    return state.simulations.filter(function (sim) {
      if (state.subject !== "All" && sim.subject !== state.subject) return false;
      if (state.chapter !== "All" && sim.chapter !== state.chapter) return false;
      if (state.topic !== "All" && sim.topic !== state.topic) return false;
      return true;
    });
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
      sim.derivationPlaceholder ||
      "Key formulas and derivations for this topic will be added soon.";

    refs.helpConcepts.innerHTML = "";
    const concepts = Array.isArray(sim.concepts) ? sim.concepts : [];
    if (concepts.length === 0) {
      const li = document.createElement("li");
      li.className = "concept-list__placeholder";
      li.textContent = "NCERT takeaways for this topic are coming soon.";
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
    iconWrap.innerHTML = THUMB_ICONS[sim.icon] || THUMB_ICONS.default;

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
    topic.textContent = sim.topic;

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
    state.subject = "All";
    state.chapter = "All";
    state.topic = "All";

    refs.subjectTabs.forEach(function (btn) {
      const isAll = btn.dataset.subject === "All";
      btn.classList.toggle("is-active", isAll);
      btn.setAttribute("aria-pressed", String(isAll));
    });

    syncFilterOptions(refs);
    renderCatalog(refs);
  }

  function bindControls(refs) {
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
      if (!data || !Array.isArray(data.simulations)) {
        throw new Error("Invalid catalog format in data/sims.json");
      }

      state.simulations = data.simulations;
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
    initProjectorMode();

    const refs = getRefs();
    if (!refs.grid) return;

    bindControls(refs);
    loadCatalog(refs);
  });
})();
