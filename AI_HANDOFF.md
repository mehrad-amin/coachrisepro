# COACH RISE — AI Handoff Document

**Last Updated:** 2026-12-22  
**Current Status:** Complete 9-Section Visual Redesign (**Beyond the Fog — ADR-024**) + **Rounds 02–04.2.1** + **Cloudflare OpenNext Prep** + **Typography Integrity Fix & Round 06 Conversion/Content Refinement** — Verified & Production-Built  
**Workspace:** `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-studio`

---

## 1. What Has Been Completed

### Round 06 — Conversion & Content Refinement + Typography Integrity Fix (2026-12-22)
- **Mobile Nav `FAQ` Glyph Fix (`components/navigation/MobileNav.jsx`):** Changed mobile nav link label `<span>` from `font-display` (`Bricolage Grotesque`) to `font-sans` (`DM Sans`), resolving the dipping uppercase `Q` display tail and unifying navigation typography across Desktop, Mobile, and Footer.
- **Conversion & Content Refinement (`data/siteContent.js`, `HeroVisual.jsx`, `CapabilitiesSection.jsx`, `CapabilitiesMobileCarousel.jsx`, `InquirySection.jsx`, `lib/inquiryValidation.js`):**
  - Preserved approved Hero headline and supporting copy verbatim; added restrained 1-line `"No Payment Until You're 100% Satisfied."` reassurance beneath Hero CTAs and updated secondary CTA to `"See What We Build"` (`#capabilities`).
  - Updated Project Inquiry trust callout with `"No Payment Until You're 100% Satisfied."` and the approved supporting explanation; refined Inquiry placeholders (`Your business or brand name`, `Your WhatsApp number`, `@yourusername`), kept Instagram required, removed `"ISO"` from country search placeholder (`Search country or +code...`), and simplified Instagram validation wording.
  - Aligned `Why Coach Rise` (6 distinct principles), `Our Process` (`Discover`, `Design & Preview`, `Review & Refine`, `Approve & Launch`), `Capabilities` CTA (`Discuss Your Project`), and `FAQ` (11 items including demo preview link, final live link, and optional custom domain policy).
  - Updated verbatim exports `docs/CONTENT_MASTER_EXPORT.md` and `docs/CONTENT_MASTER_EXPORT.txt`.
- **Verification:** `npx eslint app components data lib` (`0/0`), `npm run build` (`0/0`), 6-viewport browser QA (`375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`: `0` overflow, `0` console/hydration errors). Telegram backend, Cloudflare config, and deployment state untouched; no commit/push/deploy performed.

### Final Visual Bug Fix & Cloudflare OpenNext Preparation (2026-12-21)
- **Carousel Clipping Fix (`components/sections/CapabilitiesMobileCarousel.jsx`):** Fixed `700px`–`767px` 3D plane-intersection clipping by moving `perspective: "980px"` directly onto the card grid (removing `transformStyle: "preserve-3d"` so strict `z-index` prevents overlap while preserving 3D depth) and applying `mx-auto max-w-[36rem]` unconditionally. Visually verified across `375px`–`1440px` (`docs/CAROUSEL_VISUAL_REGRESSION_REPORT.md`).
- **Cloudflare Workers OpenNext Setup:** Installed `next@15.5.31`, `@opennextjs/cloudflare@1.21.2`, and `wrangler@4.176.1`; configured `wrangler.jsonc` (`coach-rise-pro`, `SITE_URL=https://coachrisepro.com`), `open-next.config.ts` (required filename, pure JS, zero TS tooling), `next.config.mjs` (`images: { unoptimized: true }`, `initOpenNextCloudflareForDev()`), `.gitignore`, and `package.json` scripts (`cf:build`, `cf:preview`, `preview`, `cf:deploy`).
- **Real Worker Runtime Verification:** `npx eslint app components data lib` (`0/0`), `npm run cf:build` (clean `.open-next/worker.js`), secret leak scan (`0` leaks across `.next/static` & `.open-next/assets`), `npx wrangler dev --port 8787` (`8/8` SEO/API checks + `8`-viewport browser QA `375px`–`1440px`, `0` console/hydration/network errors). **NOT YET DEPLOYED** — see `docs/CLOUDFLARE_OPENNEXT_PREPARATION.md` for deployment steps and WAF rate-limiting requirement.

### Final Pre-Deployment Audit & Production Readiness (2026-12-21)
- **Full Audit Report:** See `docs/FINAL_PRE_DEPLOYMENT_AUDIT.md`. **Verdict: READY WITH DOCUMENTED DEPLOYMENT REQUIREMENTS.**
- **Low-Risk Fixes Applied:**
  - `app/api/inquiry/route.js`: Added `Content-Type: application/json` (`415`), `16 KB` body size cap (`413`), non-array JSON object check (`400`), `Cache-Control: no-store`, and `cf-connecting-ip` priority for Cloudflare.
  - `app/layout.jsx`: Added `twitter` card metadata, strictly factual `Organization` JSON-LD, and optional `SITE_URL`-gated `metadataBase`, canonical URL, and `openGraph.url` (no invented domain).
  - `app/robots.js` & `app/sitemap.js`: Native Next.js metadata routes gated safely on `SITE_URL`.
  - `.env.example`: Documented optional `SITE_URL`.
  - `components/sections/InquirySection.jsx`: Standardized `rel="noopener noreferrer"` on Instagram link.
- **Verification:** `npx eslint app components data lib` (`0/0`), `npm run build` (`16.2s`, `0/0`), secret leak scan (`0/0`), route/API security suite (`11/11`), 6-viewport live browser QA (`375px`–`1440px`, `36/36` requests OK, `0` console/hydration/network errors).
- **Cloudflare Deployment Notes:** Use `@opennextjs/cloudflare` (Cloudflare Workers — **do not** use `output: "export"`). Set `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID` as Workers secrets, set `SITE_URL` once domain is confirmed, and add a free Cloudflare WAF Rate Limiting Rule on `POST /api/inquiry` (replaces single-instance in-memory `lib/rateLimit.js` across edge isolates).

### Phase 05 — Telegram Bot Integration & Environment Configuration (2026-12-21)
- **Local Environment Configuration:** Created root `.env.local` with `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` (server-only, never `NEXT_PUBLIC_`, excluded by `.gitignore`'s `.env*` rule). Zero credentials exist in source, docs, `.env.example`, or `.next/static` client bundles.
- **Backend Refinements (`lib/telegram.js`, `app/api/inquiry/route.js`):**
  - Structured HTML message format (`NEW PROJECT INQUIRY / COACH RISE WEBSITE`, `CONTACT DETAILS`, `BUSINESS INFORMATION`, `PROJECT DESCRIPTION` with `Not provided` fallback, and `SOURCE`).
  - Exported `escapeHtml` and `formatTelegramInquiryMessage` with binary-search truncation guaranteeing Telegram's `4096`-character limit without splitting HTML tags or entities.
  - Controlled non-sensitive error message (`"Something went wrong while submitting your inquiry. Please try again in a moment."`), `8000ms` timeout with `finally` cleanup, no auto-retries that could duplicate notifications.
- **Frontend Guard (`components/sections/InquirySection.jsx`):** Added synchronous `isSubmittingRef` guard to prevent accidental duplicate submissions on rapid clicks and preserved entered form values on failure.
- **Verification:** `npx eslint app components data lib` (`0/0`), `npm run build` (`23.6s`, `0/0`), client-bundle/source leak scan (`0/0`), unit tests (`6/6`), API negative validation tests (`6/6`), live browser QA (empty-field validation, `libphonenumber-js` rejection of reserved `7700900123`, honest `502` error banner preserving values on `7911123456`, zero console errors).
- **Live Telegram Delivery Verified (2026-12-21):** After the owner opened `@coachriseBot` and sent `/start`, a fresh browser submission on `http://localhost:3002` (`#project-inquiry`) succeeded end-to-end (`POST /api/inquiry` returned `HTTP 200 OK`, `{"ok":true,"delivered":true}`), switching the frontend to `"Your Project Inquiry Has Been Received."` with `"Send another inquiry"` (`0` console errors, `0` failed requests). No credentials exposed anywhere.

### Beyond the Fog — Round 04.2.1: Mobile 3D Deck Depth, Opaque Frosted Glass & Top Navigation (2026-12-20)
- **3-Layer Spatial Deck (`components/sections/CapabilitiesMobileCarousel.jsx`, `app/globals.css`):** Upgraded from vertical stacking to a symmetrical center-foreground + left/right recessed glass deck (`getSignedOffset`, `rotateY(±13deg)`, `rotateZ(∓2.8deg)`, `translate3d(±30px, 12px, -70px) scale(0.895)`).
- **Dense Frosted Glass:** `.cr-deck-card-front` (`rgba(248, 247, 244, 0.96)`, `blur(22px)`) and `.cr-deck-card-back` (`rgba(235, 232, 225, 0.88)`, `blur(14px)`) with dimmed inactive interiors (`opacity-[0.16]`) eliminate all background text bleed-through while keeping tactile glass depth.
- **Top Navigation:** Moved `01 / 06 | SYS / 01` counter and grouped Previous/Next `48px` controls immediately **above** the card deck; kept the quiet 6-segment progress indicator below.
- **Verification:** `npx eslint app components data lib` (`0/0`), clean `npm run build` (`27.7s`, `0/0`), 6-viewport browser QA (`0` console errors, `0` failed requests, `0px` overflow across `375px`–`1440px`).

### Beyond the Fog — Round 04.2: Mobile Stacked 3D Carousel & Targeted Content Refinements (2026-12-20)
- **Mobile Stacked 3D Carousel (`components/sections/CapabilitiesMobileCarousel.jsx`, `components/sections/CapabilitiesSection.jsx`, `app/globals.css`):**
  - Replaced the disconnected mobile tab-and-panel flow in Section 04 strictly on `< lg` viewports (preserving the exact desktop 2-column blueprint at `lg+`).
  - Stacked frosted-glass card deck (`perspective: 1100px`, `transform-origin: center bottom`) with 1 prominent foreground card (`!bg-[#F7F6F3]/[0.90] backdrop-blur-[18px]`) and 2 recessed peeking cards below (`15px`/`29px` offsets, `scale(0.955)`/`scale(0.91)`).
  - Coexists cleanly with `FogGlassSection`'s passive touch wiping (`touch-pan-y`, scoped horizontal swipe intent lock, zero changes to `FogGlassSection.jsx` or `lib/fogGlassEngine.js`).
  - Full Prev/Next wrapping (`01` ↔ `06`), clickable 6-segment progress indicator, `aria-live="polite"` counter, keyboard navigation (`ArrowLeft`/`ArrowRight`/`Home`/`End`), and `prefers-reduced-motion` safety.
- **Targeted Content Refinements (`data/siteContent.js`, `components/sections/ChallengeSection.jsx`):**
  - Added FAQ `"Can I request changes after reviewing my website?"` (`id: "revisions"`) covering agreed-scope refinements without unlimited or fixed revision guarantees.
  - Changed Challenge CTA label from `"Build your dedicated system"` to `"Build Your Website"`.
  - Updated `wellness-coaching.jpg` `imageAlt` to accurately describe the healthy salmon, avocado, and greens meal bowl preparation.
- **Verification:** `npx eslint app components data lib` (`0/0`), `npm run build` (`21.6s`, `0/0`), 6-viewport live browser QA (`0` console errors, `0` failed requests, `0px` overflow across `375px`–`1440px`, all carousel interactions and content refinements verified).

### Beyond the Fog — Round 04.1: Final Content Audit, Image Mapping Correction & Contact Refinement (2026-12-20)
- **Image Mapping Correction (`public/images/concepts/personal-trainer-coaching.jpg`, `data/siteContent.js`):**
  - Replaced mismatched `wellness-coaching.jpg` (kitchen/salad) on Section 03 Category `01 Fitness Coaches & Personal Trainers` with a natural architectural studio photograph of a personal trainer coaching a client with a kettlebell (`object-[50%_20%]`).
  - Audited all 4 mappings: `01` → `personal-trainer-coaching.jpg`, `02` → `gym-studio.jpg`, `03` → `wellness-coaching.jpg`, `04` → `health-clinic.jpg`.
- **Footer Contact Finalization (`data/siteContent.js`, `components/sections/FooterSection.jsx`):**
  - Confirmed Instagram updated to `@coach_rise` (`https://www.instagram.com/coach_rise/`) across both Footer and Section 08 direct Instagram link.
  - Replaced old Footer email (`hello@coachrise.studio`) with clickable `WhatsApp` icon + label (`target="_blank" rel="noopener noreferrer"`, `aria-label="Chat on WhatsApp"`). Phone number is strictly excluded from visible UI, tooltips, aria-labels, and documentation.
- **Complete Content Audit (`docs/ROUND_04_1_CONTENT_AUDIT.md`):**
  - Full source-extracted English wording, natural Persian translations, customer intent, editorial assessments, and `KEEP` / `REVIEW` / `REWRITE RECOMMENDED` statuses for Header/MobileNav and all 9 sections (all 6 blueprint items, all 9 FAQ Q&As, all form fields, options, and validation/error/status messages). No unapproved copy changes were applied.
- **Verification:** `npx eslint app components data lib` (`0/0`), `npm run build` (`15.7s`, `0/0`), live browser QA on `http://localhost:3001` (`0` console errors, `0` failed requests, `0px` overflow across `375px`–`1440px`, 6 screenshots captured).

### Beyond the Fog — Round 04: Full-Page Glass Refinement, Copy Alignment & Performance Optimization (2026-12-20)
- **Unified Glass Material System (`app/globals.css`, `FogGlassSection.jsx`, Sections 02–09):**
  - Added `.cr-glass-dark`, `.cr-glass-dark-elevated`, `.cr-glass-dark-input`, `.cr-glass-light`, `.cr-glass-light-active`, `.cr-faq-collapse`, and `.cr-panel-swap` utilities.
  - Eliminated dark cutout halos & double borders by lifting glass panels, eyebrows, and leads to `z-30` above the `z-20` condensation canvas so `backdrop-filter` genuinely blurs real droplets & fog behind every panel, while keeping `GlassWriteText` headings at `z-10` inside the wiping canvas.
  - Fixed sticky stacking context overlap on `#challenge` / `#faq` left columns and restored all 3 vertical hairlines (`01|02`, `02|03`, `03|04`) inside `#process`'s continuous smoked-glass 4-stage surface.
- **Copy & Conversion Refinements (`data/siteContent.js`, Sections 02, 05, 07, 08):**
  - Preserved approved Hero copy and interactions verbatim.
  - Updated Section 02 (`#challenge`), Section 05 (`#why-coach-rise`), and Section 08 (`#project-inquiry`) headlines/leads per Round 04 brief.
  - Added two required FAQs verbatim (`"Is a custom website going to be expensive?"` and `"When do I need to pay?"`) plus the integrated Inquiry trust statement (`"Clear pricing. No upfront payment. You approve the finished website before you pay."`).
- **Performance Optimization (`lib/fogGlassEngine.js`, `components/glass/FogGlassSection.jsx`):**
  - Lazy-initialized Sections 02–09 via `IntersectionObserver` (`rootMargin: "80px 0px"`), cutting eager initial canvases from `9/9` to `2/9`.
  - Replaced per-droplet and per-stamp `createRadialGradient()` calls with cached offscreen sprites (`getDropletSprites`, `getWipeBrushSprite`).
  - Pre-baked `condensationWithPanesCanvas`, cached `finalGlyphLayerCanvas` post-reveal, replaced per-frame `ctx.filter` blurs, parallelized `logoImg` + `document.fonts.ready` (`1200ms` timeout cap), and capped offscreen DPR (`1.25` mobile / `1.5` desktop).
  - **Measured Production Impact (`http://localhost:3001`):** `canvasReady` `11,027 ms → 2,781 ms` (`-75%`), `glyphReady` `24,759 ms → 5,185 ms` (`-79%`), peak single long task `9,456 ms → 1,037 ms` (`-89%`).
- **Verification:** `npx eslint app components data lib` (`0/0`), `npm run build` (`14.6s`, `0/0`), 6-viewport live browser QA (`0px` overflow, `0` console errors, `0` failed requests).

### Beyond the Fog — Round 03: First-Paint Correction, Hero Copy & Mobile Smoked-Glass Drawer (2026-12-20)
- **Eliminated the 2–3s Initial Page Flash (`components/glass/FogGlassSection.jsx`, `app/globals.css`, `app/layout.jsx`):**
  - Added a preloaded `19.9 KB` static condensation + water-droplet texture (`public/images/glass/hero-condensation-twilight.webp`) paired with `.cr-hero-initial-glass` CSS mist veil at `z-[15]` for immediate frame-0 atmosphere before JS hydration.
  - Separated `data-glass-canvas="ready"` (`initializeCondensation()` on mount) from `data-glass-ready="true"` (`bootstrapGlyphs()` after fonts + logo load), so the live Canvas takes over seamlessly without waiting for fonts/logo or causing any flash.
  - Hid premature unanimated white Hero text/logo under `@media (prefers-reduced-motion: no-preference)` while preserving semantic HTML, selectable text, immediate `prefers-reduced-motion: reduce` readability, and `<noscript>` fallback.
- **Hero Copy Refinement (`components/sections/HeroVisual.jsx`):**
  - Updated right-side copy to `"Websites built around your business, your audience, and what makes your brand different."`, label to `"BUILT AROUND YOUR BRAND"`, and pointer cue to `"MOVE YOUR CURSOR TO CLEAR THE GLASS"` (`"TOUCH & DRAG TO CLEAR THE GLASS"` on mobile). Preserved approved headline, main supporting paragraph, and tagline verbatim.
- **Mobile Navigation Smoked-Glass Refinement (`components/navigation/MobileNav.jsx`):**
  - Refined the portaled drawer into a dark smoked-glass surface (`bg-[#07111D]/74`, `backdrop-blur-2xl`, subtle top sheen, `border-white/[0.16]`, inset edge highlights, softened internal dividers, and translucent cobalt glass `Start a Project` CTA) matching the Round 02 fixed Header.
- **Round 03 Verification:** ESLint on modified files (`0` errors, `0` warnings), clean `npm run build` (`0` errors, `0` warnings), and live browser QA on `http://localhost:3001` at `1440×900` and `390×844` (`0` console errors, `0` failed requests, `0px` horizontal overflow).

### Beyond the Fog — Round 02: Hero & Header Refinement (2026-12-20)
- **Slower, continuous Hero reveal choreography (`lib/fogGlassEngine.js`, `components/glass/FogGlassSection.jsx`, `app/globals.css`):**
  - Logo condensation-clearing reveal slowed to ~1.7s (`0.35s–2.05s`).
  - Headline organic curved wipes dynamically distributed across visual lines to span ~5.4s, overlapping smoothly with the logo completion.
  - Supporting copy emerges directly on the glass over ~2.0s (`data-glass-panes="revealed"` -> `.cr-hero-support-reveal`).
  - CTAs and bottom tagline settle smoothly over ~1.0s (`data-glass-ctas="revealed"` -> `.cr-hero-cta-reveal`).
- **Refined pointer/touch interaction:** Softer multi-lobe fingertip pad mask (`stampFingerWipe`), tighter interpolation step, displaced-moisture rim halo, and subtle wet-glass specular glint along temporary wiped trails while preserving natural re-fogging.
- **Removed heavy opaque Hero containers (`components/sections/HeroVisual.jsx`, `components/glass/FogGlassSection.jsx`):**
  - Supporting copy, tagline, and top eyebrow float directly over the glass surface at `z-30` with subtle ambient text-shadow (`cr-hero-glass-copy`) while the logo and headline remain inside the `z-20` finger-writing canvas.
  - Removed the enclosing navy CTA wrapper; `Start Your Project` (`#project-inquiry`) uses refined translucent cobalt glass, and `Explore Our Approach` (`#capabilities`) uses transparent smoked glass.
- **Refined Glassmorphism Header (`components/navigation/Navbar.jsx`, `components/navigation/MobileNav.jsx`):**
  - Switched Header to `fixed inset-x-0 top-0` (with Hero `pt-[74px]`) so the living fogged-glass canvas sits directly behind the translucent glass surface at `scrollY=0`.
  - Scroll-aware glass tint gently deepens past `scrollY > 36` to stay readable across both dark and light atmospheric sections.
  - Matched Header `Start a Project` CTA and mobile menu trigger to the restrained translucent glass language.

### Beyond the Fog — Full-Site Living Condensation & Finger-Written Typography Redesign (ADR-024)
- **Glass Rendering & Finger-Writing Engine (`lib/fogGlassEngine.js`, `components/glass/FogGlassSection.jsx`, `components/glass/GlassWriteText.jsx`):**
  - Preserves the procedural fogged-glass condensation clouds, diagonal architectural window reflections, and 3-tier refractive water droplets.
  - Replaces the old underlay-and-overlay wiping pattern with **true letter-shaped and logo-shaped condensation clearing**: live DOM word spans (`[data-glass-word="true"]`) and the original `CR` PNG logo (`[data-glass-write="logo"]`) are measured after `document.fonts.ready`, rasterized into an offscreen glyph geometry mask, intersected with choreographed curved fingertip-wiping strokes, and composited with beaded moisture meniscus rims + directional wet clear-glass luminance.
  - Supports 9 varied architectural glass atmospheres (`twilight-mist`, `cool-daylight`, `charcoal-studio`, `warm-architectural`, `silver-mist`, `cobalt-dusk`, `paper-mist`, `nocturnal-glass`, `deep-night`) so the site flows through shifting natural light rather than remaining locked to dark navy.
  - Clears `[data-glass-pane="true"]` regions as crisp, soft-edged rounded-rectangle glass panes so supporting paragraphs, CTAs, interactive controls, and form inputs stay sharp and effortless to read.
  - Pointer & passive touch wiping clear temporary trails that gently re-fog over ~10 seconds; `IntersectionObserver` triggers each section's writing reveal once per visit and halts `requestAnimationFrame` loops when offscreen or idle (`0%` idle CPU).
  - Full `prefers-reduced-motion` support renders the completed written-on-glass static composition immediately.
- **Navigation (`components/navigation/Navbar.jsx`, `components/navigation/MobileNav.jsx`):**
  - Translucent etched-glass sticky header (`74px`) with `scroll-mt-[74px]` across all section anchors (`#top`, `#challenge`, `#who-we-serve`, `#capabilities`, `#why-coach-rise`, `#process`, `#faq`, `#project-inquiry`) and accessible portal mobile drawer.
- **All 9 Sections Implemented (`app/page.jsx`):**
  1. `HeroSection.jsx` + `HeroVisual.jsx` (`twilight-mist`)
  2. `ChallengeSection.jsx` (`cool-daylight`)
  3. `WhoWeServeSection.jsx` (`charcoal-studio`, interactive 4-sector index + photography stage)
  4. `CapabilitiesSection.jsx` (`warm-architectural`, interactive 6-layer Website System Blueprint)
  5. `WhyCoachRiseSection.jsx` (`silver-mist`, Swiss Monograph 6-principle ledger)
  6. `ProcessSection.jsx` (`cobalt-dusk`, 4-stage architectural timeline)
  7. `FaqSection.jsx` (`paper-mist`, accessible 7-item glass accordion)
  8. `InquirySection.jsx` (`nocturnal-glass`, 6 required + 1 optional fields, `libphonenumber-js/min` unified searchable country selector with no forced US default, Instagram normalization, honest server-confirmed status)
  9. `FooterSection.jsx` (`deep-night`)
- **Backend Inquiry API (`app/api/inquiry/route.js`, `lib/inquiryValidation.js`, `lib/rateLimit.js`, `lib/telegram.js`):**
  - Server-side re-validation, HTML escaping, honeypot check, rate-limit adapter, and `8000ms`-timeout Telegram Bot API delivery (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` server-only).

---

## 2. Production Activation Notes

- Configure `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in `.env.local` (or hosting environment variables) to activate live Telegram delivery; without them, `/api/inquiry` honestly returns HTTP `503` (`SERVICE_UNCONFIGURED`) and preserves form inputs.
- For multi-instance/serverless production deployments, connect `lib/rateLimit.js` to a distributed store (e.g., Upstash Redis) or edge WAF rate limiting.
- Note: `eslint.config.mjs` runs `eslint .`, which includes `.agents/skills/**/scripts/*.cjs`. Application lint (`npx eslint app components data lib`) passes with `0` errors and `0` warnings.
