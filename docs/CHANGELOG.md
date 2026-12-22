# COACH RISE — Changelog

All notable planning milestones, specification updates, and implementation phases are recorded here.

---

## [Round 06 — Conversion & Content Refinement] — 2026-12-22

### Changed
- **Core Commercial Promise & Payment Guarantee (`data/siteContent.js`, `components/sections/HeroVisual.jsx`, `components/sections/InquirySection.jsx`):**
  - Added exact primary promise `"No Payment Until You're 100% Satisfied."` as restrained 1-line microcopy directly beneath Hero CTAs (preserving approved Hero headline and supporting paragraph verbatim).
  - Updated Project Inquiry trust callout to present `"No Payment Until You're 100% Satisfied."` alongside the approved supporting explanation covering initial preview, agreed-scope revisions, and payment after final approval.
- **Our Process (`data/siteContent.js`):**
  - Aligned the 4 existing stages (`Discover`, `Design & Preview`, `Review & Refine`, `Approve & Launch`) with the actual Coach Rise customer journey: Instagram/brand discovery → custom build & initial demo preview link → feedback & agreed-scope refinement → final approval, payment, final live link, and optional custom domain arranged afterward.
- **Why Coach Rise (`data/siteContent.js`):**
  - Refined all 6 principles (`Built Around Your Brand`, `A Dedicated Online Presence`, `A Clear Customer Journey`, `A Thoughtful Review Process`, `Lightweight by Design`, `A Personal, Direct Process`) and section lead to remove conceptual repetition around templates and communicate distinct business value.
- **FAQ (`data/siteContent.js`):**
  - Refined `When do I need to pay?`, `How is pricing structured?`, `How do revisions and feedback work?`, and `What materials do I need before we start?` for commercial consistency and clarity.
  - Added `How is my website delivered, and what about a custom domain?` (`id: "custom-domain"`) clarifying demo preview link, final live link after approval/payment, and optional custom domain activation/separate domain costs.
- **Inquiry Form & CTAs (`components/sections/InquirySection.jsx`, `lib/inquiryValidation.js`, `components/sections/CapabilitiesSection.jsx`, `components/sections/CapabilitiesMobileCarousel.jsx`):**
  - Updated placeholders to exact approved wording (`Your business or brand name`, `Your WhatsApp number`, `@yourusername`), kept Instagram required, removed `"ISO"` from the country search placeholder (`Search country or +code...`), and simplified Instagram validation messages (`username` instead of `handle`).
  - Refined Hero secondary CTA (`Explore Our Approach` → `See What We Build`, preserving `#capabilities`) and Capabilities CTA (`Discuss your website scope` → `Discuss Your Project`, preserving `#project-inquiry`).
- **Master Content Exports (`docs/CONTENT_MASTER_EXPORT.md`, `docs/CONTENT_MASTER_EXPORT.txt`):**
  - Synchronized both verbatim exports to match the final Round 06 implementation.

### Verified
- `npx eslint app components data lib`: `0` errors, `0` warnings.
- `npm run build`: Passed cleanly (`0` errors).
- Focused 6-viewport browser QA (`375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`): `0` horizontal overflow, `0` console/hydration errors, Hero copy preserved, all 11 FAQs & accordion verified, Inquiry form placeholders & 6-field required validation verified with zero Telegram/Cloudflare modifications.

---

## [Typography Integrity Audit, FAQ Glyph Fix & Content Master Export] — 2026-12-22

### Fixed
- **Mobile Navigation Drawer `FAQ` Glyph Rendering (`components/navigation/MobileNav.jsx`):**
  - Root cause: Mobile navigation link labels used `font-display` (`Bricolage Grotesque`) while desktop navigation (`Navbar.jsx`), footer navigation (`FooterSection.jsx`), and the mobile drawer CTA all used `font-sans` (`DM Sans`). `Bricolage Grotesque`'s expressive uppercase `Q` glyph features a deep, swooping display tail that visually dipped below the baseline in the all-caps `FAQ` label (the only uppercase `Q` rendered in `font-display` on the site).
  - Fix: Changed the mobile navigation label `<span>` class from `font-display` to `font-sans` while preserving exact size (`text-xl`), weight (`font-medium`), tracking (`tracking-[-0.02em]`), spacing, and hierarchy.

### Added
- **Complete Verbatim Website Content Exports:**
  - `docs/CONTENT_MASTER_EXPORT.md` (structured Markdown for editorial review)
  - `docs/CONTENT_MASTER_EXPORT.txt` (clean plain-text export for pasting/uploading to Google Gemini)

### Verified
- `npx eslint app components data lib`: `0` errors, `0` warnings.
- `npm run build`: Passed cleanly (`0` errors).
- Real-browser verification across `375px`, `390px`, `430px`, `768px`, `1024px`, and `1440px`: `0` console/hydration errors, `0` horizontal overflow, all 3 font families loaded cleanly, `FAQ` optically balanced in `#mobile-navigation-drawer`, FAQ accordion & inquiry form validation verified.

---

## [Cloudflare Worker Naming Alignment (`coachrisepro`)] — 2026-12-21

### Fixed
- **Cloudflare Workers Builds Error `10143` (`wrangler.jsonc`):**
  - Updated top-level Worker `name` from `"coach-rise-pro"` to `"coachrisepro"`.
  - Updated `WORKER_SELF_REFERENCE` service binding `service` value from `"coach-rise-pro"` to `"coachrisepro"`.
  - Preserved all compatibility flags, compatibility date, assets configuration, observability, `SITE_URL`, and OpenNext scripts unchanged.

### Verified
- `npm run cf:build`: Exited with code `0`; generated `.open-next/worker.js` and `.open-next/assets`.
- Programmatic `wrangler.jsonc` validation confirmed `name === "coachrisepro"`, `WORKER_SELF_REFERENCE.service === "coachrisepro"`, valid JSONC syntax, and presence of Worker entry point and static assets.

---

## [Final Visual Bug Fix & Cloudflare OpenNext Preparation] — 2026-12-21

### Fixed
- **Responsive Carousel 3D Plane-Intersection Clipping (`components/sections/CapabilitiesMobileCarousel.jsx`):**
  - Root cause: `transformStyle: "preserve-3d"` on the card grid allowed the left recessed card (`data-offset="-1"`, `rotateY(13deg)`) to physically intersect the active card's `z = 0` plane across `700px`–`767px` (where card width wasn't capped until `md:`), painting a tilted strip over the first 1–2 characters on the left edge.
  - Fix: Moved `perspective: "980px"` directly onto the card grid and removed `transformStyle: "preserve-3d"` so strict `z-index` ordering (`30 > 20 > 10 > 0`) prevents plane intersection while keeping identical 3D perspective depth; applied `mx-auto max-w-[36rem]` unconditionally across `< lg`.
  - Documented in `docs/CAROUSEL_VISUAL_REGRESSION_REPORT.md`.

### Added
- **Cloudflare Workers OpenNext Setup:**
  - Installed `@opennextjs/cloudflare@1.21.2`, `wrangler@4.176.1`, and patched `next` `15.5.29` → `15.5.31` (required by OpenNext peer dependency `>=15.5.31 <16`).
  - Created `wrangler.jsonc` (`name: "coach-rise-pro"`, `nodejs_compat`, `global_fetch_strictly_public`, `.open-next/worker.js`, `.open-next/assets`, `observability`, `vars.SITE_URL = "https://coachrisepro.com"` — zero secrets).
  - Created `open-next.config.ts` (3-line pure JS syntax required by `@opennextjs/cloudflare` filename check; no `typescript` dependency or `tsconfig.json`).
  - Added `cf:build`, `cf:preview`, `preview`, and `cf:deploy` scripts in `package.json`.
  - Created `docs/CLOUDFLARE_OPENNEXT_PREPARATION.md`.

### Changed
- `next.config.mjs`: Added `initOpenNextCloudflareForDev()` and `images: { unoptimized: true }` (zero-cost initial strategy).
- `.gitignore` & `eslint.config.mjs`: Ignored `.dev.vars`, `.dev.vars.*`, `.open-next/`, and `.wrangler/`.
- `.env.example` & local `.env.local` / `.dev.vars`: Configured `SITE_URL=https://coachrisepro.com` (Telegram secrets preserved untouched and excluded from Git).

### Verified
- `npx eslint app components data lib`: `0` errors, `0` warnings.
- `npm run cf:build`: Compiled Next.js `15.5.31` + bundled `.open-next/worker.js` cleanly.
- Secret leak scan (`.next/static` + `.open-next/assets`): `0` leaks.
- Real Cloudflare Workers local preview (`npx wrangler dev --port 8787`): `8/8` route/SEO (`https://coachrisepro.com` canonical, `robots.txt`, `sitemap.xml`) & `/api/inquiry` security checks passed; `8`-viewport browser QA (`375px`, `390px`, `430px`, `680px`, `720px`, `768px`, `1024px`, `1440px`) passed with `0px` overflow, fixed `06 / 06` carousel, all 7 images & 3 fonts `HTTP 200`, `0` console/hydration/network errors.

---

## [Final Pre-Deployment Audit & Production Readiness] — 2026-12-21

### Added
- **Full Audit Report (`docs/FINAL_PRE_DEPLOYMENT_AUDIT.md`):** Complete engineering, security, rate-limiting, SEO, performance, accessibility, responsive QA, build/runtime, and Cloudflare deployment-readiness assessment.
- **Domain-Safe SEO Routes (`app/robots.js`, `app/sitemap.js`):** Generated `/robots.txt` (allows `/`, disallows `/api/`) and `/sitemap.xml` (emits URLs only once `SITE_URL` is configured, never inventing a domain).

### Changed
- **API Hardening (`app/api/inquiry/route.js`):** Added `Content-Type: application/json` check (`HTTP 415`), `16 KB` body size cap via `Content-Length` and UTF-8 byte length (`HTTP 413`), non-array JSON object check (`HTTP 400`), `Cache-Control: no-store` response header, and `cf-connecting-ip` header priority for Cloudflare.
- **SEO & Structured Data (`app/layout.jsx`, `.env.example`):** Added `twitter` card metadata, strictly factual `Organization` JSON-LD (`name`, `description`, confirmed Instagram `sameAs`), and optional `SITE_URL`-gated `metadataBase`, canonical URL, and `openGraph.url`. Documented optional `SITE_URL` in `.env.example`.
- **Link Security (`components/sections/InquirySection.jsx`):** Updated Instagram link `rel="noreferrer"` → `rel="noopener noreferrer"` to match `FooterSection.jsx`.

### Verified
- `npx eslint app components data lib`: 0 errors, 0 warnings.
- `npm run build`: Compiled cleanly in `16.2s` (0 errors, 0 warnings; `/`, `/_not-found`, `/api/inquiry`, `/robots.txt`, `/sitemap.xml`).
- Secret leak scan: `0` leaks in `.next/static` client bundles and `0` leaks in source/docs.
- Route & API security suite (`11/11`): `GET /` valid JSON-LD + Twitter/OG meta, `/robots.txt`, `/sitemap.xml`, `404` route, `415` non-JSON + `no-store`, `413` >16 KB, `400` malformed/array/honeypot/invalid fields, `429` rate limiter on 6th request.
- 6-viewport live browser QA (`http://localhost:3003`): `375px`, `390px`, `430px`, `768px`, `1024px`, `1440px` — `0px` horizontal overflow, working mobile drawer, approved 3-layer 3D mobile carousel (zero bleed-through), intact desktop blueprint, FAQ accordion `aria-expanded` toggle, all 7 internal anchors resolving, confirmed Instagram & private-number WhatsApp links, `0` console/hydration/network errors (`36/36` OK).

---

## [Phase 05 — Telegram Bot Integration & Environment Configuration] — 2026-12-21

### Added
- Created root `.env.local` (excluded from Git tracking by `.gitignore`'s `.env*` rule) with server-only `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` configuration. No credential values are stored in `.env.example`, source code, docs, or client bundles.

### Changed
- **Telegram Delivery Utility (`lib/telegram.js`):**
  - Trims `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` and accesses them exclusively server-side.
  - Exported `escapeHtml` and `formatTelegramInquiryMessage` with the structured Phase 05 HTML layout (`NEW PROJECT INQUIRY / COACH RISE WEBSITE`, `CONTACT DETAILS`, `BUSINESS INFORMATION`, `PROJECT DESCRIPTION` with `Not provided` fallback, and `SOURCE`).
  - Added binary-search truncation guaranteeing messages stay within Telegram's `4096`-character limit after HTML entity expansion without splitting tags or entities.
  - Standardized controlled non-sensitive error message (`"Something went wrong while submitting your inquiry. Please try again in a moment."`) across missing config (`503`), delivery failure (`502`), and network/timeout errors (`502`, `8000ms` timeout with `finally` timer cleanup).
- **API Route (`app/api/inquiry/route.js`):** Aligned unexpected server error fallback message with the standardized controlled message.
- **Inquiry Form (`components/sections/InquirySection.jsx`):** Added synchronous `isSubmittingRef` double-submit guard to prevent accidental duplicate submissions on rapid clicks and aligned client fallback error message while preserving all entered form values on failure.

### Verified
- `npx eslint app components data lib`: 0 errors, 0 warnings.
- `npm run build`: Compiled cleanly in `23.6s` (0 errors, 0 warnings; `- Environments: .env.local` detected; `/` `69.5 kB`, `/api/inquiry` `123 B`).
- **Security Checks:** `0` credential leaks in `.next/static` client bundles and `0` credential leaks across source/docs/config files; zero `NEXT_PUBLIC_` variables referencing Telegram.
- **Unit Checks (`lib/telegram.js`):** Empty description fallback, HTML escaping, `4096`-char entity-safe truncation, missing config (`503`), invalid token (`502`, no leak), and network failure (`502`, no leak) all passed (`6/6`).
- **API Negative Validation Tests (`POST /api/inquiry`):** Malformed JSON (`400`), missing required fields (`400`), invalid email (`400`), invalid business type (`400`), honeypot (`400`), and reserved Instagram path (`400`) all passed (`6/6`).
- **Live Browser & Telegram Diagnostic:**
  - Browser empty-submit validation showed all 6 required errors and reserved UK range `7700900123` was correctly rejected by `libphonenumber-js`.
  - Valid live submission (`GB +44 7911123456`) returned HTTP `502` from `/api/inquiry` and rendered the controlled error alert while preserving all entered values (zero console errors).
  - Direct non-sensitive Telegram API check confirmed `getMe` succeeded (`HTTP 200`, `ok: true`, bot username `@coachriseBot`), while `sendMessage` returned `HTTP 400 — Bad Request: chat not found`. Action required by project owner: open `@coachriseBot` in Telegram and send `/start` (or add the bot to the target chat/channel and verify `TELEGRAM_CHAT_ID`).
- **Final End-to-End Live Delivery Verification (after owner sent `/start` to `@coachriseBot`):**
  - Fresh browser submission on `http://localhost:3002` (`#project-inquiry`) returned **`HTTP 200 OK`** with body `{"ok":true,"delivered":true}` from `POST /api/inquiry`.
  - Frontend transitioned cleanly to `"Your Project Inquiry Has Been Received."` with the `"Send another inquiry"` button (`0` console errors, `0` failed requests).
  - No code files were modified during re-verification.

---

## [Round 04.2.1 — Mobile Carousel 3-Layer 3D Depth, Opaque Frosted Glass & Top Navigation] — 2026-12-20

### Changed
- **3-Layer Left/Center/Right 3D Card Deck (`components/sections/CapabilitiesMobileCarousel.jsx`, `app/globals.css`):**
  - Upgraded from subtle vertical stacking to a symmetrical 3-layer spatial deck (`perspective: 980px`, `transform-style: preserve-3d`, `transform-origin: center center`) using signed circular offsets (`getSignedOffset`) so both flanking background cards visibly fan out to opposite sides even in a static screenshot:
    - **Center foreground (`0`):** full scale, highest `z-index: 30`, `.cr-deck-card-front` dense frosted glass (`rgba(248, 247, 244, 0.96)`, `backdrop-blur: 22px`), zero text bleed-through.
    - **Left background (`-1`):** `translate3d(-30px, 12px, -70px) scale(0.895) rotateY(13deg) rotateZ(-2.8deg)`, `.cr-deck-card-back` (`rgba(235, 232, 225, 0.88)`).
    - **Right background (`+1`):** `translate3d(30px, 12px, -70px) scale(0.895) rotateY(-13deg) rotateZ(2.8deg)`, `.cr-deck-card-back`.
    - **Queued cards (`±2`, `3`):** smoothly staged behind left/right flanks so forward and backward navigation physically rearranges the deck across all 6 items.
  - Dimmed inactive card interiors (`opacity-[0.16]`, CTA `opacity-0`) so background-card text never bleeds through or competes with the foreground card.
- **Navigation Moved Above Card Deck (`components/sections/CapabilitiesMobileCarousel.jsx`):**
  - Moved the `01 / 06 | SYS / 01` live counter and grouped Previous/Next `48px` `.cr-deck-control` buttons directly **above** the card deck (`mb-5`), keeping the quiet clickable 6-segment progress indicator beneath the deck.
- **Preserved:** `FogGlassSection.jsx`, `lib/fogGlassEngine.js`, all 6 capability texts verbatim, desktop 2-column blueprint at `lg+`, swipe coexistence (`touch-pan-y`), keyboard controls, and `prefers-reduced-motion` support.

### Verified
- `npx eslint app components data lib`: 0 errors, 0 warnings.
- `npm run build` (clean rebuild after clearing stale `.next` cache): Compiled cleanly in `27.7s` (0 errors, 0 warnings; `/` `69.5 kB` / `172 kB` First Load JS).
- Live browser QA on `http://localhost:3001`: 0 console errors, 0 failed requests (`32/32` HTTP 200), 0 horizontal overflow across `375×812`, `390×844`, `430×932`, `768×1024`, `1024×768`, and `1440×900`; verified visible left/right peeking cards, top navigation, zero text bleed-through, Prev/Next wrapping, progress jump, keyboard navigation, and untouched desktop blueprint.

---

## [Round 04.2 — Mobile Stacked 3D Carousel & Targeted Content Refinements] — 2026-12-20

### Added
- **Mobile Stacked 3D Glass Carousel (`components/sections/CapabilitiesMobileCarousel.jsx`, `app/globals.css`):**
  - Replaces the disconnected mobile tablist-and-panel interaction in Section 04 (*What We Build*) strictly at `< lg` viewports (preserving the exact desktop 2-column blueprint at `lg+`).
  - CSS grid overlap (`col-start-1 row-start-1`) auto-sizes the deck to the tallest capability card with zero clipping or dead whitespace.
  - Restrained 3D architectural glass depth using `perspective: 1100px`, `transform-style: preserve-3d`, and `transform-origin: center bottom` so 2 recessed `.cr-glass-light` cards peek neatly below the foreground `.cr-glass-light-active` card (`15px` and `29px` vertical steps, `scale(0.955)` / `scale(0.91)`, gentle `rotateX(-1.5deg)` / `rotateX(-2.5deg)`).
  - Scoped horizontal swipe handling (`touch-pan-y`, `10px` intent lock, `44px` threshold, damped `translate3d` drag) coexists cleanly with `FogGlassSection`'s passive touch wiping and native vertical scrolling — zero changes to `FogGlassSection.jsx` or `lib/fogGlassEngine.js`.
  - Accessible controls: Previous/Next `48px` buttons with wrapping (`01` ↔ `06`), clickable 6-segment progress indicator, `aria-live="polite"` position counter (`01 / 06`), keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`), `tabIndex={-1}` / `aria-hidden` on inactive cards, and clean `prefers-reduced-motion: reduce` support (`.cr-deck-card` disables transitions without collapsing stacked layout).
- **Revision Policy FAQ (`data/siteContent.js`):** Added `"Can I request changes after reviewing my website?"` explaining reasonable refinements within the agreed project scope (no unlimited revisions, no fixed round count, out-of-scope additions discussed separately).

### Changed
- **Section 04 Responsive Composition (`components/sections/CapabilitiesSection.jsx`):** Renders `CapabilitiesMobileCarousel` on `< lg` (`md:mx-auto md:max-w-[34rem]` for balanced `768px` tablet framing) and keeps the exact approved desktop 2-column blueprint (`hidden lg:grid`).
- **Challenge Section CTA (`components/sections/ChallengeSection.jsx`):** Changed `"Build your dedicated system"` → `"Build Your Website"` (destination, styling, and behavior preserved).
- **Wellness Image Alt Text (`data/siteContent.js`):** Updated `wellness-coaching.jpg` `imageAlt` to `"Woman preparing a fresh, balanced meal bowl with salmon, avocado, and greens in a sunlit kitchen"`.

### Fixed During Visual QA
- Tightened active foreground carousel card frosted opacity (`!bg-[#F7F6F3]/[0.90] backdrop-blur-[18px]`) and gently dimmed inactive card interiors (`opacity-[0.28]`, inactive CTA `opacity-0`) to eliminate faint text bleed-through from recessed cards while preserving the frosted-glass depth aesthetic.

### Verified
- `npx eslint app components data lib`: 0 errors, 0 warnings.
- `npm run build`: Compiled cleanly in `21.6s` (0 errors, 0 warnings; `/` `69.4 kB` / `172 kB` First Load JS).
- Live browser QA on `http://localhost:3001`: 0 console errors, 0 failed network requests (`27/27` HTTP 200), 0 horizontal overflow across `375×812`, `390×844`, `430×932`, `768×1024`, `1024×768`, and `1440×900`; verified Prev/Next, wrap-around, progress segments, keyboard navigation, all 6 cards' complete content, preserved desktop blueprint, and all 3 content refinements.

---

## [Round 04.1 — Final Content Audit, Image Mapping Correction & Contact Refinement] — 2026-12-20

### Added
- **Complete Website Content Audit (`docs/ROUND_04_1_CONTENT_AUDIT.md`):** Extracted every customer-facing English string directly from live source files across Header/MobileNav and all 9 sections (including all 4 audience categories, all 6 blueprint items in full, all 6 principles, all 4 process stages, all 9 FAQ questions & complete answers, and all form labels, placeholders, options, validation/status/error messages), paired with fluent Persian translations, intended customer communication, editorial assessments, and `KEEP` / `REVIEW` / `REWRITE RECOMMENDED` recommendations.
- **New Editorial Fitness Coaching Photograph (`public/images/concepts/personal-trainer-coaching.jpg`):** Natural, sunlit architectural studio photograph of a personal trainer guiding a client through a kettlebell strength exercise (16:9 landscape, zero text/logos/watermarks), matching the visual tone of `gym-studio.jpg` and `health-clinic.jpg`.

### Changed
- **Section 03 Image Mapping (`data/siteContent.js`):** Replaced the mismatched kitchen/salad image (`wellness-coaching.jpg`) on Category `01 Fitness Coaches & Personal Trainers` with `/images/concepts/personal-trainer-coaching.jpg` (`object-[50%_20%]`) and accurate alt text. Confirmed the other 3 mappings (`gym-studio.jpg` for Gyms & Fitness Studios, `wellness-coaching.jpg` for Wellness Businesses, and `health-clinic.jpg` for Health Clinics) are semantically appropriate.
- **Confirmed Contact Information (`data/siteContent.js`, `components/sections/FooterSection.jsx`):**
  - Updated `SITE_BRAND.contact.instagramHandle` to `@coach_rise` and `instagramUrl` to `https://www.instagram.com/coach_rise/` (also automatically reflected in Section 08's direct Instagram link).
  - Replaced the Footer's old email entry (`hello@coachrise.studio`) with a clickable `WhatsApp` link (clean inline SVG icon + `WhatsApp` label + external arrow) opening the confirmed direct chat URL safely in a new tab (`target="_blank" rel="noopener noreferrer"`). The phone number is strictly omitted from all visible UI text, tooltips, aria-labels, and public content audit documentation.

### Verified
- `npx eslint app components data lib`: 0 errors, 0 warnings.
- `npm run build`: Compiled cleanly in `15.7s` (0 errors, 0 warnings).
- Live browser QA on `http://localhost:3001`: 0 console errors, 0 failed requests (`37/37` HTTP 200), 0 horizontal overflow across `375px`, `390px`, `430px`, `768px`, `1024px`, and `1440px`, all 4 category images visually & structurally verified (`570×355.25` px), Footer links verified, and confirmed zero visible phone-number fragments or old email strings in rendered DOM/aria/tooltips.

---

## [Round 04 — Full-Page Art Direction Refinement, UX Improvement & Performance Optimization (ADR-025)] — 2026-12-20

### Added
- **Unified Glass Material System (`app/globals.css`):** Single source of truth for `.cr-glass-dark`, `.cr-glass-dark-elevated`, `.cr-glass-dark-input`, `.cr-glass-light`, `.cr-glass-light-active`, plus reduced-motion-safe `.cr-faq-collapse` and `.cr-panel-swap` transitions.
- **Two New Pricing & Payment FAQs (`data/siteContent.js`, `FaqSection.jsx`):** Added `"Is a custom website going to be expensive?"` and `"When do I need to pay?"` with transparent, reassuring no-upfront-payment policy copy (no invented prices, deposits, or guarantees).
- **Integrated Inquiry Trust Statement (`data/siteContent.js`, `InquirySection.jsx`):** Added `"Clear pricing. No upfront payment. You approve the finished website before you pay."` integrated directly inside the left smoked-glass intro panel.

### Changed
- **Smoked & Daylight Glass Layering Fix (`FogGlassSection.jsx` + Sections 02–09):**
  - Removed the `relative z-10` wrapper stacking context from `FogGlassSection` and removed `data-glass-pane="true"` dark cutout halos from Sections 02–09 so eyebrows, leads, smoked-glass panels, and daylight-glass panels sit at `z-30` above the `z-20` condensation canvas. `backdrop-filter` now genuinely blurs real droplets and fog directly behind every glass surface while display headings stay at `z-10` inside the finger-writing canvas.
- **Section Refinements & Copy Alignment:**
  - **Section 01 (`HeroVisual.jsx`):** Preserved approved Round 02/03 visual design, headline, supporting copy, tagline, and interactions verbatim.
  - **Section 02 (`ChallengeSection.jsx`):** Updated headline to `"Your Social Presence Starts the Conversation. Your Website Takes It Further."`, refined positive-framing copy, lightened daylight glass cards, and removed sticky stacking overlap on the left column.
  - **Section 03 (`WhoWeServeSection.jsx`):** Converted opaque navy panels into translucent `.cr-glass-dark` smoked glass with lightweight separator rows and a subtle cobalt active indicator bar.
  - **Section 04 (`CapabilitiesSection.jsx`):** Replaced 6 individual bordered layer boxes with lightweight hairline-separated rows, crisp cobalt active bar, and refined `.cr-glass-light-active` blueprint panel with short `.cr-panel-swap` transition.
  - **Section 05 (`WhyCoachRiseSection.jsx`):** Updated headline to `"A More Thoughtful Approach to Every Project."` and lead to `"No templates. No unnecessary complexity. Just a website shaped around your business and the people you want to reach."`; refined 6 principles (`Clear Customer Journey`) in an airy glass monograph ledger.
  - **Section 06 (`ProcessSection.jsx`):** Transformed 4 separate dark boxes into one continuous `.cr-glass-dark` smoked-glass surface with 3 crisp vertical hairlines (`01|02`, `02|03`, `03|04`) on desktop and horizontal dividers on mobile.
  - **Section 07 (`FaqSection.jsx`):** Refined into airy `.cr-glass-light` accordion with clean `+`/`-` indicators and smooth grid-row collapse transition.
  - **Section 08 (`InquirySection.jsx`):** Updated headline to `"Your Next Step Starts Here."`, updated supporting paragraph, added trust statement, and refined both left intro and form surfaces to smoked glass with high-contrast `.cr-glass-dark-input` controls.
  - **Section 09 (`FooterSection.jsx`):** Deep smoked-glass card visually connected to Section 08 with crisp logo, aligned columns, and subtle hover feedback.
- **Section Index Contrast (`components/ui/SectionIndex.jsx`):** Tuned label contrast for crisp readability directly over fogged glass (`#E6EEF6/90` on dark, `#354657` on light).

### Performance
- **Eliminated Eager 9-Canvas Initialization (`components/glass/FogGlassSection.jsx`):** Hero initializes immediately; Sections 02–09 initialize lazily via `IntersectionObserver` (`rootMargin: "80px 0px"`), cutting initial eager canvases from `9/9` to `2/9`.
- **Cached Droplet & Wipe Sprites (`lib/fogGlassEngine.js`):** Replaced hundreds of per-droplet and per-stamp `createRadialGradient()` allocations with cached offscreen sprites (`getDropletSprites`, `getWipeBrushSprite`) and batched micro-mist beads by alpha tier.
- **Optimized Per-Frame Compositing (`components/glass/FogGlassSection.jsx`):** Pre-baked `condensationWithPanesCanvas`, cached `finalGlyphLayerCanvas` after reveal completes, removed per-frame `ctx.filter = "blur(2.5px)"` in favor of fast offset meniscus passes, parallelized `logoImg` loading with `document.fonts.ready` (`1200ms` timeout cap), and tuned offscreen DPR cap (`1.25` mobile / `1.5` desktop).
- **Measured Production Impact (headless Chrome, `http://localhost:3001`):** `canvasReady` dropped from `11,027 ms` to `2,781 ms` (`-75%`), `glyphReady` from `24,759 ms` to `5,185 ms` (`-79%`), and peak single main-thread long task from `9,456 ms` to `1,037 ms` (`-89%`).

---

## [First-Paint Correction, Hero Copy & Mobile Smoked-Glass Drawer — Beyond the Fog Round 03] — 2026-12-20

### Fixed
- **Eliminated Initial 2–3s Solid Navy / White-Text Flash (`components/glass/FogGlassSection.jsx`, `app/globals.css`, `app/layout.jsx`):**
  - **Root cause:** On SSR and initial hydration (`data-glass-ready="false"`), Layer 0 rendered a dark navy gradient while the `<canvas>` remained empty until `document.fonts.ready`, `logo-cr-tight.png` loading, and an extra `requestAnimationFrame` completed.
  - **Fix:** Added a lightweight `19.9 KB` static condensation + 3-tier refractive water-droplet WebP (`public/images/glass/hero-condensation-twilight.webp`) preloaded with `fetchPriority="high"`, paired with a CSS first-paint condensation veil (`.cr-hero-initial-glass`) at `z-[15]`.
  - **Separated Readiness States:** Split `initializeCondensation()` (`data-glass-canvas="ready"`) from `bootstrapGlyphs()` (`data-glass-ready="true"`), so the live Canvas condensation paints immediately on mount without waiting for fonts or the logo image, dropping the static fallback layer to `opacity-0` with zero flash or background replacement.
  - **Prevented Premature Unanimated Hero Text:** Hid Hero headline and logo visually before `data-glass-ready="true"` strictly under `@media (prefers-reduced-motion: no-preference)`, preserving semantic HTML, selectable text, full `prefers-reduced-motion: reduce` immediate readability, and a `<noscript>` fallback.

### Changed
- **Hero Copy Refinement (`components/sections/HeroVisual.jsx`):**
  - Right-side supporting copy: `"Websites built around your business, your audience, and what makes your brand different."`
  - Architectural label: `"BUILT AROUND YOUR BRAND"`
  - Pointer cue: `"MOVE YOUR CURSOR TO CLEAR THE GLASS"` (mobile: `"TOUCH & DRAG TO CLEAR THE GLASS"`).
  - Preserved approved main headline, main supporting paragraph, and brand tagline verbatim.
- **Mobile Navigation Smoked-Glass Refinement (`components/navigation/MobileNav.jsx`):**
  - Upgraded the mobile drawer and backdrop from opaque `bg-ink-900` to a dark smoked-glass surface (`bg-[#07111D]/74`, `backdrop-blur-2xl backdrop-saturate-[1.35]`, delicate top specular reflection, `border-white/[0.16]`, inset edge highlights, softened `border-white/[0.12]` dividers, and matching translucent cobalt glass `Start a Project` CTA) aligned with the Round 02 fixed Header.

---

## [Hero & Header Refinement — Beyond the Fog Round 02] — 2026-12-20

### Changed
- **Hero Reveal Animation & Pacing (`lib/fogGlassEngine.js`, `components/glass/FogGlassSection.jsx`, `app/globals.css`):**
  - Slowed the Hero writing sequence into one continuous cinematic flow: logo reveal (~1.7s), headline organic curved condensation-clearing wipes (~5.4s, dynamically scaled across viewport lines), supporting paragraph (~2.0s), and CTA/tagline appearance (~1.0s).
  - Refined the active leading-edge fingertip moisture sheen during reveal.
- **Pointer & Touch Condensation Wiping (`lib/fogGlassEngine.js`, `components/glass/FogGlassSection.jsx`):**
  - Enhanced `stampFingerWipe` with a softer multi-lobe fingertip pad contour and denser interpolation (`drawWipeSegment`).
  - Added a subtle displaced-moisture meniscus halo and restrained wet-glass specular glint around temporary pointer/touch wipe trails without dark brush artifacts.
- **Hero Glass Integration & CTAs (`components/sections/HeroVisual.jsx`, `components/glass/FogGlassSection.jsx`):**
  - Removed the heavy opaque navy panel behind the supporting paragraph, the enclosing CTA wrapper container, and the heavy bottom tagline box.
  - Layered Hero supporting copy, top eyebrow, tagline, and individual translucent glass CTAs cleanly at `z-30` above the condensation veil while keeping the logo and headline inside the `z-20` finger-writing canvas.
  - Restyled `Start Your Project` (`#project-inquiry`) as refined translucent cobalt glass and `Explore Our Approach` (`#capabilities`) as transparent smoked glass.
- **Header / Navbar Glassmorphism (`components/navigation/Navbar.jsx`, `components/navigation/MobileNav.jsx`):**
  - Converted the Header to a `fixed inset-x-0 top-0` floating translucent glassmorphism bar (`backdrop-blur-xl`, subtle specular gradient, crisp hairline highlight) over the Hero (`pt-[74px]`), with gentle scroll-aware tint deepening for readability across lighter sections.
  - Updated the `Start a Project` Header CTA and mobile drawer trigger to match the translucent glass styling.

---

## [Complete Website Visual Redesign — Beyond the Fog (ADR-024)] — 2026-12-20

### Added
- **Living Condensation & Finger-Written Typography Engine:**
  - `lib/fogGlassEngine.js`: Upgraded procedural condensation + 3-tier refractive water droplet generator with 9 distinct architectural glass themes (`twilight-mist`, `cool-daylight`, `charcoal-studio`, `warm-architectural`, `silver-mist`, `cobalt-dusk`, `paper-mist`, `nocturnal-glass`, `deep-night`), live DOM word/logo glyph mask rasterization (`buildGlyphMaskFromDOM`), and choreographed fingertip writing strokes (`buildWritingChoreography`).
  - `components/glass/FogGlassSection.jsx`: Reusable viewport-aware (`IntersectionObserver`) fogged-glass canvas wrapper compositing realistic condensation, soft-edged rounded-rectangle cleared panes (`[data-glass-pane="true"]`), interactive pointer/touch wiping with gradual re-fogging, moisture meniscus rims, letter-shaped & logo-shaped condensation clearing, and full `prefers-reduced-motion` support.
  - `components/glass/GlassWriteText.jsx`: Semantic heading component (`<h1>`/`<h2>`) exposing exact word-level spans (`data-glass-word="true"`) for pixel-exact glass writing while preserving screen-reader and text-selection accessibility.
- **Complete 9-Section Architecture (`app/page.jsx`, `data/siteContent.js`):**
  - `ChallengeSection.jsx` (Section 02 — Cool Misty Daylight comparison)
  - `WhoWeServeSection.jsx` (Section 03 — Soft Charcoal interactive 4-sector index + photography stage)
  - `CapabilitiesSection.jsx` (Section 04 — Warm Architectural Light interactive 6-layer Website System Blueprint)
  - `WhyCoachRiseSection.jsx` (Section 05 — Neutral Silver-Gray Swiss Monograph 6-principle ledger)
  - `ProcessSection.jsx` (Section 06 — Deep Slate & Cobalt Dusk 4-stage timeline)
  - `FaqSection.jsx` (Section 07 — Warm Paper-Light Mist accessible 7-item accordion)
  - `InquirySection.jsx` (Section 08 — Quiet Nocturnal Glass 7-field form with unified searchable `libphonenumber-js/min` country selector & Instagram validation)
  - `FooterSection.jsx` (Section 09 — Deepest Night Glass footer)
- **Server-Side Inquiry Delivery Backend:**
  - `app/api/inquiry/route.js`, `lib/inquiryValidation.js`, `lib/rateLimit.js`, `lib/telegram.js` (`libphonenumber-js` installed per `AGENTS.md`).

### Changed
- Redesigned `Navbar.jsx` into a translucent etched-glass sticky header (`74px`) and updated `BrandLogo.jsx` with `data-glass-wordmark="true"`.
- Redesigned `HeroVisual.jsx` to draw the original `CR` logo and Hero headline directly onto the fogged glass, removing the old underlay-and-overlay wipe architecture and bottom "Re-fog" button.
- Updated `app/globals.css` with glass-written transparent-DOM / selectable-text rules, restrained `.cr-pane-wipe` reveals gated inside `@media (prefers-reduced-motion: no-preference)`, and clean reduced-motion overrides.
- Moved `app/icon.jpg` and `app/apple-icon.jpg` to `public/images/brand/` referenced via `metadata.icons` in `app/layout.jsx` to avoid Next.js 15.5 metadata route build invariant errors alongside API routes.
- Removed superseded `components/sections/FogGlassCanvas.jsx`.

### Fixed During Visual QA
- Replaced stretched radial-ellipse pane clearing with soft-edged rounded-rectangle cleared glass panes (`ctx.roundRect` + `shadowBlur`), eliminating dark oval mist halos and ensuring crisp button/form readability.
- Added `scroll-mt-[74px]` to `FogGlassSection` so anchor jumps clear the sticky header cleanly.

---

## [Phase 2 Hero Implementation — Concept 01: Ink & Paper Cut (ADR-023)] — 2026-12-20

### Changed
- Implemented the approved **Concept 01: Ink & Paper Cut** Hero direction in `components/sections/HeroSection.jsx` and `components/sections/HeroVisual.jsx` (pure Server Components, `0 kB` Hero client JS, zero new dependencies, zero Navbar/token/other-section edits):
  - Removed all Hero photography, mockups, and the 3-industry bottom tab switcher (`public/images/concepts/*.jpg` remain untouched for Section 03).
  - Engineered a 4-track full-bleed CSS Grid (`md+`) aligned precisely to the `max-w-7xl` Navbar container, splitting the viewport into full-bleed Midnight Ink (`#09121C`, `54%` `lg+` / `52%` `md`) and full-bleed Alabaster Paper (`#F6F7F5`, `46%` `lg+` / `48%` `md`).
  - Bridged the Ink/Paper vertical boundary with monumental **Bricolage Grotesque** display typography using exact sub-pixel dual-layer `clip-path` (single accessible `<h1>`, `aria-hidden="true"` visual Paper twin, zero off-palette blending).
  - Connected the two planes with a continuous color-shifting `1px` top datum rail (`01 / SPECIALIZED WEB DESIGN STUDIO` on Ink, `FITNESS / WELLNESS / HEALTH` on Paper) and a lower cross-axis hairline accented by a single `2px` Cobalt registration bar separating the dark Ink tagline colophon (`Your Brand. / Your Website. / Your System.`) from the luminous Paper conversion block (`Start Your Project` in `#1D4ED8` + `Explore Our Approach`).
  - Crafted an independent mobile composition (`< 768px`) rotating the Ink & Paper Cut 90 degrees into a vertical two-plane editorial monograph with full-width `48px` primary CTA, centered `48px` secondary link, and a bottom `FITNESS / WELLNESS / HEALTH` hairline datum.

### Fixed During Visual QA
- Shifted the desktop/tablet vertical cut from `58%/56%` to `54%/52%` after inspecting initial screenshots so all three headline lines bridge the Ink/Paper boundary cleanly and both CTAs fit side-by-side at `1024px`.
- Capped `768×1024` portrait Hero height (`md:min-h-[min(calc(100svh-76px),820px)]`) to eliminate excessive vertical whitespace on tall tablet viewports.
- Anchored tall mobile viewports (`390×844`, `430×932`) with a bottom `FITNESS / WELLNESS / HEALTH` hairline datum inside the Paper slab while keeping both CTAs cleanly above the `375×667` fold.

---

## [Phase 2 Hero Redesign, Round 2 — Living Architectural Canvas (ADR-022)] — 2026-12-20

### Changed
- Completely reimagined `components/sections/HeroSection.jsx` and `components/sections/HeroVisual.jsx` following user feedback on Round 1 (zero dependencies added, zero Navbar/token/other-section edits):
  - Replaced the 3-photo strip + disconnected white brand card with **one full-bleed atmospheric architectural canvas** (`min-h-[calc(100svh-76px)]`) blending `gym-studio.jpg` directly into `#09121C` via multi-stop ink dissolves and subtle 4-column structural vertical hairlines.
  - Turned the approved headline into a **staggered monumental typographic signature** on `md+` (`Your Business Deserves` / indented `a Website That Works` / `as Hard as You Do.` + trailing hairline rule) crossing seamlessly from solid dark ink into the architectural photography; **flush-left 4-line precision** on mobile (`< md`).
  - Rebuilt the bottom rail as an accessible, keyboard-navigable **interactive sector environment selector** (`role="tablist"`, `ArrowLeft`/`ArrowRight`/`Home`/`End`, crisp `2px` Cobalt top active indicator) that smoothly crossfades the full-bleed Hero atmosphere between `01 Gyms & Fitness Studios`, `02 Health Clinics`, and `03 Wellness & Coaching` with zero fictional client brands or fake browser UI.
  - Redesigned mobile (`375px`–`430px`) independently: full-bleed top photograph immediately visible beneath the Navbar, dissolving organically behind the eyebrow and display headline, with supporting copy, CTAs, and the 3-tab environment rail all fitting on **one single mobile screen**.
  - Removed `backdrop-blur-[2px]` from the bottom rail (`bg-ink-950/90`) to maintain zero glassmorphism.

### Fixed During Visual QA
- Switched mobile H1 from staggered to flush-left (`md:pl-[10%]` etc.) to eliminate awkward 5-line mobile wrapping on `375px`/`390px`/`430px`.
- Moved mobile environment coordinate badge to top-left over a delicate top ink scrim so `03 / WELLNESS` completely clears the coach's hair with strong contrast.
- Strengthened bottom grounding scrim and added subtle text shadow on the desktop right-aligned coordinate so `02 / 03 Health Clinics` reads crisply over the bright treatment bed.
- Expanded tablet (`768x1024`) photo aperture (`w-[84%]`), increased H1 presence, and surfaced the right-aligned coordinate to balance the portrait composition.
- Refined `03 Wellness & Coaching` focal crop (`object-[50%_20%]` desktop, `object-[62%_18%]` mobile) to keep the coach clear of `"Works"` on desktop and well-framed above the dissolve on mobile.

---

## [Phase 2 Hero Redesign — Architectural Editorial Monograph (ADR-021)] — 2026-12-20

### Changed
- Redesigned `components/sections/HeroSection.jsx` and `components/sections/HeroVisual.jsx` from the ground up (pure Server Components, JS/JSX only, zero new dependencies, zero global token or Navbar changes):
  - Replaced the 50/50 split and miniature browser/phone mockup (`yourbrand.com` chrome) with a full-width typographic masthead (`01 / SPECIALIZED WEB DESIGN STUDIO` datum bar, monumental 3-line **Bricolage Grotesque** display headline, grounded right-column supporting copy, Cobalt primary CTA `Start Your Project` with Lucide `ArrowRight`, and quiet underline `Explore Our Approach`).
  - Built a full-width `1px` `ink-700`-joined Architectural Exhibition Stage showcasing all three existing verified editorial photographs at gallery scale (`gym-studio.jpg`, `health-clinic.jpg`, `wellness-coaching.jpg`) alongside a luminous alabaster (`#F6F7F5`) typographic signature plate (`Your Brand. / Your Website. / Your System.` + `Who We Serve` link with Lucide `ArrowUpRight`).
  - Re-engineered responsive layouts independently for `375px`/`390px`/`430px` (4-line H1, full-width CTAs, full Plate 01 + peeking Plates 02/03 above fold, single-baseline 2-up captions), `768px` (full-width Plate 01 + equal-height flushed 3-column lower row with zero dead gap), `1024px` (entire Hero above `768px` fold with balanced masthead vertical alignment), and `1440px` (side-by-side CTAs and full Hero cleanly above `900px` fold).

### Fixed During Visual QA
- Eliminated a ~98px dead dark gap beneath Plates 02 & 03 at `768px` by stretching both `<figure>` containers (`md:aspect-auto md:h-full md:min-h-[224px]`) flush to match the alabaster paper plate.
- Tightened `1024x768` vertical rhythm (`lg:py-6`, `lg:min-h-[322px]`) and balanced masthead alignment (`lg:items-center`) so all plate captions and paper plate edges sit cleanly above the `768px` fold.
- Prevented `Wellness & Coaching` caption wrap at `375px`/`390px` by hiding narrow 2-up index badges below `sm:` and locking `whitespace-nowrap`, keeping both companion captions aligned on a single baseline.
- Brought `Start Your Project` and `Explore Our Approach` onto one horizontal baseline at `1440px` and vertically centered the tagline lockup inside Plate 04.

---

## [Phase 2 Final Hero Polish — Fitness Studio Imagery, Content & Overlap] — 2026-12-10

### Refined
- Replaced `health-clinic.jpg` inside `HeroVisual.jsx` with the refined architectural strength & personal training studio photograph (`public/images/concepts/gym-studio.jpg`, intentional `4/5` vertical crop at `object-[62%_center]` on desktop and `16/10` horizontal crop on mobile companion).
- Tightened agency-oriented mockup copy to eliminate repetition (`CUSTOM WEBSITE DESIGN`, `Built Around Your Business.`, `Clear brand positioning and services that stand out, crafted around your audience.`, `01 Brand Identity / 02 Standout Offer / 03 Direct Inquiry`, `DESIGNED FOR YOUR AUDIENCE`, `FITNESS, WELLNESS & HEALTH / DESKTOP & MOBILE EXPERIENCE`).
- Added a deliberate, non-obstructing layered overlap (`sm:-ml-5 sm:mb-3 ring-4 ring-ink-900/75`) between the mobile companion and the right edge of the desktop frame while keeping all desktop text and `03 Direct Inquiry` 100% unobstructed across `768px`, `1024px`, and `1440px`.
- Verified every Hero arrow uses Lucide `<ArrowRight />` SVG (`16px`, `11px`, `9px`) and confirmed `0` Unicode arrows and `0` emojis in both source code and rendered DOM text.

---

## [Phase 2 Hero Visual Refinement — Editorial Warm-Paper Elevation] — 2026-12-10

### Refined
- Elevated `components/sections/HeroVisual.jsx` from a dark technical wireframe aesthetic to a boutique studio editorial presentation:
  - Introduced high-contrast warm gallery-paper (`#FAF9F6`) desktop website presentation against the `#09121C` Midnight Ink hero canvas.
  - Replaced all gray placeholder lines and abstract grid graphics with real service-oriented editorial typography (`CUSTOM WEBSITE DESIGN`, `Built Around Your Business.`), realistic navigation, art-directed architectural photography (`public/images/concepts/health-clinic.jpg`), and a 3-pillar custom system strip (`01 Brand Identity`, `02 Clear Offer`, `03 Direct Inquiry`).
  - Paired a harmonized, non-overlapping mobile device companion side-by-side at `>= 640px` (`sm:grid-cols-[1fr_148px] xl:grid-cols-[1fr_160px]`) and simplified cleanly to a single full-width editorial frame on mobile viewports (`375px`–`430px`).
  - Refined mini-header responsive visibility (`sm:flex lg:hidden xl:flex` + `whitespace-nowrap`) to prevent `YOUR BRAND` wrapping at `1024px`.
  - Preserved strict no-emoji policy (`lucide-react` `ArrowRight`, `Menu`, `Monitor`, `Smartphone`), zero fictional client identities, and zero switchers.

---

## [Phase 2 Revision — Unified Hero Visual & No-Emoji Icon System] — 2026-12-10

### Changed & Added
- Installed `lucide-react@1.89.0` as the unified vector icon system and established the permanent project-wide **No-Emoji Policy** across all code and documentation.
- Replaced Unicode `→` in `HeroSection.jsx` CTA with Lucide `ArrowRight` SVG icon and replaced mobile menu trigger/close graphics in `MobileNav.jsx` with Lucide `Menu` and `X` SVG icons.
- Created `components/sections/HeroVisual.jsx` (pure Server Component): a single unified architectural custom web design visual (non-overlapping Desktop + Mobile `390PX` elevation, typography specimen, SVG proportion guides, and 3-module system rail).
- Refined `HeroVisual.jsx` after browser QA to place Desktop and Mobile frames side-by-side (`sm:grid-cols-[1fr_132px]`) so zero labels overlap at `1024px`/`1440px`, and tightened bottom spec typography so all 3 badges stay single-line at `375px`.

### Removed
- Permanently deleted `components/concepts/` (`HeroConceptStage.jsx`, `ConceptSwitcher.jsx`, `StrengthStudioConcept.jsx`, `HealthClinicConcept.jsx`, `WellnessCoachingConcept.jsx`), `HERO_CONCEPTS` / `conceptDisclaimer` from `data/siteContent.js`, and unused `.cr-concept-fade` keyframes from `app/globals.css`. (Preserved `public/images/concepts/*.jpg` untouched for potential future sections.)

---

## [Phase 2 — Navbar & Hero Section Complete] — 2026-12-10

### Added
- `components/navigation/Navbar.jsx` and `components/navigation/MobileNav.jsx` (portaled accessible modal drawer with focus trap, `Escape` close + focus restoration, backdrop close, link click close, and body scroll lock).
- `components/sections/HeroSection.jsx` with exact approved Hero copy, dual CTAs (`Start Your Project` -> `#project-inquiry`, `Explore Our Approach` -> `#capabilities`), and restrained studio anchor strip.
- `components/concepts/HeroConceptStage.jsx`, `ConceptSwitcher.jsx`, `StrengthStudioConcept.jsx` (`FORM / STRENGTH`), `HealthClinicConcept.jsx` (`NORTHLINE HEALTH`), and `WellnessCoachingConcept.jsx` (`WELL / METHOD`) — three visually distinct live HTML/CSS conceptual website previews with always-visible `CONCEPT DIRECTION — NOT A CLIENT CASE STUDY` disclaimer.
- Updated `data/siteContent.js` with Navigation, Hero, and Concept Showcase content; updated `app/page.jsx` to compose `Navbar` and `HeroSection`; added reduced-motion-safe `.cr-concept-fade` transition in `app/globals.css`.

### Fixed During Browser QA
- Portaled `MobileNav` drawer to `document.body` so `<header>`'s `backdrop-blur-sm` never traps `fixed inset-0` at `76px`.
- Wrapped desktop Navbar CTA in `hidden lg:block` and added `whitespace-nowrap` to `BrandLogo` wordmark to eliminate mobile header wrapping.
- Added active DOM `.focus()` movement to `ConceptSwitcher` arrow/Home/End keyboard handlers and `whitespace-nowrap` on switcher labels for single-line alignment at `1024px`.
- Changed concept root wrappers from `h-full` to `flex-1` so Concept 02 (`Health Clinic`) fills the preview frame height cleanly with zero dark bottom gap.

---

## [Phase 1 — Project Foundation Complete] — 2026-12-10

### Added
- Initialized Next.js App Router (`next@15.5.29`, `react@19.3.1`, `react-dom@19.3.1`, JavaScript/JSX only) with Tailwind CSS v4 (`tailwindcss@4.3.5`, `@tailwindcss/postcss@4.3.5`).
- Configured pure JS ESLint v9 flat config (`eslint.config.mjs`) with `@eslint/js`, `@next/eslint-plugin-next@15.5.29`, and `eslint-plugin-react-hooks@5.2.0`.
- Configured `next.config.mjs` (`outputFileTracingRoot: __dirname`, AVIF/WebP image formats), `postcss.config.mjs`, `jsconfig.json`, `.gitignore`, and `.env.example` (placeholders only).
- Implemented Tailwind CSS v4 `@theme inline` design tokens, accessibility defaults, and `prefers-reduced-motion` rules in `app/globals.css`.
- Configured `next/font/google` (`Bricolage Grotesque`, `DM Sans`, `JetBrains Mono`), document metadata, and viewport settings in `app/layout.jsx`.
- Copied original unmodified brand and concept assets into `public/images/brand/`, `public/images/concepts/`, `app/icon.jpg`, and `app/apple-icon.jpg`.
- Created foundational UI primitives in `components/ui/`: `BrandLogo.jsx`, `Container.jsx`, `Button.jsx`, `SectionIndex.jsx`, `Reveal.jsx`.
- Created `data/siteContent.js` brand constants and neutral temporary verification page `app/page.jsx`.

### Verified
- `npm run lint`: 0 errors, 0 warnings.
- `npm run build`: Compiled cleanly in 10.8s (0 errors, 0 warnings).
- Browser QA on `http://localhost:3000`: 0 console/runtime/hydration errors; all 3 Google Fonts loaded (`HTTP 200`); `BrandLogo` crisp with exact aspect ratio; 0 horizontal overflow across `375px`, `390px`, `430px`, `768px`, `1024px`, and `1440px`.

---

## [Phase 0 — Finalized] — 2026-12-10

### Added
- Created dedicated documentation suite in `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-studio`:
  - `PROJECT_CONTEXT.md`
  - `AGENTS.md`
  - `AI_HANDOFF.md`
  - `docs/DESIGN_SYSTEM.md`
  - `docs/CONTENT_STRATEGY.md`
  - `docs/FORM_SPECIFICATION.md`
  - `docs/PROJECT_STATUS.md`
  - `docs/DECISIONS.md`
  - `docs/CHANGELOG.md`
  - `docs/TESTING_REPORT.md`

### Refined / Corrected from Initial Phase 0 Draft
- **Form Fields:** Updated `Mobile / WhatsApp Number` and `Instagram Profile` to **Required** (6 required fields + 1 optional `Project Description`).
- **Phone Field Architecture:** Specified unified country calling-code selector + `libphonenumber-js/min` validation and E.164 normalization with explicit country selection (no hardcoded US `+1` default).
- **Instagram Field Architecture:** Specified handle/URL parsing, reserved-path rejection, and `@handle` / profile URL normalization.
- **Logo Asset Decision:** Replaced earlier inline-SVG tracing proposal with direct use of original verified `logo-cr-tight.png` (`648×409` transparent PNG) via `next/image`.
- **Telegram Delivery & Rate Limiting:** Tightened honest delivery contract (success UI strictly after confirmed Telegram delivery; error state when unconfigured or failed) and documented production-ready distributed rate limiting (Upstash Redis / edge WAF) alongside dev fallback.
- **Business Type Options:** Expanded to 7 explicit categories matching all Coach Rise target audiences.
- **Code Status:** Confirmed zero application code written during Phase 0.
