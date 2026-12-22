# COACH RISE — Project Status & Roadmap

**Current Status:** Complete 9-Section Visual Redesign (**Beyond the Fog — ADR-024**) + **Round 02** + **Round 03** + **Round 04 (ADR-025)** + **Round 04.1** + **Round 04.2** + **Round 04.2.1 (3-Layer 3D Mobile Deck, Opaque Frosted Glass & Top Controls)** — Verified & Production-Built  
**Implemented Scope:** Refined Glassmorphism Fixed Header & Dark Smoked-Glass Mobile Navigation Drawer, Immediate First-Paint Fogged-Glass Hero Architecture, Optimized Lazy Living Condensation & Finger-Written Typography Engine, Unified Glass Material System, All 9 Sections (including new `< lg` Mobile Stacked 3D Glass Carousel in Section 04 with untouched desktop blueprint, corrected `personal-trainer-coaching.jpg` & Wellness alt text, `"Build Your Website"` Challenge CTA, Revision Policy FAQ, confirmed `@coach_rise` Instagram link, private-number `WhatsApp` Footer contact, and complete audit in `docs/ROUND_04_1_CONTENT_AUDIT.md`), and Server-Side Telegram Delivery API (`POST /api/inquiry`).

---

## Phase Tracker

| Phase | Name | Status | Gate / Verification |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Research, Creative Direction & Final Specifications | **Complete** | Approved |
| **Phase 1** | Project Foundation (Next.js JS/JSX, Tailwind v4, Tokens, Fonts, Assets, Primitives) | **Complete** | Approved |
| **Phase 2–6 (Complete Redesign — ADR-024)** | **Beyond the Fog** Full-Site Visual Redesign (Glass Engine + Header + Sections 01–09 + `/api/inquiry` Telegram Route + `libphonenumber-js`) | **Complete** | App Lint (`npx eslint app components data lib`: 0/0), Production Build (`npm run build`: 0/0), 6-viewport live browser QA (`375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`) passed |
| **Phase 05** | Telegram Bot Integration & Environment Configuration | **Complete & Verified** | `.env.local` configured (`0` leaks), Lint (`0/0`), Build (`0/0`), Unit (`6/6`), API (`6/6`), and live end-to-end browser submission verified (`POST /api/inquiry` `200 OK`, `{"ok":true,"delivered":true}`, `@coachriseBot` delivered, frontend success state shown, `0` console/network errors) |
| **Phase 06 (Audit)** | Final Pre-Deployment Audit & Production Readiness | **Complete** | `docs/FINAL_PRE_DEPLOYMENT_AUDIT.md`; Lint (`0/0`), Build (`0/0`), Secret Scan (`0` leaks), Route/API Security (`11/11`), 6-viewport Browser QA (`0` errors) — **Ready with Documented Deployment Requirements** |
| **Phase 06.1 (Fix & Prep)** | Responsive Carousel 3D Fix & Cloudflare OpenNext Preparation | **Complete & Locally Verified** | Fixed `700px`–`767px` 3D plane-intersection clipping (`CapabilitiesMobileCarousel.jsx`), installed `next@15.5.31` + `@opennextjs/cloudflare@1.21.2` + `wrangler@4.176.1`, configured `wrangler.jsonc` (`name: "coachrisepro"`, `WORKER_SELF_REFERENCE.service: "coachrisepro"`, `SITE_URL=https://coachrisepro.com`), `images: { unoptimized: true }`, built `.open-next/worker.js`, verified in live `workerd` preview (`8/8` API/SEO, `8` viewports, `0` console/network errors, `0` secret leaks). See `docs/CLOUDFLARE_OPENNEXT_PREPARATION.md` & `docs/CAROUSEL_VISUAL_REGRESSION_REPORT.md` |
| **Phase 06.2 (Deployment Fix)** | Cloudflare Workers Naming Alignment (`coachrisepro`) | **Complete & Locally Verified** | Updated `wrangler.jsonc` top-level `name` and `WORKER_SELF_REFERENCE.service` from `coach-rise-pro` to `coachrisepro` to resolve Cloudflare Workers Builds error `10143`. Local `npm run cf:build` succeeded and generated `.open-next/worker.js` and `.open-next/assets`. |
| **Phase 06.3 (QA & Round 06)** | Typography Integrity Audit (`FAQ` Glyph Fix), Master Content Export & Round 06 Conversion/Content Refinement | **Complete & Locally Verified** | Fixed mobile nav `FAQ` glyph (`MobileNav.jsx` `font-display` → `font-sans`), refined payment guarantee (`No Payment Until You're 100% Satisfied.`), Process, Why Coach Rise, 11-item FAQ (including custom domain delivery), CTAs, and Inquiry form placeholders/wording while preserving Hero copy verbatim. Updated `docs/CONTENT_MASTER_EXPORT.md`/`.txt`. App Lint (`0/0`), Build (`0/0`), 6-viewport Browser QA (`375px`–`1440px`, `0` overflow, `0` console/hydration errors). |
| **Phase 7** | Public Cloudflare Workers Deployment & Custom Domain (`coachrisepro.com`) | **Ready (Awaiting Owner Approval)** | Run `wrangler login`, `npm run cf:deploy`, set `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID` secrets, verify `workers.dev`, then connect `coachrisepro.com` + WAF rate-limiting rule |

---

## Redesign Verification Checklist

- [x] Next.js 15 App Router (JavaScript/JSX only, zero TypeScript) preserved
- [x] Realistic procedural condensation & 3-tier refractive water droplets preserved and extended across all 9 sections
- [x] Original Coach Rise logo (`logo-cr-tight.png`) revealed along its actual geometry directly on the glass
- [x] Hero headline and all section headings formed through exact letter-shaped condensation clearing with beaded moisture rims
- [x] 9 varied architectural glass atmospheres (not locked to navy) across the full page
- [x] Interactive pointer & touch wiping with gradual re-fogging and non-blocking passive mobile scroll
- [x] Soft-edged rounded-rectangle cleared glass panes for supporting copy, CTAs, interactive blueprints, accordions, and forms
- [x] Full `prefers-reduced-motion` static-state support & semantic screen-reader accessible DOM
- [x] Section 08 Project Inquiry form (6 required + 1 optional, unified `libphonenumber-js/min` country selector, Instagram validation, honeypot, honest error/success states) + `POST /api/inquiry` server-side Telegram delivery
- [x] `npx eslint app components data lib` passed (0 errors, 0 warnings)
- [x] `npm run build` passed (0 errors, 0 warnings)
- [x] Real browser visual & interactive QA passed across `375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`
