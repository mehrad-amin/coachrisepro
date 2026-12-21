# COACH RISE — Project Context

**Project Name:** Coach Rise — Official Agency Website  
**Workspace Path:** `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-studio`  
**Status:** Phase 2 Revision Complete — Unified Hero Visual & No-Emoji Lucide Icon System Verified (Awaiting Approval for Phase 3: The Challenge & Who We Work With)  
**Primary Language:** English (international, natural, clear business tone)

---

## 1. Brand Identity & Positioning

- **Brand:** Coach Rise
- **Tagline:** `Your Brand. Your Website. Your System.`
- **Primary Positioning:** A Specialized Web Design Studio for Fitness, Wellness & Health Businesses.
- **Primary CTA:** `Start Your Project`
- **Primary Objective:** Convert visitors arriving from Instagram (especially via Instagram's in-app browser) and other channels into qualified project inquiries.
- **Target Audiences:**
  1. Personal Trainers & Fitness Coaches
  2. Online Coaching Businesses
  3. Gyms & Fitness Centers
  4. Boutique Fitness & Sports Studios
  5. Wellness Businesses & Wellness Coaches
  6. Health Clinics & Healthcare Service Providers

---

## 2. Strict Project Separation Rule

- This workspace (`coach-rise-studio`) is **completely independent** from `coach-rise-trainer`, `coach-rise-agency-reel`, `coach-rise-rdwan-portfolio`, `lpg-fitness`, `move-by-k`, and all other directories under `C:\Users\R.F\.gemini\antigravity\scratch\`.
- Never modify, overwrite, or repurpose files in any other workspace.
- Verified original brand and concept assets were copied untouched from `coach-rise-agency-reel/assets/` into `public/images/` and `app/`.

---

## 3. Implemented Technical Foundation (Phase 1)

- **Framework:** Next.js App Router (`next@15.5.29`, `react@19.3.1`, `react-dom@19.3.1`)
- **Language:** JavaScript & JSX only (**no TypeScript**)
- **Styling:** Tailwind CSS v4 (`tailwindcss@4.3.5`, `@tailwindcss/postcss@4.3.5`) using CSS-first `@theme inline` tokens in `app/globals.css`
- **Linting:** ESLint v9 flat config (`eslint@9.39.5`, `@eslint/js`, `@next/eslint-plugin-next@15.5.29`, `eslint-plugin-react-hooks@5.2.0`) — zero TypeScript lint dependencies
- **Typography (`next/font/google`):** `Bricolage Grotesque` (500, 600, 700), `DM Sans` (400, 500, 600), `JetBrains Mono` (400, 500)
- **Icon System & No-Emoji Rule:** **No emojis or decorative Unicode pictographs are permitted in the website UI. Use Lucide React (`lucide-react@1.89.0`) or clean inline SVG for icons.**
- **Root Architecture:**
  - `app/layout.jsx`, `app/globals.css`, `app/page.jsx` (composes `Navbar` + `HeroSection`), `app/icon.jpg`, `app/apple-icon.jpg`
  - `components/ui/`: `BrandLogo.jsx`, `Container.jsx`, `Button.jsx`, `SectionIndex.jsx`, `Reveal.jsx`
  - `components/navigation/`: `Navbar.jsx`, `MobileNav.jsx` (portaled modal drawer with focus trap, scroll lock, and Lucide `Menu`/`X` icons)
  - `components/sections/`: `HeroSection.jsx`, `HeroVisual.jsx` (single unified custom web architecture visual — pure Server Component, zero fictional client websites or switchers)
  - `data/siteContent.js`: brand, navigation, and Hero copy constants
  - `public/images/brand/`: `logo-cr-tight.png`, `logo-clean.png`, `logo-source.jpg`
  - `public/images/concepts/`: `gym-studio.jpg`, `health-clinic.jpg`, `wellness-coaching.jpg`
- **Future Planned Dependencies:** `libphonenumber-js` (`libphonenumber-js/min`) will be installed in Phase 6 when building the Project Inquiry form and `/api/inquiry`.

---

## 4. Required Environment Variables (Phase 6+)

Defined with placeholders only in `.env.example` (`.env*` secrets excluded via `.gitignore`):

| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `TELEGRAM_BOT_TOKEN` | Server-only | Telegram Bot API token used by `app/api/inquiry/route.js` |
| `TELEGRAM_CHAT_ID` | Server-only | Destination Telegram chat/channel ID for inquiry alerts |

---

## 5. Documentation Map

- `PROJECT_CONTEXT.md` — High-level project overview and technical foundation (this file)
- `AGENTS.md` — Rules, workflow gates, and guardrails for all agents
- `AI_HANDOFF.md` — Current state, completed phases, and exact next actions
- `docs/DESIGN_SYSTEM.md` — Visual identity, exact color tokens, typography, motion, and asset locations
- `docs/CONTENT_STRATEGY.md` — Brand voice, 9-section copy hierarchy, and authenticity rules
- `docs/FORM_SPECIFICATION.md` — Inquiry form schema, unified country-code phone field, Instagram validation, and Telegram API contract
- `docs/PROJECT_STATUS.md` — Phase tracker and readiness checklists
- `docs/DECISIONS.md` — Architectural and creative decision log (ADRs)
- `docs/CHANGELOG.md` — Chronological log of project milestones and updates
- `docs/TESTING_REPORT.md` — Viewport, accessibility, functional, and build verification records
