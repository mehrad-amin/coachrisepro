# COACH RISE — Testing & Visual QA Report (Round 04 — ADR-025)

**Date:** 2026-12-20  
**Scope:** Round 04 full-page smoked/daylight glass refinement, copy & trust alignment (including 2 new pricing/payment FAQs and Inquiry trust statement), performance optimization (`lib/fogGlassEngine.js` + `FogGlassSection.jsx`), and multi-viewport real-browser verification.

---

## 1. Automated Build & Lint Verification

- **Application ESLint (`npx eslint app components data lib`):** **PASS** (`0` errors, `0` warnings).
- **Production Build (`npm run build`):** **PASS** (`14.6s`, `0` errors, `0` warnings; `/` = `67.4 kB` / `170 kB` First Load JS; `/api/inquiry` dynamic route compiled cleanly).

---

## 2. Measured Performance Benchmark (Headless Chrome CDP, `http://localhost:3001`)

| Metric | Baseline (Before Round 04) | After Round 04 (Best / Median of 3 runs) | Improvement |
| :--- | :---: | :---: | :---: |
| **Initial Glass BG (`hero-condensation-twilight.webp`)** | `277 ms` | `638 ms` / `1,316 ms` | Immediate on DCL |
| **Live Canvas Ready (`data-glass-canvas="ready"`)** | `11,027 ms` | `2,781 ms` / `2,917 ms` | **-75% (`4.0×` faster)** |
| **Glyph Mask Ready (`data-glass-ready="true"`)** | `24,759 ms` | `5,185 ms` / `6,030 ms` | **-79% (`4.8×` faster)** |
| **Peak Single Long Task** | `9,456 ms` | `1,037 ms` / `1,346 ms` | **-89% (`9.1×` shorter)** |
| **Canvases Eagerly Initialized on Load** | `9 / 9` | `2 / 9` | **-78% canvases** |

*Note: Headless Chrome uses software rendering; real GPU-accelerated browsers run substantially faster. Development-mode (`next dev`) cold compilation was not benchmarked separately inside this run.*

---

## 3. Multi-Viewport Real-Browser QA (`http://localhost:3001`)

- **Console & Network Errors:** `0` console errors, `0` failed network requests (`>= 400` status).
- **Horizontal Overflow (`scrollWidth - innerWidth`):**
  - `1440×900`: `0px` (`PASS`)
  - `1024×768`: `0px` (`PASS`)
  - `768×1024`: `0px` (`PASS`)
  - `430×932`: `0px` (`PASS`)
  - `390×844`: `0px` (`PASS`)
  - `375×667`: `0px` (`PASS`)
- **Interactive Controls Verified:**
  - Hero (`#top`) reveal completion + live pointer wipe
  - `#who-we-serve` sector selection (`01` → `02`, live photography update)
  - `#capabilities` blueprint tab switching (`SYS / 01` → `SYS / 02`)
  - `#faq` 9-item accordion including both new pricing/payment questions
  - `#project-inquiry` unified searchable country selector (`GB +44`) + inline validation preserving selected country code
- **Visual QA Fixes Caught & Re-Verified:**
  1. Removed `data-glass-pane="true"` dark cutout halos & moved glass panels/eyebrows to `z-30` above the `z-20` canvas so `backdrop-filter` refracts real droplets directly behind every smoked/daylight glass panel.
  2. Removed sticky stacking context trap on `#challenge` and `#faq` left columns so `#challenge`'s left daylight-glass intro box renders crisply above droplets with zero overlap on scroll (`noOverlap: true`).
  3. Replaced conflicting `lg:divide-x` / `lg:border-r-0` classes in `#process` so all 3 vertical hairlines (`01|02`, `02|03`, `03|04`) render cleanly.

---

## 4. Known Limitations

- Live Telegram delivery requires `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` to be set in server environment variables; without them, `/api/inquiry` returns HTTP `503` (`SERVICE_UNCONFIGURED`) honestly without faking success.
- Root `npm run lint` (`eslint .`) also scans `.agents/skills/**/scripts/*.cjs`; use `npx eslint app components data lib` for application code until `.agents/**` is added to `eslint.config.mjs` ignores.

---

## Previous QA Record (Beyond the Fog — ADR-024)

**Date:** 2026-12-20  
**Scope:** Complete 9-section visual redesign, finger-written condensation canvas engine, interactive sections, Project Inquiry form & `/api/inquiry` route.

---

## 1. Automated Build & Lint Verification

- **Application ESLint (`npx eslint app components data lib`):** **PASS** (`0` errors, `0` warnings).
- **Production Build (`npm run build`):** **PASS** (`0` errors, `0` warnings; `/` = `67.7 kB` / `170 kB` First Load JS; `/api/inquiry` dynamic route compiled cleanly).

---

## 2. Multi-Viewport Real-Browser QA (`http://localhost:3000`)

Tested across all 6 required viewports in a live Chromium browser:

| Viewport | Layout / Overflow | Visual & Interactive Result |
| :--- | :--- | :--- |
| **1440×900 (Desktop)** | `0px` horizontal overflow (`PASS`) | Full Hero logo + headline condensation clearing, droplets, pointer wiping, all 9 varied glass atmospheres, interactive sectors/blueprint/FAQ/form, and footer verified. |
| **1024×768 (Laptop)** | `0px` horizontal overflow (`PASS`) | Desktop primary navigation, clean typography wrapping, form layout & validation verified. |
| **768×1024 (Tablet)** | `0px` horizontal overflow (`PASS`) | Clean transition to hamburger menu trigger, balanced vertical section rhythm. |
| **430×932 (Mobile L)** | `0px` horizontal overflow (`PASS`) | Deliberate mobile typography scale, touch-safe spacing, clean section transitions. |
| **390×844 (Mobile M)** | `0px` horizontal overflow (`PASS`) | Mobile Hero logo & headline writing, full-width cleared glass CTAs, MobileNav drawer open/focus-trap/close verified. |
| **375×667 (Mobile S)** | `0px` horizontal overflow (`PASS`) | Legible narrow-screen wrapping, `>= 48px` touch targets, zero clipping. |

- **Console & Hydration Errors:** `0` console errors, `0` hydration warnings, `0` failed network requests (`0` 4xx/5xx responses).
- **Interactive Controls Verified:**
  - Hero pointer wiping & gradual re-fogging
  - `#who-we-serve` sector selection (`01` → `02`, live photography update)
  - `#capabilities` blueprint tab switching (`SYS / 01` → `SYS / 02`)
  - `#faq` accessible accordion expand/collapse
  - `#project-inquiry` unified country selector search (`"United Kingdom"` → `GB +44`) and inline validation errors for all 6 required fields while preserving selected country code
  - `MobileNav` portal drawer open, close, and focus management
  - `#project-inquiry` anchor offset (`scroll-mt-[74px]`) clearing the `74px` sticky header

---

## 3. Visual QA Refinement Applied & Re-Verified

- **Issue Caught in Pass 1:** Radial-ellipse `destination-out` clearing around `[data-glass-pane="true"]` created soft dark oval halos and left corners of the Inquiry Form Submit button and Footer under residual mist.
- **Fix Applied:** Upgraded `FogGlassSection.jsx` to draw soft-edged rounded-rectangle cleared panes (`ctx.roundRect` + feathered `shadowBlur`) and added `scroll-mt-[74px]` on all sections.
- **Pass 2 Re-Verification:** Re-inspected Desktop Hero (`1440×900`), `#project-inquiry` (`1440×900`), Footer (`1440×900`), and Mobile Hero (`390×844`) — zero oval halos, razor-sharp buttons and form controls, clean anchor spacing.

---

## 4. Known Limitations

- Live Telegram delivery requires `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` to be set in server environment variables; without them, `/api/inquiry` returns HTTP `503` (`SERVICE_UNCONFIGURED`) honestly without faking success.
- Root `npm run lint` (`eslint .`) also scans `.agents/skills/**/scripts/*.cjs`; use `npx eslint app components data lib` for application code until `.agents/**` is added to `eslint.config.mjs` ignores.
