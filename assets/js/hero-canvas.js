/* ==========================================================================
   Simulate It — Anti-Gravity 2D Hero Particle Canvas
   Pure zero-build HTML5 2D Canvas (no WebGL/Three.js, no external libraries).
   Modes: Nodes (default anti-gravity + STEM symbols) | Wave | Orbits
   Optimized for older school PCs: <=65 particles, dpr <=1.5, IO/tab pause.
   ========================================================================== */

(function () {
  "use strict";

  const MODE_STORAGE_KEY = "simulate-it-hero-mode-v2";
  const VALID_MODES = ["wave", "nodes", "orbits"];
  const SYMBOLS = ["λ", "ν", "π", "Σ", "e⁻", "H₂O"];

  function readStoredMode() {
    try {
      const value = window.localStorage.getItem(MODE_STORAGE_KEY);
      return VALID_MODES.includes(value) ? value : "nodes";
    } catch (_err) {
      return "nodes";
    }
  }

  function saveMode(mode) {
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch (_err) {
      /* Ignore storage errors in restricted browsing contexts */
    }
  }

  function getVisualTheme() {
    if (document.documentElement.getAttribute("data-projector") === "true") {
      return "projector";
    }
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  }

  function getPalette(theme) {
    if (theme === "projector") {
      return {
        bgTop: "#FFFFFF",
        bgBottom: "#FFFFFF",
        radialGlow: null,
        particleColors: ["rgba(2, 6, 23, 0.32)", "rgba(0, 85, 255, 0.38)"],
        haloColor: null,
        symbolColor: "rgba(2, 6, 23, 0.16)",
        lineRGB: [0, 85, 255],
        lineMaxAlpha: 0.18,
        lineWidth: 1.4,
        waveStrokes: [
          "rgba(0, 85, 255, 0.32)",
          "rgba(2, 6, 23, 0.2)",
          "rgba(0, 85, 255, 0.16)"
        ],
        waveFills: [
          "rgba(0, 85, 255, 0.025)",
          "rgba(2, 6, 23, 0.015)",
          "rgba(0, 85, 255, 0.012)"
        ],
        waveWidth: 2,
        orbitRing: "rgba(2, 6, 23, 0.18)",
        orbitRingWidth: 1.6,
        orbitDots: ["#0055FF", "#020617", "#0055FF"],
        orbitCore: "rgba(0, 85, 255, 0.28)",
        pointerRing: null
      };
    }

    if (theme === "dark") {
      return {
        bgTop: "#070B14",
        bgBottom: "#0F172A",
        radialGlow: "rgba(56, 189, 248, 0.14)",
        radialAccent: "rgba(99, 102, 241, 0.11)",
        particleColors: [
          "rgba(56, 189, 248, 0.85)",
          "rgba(129, 140, 248, 0.8)",
          "rgba(34, 211, 238, 0.82)"
        ],
        haloColor: "rgba(56, 189, 248, 0.18)",
        symbolColor: "rgba(186, 230, 253, 0.19)",
        lineRGB: [96, 165, 250],
        lineMaxAlpha: 0.24,
        lineWidth: 1.05,
        waveStrokes: [
          "rgba(56, 189, 248, 0.62)",
          "rgba(129, 140, 248, 0.46)",
          "rgba(34, 211, 238, 0.34)"
        ],
        waveFills: [
          "rgba(56, 189, 248, 0.09)",
          "rgba(99, 102, 241, 0.075)",
          "rgba(34, 211, 238, 0.05)"
        ],
        waveWidth: 2,
        orbitRing: "rgba(129, 140, 248, 0.26)",
        orbitRingWidth: 1.25,
        orbitDots: ["#38BDF8", "#818CF8", "#22D3EE"],
        orbitCore: "rgba(56, 189, 248, 0.5)",
        pointerRing: "rgba(56, 189, 248, 0.1)"
      };
    }

    return {
      bgTop: "#F8FAFC",
      bgBottom: "#ECF2FF",
      radialGlow: "rgba(37, 99, 235, 0.09)",
      radialAccent: "rgba(99, 102, 241, 0.06)",
      particleColors: [
        "rgba(37, 99, 235, 0.62)",
        "rgba(71, 85, 105, 0.48)",
        "rgba(79, 70, 229, 0.52)"
      ],
      haloColor: "rgba(37, 99, 235, 0.1)",
      symbolColor: "rgba(30, 58, 138, 0.14)",
      lineRGB: [37, 99, 235],
      lineMaxAlpha: 0.16,
      lineWidth: 1.0,
      waveStrokes: [
        "rgba(37, 99, 235, 0.42)",
        "rgba(79, 70, 229, 0.28)",
        "rgba(100, 116, 139, 0.24)"
      ],
      waveFills: [
        "rgba(37, 99, 235, 0.065)",
        "rgba(99, 102, 241, 0.045)",
        "rgba(148, 163, 184, 0.04)"
      ],
      waveWidth: 2,
      orbitRing: "rgba(51, 65, 85, 0.16)",
      orbitRingWidth: 1.2,
      orbitDots: ["#2563EB", "#4F46E5", "#475569"],
      orbitCore: "rgba(37, 99, 235, 0.3)",
      pointerRing: "rgba(37, 99, 235, 0.06)"
    };
  }

  function initHeroCanvas() {
    const hero = document.getElementById("hero-section");
    const canvas = document.getElementById("hero-canvas");
    if (!hero || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const modeButtons = document.querySelectorAll(".hero-mode-btn[data-hero-mode]");
    const scrollTriggers = document.querySelectorAll("#hero-explore-btn, #hero-scroll-cue");
    const reducedMotionQuery = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

    let width = 1280;
    let height = 600;
    let dpr = 1;
    let mode = readStoredMode();
    let theme = getVisualTheme();
    let palette = getPalette(theme);

    let rafId = 0;
    let lastTs = 0;
    let elapsed = 0;
    let inView = true;
    let tabVisible = !document.hidden;

    const pointer = {
      x: 0.5,
      y: 0.5,
      tx: 0.5,
      ty: 0.5,
      active: 0,
      targetActive: 0
    };

    /* Anti-gravity particles (<= 65 max, fewer on mobile) */
    let particles = [];
    const MAX_PARTICLES_DESKTOP = 62;
    const MAX_PARTICLES_TABLET = 46;
    const MAX_PARTICLES_MOBILE = 32;

    /* Orbit definitions for Orbits mode */
    const orbits = [
      { rx: 0.23, ry: 0.18, tilt: -0.22, speed: 0.36, phase: 0.2, dotR: 5, count: 2 },
      { rx: 0.33, ry: 0.26, tilt: 0.18, speed: -0.24, phase: 1.6, dotR: 4.4, count: 2 },
      { rx: 0.43, ry: 0.34, tilt: -0.09, speed: 0.17, phase: 3.1, dotR: 3.8, count: 3 }
    ];

    function getTargetParticleCount() {
      if (width < 560) return MAX_PARTICLES_MOBILE;
      if (width < 960) return MAX_PARTICLES_TABLET;
      return MAX_PARTICLES_DESKTOP;
    }

    function createParticle(index, total, randomY) {
      /* Give ~22% of particles faint physics/chemistry symbols */
      const symbolStride = Math.max(4, Math.floor(total / 14));
      const isSymbol = index % symbolStride === 0;
      const symbolText = isSymbol ? SYMBOLS[(index / symbolStride) % SYMBOLS.length | 0] : "";

      /* Keep symbols slightly away from dead-center headline zone at spawn */
      let x = Math.random() * width;
      if (isSymbol && x > width * 0.32 && x < width * 0.68) {
        x = Math.random() < 0.5 ? Math.random() * width * 0.3 : width * 0.7 + Math.random() * width * 0.3;
      }

      return {
        x: x,
        y: randomY ? Math.random() * height : height + 16 + Math.random() * 40,
        vx: (Math.random() - 0.5) * 8,
        vy: -(10 + Math.random() * 18),
        baseVy: -(10 + Math.random() * 18),
        r: isSymbol ? 0 : 1.7 + Math.random() * 2.2,
        swayAmp: 6 + Math.random() * 14,
        swayFreq: 0.35 + Math.random() * 0.55,
        swayPhase: Math.random() * Math.PI * 2,
        colorIdx: index % 3,
        symbol: symbolText,
        fontSize: 15 + Math.round(Math.random() * 7),
        alphaScale: isSymbol ? 0.85 + Math.random() * 0.25 : 0.75 + Math.random() * 0.25
      };
    }

    function seedParticles() {
      const count = Math.min(65, getTargetParticleCount());
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(createParticle(i, count, true));
      }
    }

    function resizeCanvas() {
      const rect = hero.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      /* Clamped to 1.5 max for fast smooth rendering on older PCs */
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);

      const sizeChanged = nextW !== width || nextH !== height || nextDpr !== dpr;
      width = nextW;
      height = nextH;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        seedParticles();
      } else if (sizeChanged) {
        const desired = getTargetParticleCount();
        if (Math.abs(particles.length - desired) > 10) {
          seedParticles();
        } else {
          for (let i = 0; i < particles.length; i++) {
            particles[i].x = Math.min(width, Math.max(0, particles[i].x));
            particles[i].y = Math.min(height, Math.max(0, particles[i].y));
          }
        }
      }

      drawFrame(0);
    }

    function drawBackground() {
      if (theme === "projector") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, height);
        return;
      }

      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, palette.bgTop);
      grad.addColorStop(1, palette.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      /* Subtle atmospheric radial gradients for depth (cheap single fillRects) */
      if (palette.radialGlow) {
        const g1 = ctx.createRadialGradient(
          width * 0.5,
          height * 0.42,
          10,
          width * 0.5,
          height * 0.42,
          Math.max(width, height) * 0.52
        );
        g1.addColorStop(0, palette.radialGlow);
        g1.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, width, height);
      }

      if (palette.radialAccent) {
        const g2 = ctx.createRadialGradient(
          width * 0.78,
          height * 0.72,
          10,
          width * 0.78,
          height * 0.72,
          Math.max(width, height) * 0.42
        );
        g2.addColorStop(0, palette.radialAccent);
        g2.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, width, height);
      }

      /* Soft magnetic aura following pointer */
      if (palette.pointerRing && pointer.active > 0.04) {
        const px = pointer.x * width;
        const py = pointer.y * height;
        const pg = ctx.createRadialGradient(px, py, 0, px, py, 190);
        pg.addColorStop(0, palette.pointerRing);
        pg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.save();
        ctx.globalAlpha = pointer.active;
        ctx.fillStyle = pg;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }
    }

    function updateAndDrawAntiGravityNodes(dt) {
      const px = pointer.x * width;
      const py = pointer.y * height;
      const repelRadius = width < 640 ? 120 : 175;
      const repelSq = repelRadius * repelRadius;
      const linkDist = width < 640 ? 96 : 132;
      const linkDistSq = linkDist * linkDist;
      const isProjector = theme === "projector";

      if (dt > 0 && !isProjector) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          /* Smooth anti-gravity deflection away from mouse/touch pointer */
          if (pointer.active > 0.02) {
            const dx = p.x - px;
            const dy = p.y - py;
            const dSq = dx * dx + dy * dy;
            if (dSq > 1 && dSq < repelSq) {
              const d = Math.sqrt(dSq);
              const strength = Math.pow(1 - d / repelRadius, 1.35) * 240 * pointer.active;
              p.vx += (dx / d) * strength * dt;
              p.vy += (dy / d) * strength * dt;
            }
          }

          /* Gentle horizontal sway + relax back toward upward anti-gravity float */
          const targetVx = Math.sin(elapsed * p.swayFreq + p.swayPhase) * p.swayAmp;
          const ease = Math.min(1, dt * 2.4);
          p.vx += (targetVx - p.vx) * ease;
          p.vy += (p.baseVy - p.vy) * ease;

          p.x += p.vx * dt;
          p.y += p.vy * dt;

          /* Wrap seamlessly upward past top edge */
          if (p.y < -28) {
            p.y = height + 24;
            p.x = Math.random() * width;
            if (p.symbol && p.x > width * 0.32 && p.x < width * 0.68) {
              p.x = Math.random() < 0.5 ? Math.random() * width * 0.3 : width * 0.7 + Math.random() * width * 0.3;
            }
            p.vx = (Math.random() - 0.5) * 8;
            p.vy = p.baseVy;
          }
          if (p.x < -32) p.x = width + 24;
          else if (p.x > width + 32) p.x = -24;
        }
      }

      const rgb = palette.lineRGB;
      ctx.save();
      ctx.lineWidth = palette.lineWidth;

      /* Faint connecting lines between nearby non-symbol particles */
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        if (a.symbol) continue;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          if (b.symbol) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(dSq) / linkDist) * palette.lineMaxAlpha;
            ctx.strokeStyle =
              "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + alpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      /* Draw glowing particles (halo circle instead of slow shadowBlur) */
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.symbol) continue;

        if (palette.haloColor) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = palette.haloColor;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = palette.particleColors[p.colorIdx % palette.particleColors.length];
        ctx.fill();
      }

      /* Draw very faint floating physics / chemistry symbols */
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = palette.symbolColor;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!p.symbol) continue;
        ctx.font = "600 " + p.fontSize + "px 'Inter', system-ui, sans-serif";
        ctx.fillText(p.symbol, p.x, p.y);
      }

      ctx.restore();
    }

    function drawWaves() {
      const px = pointer.x * width;
      const py = pointer.y * height;
      const rippleBoost = theme === "projector" ? 0 : pointer.active;
      const step = Math.max(8, Math.round(width / 100));

      const layers = [
        { base: 0.64, amp: 22, freq: 0.0085, speed: 0.9, phase: 0.0 },
        { base: 0.73, amp: 17, freq: 0.0115, speed: -0.68, phase: 1.9 },
        { base: 0.82, amp: 13, freq: 0.0145, speed: 0.52, phase: 3.5 }
      ];

      ctx.save();
      for (let l = 0; l < layers.length; l++) {
        const layer = layers[l];
        const baseY = height * layer.base;
        const sigma = Math.max(110, width * 0.14);
        const invTwoSigma2 = 1 / (2 * sigma * sigma);

        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const cx = Math.min(width, x);
          const dx = cx - px;
          const distFactor = Math.exp(-(dx * dx) * invTwoSigma2);
          const lift =
            rippleBoost *
            distFactor *
            ((py - baseY) * 0.22 - 22 + Math.sin(dx * 0.045 - elapsed * 3.8) * 6);

          const y =
            baseY +
            Math.sin(cx * layer.freq + elapsed * layer.speed + layer.phase) *
              layer.amp +
            Math.cos(cx * layer.freq * 0.55 - elapsed * layer.speed * 0.65) *
              (layer.amp * 0.35) +
            lift;

          if (x === 0) ctx.moveTo(cx, y);
          else ctx.lineTo(cx, y);
        }

        ctx.strokeStyle = palette.waveStrokes[l];
        ctx.lineWidth = palette.waveWidth;
        ctx.stroke();

        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fillStyle = palette.waveFills[l];
        ctx.fill();
      }
      ctx.restore();
    }

    function drawOrbits() {
      const baseCx = width * 0.5;
      const baseCy = height * 0.5;
      const shiftX = theme === "projector" ? 0 : (pointer.x - 0.5) * 44 * pointer.active;
      const shiftY = theme === "projector" ? 0 : (pointer.y - 0.5) * 28 * pointer.active;
      const cx = baseCx + shiftX;
      const cy = baseCy + shiftY;
      const scale = Math.min(width, height * 1.9);

      ctx.save();

      /* Soft center focal point */
      if (palette.haloColor) {
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fillStyle = palette.haloColor;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, theme === "projector" ? 5 : 4, 0, Math.PI * 2);
      ctx.fillStyle = palette.orbitCore;
      ctx.fill();

      for (let i = 0; i < orbits.length; i++) {
        const o = orbits[i];
        const rx = Math.max(100, scale * o.rx);
        const ry = Math.max(60, height * o.ry);
        const tilt =
          o.tilt + (theme === "projector" ? 0 : (pointer.y - 0.5) * 0.12 * pointer.active);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);

        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = palette.orbitRing;
        ctx.lineWidth = palette.orbitRingWidth;
        ctx.stroke();

        const dotColor = palette.orbitDots[i % palette.orbitDots.length];
        for (let d = 0; d < o.count; d++) {
          const angle =
            elapsed * o.speed + o.phase + (d * Math.PI * 2) / o.count;
          const x = Math.cos(angle) * rx;
          const y = Math.sin(angle) * ry;

          if (palette.haloColor) {
            ctx.beginPath();
            ctx.arc(x, y, o.dotR * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = palette.haloColor;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(x, y, o.dotR, 0, Math.PI * 2);
          ctx.fillStyle = dotColor;
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.restore();
    }

    function drawFrame(dt) {
      const lerp = dt > 0 ? Math.min(1, dt * 6.5) : 1;
      pointer.x += (pointer.tx - pointer.x) * lerp;
      pointer.y += (pointer.ty - pointer.y) * lerp;
      pointer.active += (pointer.targetActive - pointer.active) * lerp;

      drawBackground();
      if (mode === "wave") {
        drawWaves();
      } else if (mode === "orbits") {
        drawOrbits();
      } else {
        updateAndDrawAntiGravityNodes(dt);
      }
    }

    function shouldAnimate() {
      const reduced = reducedMotionQuery ? reducedMotionQuery.matches : false;
      /* Keep Projector Mode calm/static so classroom projection stays distraction-free */
      return inView && tabVisible && !reduced && theme !== "projector";
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTs = 0;
    }

    function tick(ts) {
      if (!shouldAnimate()) {
        stopLoop();
        return;
      }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      elapsed += dt;

      drawFrame(dt);
      rafId = window.requestAnimationFrame(tick);
    }

    function syncAnimationState() {
      if (shouldAnimate()) {
        if (!rafId) {
          lastTs = 0;
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
        drawFrame(0);
      }
    }

    function setMode(nextMode) {
      const valid = VALID_MODES.includes(nextMode) ? nextMode : "nodes";
      mode = valid;
      saveMode(valid);

      modeButtons.forEach(function (btn) {
        const active = btn.dataset.heroMode === valid;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      drawFrame(0);
    }

    function updatePointerFromClient(clientX, clientY) {
      const rect = hero.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.tx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      pointer.ty = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      pointer.targetActive = 1;
    }

    /* Smooth mouse, pointer & passive touch events (preserves mobile scrolling) */
    hero.addEventListener("pointermove", function (e) {
      updatePointerFromClient(e.clientX, e.clientY);
    });
    hero.addEventListener("pointerleave", function () {
      pointer.targetActive = 0;
    });
    hero.addEventListener("mousemove", function (e) {
      updatePointerFromClient(e.clientX, e.clientY);
    });
    hero.addEventListener("mouseleave", function () {
      pointer.targetActive = 0;
    });
    hero.addEventListener(
      "touchmove",
      function (e) {
        if (e.touches && e.touches.length > 0) {
          updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );
    hero.addEventListener(
      "touchend",
      function () {
        pointer.targetActive = 0;
      },
      { passive: true }
    );

    modeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setMode(btn.dataset.heroMode);
      });
    });

    /* Smooth scroll for Explore Simulations button and Scroll cue */
    scrollTriggers.forEach(function (el) {
      el.addEventListener("click", function (e) {
        const target = document.getElementById("simulations") || document.getElementById("main-content");
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    /* Adapt instantly when Light / Dark / Projector mode changes */
    function handleThemeChange() {
      theme = getVisualTheme();
      palette = getPalette(theme);
      syncAnimationState();
    }

    window.addEventListener("theme-change", handleThemeChange);
    window.addEventListener("projector-mode-change", handleThemeChange);

    /* Pause animation when browser tab is hidden */
    document.addEventListener("visibilitychange", function () {
      tabVisible = !document.hidden;
      syncAnimationState();
    });

    /* Pause animation when hero scrolls off-screen */
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          inView = entries.some(function (entry) {
            return entry.isIntersecting;
          });
          syncAnimationState();
        },
        { threshold: 0.01 }
      );
      observer.observe(hero);
    }

    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", syncAnimationState);
    }

    window.addEventListener("resize", resizeCanvas);

    setMode(mode);
    resizeCanvas();
    syncAnimationState();
  }

  document.addEventListener("DOMContentLoaded", initHeroCanvas);
})();
