# COACH RISE — Content Strategy & 9-Section Architecture

**Brand:** Coach Rise  
**Tagline:** `Your Brand. Your Website. Your System.`  
**Positioning:** A Specialized Web Design Studio for Fitness, Wellness & Health Businesses  
**Primary CTA:** `Start Your Project`  
**Language:** Natural, clear, internationally understandable English. No exaggerated marketing claims, no hype, no artificial buzzwords.

---

## 1. Authenticity & Conversion Guardrails

1. **No Portfolio Grid & No Fictional Client Websites:** The site does not include a traditional portfolio grid or fictional client website switchers.
2. **No Fabricated Proof:** Zero invented client projects, fake testimonials, made-up customer logos, fabricated metrics, or invented delivery/pricing guarantees.
3. **Custom-First Positioning:** The Hero visual communicates bespoke web architecture (`Custom Web Architecture` — Desktop + Mobile system) rather than predefined templates.
4. **No Emojis:** Zero emojis or decorative Unicode pictographs anywhere in website copy or UI controls; use Lucide React SVG icons where needed.
5. **Conversion Funnel:** Strategic, calm CTA placements guide visitors to `#inquiry` (Section 08). No booking calendar or scheduler.

---

## 2. Nine-Section Content Hierarchy

### Section 01 — Hero (Dark `#09121C`)
- **Eyebrow:** `01 / SPECIALIZED WEB DESIGN STUDIO`
- **H1:** `Your Business Deserves a Website That Works as Hard as You Do.`
- **Supporting Copy:** `We create custom websites for fitness coaches, personal trainers, gyms, fitness studios, wellness brands, and health clinics.`
- **Primary CTA:** `Start Your Project` → `#project-inquiry`
- **Secondary CTA:** `Explore Our Approach` → `#capabilities`
- **Studio Anchor:** `Your Brand. Your Website. Your System.`
- **Visual Composition (Right Column on Desktop / Simplified Single Frame on Mobile):**
  - Single art-directed studio presentation (`HeroVisual.jsx`): warm gallery-paper (`#FAF9F6`) desktop website presentation (`YOUR BRAND`, `CUSTOM WEBSITE DESIGN`, `Built Around Your Business.`, refined strength studio photography `gym-studio.jpg`, and `01 Brand Identity / 02 Standout Offer / 03 Direct Inquiry` pillars) with a deliberately overlapping non-obstructing mobile companion (`DESIGNED FOR YOUR AUDIENCE`) on tablet/desktop (`>= 640px`), and simplified to a single crisp editorial frame on mobile (`< 640px`). Zero wireframe bars, zero fictional client projects, zero template switchers, zero emojis.

### Section 02 — The Challenge (Light `#F6F7F5`)
- **Purpose:** Articulate why relying solely on Instagram bios, DMs, and scattered links limits how professionally a business presents its services — without attacking Instagram.
- **Structure:** Sticky editorial thesis on the left + clean structural comparison on the right (*Social-Only Presence* vs. *Dedicated Brand Website System*).

### Section 03 — Who We Work With (Dark `#09121C`)
- **Purpose:** Clearly communicate Coach Rise's sector focus across 4 distinct audience pillars (covering all 6 target sub-audiences):
  1. `01` **Fitness Coaches & Personal Trainers** (including online coaching businesses)
  2. `02` **Gyms & Fitness Studios** (gyms, fitness centers, boutique fitness & sports studios)
  3. `03` **Wellness Businesses** (nutrition, holistic wellness, recovery & lifestyle coaching)
  4. `04` **Health Clinics** (physiotherapy, sports medicine, healthcare service providers)
- **Structure:** Interactive 4-row editorial index paired with a framed editorial visual stage on desktop; clean expandable editorial panels on mobile.

### Section 04 — What We Build (Light `#FFFFFF`)
- **Purpose:** Communicate actual studio capabilities through business value rather than generic technical feature lists.
- **Capabilities Covered:**
  - Custom Website Design & Development
  - Brand-Aligned Digital Experiences
  - Services & Programs Presentation
  - Results & Proof Architecture
  - Lead Generation & Inquiry Systems
  - Responsive Mobile-First Experiences
- **Structure:** Interactive **Website System Blueprint** (modular conceptual interface highlighting each capability's role) paired with concise business-value explanations.

### Section 05 — Why Coach Rise (Light `#F6F7F5`)
- **Purpose:** Communicate working principles of a specialized studio without hype or generic card grids.
- **Principles (Swiss Monograph Ledger — 6 hairline-separated rows):**
  1. `01` Built Around Your Brand
  2. `02` Designed for Your Audience
  3. `03` Responsive by Design
  4. `04` Clear Customer Journeys
  5. `05` Custom, Not Cookie-Cutter
  6. `06` Focused on Your Business Goals

### Section 06 — Our Process (Dark `#09121C`)
- **Purpose:** Make collaboration clear, calm, and predictable in 4 stages:
  - `01 — Discover`: Understand the business, brand, audience, and requirements.
  - `02 — Design & Build`: Create a custom website based on the agreed direction.
  - `03 — Review & Refine`: Collect feedback and make the agreed adjustments.
  - `04 — Launch`: Prepare and publish the finished website.

### Section 07 — Frequently Asked Questions (Light `#FFFFFF`)
- **Purpose:** Answer practical pre-inquiry questions transparently without inventing fixed commercial policies, guarantees, or delivery timelines:
  1. How is pricing structured?
  2. How long does a website project typically take?
  3. Is every website custom-designed for my brand?
  4. Will the website work smoothly on mobile and Instagram's browser?
  5. What materials do I need before we start?
  6. What about updates and ongoing maintenance after launch?
  7. How do we get started?

### Section 08 — Project Inquiry (Dark `#09121C` + `#101D2C` Form Surface)
- **H2:** `Let's Build Something Great Together.`
- **Supporting Copy:** `Tell us about your business and what you have in mind. We'll get in touch to discuss your project.`
- **Form:** 6 required fields + 1 optional field (see `docs/FORM_SPECIFICATION.md` for complete specification).
- **Submit Button:** `Submit Project Inquiry`

### Section 09 — Footer (Deepest `#060D14`)
- Coach Rise `CR` original logo mark + wordmark
- Short brand description & tagline (`Your Brand. Your Website. Your System.`)
- Navigation links (`The Challenge`, `Who We Work With`, `What We Build`, `Our Process`, `FAQ`, `Start Your Project`)
- Instagram link & contact information (using clean configurable values in `src/data/siteContent.js`)
- Copyright notice (`© {year} Coach Rise. All rights reserved.`)
