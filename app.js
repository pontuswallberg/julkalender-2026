(() => {
  "use strict";

  const {
    year: TARGET_YEAR,
    month: TARGET_MONTH,
    timeZone: TIME_ZONE,
    storageKey: STORAGE_KEY,
    doorOrder: DOOR_ORDER,
  } = CALENDAR_CONFIG;

  const movieByDay = new Map(MOVIES.map((movie) => [movie.day, movie]));
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  // DOM references
  const gridEl = document.getElementById("calendar-grid");
  const dateStatusEl = document.getElementById("date-status");
  const openedCountEl = document.getElementById("opened-count");
  const watchedCountEl = document.getElementById("watched-count");
  const progressFillEl = document.getElementById("progress-fill");
  const previewBannerEl = document.getElementById("preview-banner");
  const previewLabelEl = document.getElementById("preview-label");
  const resetProgressBtn = document.getElementById("reset-progress-btn");
  const srStatusEl = document.getElementById("sr-status");

  // Modal DOM references
  const modalBackdropEl = document.getElementById("movie-modal");
  const modalDialogEl = modalBackdropEl.querySelector(".modal-dialog");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalPosterWrapEl = document.getElementById("modal-poster-wrap");
  const modalPosterEl = document.getElementById("modal-poster");
  const modalDateEl = document.getElementById("modal-date");
  const modalTitleEl = document.getElementById("modal-title");
  const modalMetaEl = document.getElementById("modal-meta");
  const modalGenresEl = document.getElementById("modal-genres");
  const modalPitchEl = document.getElementById("modal-pitch");
  const modalPlatformEl = document.getElementById("modal-platform");
  const modalTrailerLink = document.getElementById("modal-trailer");
  const modalWatchToggleBtn = document.getElementById("modal-watch-toggle");

  let activeModalDay = null;
  let lastFocusedTrigger = null;
  let activeTooltipTimeout = null;
  let activeTooltipDoor = null;

  /* --------------------------------------------------------------------------
     Date & Preview Mode Calculation (Sweden time, Europe/Stockholm IANA zone)
     -------------------------------------------------------------------------- */

  function getLocalSwedenDateParts(now = new Date()) {
    const formatter = new Intl.DateTimeFormat("sv-SE", {
      timeZone: TIME_ZONE,
      year: "numeric",
      month: "numeric",
      day: "numeric",
    });

    const parts = formatter.formatToParts(now);
    const lookup = Object.fromEntries(parts.map((p) => [p.type, p.value]));

    return {
      year: Number(lookup.year),
      month: Number(lookup.month),
      day: Number(lookup.day),
    };
  }

  function resolveCalendarTimeState() {
    const params = new URLSearchParams(window.location.search);
    const previewParam = params.get("preview");
    const dayParam = params.get("day");

    // ?preview=true or ?preview=1 unlocks all 24 doors
    if (previewParam === "true" || previewParam === "1") {
      return {
        unlockedMaxDay: 24,
        todayDay: null,
        mode: "preview-all",
        statusText: "Previewing all 24 doors for December " + TARGET_YEAR,
        previewBannerText: "Preview Mode · All 24 doors unlocked",
      };
    }

    // ?day=15 simulates December 15, 2026 (supports 0–24)
    if (
      dayParam !== null &&
      dayParam.trim() !== "" &&
      !Number.isNaN(Number(dayParam))
    ) {
      const simulatedDay = Math.max(
        0,
        Math.min(24, Math.floor(Number(dayParam))),
      );
      const statusText =
        simulatedDay === 0
          ? `Simulated pre-December · First door opens Dec 1, ${TARGET_YEAR}`
          : `December ${simulatedDay}, ${TARGET_YEAR} · Doors 1–${simulatedDay} unlocked`;

      return {
        unlockedMaxDay: simulatedDay,
        todayDay: simulatedDay >= 1 ? simulatedDay : null,
        mode: "preview-day",
        statusText,
        previewBannerText:
          simulatedDay === 0
            ? "Preview Mode · Simulating before December 1"
            : `Preview Mode · Simulating December ${simulatedDay}, ${TARGET_YEAR}`,
      };
    }

    // Live calendar date
    const today = getLocalSwedenDateParts();

    if (
      today.year < TARGET_YEAR ||
      (today.year === TARGET_YEAR && today.month < TARGET_MONTH)
    ) {
      const targetUtc = Date.UTC(TARGET_YEAR, TARGET_MONTH - 1, 1);
      const todayUtc = Date.UTC(today.year, today.month - 1, today.day);
      const daysUntil = Math.max(
        1,
        Math.round((targetUtc - todayUtc) / 86400000),
      );
      const dayWord = daysUntil === 1 ? "day" : "days";

      return {
        unlockedMaxDay: 0,
        todayDay: null,
        mode: "live-before",
        statusText: `First door unlocks December 1 (${daysUntil} ${dayWord} to go)`,
        previewBannerText: null,
      };
    }

    if (today.year === TARGET_YEAR && today.month === TARGET_MONTH) {
      const unlockedMaxDay = Math.min(today.day, 24);
      const todayDay = today.day <= 24 ? today.day : null;
      const statusText =
        today.day <= 24
          ? `December ${today.day}, ${TARGET_YEAR} · Door ${today.day} is ready to open`
          : `Merry Christmas! All 24 doors for ${TARGET_YEAR} are unlocked`;

      return {
        unlockedMaxDay,
        todayDay,
        mode: "live-december",
        statusText,
        previewBannerText: null,
      };
    }

    // After December 2026: keep all doors open to revisit
    return {
      unlockedMaxDay: 24,
      todayDay: null,
      mode: "live-after",
      statusText: `All 24 movies from Christmas ${TARGET_YEAR} are unlocked`,
      previewBannerText: null,
    };
  }

  const timeState = resolveCalendarTimeState();

  /* --------------------------------------------------------------------------
     LocalStorage Persistence
     -------------------------------------------------------------------------- */

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { opened: new Set(), watched: new Set() };
      const parsed = JSON.parse(raw);
      return {
        opened: new Set(Array.isArray(parsed.opened) ? parsed.opened : []),
        watched: new Set(Array.isArray(parsed.watched) ? parsed.watched : []),
      };
    } catch {
      return { opened: new Set(), watched: new Set() };
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          opened: Array.from(state.opened),
          watched: Array.from(state.watched),
        }),
      );
    } catch {
      // Ignore storage errors (e.g., restricted private browsing)
    }
  }

  let state = loadState();

  function isUnlocked(day) {
    return day <= timeState.unlockedMaxDay;
  }

  function isDoorOpened(day) {
    return isUnlocked(day) && state.opened.has(day);
  }

  function isMovieWatched(day) {
    return isUnlocked(day) && state.watched.has(day);
  }

  /* --------------------------------------------------------------------------
     UI Rendering
     -------------------------------------------------------------------------- */

  function createLockSvg() {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("class", "door-lock-icon");
    svg.setAttribute("aria-hidden", "true");

    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", "5");
    rect.setAttribute("y", "11");
    rect.setAttribute("width", "14");
    rect.setAttribute("height", "10");
    rect.setAttribute("rx", "2");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M8 11V7a4 4 0 0 1 8 0v4");

    svg.append(rect, path);
    return svg;
  }

  function formatDoorAriaLabel(movie, unlocked, opened, watched) {
    const datePart = movie.specialLabel
      ? `December ${movie.day}, ${movie.specialLabel}`
      : `December ${movie.day}`;

    if (!unlocked) {
      return `Door ${movie.day}, ${datePart}. Locked. Unlocks December ${movie.day}.`;
    }
    if (!opened) {
      const todayNote =
        timeState.todayDay === movie.day ? " Available today." : "";
      return `Door ${movie.day}, ${datePart}.${todayNote} Activate to open.`;
    }
    const watchedNote = watched ? " Watched." : "";
    return `Door ${movie.day}, ${datePart}: ${movie.title} (${movie.year}).${watchedNote} Activate to view details.`;
  }

  function buildDoorElement(day, index) {
    const movie = movieByDay.get(day);
    const unlocked = isUnlocked(day);
    const opened = isDoorOpened(day);
    const watched = isMovieWatched(day);
    const isToday = timeState.todayDay === day;
    const isFinale = day === 24;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `door tone-${(index % 3) + 1}`;
    btn.dataset.day = String(day);

    if (isFinale) btn.classList.add("is-finale");
    if (unlocked) {
      btn.classList.add("is-unlocked");
    } else {
      btn.classList.add("is-locked");
      btn.setAttribute("aria-disabled", "true");
    }
    if (isToday) btn.classList.add("is-today");
    if (opened) btn.classList.add("is-opened", "no-transition");
    if (watched) btn.classList.add("is-watched");

    btn.setAttribute(
      "aria-label",
      formatDoorAriaLabel(movie, unlocked, opened, watched),
    );

    // Inner wrapper for 3D perspective
    const inner = document.createElement("span");
    inner.className = "door-inner";

    // Only render the parchment movie card for unlocked doors so locked doors never leak spoilers
    if (unlocked) {
      const back = document.createElement("span");
      back.className = "door-back";
      back.setAttribute("aria-hidden", "true");

      const backTop = document.createElement("span");
      backTop.className = "door-back-top";

      const backDay = document.createElement("span");
      backDay.className = "door-back-day";
      backDay.textContent = isFinale ? "24 ✦" : String(day);

      const watchedBadge = document.createElement("span");
      watchedBadge.className = "door-watched-badge";
      watchedBadge.textContent = "✓";
      watchedBadge.title = "Watched";

      backTop.append(backDay, watchedBadge);

      const backTitle = document.createElement("span");
      backTitle.className = "door-back-title";
      backTitle.textContent = movie.title;

      const backYear = document.createElement("span");
      backYear.className = "door-back-year";
      backYear.textContent = String(movie.year);

      back.append(backTop, backTitle, backYear);
      inner.appendChild(back);
    }

    // Front (hinged door cover)
    const front = document.createElement("span");
    front.className = "door-front";
    front.setAttribute("aria-hidden", "true");

    if (!unlocked) {
      front.appendChild(createLockSvg());
    }

    const num = document.createElement("span");
    num.className = "door-number";
    num.textContent = String(day);
    front.appendChild(num);

    if (isToday && !opened) {
      const sub = document.createElement("span");
      sub.className = "door-subtag";
      sub.textContent = "Today";
      front.appendChild(sub);
    } else if (isFinale) {
      const sub = document.createElement("span");
      sub.className = "door-subtag";
      sub.textContent = "Christmas Eve";
      front.appendChild(sub);
    } else if (day === 13) {
      const sub = document.createElement("span");
      sub.className = "door-subtag";
      sub.textContent = "St. Lucia";
      front.appendChild(sub);
    }

    inner.appendChild(front);
    btn.appendChild(inner);

    // Tooltip for locked doors
    if (!unlocked) {
      const tooltip = document.createElement("span");
      tooltip.className = "door-tooltip";
      tooltip.setAttribute("aria-hidden", "true");
      tooltip.textContent = `Unlocks Dec ${day}`;
      btn.appendChild(tooltip);
    }

    btn.addEventListener("click", () => handleDoorClick(btn, day));
    return btn;
  }

  function renderGrid() {
    gridEl.textContent = "";
    DOOR_ORDER.forEach((day, index) => {
      gridEl.appendChild(buildDoorElement(day, index));
    });
    updateProgress();
  }

  function updateDoorVisual(day) {
    const btn = gridEl.querySelector(`.door[data-day="${day}"]`);
    if (!btn) return;
    const movie = movieByDay.get(day);
    const unlocked = isUnlocked(day);
    const opened = isDoorOpened(day);
    const watched = isMovieWatched(day);

    btn.classList.toggle("is-watched", watched);
    btn.setAttribute(
      "aria-label",
      formatDoorAriaLabel(movie, unlocked, opened, watched),
    );
  }

  function updateProgress() {
    let openedTotal = 0;
    let watchedTotal = 0;

    for (let day = 1; day <= 24; day++) {
      if (isDoorOpened(day)) openedTotal++;
      if (isMovieWatched(day)) watchedTotal++;
    }

    openedCountEl.textContent = `${openedTotal} / 24 opened`;
    watchedCountEl.textContent = `${watchedTotal} watched`;
    progressFillEl.style.width = `${(openedTotal / 24) * 100}%`;
  }

  function announce(message) {
    srStatusEl.textContent = "";
    window.requestAnimationFrame(() => {
      srStatusEl.textContent = message;
    });
  }

  /* --------------------------------------------------------------------------
     Door Interactions
     -------------------------------------------------------------------------- */

  function triggerLockedFeedback(btn, day) {
    if (activeTooltipDoor && activeTooltipDoor !== btn) {
      activeTooltipDoor.classList.remove("show-tooltip", "is-shaking");
    }
    window.clearTimeout(activeTooltipTimeout);

    btn.classList.remove("is-shaking");
    void btn.offsetWidth;
    btn.classList.add("is-shaking", "show-tooltip");
    activeTooltipDoor = btn;

    announce(`Door ${day} is locked. Unlocks December ${day}.`);

    activeTooltipTimeout = window.setTimeout(() => {
      btn.classList.remove("show-tooltip", "is-shaking");
      if (activeTooltipDoor === btn) activeTooltipDoor = null;
    }, 2200);
  }

  function handleDoorClick(btn, day) {
    if (!isUnlocked(day)) {
      triggerLockedFeedback(btn, day);
      return;
    }

    lastFocusedTrigger = btn;

    if (!state.opened.has(day)) {
      state.opened.add(day);
      saveState();

      btn.classList.remove("no-transition");
      btn.classList.add("is-opened");
      updateDoorVisual(day);
      updateProgress();

      const delay = prefersReducedMotion.matches ? 0 : 540;
      window.setTimeout(() => openModal(day), delay);
    } else {
      openModal(day);
    }
  }

  /* --------------------------------------------------------------------------
     Movie Detail Modal & Poster Handling
     -------------------------------------------------------------------------- */

  function hideModalPoster() {
    modalPosterEl.onload = null;
    modalPosterEl.onerror = null;
    modalPosterEl.classList.remove("is-loaded");
    modalPosterEl.removeAttribute("src");
    modalPosterEl.alt = "";
    modalPosterWrapEl.hidden = true;
    modalDialogEl.classList.remove("has-poster");
  }

  function loadModalPoster(movie) {
    const posterUrl =
      typeof movie.poster === "string" ? movie.poster.trim() : "";

    if (!posterUrl) {
      hideModalPoster();
      return;
    }

    const requestDay = movie.day;

    modalPosterEl.onload = null;
    modalPosterEl.onerror = null;
    modalPosterEl.classList.remove("is-loaded");
    modalPosterEl.removeAttribute("src");
    modalPosterEl.alt = `${movie.title} (${movie.year}) poster`;

    modalPosterWrapEl.hidden = false;
    modalDialogEl.classList.add("has-poster");

    modalPosterEl.onload = () => {
      if (activeModalDay !== requestDay) return;
      modalPosterEl.classList.add("is-loaded");
    };

    modalPosterEl.onerror = () => {
      if (activeModalDay !== requestDay) return;
      hideModalPoster();
    };

    modalPosterEl.src = posterUrl;

    // Handle images already satisfied from browser cache
    if (modalPosterEl.complete && modalPosterEl.naturalWidth > 0) {
      modalPosterEl.classList.add("is-loaded");
    }
  }

  function openModal(day) {
    const movie = movieByDay.get(day);
    if (!movie) return;

    activeModalDay = day;

    loadModalPoster(movie);

    const dateLine = movie.specialLabel
      ? `December ${movie.day} · ${movie.specialLabel}`
      : `December ${movie.day}, ${TARGET_YEAR}`;

    modalDateEl.textContent = dateLine;
    modalTitleEl.textContent = movie.title;
    modalMetaEl.textContent = `${movie.year} · ${movie.runtime}`;
    modalPitchEl.textContent = movie.pitch;
    modalPlatformEl.textContent = movie.whereToWatch;

    modalGenresEl.textContent = "";
    movie.genres.forEach((genre) => {
      const tag = document.createElement("span");
      tag.className = "genre-tag";
      tag.textContent = genre;
      modalGenresEl.appendChild(tag);
    });

    const searchQuery = encodeURIComponent(
      `${movie.title} ${movie.year} official trailer`,
    );
    modalTrailerLink.href = `https://www.youtube.com/results?search_query=${searchQuery}`;

    syncWatchedButton(day);

    modalBackdropEl.hidden = false;
    document.body.classList.add("modal-open");
    modalDialogEl.focus();
  }

  function syncWatchedButton(day) {
    const watched = isMovieWatched(day);
    modalWatchToggleBtn.classList.toggle("is-watched", watched);
    modalWatchToggleBtn.setAttribute("aria-pressed", String(watched));
    modalWatchToggleBtn.textContent = watched ? "Watched ✓" : "Mark as Watched";
  }

  function closeModal() {
    if (modalBackdropEl.hidden) return;
    modalBackdropEl.hidden = true;
    document.body.classList.remove("modal-open");
    activeModalDay = null;

    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  modalCloseBtn.addEventListener("click", closeModal);

  modalBackdropEl.addEventListener("click", (event) => {
    if (event.target === modalBackdropEl) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalBackdropEl.hidden) {
      closeModal();
    }
  });

  modalWatchToggleBtn.addEventListener("click", () => {
    if (activeModalDay === null) return;

    if (state.watched.has(activeModalDay)) {
      state.watched.delete(activeModalDay);
      announce("Removed from watched list.");
    } else {
      state.watched.add(activeModalDay);
      announce("Marked as watched.");
    }

    saveState();
    syncWatchedButton(activeModalDay);
    updateDoorVisual(activeModalDay);
    updateProgress();
  });

  /* --------------------------------------------------------------------------
     Lightweight Snowfall (Respects prefers-reduced-motion)
     -------------------------------------------------------------------------- */

  function initSnow() {
    const canvas = document.getElementById("snow-canvas");
    if (!canvas || prefersReducedMotion.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = null;
    const flakes = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createFlakes() {
      flakes.length = 0;
      const count = Math.min(48, Math.max(22, Math.floor(width / 28)));
      for (let i = 0; i < count; i++) {
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1 + Math.random() * 2.2,
          vy: 0.25 + Math.random() * 0.55,
          vx: (Math.random() - 0.5) * 0.28,
          drift: Math.random() * Math.PI * 2,
          alpha: 0.18 + Math.random() * 0.42,
        });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.drift += 0.012;
        flake.x += flake.vx + Math.sin(flake.drift) * 0.22;
        flake.y += flake.vy;

        if (flake.y > height + 6) {
          flake.y = -6;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 6) flake.x = -6;
        if (flake.x < -6) flake.x = width + 6;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 239, 226, ${flake.alpha})`;
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(tick);
    }

    resize();
    createFlakes();
    tick();

    window.addEventListener("resize", () => {
      resize();
      createFlakes();
    });

    prefersReducedMotion.addEventListener("change", (event) => {
      if (event.matches && animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
        ctx.clearRect(0, 0, width, height);
      } else if (!event.matches && !animationId) {
        resize();
        createFlakes();
        tick();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Initialize
     -------------------------------------------------------------------------- */

  dateStatusEl.textContent = timeState.statusText;

  if (timeState.previewBannerText) {
    previewLabelEl.textContent = timeState.previewBannerText;
    previewBannerEl.hidden = false;

    resetProgressBtn.addEventListener("click", () => {
      state = { opened: new Set(), watched: new Set() };
      saveState();
      renderGrid();
      announce("Calendar progress reset.");
    });
  }

  renderGrid();
  initSnow();
})();
