# Coach Rise — Carousel Visual Regression Report (`What We Build`)

**Date:** 2026-12-21  
**Component:** [components/sections/CapabilitiesMobileCarousel.jsx](file:///c:/Users/R.F/.gemini/antigravity/scratch/coach-rise-studio/components/sections/CapabilitiesMobileCarousel.jsx)

---

## 1. Root Cause Analysis

- **Observed Defect:** Between `700px` and `767px` viewport widths (peaking at `720px`–`740px`), a tilted off-white/cream strip overlapped the left edge of the active capability card (reproduced on both `06 / 06` *"Responsive Mobile-First Experiences"* and `01 / 06` *"Custom Website Design & Development"*), clipping the first 1–2 characters of every text line.
- **Exact Technical Root Cause:**
  1. The card grid container used `style={{ transformStyle: "preserve-3d" }}`. Under CSS `preserve-3d`, **3D Z-plane intersection overrides `z-index`** (`z-index: 30` vs `20`).
  2. The carousel wrapper gated its width cap behind `md:` (`md:mx-auto md:max-w-[36rem]`), leaving viewports `700px`–`767px` uncapped so cards stretched to `~594px–650px` wide.
  3. At `~600px` width, the left background card (`data-offset="-1"`, `translate3d(-30px, 12px, -70px) scale(0.895) rotateY(13deg) rotateZ(-2.8deg)`) swung its left half forward in `+Z` past `z = 0`, physically slicing through the front plane of the active card.

---

## 2. Exact Correction Applied

In [components/sections/CapabilitiesMobileCarousel.jsx](file:///c:/Users/R.F/.gemini/antigravity/scratch/coach-rise-studio/components/sections/CapabilitiesMobileCarousel.jsx):
1. Moved `style={{ perspective: "980px" }}` directly onto the card grid (`<div className="relative grid grid-cols-1">`) and **removed `transformStyle: "preserve-3d"`**. Each card retains identical 3D perspective projection (`translate3d`, `rotateY`, `rotateZ`, `scale`), while the browser strictly enforces `z-index` stacking (`30 > 20 > 10 > 0`), making 3D plane intersection mathematically impossible at any viewport width or swipe angle.
2. Applied `mx-auto max-w-[36rem]` unconditionally (instead of `md:mx-auto md:max-w-[36rem]`) so card proportions remain consistent and balanced across `640px`–`1023px` with no width jump at `768px`.

---

## 3. Verified Viewports & Evidence

- **Before-fix reproduction screenshot (`720×900`, `06 / 06`):** `C:\Users\R.F\.gemini\antigravity\brain\6d3b1415-e851-4738-9caa-fbe064a49289\browser_evidence\d0189add-355d-4eab-a6eb-43382e8fa720\final_step_57.png`
- **After-fix verification screenshot (`720×900`, `06 / 06`, Next dev):** `C:\Users\R.F\.gemini\antigravity\brain\6d3b1415-e851-4738-9caa-fbe064a49289\browser_evidence\ac02728b-1a80-4954-9a33-4d8aa47fe206\final_step_31.png`
- **After-fix Cloudflare Worker preview screenshot (`720×900`, `06 / 06`, Wrangler `workerd`):** `C:\Users\R.F\.gemini\antigravity\brain\6d3b1415-e851-4738-9caa-fbe064a49289\browser_evidence\b0582af8-4021-4c3f-8903-d3151f66f0a7\final_step_36.png`

### Tested Widths (All Passed — Zero Clipping, Zero Overlap, Zero Horizontal Overflow)
- **Mobile & Tablet 3D Carousel (`< 1024px`):** `375px`, `390px`, `430px`, `680px`, `700px`, `720px`, `740px`, `768px`, `900px`, `1023px` (cards `01 / 06`, `03 / 06`, `06 / 06`, forward/backward & wraparound navigation verified).
- **Desktop 2-Column Blueprint (`>= 1024px`):** `1024px`, `1440px` (preserved untouched).

### Remaining Limitations
- None observed across all tested widths and both Next.js and Cloudflare Workers runtimes.
