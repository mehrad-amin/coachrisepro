# COACH RISE — Agent Operating Rules (`AGENTS.md`)

All agents working in `C:\Users\R.F\.gemini\antigravity\scratch\coach-rise-studio` must follow these rules strictly.

---

## 1. Hard Technical Constraints

1. **JavaScript & JSX Only:** Never add TypeScript (`.ts`, `.tsx`, `tsconfig.json`).
2. **Next.js App Router + Tailwind CSS v4:** Root-level `app/`, `components/`, `data/`, `lib/`, `public/` structure with `@/*` path alias in `jsconfig.json`. Keep all design tokens in `app/globals.css` using Tailwind v4 `@theme inline`.
3. **Minimal Dependencies:** Avoid unnecessary UI libraries and heavy animation libraries. Approved dependencies: `lucide-react` (vector icon system) and `libphonenumber-js` (planned for Phase 6).
4. **Workspace Isolation:** Never modify files inside `coach-rise-trainer`, `coach-rise-agency-reel`, `coach-rise-rdwan-portfolio`, `lpg-fitness`, `move-by-k`, or any sibling project under `C:\Users\R.F\.gemini\antigravity\scratch\`.
5. **Workspace Tracing Root:** Preserve `outputFileTracingRoot: __dirname` in `next.config.mjs` so Next.js does not infer an outer lockfile outside this workspace.

---

## 2. Hard Creative, Authenticity & Icon Rules

1. **No Portfolio Grid & No Fictional Client Websites:** Do not build a traditional client portfolio grid and do not display fictional client website concepts or template switchers in the Hero.
2. **No Invented Proof:** Never fabricate client names, testimonials, customer logos, performance statistics, or fixed delivery/pricing guarantees.
3. **No Emojis Policy (Permanent, Project-Wide):** **No emojis or decorative Unicode pictographs are permitted in the website UI. Use Lucide React (`lucide-react`) or clean inline SVG for icons.** Never use Unicode arrows (`→`, `←`, `➜`) or pictographs as interface graphics; standard typographic punctuation is permitted.
4. **Original Logo Integrity:** Use `/images/brand/logo-cr-tight.png` via `BrandLogo.jsx` (`next/image`). Do not redraw or approximate the logo as an ad-hoc SVG.
5. **Anti-AI-Cliché Standard:** No glassmorphism, no floating gradient blobs, no neon colors, no repetitive rounded card grids, no pill-button overload, no generic icon-in-circle patterns.
6. **Anchor Target Contract (Implemented in Phase 2 Navbar):** Future sections must match the existing Navbar/Hero anchors: `#who-we-serve`, `#capabilities`, `#process`, `#faq`, and `#project-inquiry`.

---

## 3. Hard Inquiry Form & Security Rules (Phase 6)

1. **Exact Field Requirements:** 6 required fields (`Full Name`, `Business Name`, `Email Address`, `Business Type`, `Mobile / WhatsApp Number`, `Instagram Profile`) + 1 optional field (`Project Description`).
2. **Unified Phone Field:** Integrated country calling-code selector inside the phone input; never hardcoded to `+1` as the only option.
3. **No Booking Calendar:** Do not add scheduling widgets.
4. **Server-Side Telegram Only:** `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` must never reach client bundles.
5. **Honest Success State:** Render success UI strictly after `/api/inquiry` confirms real Telegram delivery.

---

## 4. Phased Development Workflow & Approval Gates

1. **Never Skip Phases:** Develop strictly section-by-section per `docs/PROJECT_STATUS.md`.
2. **Verification After Every Phase:**
   - Run `npm run lint` and `npm run build` (must pass with 0 errors).
   - Inspect in a real browser across `375px`, `390px`, `430px`, `768px`, `1024px`, and `1440px`.
   - Update `docs/PROJECT_STATUS.md`, `docs/CHANGELOG.md`, `docs/TESTING_REPORT.md`, and `AI_HANDOFF.md`.
3. **Approval Gate:** Stop after each phase, present a structured report, and wait for explicit user approval before beginning the next phase.
