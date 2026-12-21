"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  GLASS_THEMES,
  buildCondensationTexture,
  buildGlyphMaskFromDOM,
  buildWritingChoreography,
  drawWipeSegment,
  easeInOutCubic,
  measureGlassPanes,
  sampleQuadraticStroke,
  stampAllStrokesImmediate,
  stampFingerWipe,
} from "@/lib/fogGlassEngine";
import { SITE_BRAND } from "@/data/siteContent";

/**
 * Coach Rise — FogGlassSection
 *
 * Wraps a page section or footer in a living, fogged architectural glass canvas.
 *
 * Architecture:
 * - Layer 0 (z-0): Atmospheric architectural depth & directional studio lighting.
 * - Layer 1 (z-10): Semantic HTML content (headings, supporting panes, CTAs, forms).
 *   Always keyboard-focusable, clickable, and screen-reader accessible.
 * - Layer 2 (z-20, pointer-events-none): HTML5 2D Canvas rendering realistic
 *   condensation, 3-tier water droplets, interactive pointer/touch wiping with
 *   gradual re-fogging, and letter-shaped / logo-shaped condensation clearing
 *   for [data-glass-write] typography and the original Coach Rise logo.
 */
export default function FogGlassSection({
  as: Tag = "section",
  id,
  ariaLabelledBy,
  ariaLabel,
  theme = "twilight-mist",
  isHero = false,
  seedOffset = 0,
  className = "",
  ambientOverlay = null,
  children,
}) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const [glassReady, setGlassReady] = useState(false);
  const [panesRevealed, setPanesRevealed] = useState(false);
  const [ctasRevealed, setCtasRevealed] = useState(false);

  const themeConfig = GLASS_THEMES[theme] || GLASS_THEMES["twilight-mist"];

  const stateRef = useRef({
    width: 0,
    height: 0,
    dpr: 1,
    isMobile: false,
    reducedMotion: false,
    inView: isHero,
    surfaceInitialized: false,
    glyphsBootstrapped: false,
    hasTriggeredReveal: false,
    condensationCanvas: null,
    condensationWithPanesCanvas: null,
    glyphCanvas: null,
    revealProgressCanvas: null,
    revealedGlyphsCanvas: null,
    tintedGlyphsCanvas: null,
    finalGlyphLayerCanvas: null,
    finalGlyphDirty: true,
    interactiveClearCanvas: null,
    hasGlyphs: false,
    panes: [],
    strokes: [],
    strokeProgress: [],
    headlineEndMs: 0,
    revealStartTime: 0,
    revealComplete: false,
    panesSignaled: false,
    ctasSignaled: false,
    interactiveEnergy: 0,
    lastPointer: null,
    activeTouchId: null,
    activeTip: null,
    logoImg: null,
    rafId: null,
    lastFrameTime: 0,
    isRunning: false,
  });

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const displayCanvas = canvasRef.current;
    if (!sectionEl || !displayCanvas) return;

    const state = stateRef.current;
    const activeTheme = GLASS_THEMES[theme] || GLASS_THEMES["twilight-mist"];
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    state.reducedMotion = motionQuery.matches;

    const createOffscreen = (w, h) => {
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.floor(w));
      c.height = Math.max(1, Math.floor(h));
      return c;
    };

    const bakeCondensationWithPanes = () => {
      if (!state.condensationCanvas || state.panes.length === 0) {
        state.condensationWithPanesCanvas = null;
        return;
      }
      const { width, height } = state;
      const baked = createOffscreen(width, height);
      const bCtx = baked.getContext("2d");
      if (!bCtx) {
        state.condensationWithPanesCanvas = null;
        return;
      }
      bCtx.drawImage(state.condensationCanvas, 0, 0, width, height);

      if (state.panes.length > 0) {
        const clearAlpha = Math.min(
          0.9,
          Math.max(0.76, (activeTheme.paneSoftClearAlpha || 0.5) + 0.34)
        );
        bCtx.save();
        bCtx.globalCompositeOperation = "destination-out";
        bCtx.shadowColor = `rgba(255, 255, 255, ${(clearAlpha * 0.85).toFixed(3)})`;
        bCtx.shadowBlur = 18;
        bCtx.fillStyle = `rgba(255, 255, 255, ${clearAlpha.toFixed(3)})`;

        for (const pane of state.panes) {
          const padX = 8;
          const padY = 6;
          const px = pane.x - padX;
          const py = pane.y - padY;
          const pw = pane.w + padX * 2;
          const ph = pane.h + padY * 2;
          const radius = Math.min(10, pw * 0.12, ph * 0.25);

          bCtx.beginPath();
          if (typeof bCtx.roundRect === "function") {
            bCtx.roundRect(px, py, pw, ph, radius);
          } else {
            bCtx.rect(px, py, pw, ph);
          }
          bCtx.fill();
        }
        bCtx.restore();
      }

      state.condensationWithPanesCanvas = baked;
    };

    const renderGlyphLayer = (targetCtx, width, height) => {
      const revCtx = state.revealedGlyphsCanvas?.getContext("2d");
      const tintCtx = state.tintedGlyphsCanvas?.getContext("2d");
      if (!revCtx || !tintCtx || !state.glyphCanvas || !state.revealProgressCanvas) {
        return;
      }

      const rw = state.revealedGlyphsCanvas.width;
      const rh = state.revealedGlyphsCanvas.height;

      // Intersect exact letter/logo geometry with active finger-wipe progress
      revCtx.save();
      revCtx.setTransform(1, 0, 0, 1, 0, 0);
      revCtx.clearRect(0, 0, rw, rh);
      revCtx.globalCompositeOperation = "source-over";
      revCtx.drawImage(state.glyphCanvas, 0, 0);
      revCtx.globalCompositeOperation = "destination-in";
      revCtx.drawImage(state.revealProgressCanvas, 0, 0, rw, rh);
      revCtx.restore();

      // Moisture meniscus highlight rim
      tintCtx.save();
      tintCtx.setTransform(1, 0, 0, 1, 0, 0);
      tintCtx.clearRect(0, 0, rw, rh);
      tintCtx.globalCompositeOperation = "source-over";
      tintCtx.drawImage(state.revealedGlyphsCanvas, 0, 0);
      tintCtx.globalCompositeOperation = "source-in";
      tintCtx.fillStyle = activeTheme.rimHighlight;
      tintCtx.fillRect(0, 0, rw, rh);
      tintCtx.restore();

      targetCtx.save();
      targetCtx.globalCompositeOperation = "source-over";
      targetCtx.drawImage(state.tintedGlyphsCanvas, -1.2, -1.0, width, height);
      targetCtx.restore();

      // Underside moisture bead refraction shadow
      tintCtx.save();
      tintCtx.setTransform(1, 0, 0, 1, 0, 0);
      tintCtx.clearRect(0, 0, rw, rh);
      tintCtx.globalCompositeOperation = "source-over";
      tintCtx.drawImage(state.revealedGlyphsCanvas, 0, 0);
      tintCtx.globalCompositeOperation = "source-in";
      tintCtx.fillStyle = activeTheme.rimShadow;
      tintCtx.fillRect(0, 0, rw, rh);
      tintCtx.restore();

      targetCtx.save();
      targetCtx.globalCompositeOperation = "source-over";
      targetCtx.drawImage(state.tintedGlyphsCanvas, 1.4, 1.8, width, height);
      targetCtx.restore();

      // Punch out condensation along exact letter shapes
      targetCtx.save();
      targetCtx.globalCompositeOperation = "destination-out";
      targetCtx.drawImage(state.revealedGlyphsCanvas, 0, 0, width, height);
      targetCtx.restore();

      // Wet clear-glass luminance inside the cleared letterforms
      tintCtx.save();
      tintCtx.setTransform(1, 0, 0, 1, 0, 0);
      tintCtx.clearRect(0, 0, rw, rh);
      tintCtx.globalCompositeOperation = "source-over";
      tintCtx.drawImage(state.revealedGlyphsCanvas, 0, 0);
      tintCtx.globalCompositeOperation = "source-in";

      const inkGrad = tintCtx.createLinearGradient(0, 0, rw * 0.75, rh);
      inkGrad.addColorStop(0, activeTheme.clearedInkStart);
      inkGrad.addColorStop(0.55, activeTheme.clearedInkMid);
      inkGrad.addColorStop(1, activeTheme.clearedInkEnd);
      tintCtx.fillStyle = inkGrad;
      tintCtx.fillRect(0, 0, rw, rh);
      tintCtx.restore();

      targetCtx.save();
      targetCtx.globalCompositeOperation = "source-over";
      targetCtx.globalAlpha = 0.94;
      targetCtx.drawImage(state.tintedGlyphsCanvas, 0, 0, width, height);
      targetCtx.restore();
    };

    const compositeFrame = () => {
      const ctx = displayCanvas.getContext("2d");
      if (!ctx || !state.condensationCanvas) return;

      const { width, height, dpr } = state;
      const showClearedPanes = state.hasTriggeredReveal || state.reducedMotion;
      const baseSurface =
        showClearedPanes && state.condensationWithPanesCanvas
          ? state.condensationWithPanesCanvas
          : state.condensationCanvas;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Pre-baked condensation & water droplets (with cleared panes once revealed)
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(baseSurface, 0, 0, width, height);

      // 2. Temporary interactive pointer/touch finger wipes with fast
      //    offset meniscus halo (avoids expensive per-frame ctx.filter blur)
      if (state.interactiveClearCanvas && state.interactiveEnergy > 0.001) {
        const edgeAlpha = Math.min(1, state.interactiveEnergy * 1.15);

        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha =
          (activeTheme.polarity === "light" ? 0.085 : 0.055) * edgeAlpha;
        ctx.drawImage(state.interactiveClearCanvas, -2.5, -2.2, width, height);
        ctx.drawImage(state.interactiveClearCanvas, 2.2, 2.0, width, height);
        ctx.restore();

        // Physical condensation clearing where the fingertip brushed
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";
        ctx.globalAlpha = 0.94;
        ctx.drawImage(state.interactiveClearCanvas, 0, 0, width, height);
        ctx.restore();

        // Restrained cool specular wet-glass glint inside the cleared trail
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha =
          (activeTheme.polarity === "light" ? 0.06 : 0.045) * edgeAlpha;
        ctx.drawImage(state.interactiveClearCanvas, 1.5, 1.5, width, height);
        ctx.restore();
      }

      // 3. Letter-shaped & logo-shaped condensation clearing on the glass
      if (
        state.hasGlyphs &&
        state.glyphCanvas &&
        state.revealProgressCanvas &&
        state.revealedGlyphsCanvas &&
        state.tintedGlyphsCanvas
      ) {
        if (state.revealComplete && state.finalGlyphLayerCanvas && !state.finalGlyphDirty) {
          // Fast cached blit after writing reveal finishes
          ctx.save();
          ctx.globalCompositeOperation = "destination-out";
          ctx.drawImage(state.revealedGlyphsCanvas, 0, 0, width, height);
          ctx.restore();

          ctx.save();
          ctx.globalCompositeOperation = "source-over";
          ctx.drawImage(state.finalGlyphLayerCanvas, 0, 0, width, height);
          ctx.restore();
        } else {
          renderGlyphLayer(ctx, width, height);

          if (state.revealComplete && state.finalGlyphLayerCanvas) {
            const fCtx = state.finalGlyphLayerCanvas.getContext("2d");
            if (fCtx) {
              const fw = state.finalGlyphLayerCanvas.width;
              const fh = state.finalGlyphLayerCanvas.height;
              fCtx.save();
              fCtx.setTransform(1, 0, 0, 1, 0, 0);
              fCtx.clearRect(0, 0, fw, fh);
              fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
              renderGlyphLayer(fCtx, width, height);
              fCtx.restore();
              state.finalGlyphDirty = false;
            }
          }
        }
      }

      // 5. Subtle fingertip pressure moisture sheen at the active leading stroke
      if (state.activeTip && !state.reducedMotion) {
        const { x, y, radius } = state.activeTip;
        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        const tipGlow = ctx.createRadialGradient(
          x,
          y,
          radius * 0.42,
          x,
          y,
          radius * 1.28
        );
        tipGlow.addColorStop(0, "rgba(255, 255, 255, 0)");
        tipGlow.addColorStop(
          0.62,
          activeTheme.polarity === "light"
            ? "rgba(255, 255, 255, 0.16)"
            : "rgba(232, 240, 248, 0.075)"
        );
        tipGlow.addColorStop(0.86, "rgba(180, 210, 245, 0.045)");
        tipGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = tipGlow;
        ctx.beginPath();
        ctx.arc(x, y, radius * 1.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    };

    const stopLoop = () => {
      if (state.rafId !== null) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.isRunning = false;
    };

    const tick = (now) => {
      if (!state.inView) {
        stopLoop();
        return;
      }

      if (!state.lastFrameTime) state.lastFrameTime = now;
      const dt = Math.min(50, Math.max(8, now - state.lastFrameTime));
      state.lastFrameTime = now;

      let needsAnotherFrame = false;
      state.activeTip = null;

      // Advance choreographed fingertip-writing reveal
      if (
        state.hasTriggeredReveal &&
        !state.revealComplete &&
        state.revealProgressCanvas
      ) {
        const progCtx = state.revealProgressCanvas.getContext("2d");
        const elapsed = now - state.revealStartTime;
        let allDone = true;

        const paneTriggerMs = isHero
          ? Math.max(4600, (state.headlineEndMs || 6800) - 1800)
          : 520;
        if (!state.panesSignaled && elapsed >= paneTriggerMs) {
          state.panesSignaled = true;
          setPanesRevealed(true);
        }

        const ctaTriggerMs = isHero
          ? Math.max(5800, (state.headlineEndMs || 6800) - 600)
          : 520;
        if (!state.ctasSignaled && elapsed >= ctaTriggerMs) {
          state.ctasSignaled = true;
          setCtasRevealed(true);
        }

        if (progCtx) {
          for (let i = 0; i < state.strokes.length; i++) {
            const stroke = state.strokes[i];
            const prevProgress = state.strokeProgress[i] || 0;

            if (elapsed < stroke.startMs) {
              allDone = false;
              continue;
            }

            const rawT = Math.min(
              1,
              (elapsed - stroke.startMs) / stroke.durationMs
            );
            const easedT = easeInOutCubic(rawT);

            if (easedT > prevProgress) {
              const subSteps = Math.max(
                2,
                Math.ceil((easedT - prevProgress) * 26)
              );
              let prevPt = sampleQuadraticStroke(stroke, prevProgress);
              for (let s = 1; s <= subSteps; s++) {
                const sampleT =
                  prevProgress + ((easedT - prevProgress) * s) / subSteps;
                const nextPt = sampleQuadraticStroke(stroke, sampleT);
                drawWipeSegment(
                  progCtx,
                  prevPt.x,
                  prevPt.y,
                  nextPt.x,
                  nextPt.y,
                  stroke.radius,
                  0.98
                );
                prevPt = nextPt;
              }
              state.strokeProgress[i] = easedT;
              if (rawT < 1) {
                state.activeTip = {
                  x: prevPt.x,
                  y: prevPt.y,
                  radius: stroke.radius,
                };
              }
            }

            if (rawT < 1) {
              allDone = false;
            }
          }
        }

        if (allDone) {
          state.revealComplete = true;
          state.finalGlyphDirty = true;
          state.activeTip = null;
          if (!state.panesSignaled) {
            state.panesSignaled = true;
            setPanesRevealed(true);
          }
          if (!state.ctasSignaled) {
            state.ctasSignaled = true;
            setCtasRevealed(true);
          }
        } else {
          needsAnotherFrame = true;
        }
      }

      // Slowly re-fog temporary interactive pointer/touch wipes
      if (state.interactiveEnergy > 0.001 && state.interactiveClearCanvas) {
        const interCtx = state.interactiveClearCanvas.getContext("2d");
        if (interCtx) {
          const decayAlpha = Math.min(0.036, (dt / 1000) * 0.115);
          interCtx.save();
          interCtx.globalCompositeOperation = "destination-out";
          interCtx.fillStyle = `rgba(0, 0, 0, ${decayAlpha.toFixed(4)})`;
          interCtx.fillRect(0, 0, state.width, state.height);
          interCtx.restore();
        }
        state.interactiveEnergy = Math.max(
          0,
          state.interactiveEnergy - dt / 10500
        );
        if (state.interactiveEnergy > 0.001) {
          needsAnotherFrame = true;
        } else if (state.interactiveClearCanvas) {
          const interCtx = state.interactiveClearCanvas.getContext("2d");
          interCtx?.clearRect(0, 0, state.width, state.height);
        }
      }

      compositeFrame();

      if (needsAnotherFrame) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.rafId = null;
        state.isRunning = false;
      }
    };

    const startLoop = () => {
      if (state.isRunning || !state.inView) return;
      state.isRunning = true;
      state.lastFrameTime = 0;
      state.rafId = requestAnimationFrame(tick);
    };

    const initializeCondensation = () => {
      const rect = sectionEl.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const isMobile = width < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);

      state.width = width;
      state.height = height;
      state.isMobile = isMobile;
      state.dpr = dpr;
      state.surfaceInitialized = true;

      displayCanvas.width = Math.floor(width * dpr);
      displayCanvas.height = Math.floor(height * dpr);

      state.condensationCanvas = buildCondensationTexture(
        width,
        height,
        isMobile,
        theme,
        seedOffset
      );

      state.panes = measureGlassPanes(sectionEl);
      bakeCondensationWithPanes();

      state.interactiveClearCanvas = createOffscreen(width, height);
      state.interactiveEnergy = 0;
      state.lastPointer = null;

      compositeFrame();
      setCanvasReady(true);
    };

    const initializeGlyphsAndReveal = () => {
      const { width, height, dpr } = state;
      if (width <= 0 || height <= 0 || !state.condensationCanvas) return;

      const wasAlreadyRevealed = state.revealComplete;

      const { glyphCanvas, hasGlyphs, logoZone, textLines } =
        buildGlyphMaskFromDOM(sectionEl, width, height, dpr, state.logoImg);

      state.glyphCanvas = glyphCanvas;
      state.hasGlyphs = hasGlyphs;
      state.panes = measureGlassPanes(sectionEl);
      bakeCondensationWithPanes();

      const rw = Math.floor(width * dpr);
      const rh = Math.floor(height * dpr);
      state.revealProgressCanvas = createOffscreen(width, height);
      state.revealedGlyphsCanvas = createOffscreen(rw, rh);
      state.tintedGlyphsCanvas = createOffscreen(rw, rh);
      state.finalGlyphLayerCanvas = createOffscreen(rw, rh);
      state.finalGlyphDirty = true;

      const { strokes, headlineEndMs } = buildWritingChoreography(
        logoZone,
        textLines,
        isHero
      );
      state.strokes = strokes;
      state.strokeProgress = strokes.map(() => 0);
      state.headlineEndMs = headlineEndMs || 0;

      if (hasGlyphs) {
        setGlassReady(true);
      }

      if (state.reducedMotion || wasAlreadyRevealed) {
        const progCtx = state.revealProgressCanvas.getContext("2d");
        if (progCtx) {
          stampAllStrokesImmediate(progCtx, state.strokes);
        }
        state.hasTriggeredReveal = true;
        state.revealComplete = true;
        state.finalGlyphDirty = true;
        state.panesSignaled = true;
        state.ctasSignaled = true;
        setPanesRevealed(true);
        setCtasRevealed(true);
        state.activeTip = null;
        compositeFrame();
      } else if (state.inView && !state.hasTriggeredReveal) {
        state.hasTriggeredReveal = true;
        state.revealComplete = false;
        state.revealStartTime = performance.now();
        compositeFrame();
        startLoop();
      } else {
        compositeFrame();
      }
    };

    const initializeSurface = () => {
      initializeCondensation();
      initializeGlyphsAndReveal();
    };

    const applyInteractiveWipe = (clientX, clientY, isTouch) => {
      if (!state.interactiveClearCanvas || state.reducedMotion) return;
      const rect = sectionEl.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      if (x < -40 || y < -40 || x > rect.width + 40 || y > rect.height + 40) {
        state.lastPointer = null;
        return;
      }

      const interCtx = state.interactiveClearCanvas.getContext("2d");
      if (!interCtx) return;

      const wipeRadius = isTouch ? 40 : state.isMobile ? 38 : 48;

      if (state.lastPointer) {
        const dist = Math.hypot(
          x - state.lastPointer.x,
          y - state.lastPointer.y
        );
        if (dist > 2 && dist < 240) {
          drawWipeSegment(
            interCtx,
            state.lastPointer.x,
            state.lastPointer.y,
            x,
            y,
            wipeRadius,
            0.85
          );
        } else if (dist >= 240) {
          stampFingerWipe(interCtx, x, y, wipeRadius, 0.82);
        }
      } else {
        stampFingerWipe(interCtx, x, y, wipeRadius, 0.82);
      }

      state.lastPointer = { x, y };
      state.interactiveEnergy = 1;
      startLoop();
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === "touch") return;
      applyInteractiveWipe(e.clientX, e.clientY, false);
    };

    const handlePointerDown = (e) => {
      if (e.pointerType === "touch") return;
      state.lastPointer = null;
      applyInteractiveWipe(e.clientX, e.clientY, false);
    };

    const handlePointerLeave = () => {
      state.lastPointer = null;
    };

    const handleTouchStart = (e) => {
      if (!e.touches.length) return;
      const touch = e.touches[0];
      state.activeTouchId = touch.identifier;
      state.lastPointer = null;
      applyInteractiveWipe(touch.clientX, touch.clientY, true);
    };

    const handleTouchMove = (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        const touch = e.changedTouches[i];
        if (
          state.activeTouchId === null ||
          touch.identifier === state.activeTouchId
        ) {
          applyInteractiveWipe(touch.clientX, touch.clientY, true);
          break;
        }
      }
    };

    const handleTouchEnd = () => {
      state.activeTouchId = null;
      state.lastPointer = null;
    };

    const handleMotionChange = (e) => {
      state.reducedMotion = e.matches;
      initializeSurface();
    };

    // Load original CR logo image if this section contains a glass-written logo
    let cancelled = false;
    const hasLogoTarget = Boolean(
      sectionEl.querySelector('[data-glass-write="logo"]')
    );

    const bootstrapGlyphs = async () => {
      if (state.glyphsBootstrapped) return;
      state.glyphsBootstrapped = true;

      const fontsPromise =
        document.fonts && document.fonts.ready
          ? Promise.race([
              document.fonts.ready.catch(() => undefined),
              new Promise((resolve) => setTimeout(resolve, 1200)),
            ])
          : Promise.resolve();

      const logoPromise = hasLogoTarget
        ? new Promise((resolve) => {
            const img = new window.Image();
            img.onload = () => {
              state.logoImg = img;
              resolve();
            };
            img.onerror = () => resolve();
            img.src = SITE_BRAND.logo.primarySrc;
          })
        : Promise.resolve();

      await Promise.all([fontsPromise, logoPromise]);

      if (!cancelled) {
        requestAnimationFrame(() => {
          if (!cancelled) initializeGlyphsAndReveal();
        });
      }
    };

    const ensureSectionInitialized = () => {
      if (!state.surfaceInitialized) {
        initializeCondensation();
      }
      if (!state.glyphsBootstrapped) {
        bootstrapGlyphs();
      }
    };

    // Hero initializes immediately on mount so frame 1 paints live condensation
    // without competing with offscreen sections.
    if (isHero) {
      ensureSectionInitialized();
    }

    // Lazy viewport observer for offscreen sections + once-per-visit writing reveal
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          state.inView = entry.isIntersecting;
          if (entry.isIntersecting) {
            ensureSectionInitialized();
            if (
              !state.hasTriggeredReveal &&
              state.condensationCanvas &&
              state.hasGlyphs &&
              !state.reducedMotion
            ) {
              state.hasTriggeredReveal = true;
              state.revealStartTime = performance.now();
              startLoop();
            } else if (
              state.surfaceInitialized &&
              (!state.revealComplete || state.interactiveEnergy > 0.001)
            ) {
              startLoop();
            }
          } else {
            stopLoop();
          }
        }
      },
      { threshold: 0.01, rootMargin: "80px 0px" }
    );
    io.observe(sectionEl);

    // Debounced resize observer to keep letter-mask alignment pixel-exact
    let resizeTimer = null;
    const resizeObserver = new ResizeObserver(() => {
      if (!state.surfaceInitialized) return;
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (cancelled || !state.surfaceInitialized) return;
        const rect = sectionEl.getBoundingClientRect();
        if (
          Math.abs(rect.width - state.width) > 4 ||
          Math.abs(rect.height - state.height) > 14
        ) {
          initializeSurface();
        }
      }, 180);
    });
    resizeObserver.observe(sectionEl);

    sectionEl.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    sectionEl.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    sectionEl.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    sectionEl.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    sectionEl.addEventListener("touchmove", handleTouchMove, {
      passive: true,
    });
    sectionEl.addEventListener("touchend", handleTouchEnd, { passive: true });
    sectionEl.addEventListener("touchcancel", handleTouchEnd, {
      passive: true,
    });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelled = true;
      if (resizeTimer) clearTimeout(resizeTimer);
      stopLoop();
      io.disconnect();
      resizeObserver.disconnect();
      sectionEl.removeEventListener("pointermove", handlePointerMove);
      sectionEl.removeEventListener("pointerdown", handlePointerDown);
      sectionEl.removeEventListener("pointerleave", handlePointerLeave);
      sectionEl.removeEventListener("touchstart", handleTouchStart);
      sectionEl.removeEventListener("touchmove", handleTouchMove);
      sectionEl.removeEventListener("touchend", handleTouchEnd);
      sectionEl.removeEventListener("touchcancel", handleTouchEnd);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [theme, isHero, seedOffset]);

  const isLight = themeConfig.polarity === "light";

  return (
    <Tag
      ref={sectionRef}
      id={id}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
      data-glass-surface={themeConfig.polarity}
      data-glass-hero={isHero ? "true" : undefined}
      data-glass-canvas={canvasReady ? "ready" : "pending"}
      data-glass-ready={glassReady ? "true" : "false"}
      data-glass-panes={panesRevealed ? "revealed" : "pending"}
      data-glass-ctas={ctasRevealed ? "revealed" : "pending"}
      className={`cr-glass-section relative scroll-mt-[74px] overflow-x-clip ${
        isLight ? "text-text-dark" : "text-text-light"
      } ${className}`.trim()}
    >
      {/* Layer 0: Architectural Atmospheric Depth Behind the Glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{ background: themeConfig.bgCss }}
        />
        <div
          className="absolute inset-0"
          style={{ background: themeConfig.ambientSpotA }}
        />
        <div
          className="absolute inset-0"
          style={{ background: themeConfig.ambientSpotB }}
        />
        {ambientOverlay}
      </div>

      {/* Layer 1: Semantic Accessible Content
          Omit wrapper stacking context so headings stay inside the z-20
          finger-writing canvas (z-10) while glass panels, copy, CTAs, and forms
          layer at z-30 above the condensation & droplets so backdrop-filter
          refracts the actual fogged-glass surface behind them. */}
      <div className="relative">{children}</div>

      {/* Layer 1.5 (Hero only): Immediate SSR fogged-glass atmosphere + lightweight
          static condensation/droplet WebP painted on frame 0 before JS/Canvas.
          Drops cleanly to opacity-0 once the identical live Canvas paints. */}
      {isHero && (
        <div
          aria-hidden="true"
          className={`cr-hero-initial-glass pointer-events-none absolute inset-0 z-[15] overflow-hidden ${
            canvasReady ? "opacity-0" : "opacity-100"
          }`}
        >
          <Image
            src="/images/glass/hero-condensation-twilight.webp"
            alt=""
            width={1440}
            height={900}
            priority
            unoptimized
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </div>
      )}

      {/* Layer 2: Living Condensation, Droplets & Finger-Written Typography Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />
    </Tag>
  );
}
