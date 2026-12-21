---
name: coach-rise-art-direction
description: >-
  Project-specific art direction, visual quality, mobile-first composition, and
  design review standards for the Coach Rise studio website (coach-rise-studio).
  Use this skill whenever planning, designing, implementing, refining, or
  reviewing any UI section, component, visual layout, typography treatment,
  photography crop, or interaction in Coach Rise. Always pair with and take
  precedence over the general frontend-design skill.
---

# Coach Rise Art Direction

Apply this skill on every UI, layout, section, or visual refinement task in
`coach-rise-studio`.

**Precedence:** This skill encodes the approved Coach Rise design system. If
general guidance from `frontend-design` or any other skill conflicts with this
file, `AGENTS.md`, `app/globals.css`, `docs/DESIGN_SYSTEM.md`, or
`docs/DECISIONS.md`, **always follow the approved Coach Rise system**. Do not
introduce a new visual identity.

---

## 1. Brand Identity & Authenticity Lock

- **Who Coach Rise is:** A specialized web design studio for fitness, wellness,
  and health businesses — coaches, personal trainers, online coaching
  businesses, gyms, boutique studios, wellness brands, and health clinics.
- **Brand voice & character:** Professional, confident, distinctive, editorial,
  calm, and conversion-aware. Never generic digital-agency hype, never loud
  fitness-bro aesthetics, never sterile hospital templates.
- **Tagline:** `Your Brand. Your Website. Your System.`
- **Primary CTA:** `Start Your Project` (Header button: `Start a Project`).
- **Approved Hero copy (locked — do not rewrite unless asked):**
  - Eyebrow: `SPECIALIZED WEB DESIGN STUDIO`
  - H1: `Your Business Deserves a Website That Works as Hard as You Do.`
  - Supporting copy: `We create custom websites for fitness coaches, personal trainers, gyms, fitness studios, wellness brands, and health clinics.`
  - Visual direction (`ADR-019`): Single unified custom web architecture visual (`HeroVisual.jsx`). No template switchers, no fictional client website gallery.
- **Authenticity guardrails:**
  - No portfolio grid and no fictional client websites.
  - No invented client names, testimonials, customer logos, performance
    statistics, or fixed delivery/pricing guarantees.
  - Preserve original logo integrity: render `/images/brand/logo-cr-tight.png`
    via `BrandLogo.jsx` (`next/image`, exact `648x409` aspect ratio). Never
    redraw or trace the logo as an ad-hoc SVG.
- **Anchor contract (`ADR-018`):** `#top`, `#who-we-serve`, `#capabilities`,
  `#process`, `#faq`, and `#project-inquiry`.

---

## 2. Approved Design System & Technical Lock

- **Creative direction:** **Architectural Editorial Precision** (`ADR-002`).
- **Architecture:** JavaScript & JSX only (no TypeScript), Next.js App Router,
  Tailwind CSS v4 (`@theme inline` in `app/globals.css`). Do not add
  unnecessary UI kits or heavy animation libraries.
- **Color tokens (locked — use tokens from `app/globals.css`, never invent a new palette):**
  - Dark surfaces: `ink-950` (`#060D14`), `ink-900` (`#09121C`), `ink-800`
    (`#101D2C`), `ink-700` (`#1E2F42` `1px` hairlines).
  - Light surfaces: `paper-50` (`#F6F7F5`), `paper-0` (`#FFFFFF`), `stone-200`
    (`#E2E5E0` `1px` hairlines).
  - Text: `text-dark` (`#0C1622`), `text-muted-dark` (`#4A5868`), `text-light`
    (`#F4F7FA`), `text-muted-light` (`#94A3B8`).
  - Accent: `cobalt-600` (`#1D4ED8` on light), `cobalt-500` (`#3B82F6` on dark),
    `cobalt-400` (`#60A5FA` subtle dark hover/highlight). Keep cobalt strictly
    restrained (~2% of viewport area) — action, focus, and active state only,
    never a decorative background wash or gradient.
  - Feedback: `error` (`#EF4444`), `success` (`#10B981` — confirmed delivery
    only).
- **Typography (locked — `next/font/google`, bound in `app/globals.css`):**
  - `--font-display`: **Bricolage Grotesque** (`500`, `600`, `700`) — Hero H1,
    Section H2, H3, editorial display statements.
  - `--font-sans`: **DM Sans** (`400`, `500`, `600`) — body, lead copy, UI
    controls, form inputs (`>= 16px` on mobile to prevent iOS auto-zoom).
  - `--font-mono`: **JetBrains Mono** (`400`, `500`) — `SectionIndex` markers,
    sequential indices, and disciplined structural metadata.
  - Preserve tight editorial measures (`16ch` H1, `20ch` H2, `54ch` lead,
    `62ch` body), confident scale contrast, and balanced line wrapping.
- **Iconography & No-Emoji Policy (`ADR-020`):**
  - **Zero emojis or decorative Unicode pictographs** anywhere in UI copy or
    controls.
  - **Zero Unicode arrows** (`→`, `←`, `➜`, etc.) as interface graphics.
  - Use `lucide-react` (`strokeWidth={1.75}`, `aria-hidden="true"` when
    decorative) or minimal inline SVG for functional iconography.

---

## 3. Visual Quality Standards

Every section should look art-directed by a senior studio designer, not
assembled from generic blocks:

1. **Strong art direction & focal clarity:** Each section gets one unmistakable
   focal idea (an editorial comparison, a framed photography stage, an
   interactive blueprint, a disciplined ledger, a calm inquiry split). Keep
   supporting elements quiet.
2. **Intentional section rhythm & composition:** Honor the alternating dark
   (`ink-900`) and light (`paper-50` / `paper-0`) surface cadence across the
   9-section architecture. Vary layout geometry between adjacent sections —
   never stack two sections with the same split or column skeleton back to back.
3. **Sophisticated typography:** Let size, weight, tracking, negative space, and
   alignment carry hierarchy instead of boxes and badges. Do not decorate
   headings with gratuitous single-word color/italic accents.
4. **Photography art direction:**
   - Use verified, authentic, high-resolution photography aligned to the sector
     (`gym-studio.jpg`, `health-clinic.jpg`, `wellness-coaching.jpg`, or newly
     approved assets).
   - Pick intentional aspect ratios per viewport (`aspect-[16/10]`, `aspect-[4/3]`,
     `aspect-[4/5]`, etc.) so subjects are never awkwardly sliced or crowded.
   - Set explicit `object-cover` and deliberate `object-position` per image;
     verify crop behavior on both desktop and mobile.
   - Avoid muddy overlays that crush photography; if text sits near imagery,
     keep copy cleanly separated or use disciplined contrast treatment.
5. **Architectural alignment & spacing:** Align to the `max-w-7xl` (`1280px`)
   `Container` grid (`px-5 sm:px-8 lg:px-12`). Prefer crisp `1px` hairlines
   (`ink-700`, `stone-200`), deliberate whitespace, and sharp restrained radii
   (`2px`–`6px` controls, `8px`–`12px` showcase frames) over soft nested boxes.
6. **Purposeful micro-interactions & motion:**
   - Use the approved studio curve `--ease-studio: cubic-bezier(0.22, 1, 0.36, 1)`
     and plain CSS transitions + lightweight `Reveal.jsx`.
   - Prioritize motion that answers user intent (tab/index selection, drawer
     open/close, accordion expand/collapse, validation feedback, focus states).
   - Use `Reveal.jsx` sparingly for section cadence — do not animate every
     paragraph, row, or item with identical fade-slide-up choreography.
   - Honor `prefers-reduced-motion: reduce` globally.

---

## 4. Anti-Generic Design Standards

Reject and redesign on sight any of these patterns:

- Typical AI-generated landing page layouts (centered eyebrow + H1 + subtitle +
  dual pills + 3 feature cards + glowing screenshot).
- Repetitive card grids (identical rounded cards, uniform grey shadows,
  cookie-cutter 3-column or 4-column feature boxes).
- Unnecessary rounded cards when open typography + `1px` hairlines work better.
- Random floating decorative shapes, blobs, orbs, dots, or background grids
  that convey no information.
- Excessive gradients, neon highlights, or glow effects.
- Glassmorphism (frosted blur panels over noisy imagery or glowing blobs).
- Unnecessary icon-in-circle badges or decorative icon clutter.
- Generic stock illustrations or wireframe placeholder bars.
- Repetitive section compositions across consecutive bands.
- Decorative animations without functional or narrative purpose.
- Emojis, pictographs, or Unicode arrows in the UI.
- Fake metrics, template fluff, or empty SaaS buzzwords.

---

## 5. Mobile-First Art Direction

Most Coach Rise visitors arrive from **Instagram's in-app browser** on phones.
Treat mobile (`375px`, `390px`, `430px`) as an **independent editorial
composition**, never a shrunk-down desktop layout:

- **Typography scale:** Tune H2/H3 sizes, line-height, tracking, and measure
  independently on narrow screens so headlines feel deliberate and sculptural
  without orphan words or cramped wrapping.
- **Image composition:** Re-evaluate image aspect ratio and `object-position`
  for portrait viewports. Keep focal subjects prominent; eliminate desktop-only
  overlapping companions that crowd `< 640px` screens.
- **Content hierarchy:** Re-order or simplify secondary chrome on mobile so the
  primary message, proof structure, or action reads immediately above the fold
  without walls of text.
- **Section transitions:** Adjust vertical padding, divider weight, and margin
  rhythm for mobile scrolling — avoid oversized empty voids or jammed bands.
- **Spacing & gutters:** Keep consistent `px-5` breathing room, crisp hairline
  alignment, and clean separation between stacked elements with zero horizontal
  overflow (`overflow-x: clip` verified, never used to mask real layout bugs).
- **Navigation & touch interactions:** Minimum `48px` touch targets on all
  buttons, links, tabs, accordions, drawer items, and selectors. Every
  interactive state must work cleanly via touch, mouse, and keyboard without
  relying on hover. Use `min-h-svh` instead of `100vh` to survive Instagram/iOS
  toolbar height changes. Inputs stay `>= 16px` font size.
- **Motion behavior:** Keep mobile transitions fast, crisp, and GPU-safe
  (`transform`, `opacity`). Drop purely decorative hover effects on touch
  viewports.

---

## 6. Design Review Protocol

**A passing `npm run lint` and `npm run build` does NOT mean successful design.**

Before reporting any UI section or refinement complete, execute all 7 steps:

1. **Communication objective:** State in one sentence what this section must
   make the visitor understand, trust, or do.
2. **Visual hierarchy:** Confirm the primary focal element, secondary support,
   and quiet metadata before writing code.
3. **Whole-page relationship:** Check contrast, surface alternation, spacing
   cadence, and layout variety against the sections immediately above and below.
4. **Rendered browser inspection:** Run the app and inspect the real rendered
   page across `375px`, `390px`, `430px`, `768px`, `1024px`, and `1440px` —
   never rely on JSX inspection alone.
5. **Independent desktop & mobile critique:** Evaluate desktop (`1024px`,
   `1440px`) and mobile (`375px`, `390px`, `430px`) separately for hierarchy,
   image cropping, wrapping, tap targets, and scroll pacing.
6. **Hunt for generic or weak details:** Actively look for card-grid flatness,
   awkward wraps, misaligned baselines, redundant labels, weak photography
   crops, or decorative noise. Cut one unnecessary element before polishing.
7. **Refine before reporting:** Fix every visual flaw discovered, re-inspect in
   the browser, then run `npm run lint` and `npm run build` (0 errors).

---

## 7. Conflict Resolution vs. `frontend-design`

The general `frontend-design` skill teaches strong anti-template instincts. When
used on Coach Rise, resolve every overlap as follows:

| Topic | General `frontend-design` Guidance | Coach Rise Resolution (Wins) |
| :--- | :--- | :--- |
| **Palette & token brainstorming** | Brainstorm a fresh 4–6 hex palette per brief. | **Locked.** Use existing tokens in `app/globals.css`. Apply the two-pass planning workflow to *composition, hierarchy, imagery, and mobile layout* instead. |
| **Typeface count** | Prefer 1–2 font families. | **Locked (ADR-003).** Preserve all 3 approved families: `Bricolage Grotesque`, `DM Sans`, and `JetBrains Mono`. |
| **All-caps eyebrows & monospace labels** | Flags all-caps eyebrows and monospace metadata as AI tells when unbriefed. | **Preserved selectively (ADR-002, ADR-003).** Keep `SectionIndex` (`01 / LABEL`) on major sections and meaningful sequence/ledger metadata; do **not** add uppercase mono eyebrows above every minor card or sub-block. |
| **Numbered markers (`01`, `02`, `03`)** | Use only for true sequences. | **Aligned.** Use numbering on the 9-section order, the 4-step Process, and structured editorial indices (`Who We Work With`, `Why Coach Rise`); avoid gratuitous numbers on non-sequential UI fragments. |
| **Hairline rules, dark canvas & tight radii** | Notes broadsheet hairlines, near-black canvases, and crisp radii as defaults to watch. | **Approved identity (ADR-002).** Preserve `#09121C` / `#060D14`, `1px` structural hairlines, and `2px`–`6px` control radii. Avoid dense newspaper clutter. |
| **Scroll reveals & motion** | Warns against fade-slide-up on every section. | **Refined.** Keep `Reveal.jsx` subtle and sparse (key focal moments/transitions); favor purposeful user-triggered interaction motion over repetitive entrance spam. |
| **Unicode arrow `→` in CTAs** | Avoid appending `→` to link/button text. | **Aligned (ADR-020).** Zero Unicode arrows; use Lucide `<ArrowRight />` SVG strictly where it reinforces primary navigation/CTA direction. |
| **Button wording** | Prefers specific active verbs over "Submit". | **Preserve approved copy.** Keep `Start Your Project`, `Start a Project`, `Explore Our Approach`, and `Submit Project Inquiry` unless the user approves copy changes. |
