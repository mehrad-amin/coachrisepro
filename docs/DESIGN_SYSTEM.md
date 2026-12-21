# COACH RISE — Design System Specification

**Creative Direction:** Architectural Editorial Precision  
**Styling Engine:** Tailwind CSS v4 (`tailwindcss@4.3.5`, `@tailwindcss/postcss@4.3.5`, CSS-first `@theme inline` tokens in `app/globals.css`)

---

## 1. Visual Language Principles

- **Editorial Authority:** Alternating deep midnight ink and warm alabaster paper sections create a rhythmic studio publication feel.
- **Architectural Structure:** Crisp `1px` structural hairline dividers, monospaced indices (`01 / HERO`), generous negative space, and disciplined `1280px` (`80rem`) maximum content width.
- **Restrained Geometry:** Sharp, intentional radii (`2px`–`6px` for buttons and form controls; `8px`–`12px` for browser/device frames).
- **Strict Exclusions:** No glassmorphism, no floating gradient orbs, no neon colors, no generic SaaS card grids, no decorative icon-in-a-circle blocks, no pill-button overload, no stock illustrations.

---

## 2. Approved Color Tokens

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-ink-950` | `#060D14` | Footer colophon, deep framing & device bezels |
| `--color-ink-900` | `#09121C` | Primary dark canvas (Hero, Who We Work With, Process, Project Inquiry) |
| `--color-ink-800` | `#101D2C` | Elevated dark surface (Inquiry form panel, concept preview browser chrome) |
| `--color-ink-700` | `#1E2F42` | `1px` structural borders & hairlines on dark canvases |
| `--color-paper-50` | `#F6F7F5` | Primary warm-neutral editorial off-white (The Challenge, Why Coach Rise) |
| `--color-paper-0` | `#FFFFFF` | Pure paper white (What We Build, FAQ) |
| `--color-stone-200` | `#E2E5E0` | `1px` structural borders & accordion hairlines on light canvases |
| `--color-text-dark` | `#0C1622` | Primary body & heading text on light canvases (>16:1 WCAG AAA) |
| `--color-text-muted-dark` | `#4A5868` | Secondary text on light canvases (>6.8:1 WCAG AA+) |
| `--color-text-light` | `#F4F7FA` | Primary body & heading text on dark canvases (>15:1 WCAG AAA) |
| `--color-text-muted-light` | `#94A3B8` | Secondary text on dark canvases (>7.1:1 WCAG AA+) |
| `--color-cobalt-600` | `#1D4ED8` | Primary accent on light canvases (CTAs, active markers, focus rings) |
| `--color-cobalt-500` | `#3B82F6` | Primary accent on dark canvases (CTAs, active indicators) |
| `--color-cobalt-400` | `#60A5FA` | Subtle hover & micro-highlight on dark canvases |
| `--color-error` | `#EF4444` | Inline form validation & honest delivery error states |
| `--color-success` | `#10B981` | Confirmed inquiry submission success state only |

**Color Discipline:** Cobalt is strictly a restrained action and state accent (~2% of viewport area), never a dominant decorative wash or background gradient.

---

## 3. Typography System

Loaded via `next/font/google` with `display: 'swap'` and bound to Tailwind v4 `@theme inline`:

- **Display / Headings (`--font-display`):** `Bricolage Grotesque` (`500`, `600`, `700`)
- **Body / Interface (`--font-sans`):** `DM Sans` (`400`, `500`, `600`)
- **Indices / Metadata (`--font-mono`):** `JetBrains Mono` (`400`, `500`)

| Level | Family | Fluid Size | Weight | Line Height | Tracking | Measure |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | Bricolage Grotesque | `clamp(2.5rem, 5.2vw, 4.75rem)` | `600` | `1.04` | `-0.035em` | `16ch` |
| **Section H2** | Bricolage Grotesque | `clamp(1.875rem, 3.6vw, 3.25rem)` | `600` | `1.10` | `-0.025em` | `20ch` |
| **Heading H3** | Bricolage Grotesque | `clamp(1.25rem, 1.8vw, 1.625rem)` | `500` | `1.25` | `-0.015em` | `32ch` |
| **Lead Copy** | DM Sans | `clamp(1.0625rem, 1.25vw, 1.25rem)` | `400` | `1.55` | `-0.005em` | `54ch` |
| **Body Copy** | DM Sans | `1rem` (`16px`) | `400` | `1.65` | `0em` | `62ch` |
| **UI / Button** | DM Sans | `0.9375rem` (`15px`) | `500` | `1` | `0.01em` | — |
| **Form Input** | DM Sans | `1rem` (`16px` min on mobile) | `400` | `1.4` | `0em` | Prevents iOS zoom |
| **Index / Label** | JetBrains Mono | `0.75rem` (`12px`) | `500` | `1.2` | `0.14em` | Uppercase |

---

## 4. Original Logo & Visual Assets Audit

Inspected untouched assets in `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-agency-reel\assets\`:

| File | Dimensions & Format | Transparency | Approved Website Role |
| :--- | :--- | :--- | :--- |
| `logo-cr-tight.png` | `648 × 409 px` (`31.4 KB`, RGBA PNG) | **Yes** | **Primary website logo mark** for Navbar and Footer lockups (tight crop, crisp white CR monogram on dark `#09121C` / `#060D14` surfaces). Rendered via `next/image` with exact aspect ratio (`648/409`). |
| `logo-clean.png` | `1024 × 1024 px` (`22.2 KB`, RGBA PNG) | **Yes** | Square transparent mark for OpenGraph overlays or square brand badges if needed. |
| `logo-source.jpg` | `1024 × 1024 px` (`37.7 KB`, RGB JPG) | No (`#09121C` bg) | Ideal source for `apple-touch-icon` / square dark favicon (`icon.jpg` / `apple-icon.jpg`). |
| `concept_gym_hero.jpg` | `1376 × 768 px` (`809.5 KB`, JPG) | No | Used in Section 03 (*Gyms & Fitness Studios*) and optionally as editorial imagery inside Hero Concept 01 (*Strength Studio*). |
| `concept_clinic_hero.jpg` | `1376 × 768 px` (`765.1 KB`, JPG) | No | Used in Section 03 (*Health Clinics*) and optionally inside Hero Concept 02 (*Health Clinic*). |
| `concept_nutrition_hero.jpg` | `1376 × 768 px` (`747.4 KB`, JPG) | No | Used in Section 03 (*Wellness Businesses*) and optionally inside Hero Concept 03 (*Wellness & Coaching*). |

**Strict Logo Rule:** Do **not** redraw, trace, or approximate the Coach Rise logo as an ad-hoc SVG. Always use the original verified `logo-cr-tight.png`.

### Implemented Asset Locations (Phase 1)
- `public/images/brand/logo-cr-tight.png` — Primary website logo (rendered by `components/ui/BrandLogo.jsx`)
- `public/images/brand/logo-clean.png` — Square transparent brand mark
- `public/images/brand/logo-source.jpg` — Square dark brand image
- `app/icon.jpg` & `app/apple-icon.jpg` — Browser favicon & Apple touch icon (copied untouched from `logo-source.jpg` for crisp visibility on both light and dark tabs)
- `public/images/concepts/gym-studio.jpg` — Strength studio editorial photography
- `public/images/concepts/health-clinic.jpg` — Health clinic editorial photography
- `public/images/concepts/wellness-coaching.jpg` — Wellness & coaching editorial photography

### Foundational UI Primitives (`components/ui/`)
- `BrandLogo.jsx` — Original `logo-cr-tight.png` via `next/image` with exact `648×409` aspect ratio and optional `Bricolage Grotesque` wordmark
- `Container.jsx` — `max-w-7xl` (`1280px`) container with `px-5 sm:px-8 lg:px-12`
- `Button.jsx` — `primary` / `secondary` variants across `dark` / `light` surfaces, link & button modes, `min-h-12` (`48px`) tap targets
- `SectionIndex.jsx` — Monospaced `01 / LABEL` editorial metadata primitive
- `Reveal.jsx` — Progressive-enhancement `IntersectionObserver` wrapper (visible by default in SSR/no-JS, honors `prefers-reduced-motion`)

### Phase 2 Navigation, Hero & Icon System
- **No-Emoji & Icon Policy:** **No emojis or decorative Unicode pictographs are permitted in the website UI. Use Lucide React (`lucide-react@1.89.0`) or clean inline SVG for icons.** Consistent stroke width (`1.75`), `aria-hidden="true"` on decorative icons, accessible `aria-label` on icon-only controls.
- `components/navigation/Navbar.jsx` — Sticky integrated dark header (`76px`) with original `CR` logo, 4 centered links, and right primary CTA (`hidden lg:block`)
- `components/navigation/MobileNav.jsx` — Portaled modal drawer (`createPortal` to `document.body`) using Lucide `Menu`/`X` icons, focus trap, `Escape` close, focus restoration, and body scroll lock
- `components/sections/HeroSection.jsx` — Asymmetric 12-column editorial layout (`lg:col-span-6` / `lg:col-span-6`) with approved copy, dual CTAs (Lucide `ArrowRight`), and studio anchor rule
- `components/sections/HeroVisual.jsx` — Single unified editorial presentation of custom website design (pure Server Component): luminous warm gallery-paper (`#FAF9F6`) desktop website presentation with refined fitness studio photography (`public/images/concepts/gym-studio.jpg`), agency-oriented typography (`CUSTOM WEBSITE DESIGN`, `Built Around Your Business.`, `01 Brand Identity / 02 Standout Offer / 03 Direct Inquiry`), and a deliberately overlapping non-obstructing mobile companion frame (`>= 640px`, simplified cleanly on `< 640px`). All directional arrows use Lucide `ArrowRight` SVGs; zero emojis or Unicode arrows.

**Hero Interface Previews Rule:** The 3 switchable Hero previews (*Strength Studio*, *Health Clinic*, *Wellness & Coaching*) MUST be built as **live HTML & CSS interface compositions** (never static pre-rendered screenshots). Editorial photography may be embedded inside those live HTML/CSS hero frames where it strengthens realism.

---

## 5. Motion & Responsive Strategy

- **Motion Curve:** `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Engine:** Plain CSS transitions/keyframes + lightweight `IntersectionObserver` (`Reveal.jsx`). No heavy animation libraries.
- **Reduced Motion:** Global `@media (prefers-reduced-motion: reduce)` collapses transitions and removes translate animations cleanly.
- **Responsive Breakpoints Tested:** `375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`.
- **Instagram In-App Browser Optimizations:**
  - Use `min-h-svh` instead of `100vh` to avoid iOS/Instagram toolbar height jumps.
  - Enforce `>= 48px` touch targets for buttons, tabs, accordion triggers, country selector rows, and mobile drawer links.
  - Enforce `16px` minimum font size on all form inputs to prevent automatic iOS Safari zoom on focus.
  - On mobile (`< 768px`), render the Hero Concept Showcase as a clean, readable **single-preview** stage (no cramped desktop+mobile overlap).
  - Ensure all interactive controls (Concept Switcher, Who We Work With index, What We Build blueprint, FAQ Accordion, Country Selector) work via **mouse, touch, and keyboard** without requiring hover.


---

## 7. Beyond the Fog — Living Condensation Visual System (ADR-024 Addendum)

In ADR-024, the approved Coach Rise typography, tokens, and authenticity rules are unified under a full-page **Living Architectural Condensation Surface** (`lib/fogGlassEngine.js`, `components/glass/FogGlassSection.jsx`, `components/glass/GlassWriteText.jsx`):

- **Glass as Medium, Not Overlay:** The original Coach Rise logo (`logo-cr-tight.png`) and all display headings (`<h1>`, `<h2>`) are physically formed by clearing condensation along their exact live DOM glyph shapes, surrounded by beaded moisture meniscus rims and wet clear-glass directional luminance.
- **9 Varied Architectural Glass Atmospheres (Not Locked to Navy):**
  1. `twilight-mist` (Section 01 — Hero): Deep slate-charcoal mist with luminous cleared wet-glass typography.
  2. `cool-daylight` (Section 02 — The Challenge): Cool misty silver-daylight glass with deep wet-glass ink (`#0B1624`).
  3. `charcoal-studio` (Section 03 — Who We Work With): Warm charcoal studio glass framing sector photography.
  4. `warm-architectural` (Section 04 — What We Build): Warm alabaster / linen-mist glass with deep slate cleared ink.
  5. `silver-mist` (Section 05 — Why Coach Rise): Neutral architectural silver-gray glass for the 6-principle monograph ledger.
  6. `cobalt-dusk` (Section 06 — Our Process): Evening twilight glass with restrained cobalt sheen across the 4 stages.
  7. `paper-mist` (Section 07 — FAQ): Airy warm paper-light frosted glass for the accessible accordion.
  8. `nocturnal-glass` (Section 08 — Project Inquiry): Quiet nocturnal glass framing the cleared inquiry form pane.
  9. `deep-night` (Section 09 — Footer): Settling deepest night mist anchoring the footer.
- **Cleared Architectural Panes (`data-glass-pane="true"`):** Supporting copy, CTAs, interactive blueprints, accordions, and forms sit inside soft-edged rounded-rectangle cleared panes for crisp WCAG contrast and zero washed-out corners.
- **Motion & Accessibility:** Once-per-visit scroll-triggered writing (`IntersectionObserver`), idle `requestAnimationFrame` shutdown, passive touch wiping that never blocks vertical scroll, and immediate finished static rendering under `prefers-reduced-motion: reduce`.
