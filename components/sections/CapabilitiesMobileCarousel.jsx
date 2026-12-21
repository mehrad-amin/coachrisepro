"use client";

import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Layers } from "lucide-react";

const SWIPE_THRESHOLD_PX = 42;
const INTENT_LOCK_PX = 10;

/**
 * Mobile 3D Architectural Glass Card Deck — Section 04 (What We Build)
 *
 * Scoped strictly to < lg viewports so the approved desktop 2-column blueprint
 * stays completely unchanged.
 *
 * Spatial 3-Layer Composition:
 * - Center (foreground): Active card at full scale, dense frosted glass
 *   (no text bleed-through), highest z-index.
 * - Left background (prev): Recessed smaller glass card offset left with
 *   subtle rotateY / rotateZ depth angle.
 * - Right background (next): Recessed smaller glass card offset right with
 *   mirrored rotateY / rotateZ depth angle.
 *
 * Navigation sits directly above the card deck (position counter + grouped
 * Previous/Next 48px controls), while the 6-segment progress bar rests quietly
 * beneath. Coexists peacefully with FogGlassSection's passive touch wiping.
 */
export default function CapabilitiesMobileCarousel({ items }) {
  const count = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const touchRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    currentX: 0,
    lockedHorizontal: false,
    cancelled: false,
  });

  const goToIndex = (nextIdx) => {
    const normalized = ((nextIdx % count) + count) % count;
    setActiveIndex(normalized);
    setDragX(0);
    setIsDragging(false);
  };

  const goPrev = () => goToIndex(activeIndex - 1);
  const goNext = () => goToIndex(activeIndex + 1);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "Home") {
      event.preventDefault();
      goToIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goToIndex(count - 1);
    }
  };

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      currentX: touch.clientX,
      lockedHorizontal: false,
      cancelled: false,
    };
  };

  const handleTouchMove = (event) => {
    const state = touchRef.current;
    if (!state.active || state.cancelled || event.touches.length !== 1) return;

    const touch = event.touches[0];
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;
    state.currentX = touch.clientX;

    if (!state.lockedHorizontal) {
      if (Math.abs(dy) > INTENT_LOCK_PX && Math.abs(dy) >= Math.abs(dx)) {
        state.cancelled = true;
        return;
      }
      if (Math.abs(dx) > INTENT_LOCK_PX && Math.abs(dx) > Math.abs(dy) * 1.25) {
        state.lockedHorizontal = true;
        setIsDragging(true);
      } else {
        return;
      }
    }

    const damped = Math.max(-92, Math.min(92, dx * 0.72));
    setDragX(damped);
  };

  const finishTouch = () => {
    const state = touchRef.current;
    if (!state.active) return;

    if (state.lockedHorizontal && !state.cancelled) {
      const totalDx = state.currentX - state.startX;
      if (totalDx <= -SWIPE_THRESHOLD_PX) {
        goNext();
      } else if (totalDx >= SWIPE_THRESHOLD_PX) {
        goPrev();
      } else {
        setDragX(0);
        setIsDragging(false);
      }
    } else {
      setDragX(0);
      setIsDragging(false);
    }

    touchRef.current = {
      active: false,
      startX: 0,
      startY: 0,
      currentX: 0,
      lockedHorizontal: false,
      cancelled: false,
    };
  };

  const formattedCurrent = String(activeIndex + 1);
  const formattedTotal = String(count);
  const activeItem = items[activeIndex];

  const getSignedOffset = (idx) => {
    let diff = idx - activeIndex;
    const half = count / 2;
    if (diff > half) diff -= count;
    if (diff < -half) diff += count;
    return diff;
  };

  const getCardStyle = (signedOffset) => {
    const dragProgress = Math.max(-1, Math.min(1, dragX / 92));

    // Active foreground card — centered, dominant, zero bleed-through
    if (signedOffset === 0) {
      const rotY = -dragProgress * 6;
      const rotZ = dragProgress * 2.2;
      const scale = 1 - Math.abs(dragProgress) * 0.03;
      return {
        zIndex: 30,
        opacity: 1,
        transform: `translate3d(${dragX}px, 0px, 0px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
        pointerEvents: "auto",
      };
    }

    // Immediate Right background card (next)
    if (signedOffset === 1) {
      const advance = Math.max(0, -dragProgress);
      const tx = 30 - advance * 26;
      const ty = 12 - advance * 10;
      const tz = -70 + advance * 56;
      const scale = 0.895 + advance * 0.075;
      const rotY = -13 + advance * 10;
      const rotZ = 2.8 - advance * 2.2;
      return {
        zIndex: 20,
        opacity: 0.94,
        transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
        pointerEvents: "none",
      };
    }

    // Immediate Left background card (prev)
    if (signedOffset === -1) {
      const advance = Math.max(0, dragProgress);
      const tx = -30 + advance * 26;
      const ty = 12 - advance * 10;
      const tz = -70 + advance * 56;
      const scale = 0.895 + advance * 0.075;
      const rotY = 13 - advance * 10;
      const rotZ = -2.8 + advance * 2.2;
      return {
        zIndex: 20,
        opacity: 0.94,
        transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
        pointerEvents: "none",
      };
    }

    // Queued Right (hidden behind right peeking card)
    if (signedOffset === 2) {
      return {
        zIndex: 10,
        opacity: 0,
        transform:
          "translate3d(42px, 20px, -135px) scale(0.83) rotateY(-18deg) rotateZ(4deg)",
        pointerEvents: "none",
      };
    }

    // Queued Left (hidden behind left peeking card)
    if (signedOffset === -2) {
      return {
        zIndex: 10,
        opacity: 0,
        transform:
          "translate3d(-42px, 20px, -135px) scale(0.83) rotateY(18deg) rotateZ(-4deg)",
        pointerEvents: "none",
      };
    }

    // Far back center (opposite card)
    return {
      zIndex: 0,
      opacity: 0,
      transform: "translate3d(0px, 26px, -170px) scale(0.80)",
      pointerEvents: "none",
    };
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Website system capabilities"
      onKeyDown={handleKeyDown}
      className="cr-pane-wipe relative z-30 mx-auto mt-9 max-w-[36rem] lg:hidden"
    >
      {/* Top Navigation Rail — Positioned immediately ABOVE the card deck */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <p
            aria-live="polite"
            aria-atomic="true"
            className="font-mono text-xs font-semibold tabular-nums tracking-[0.14em] text-[#0C1622]"
          >
            <span>
              {formattedCurrent} / {formattedTotal}
            </span>
            <span className="sr-only"> — {activeItem.title}</span>
          </p>
          <span
            aria-hidden="true"
            className="h-3.5 w-px bg-[#0C1622]/20"
          />
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-cobalt-600">
            {activeItem.code}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous capability"
            className="cr-deck-control inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] text-[#0C1622] transition-all duration-200 hover:border-cobalt-600/45 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600"
          >
            <ChevronLeft size={19} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next capability"
            className="cr-deck-control inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] text-[#0C1622] transition-all duration-200 hover:border-cobalt-600/45 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600"
          >
            <ChevronRight size={19} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 3-Layer Spatial Card Deck — Center Foreground + Left/Right Recessed Cards */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={finishTouch}
        onTouchCancel={finishTouch}
        className="touch-pan-y px-6 pb-5 pt-2 sm:px-8"
      >
        <div
          className="relative grid grid-cols-1"
          style={{ perspective: "980px" }}
        >
          {items.map((item, idx) => {
            const signedOffset = getSignedOffset(idx);
            const isActive = signedOffset === 0;
            const cardNumber = String(idx + 1);
            const cardStyle = getCardStyle(signedOffset);

            return (
              <article
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${count}: ${item.title}`}
                aria-hidden={!isActive}
                data-active={isActive ? "true" : "false"}
                data-offset={signedOffset}
                className={`cr-deck-card col-start-1 row-start-1 flex flex-col justify-between rounded-[8px] p-5 sm:p-6 ${
                  isActive ? "cr-deck-card-front" : "cr-deck-card-back"
                } ${isDragging && isActive ? "cr-deck-card-dragging" : ""}`}
                style={{
                  ...cardStyle,
                  transformOrigin: "center center",
                }}
              >
                <div
                  className={
                    isActive
                      ? "opacity-100 transition-opacity duration-300"
                      : "pointer-events-none select-none opacity-[0.16] transition-opacity duration-300"
                  }
                >
                  {/* Card Top Metadata Row */}
                  <div className="flex items-center justify-between gap-3 border-b border-[#0C1622]/10 pb-3.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.13em] text-cobalt-600">
                      <Layers size={14} strokeWidth={1.75} aria-hidden="true" />
                      <span>{item.code}</span>
                    </span>
                    <span className="font-mono text-[11px] font-medium tabular-nums tracking-[0.12em] text-[#4A5868]">
                      {cardNumber} / {formattedTotal}
                    </span>
                  </div>

                  {/* Capability Title & Complete Description */}
                  <h3 className="mt-5 font-display text-[21.5px] font-semibold leading-[1.18] tracking-[-0.024em] text-[#0C1622] sm:text-[23px]">
                    {item.title}
                  </h3>

                  <p className="mt-3 font-sans text-[14.5px] leading-[1.64] text-[#243242] sm:text-[15px]">
                    {item.summary}
                  </p>

                  {/* Role & Outcome Specification */}
                  <div className="mt-5 space-y-3 border-t border-[#0C1622]/10 pt-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#586675]">
                        ROLE IN SYSTEM
                      </p>
                      <p className="mt-1 font-sans text-[13.5px] font-medium leading-[1.45] text-[#0C1622]">
                        {item.roleInSystem}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#586675]">
                        BUSINESS OUTCOME
                      </p>
                      <p className="mt-1 font-sans text-[13.5px] font-medium leading-[1.45] text-[#0C1622]">
                        {item.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-5 border-t border-[#0C1622]/10 pt-3 transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <a
                    href="#project-inquiry"
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-cobalt-600 transition-colors duration-200 hover:text-[#0C1622] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600"
                  >
                    <span>Discuss your website scope</span>
                    <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Quiet 6-Segment Progress Indicator Beneath the Deck */}
      <div
        role="group"
        aria-label="Select capability card"
        className="mt-2 flex items-center justify-center gap-1.5"
      >
        {items.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => goToIndex(idx)}
              aria-label={`Go to capability ${idx + 1}: ${item.title}`}
              aria-current={isSelected ? "true" : undefined}
              className="inline-flex h-8 items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600"
            >
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-[1px] transition-all duration-300 ease-[var(--ease-studio)] ${
                  isSelected
                    ? "w-7 bg-cobalt-600"
                    : "w-2.5 bg-[#0C1622]/22 hover:bg-[#0C1622]/45"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
