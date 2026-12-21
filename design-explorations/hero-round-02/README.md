# COACH RISE — Hero Creative Art Direction Exploration (Round 02)

**Status:** Exploration & Prototyping Only (Zero Production App Files Modified)  
**Skills Activated:** `frontend-design` · `coach-rise-art-direction` · `ui-ux-pro-max`  
**Brand Precedence:** Coach Rise approved palette (`#060D14`, `#09121C`, `#101D2C`, `#1E2F42`, `#F6F7F5`, `#FFFFFF`, `#E2E5E0`, `#1D4ED8`, `#3B82F6`, `#60A5FA`), typography (`Bricolage Grotesque`, `DM Sans`, `JetBrains Mono`), approved copy, and permanent no-emoji policy.

---

## 1. Self-Contained Browser Prototypes

All three prototypes are standalone HTML/CSS/JS files with zero external script dependencies and zero modifications to the production Next.js application:

1. **`concept-a-kinetic-3d.html` — Concept A: Kinetic 3D Identity (*"The Architectural Monolith"*)**
   - Custom real-time 3D procedural sculpture: 9 interlocking obsidian/slate architectural slabs + 1 luminous Alabaster Paper center slab rotating around a Cobalt core beam with directional key lighting, cobalt rim lighting, specular highlights, pointer/touch orbital camera physics, and 3 interactive 3D geometry morph states (`01 Your Brand.` -> *Identity Core*, `02 Your Website.` -> *Spatial Planes*, `03 Your System.` -> *Kinetic Engine*).
2. **`concept-b-motion-graphics.html` — Concept B: Experimental Motion Graphics (*"Kinetic Type & Architectural Aperture"*)**
   - Graphic-design-led kinetic poster featuring choreographed masked-slit typographic reveals, a sweeping dual-polarity Alabaster shutter ribbon (`Your Brand. Your Website. Your System.`) inverting text in real time via `clip-path`, a custom pointer-reactive animated SVG architectural compass/reticle, CTA hover lock-on response, and an accessible `Pause / Play Motion` control.
3. **`concept-c-hybrid-experience.html` — Concept C: Hybrid Immersive Experience (*"Dimensional Studio Engine"*)**
   - Fuses a real-time 3D perspective architectural elevation terrain, a suspended 3-plane 3D faceted architectural prism (Obsidian + Alabaster Paper + Cobalt core), masked-slit parallax display typography, and a tactile Ink & Paper lower conversion dock where `01 Your Brand.` / `02 Your Website.` / `03 Your System.` morphs both the 3D prism and the underlying 3D terrain while the `#F6F7F5` Alabaster Paper plinth anchors `Start Your Project` and `Explore Our Approach`.

### How to Inspect Locally
Serve this directory with any static server (e.g., `python -m http.server 3022 --directory design-explorations/hero-round-02`) and open each HTML file in a browser, or double-click the `.html` files directly.

---

## 2. How the Three Skills Guided This Exploration

- **`coach-rise-art-direction` (Brand Authority):** Locked the exact palette, restrained cobalt usage, typography families, approved copy/anchors, Lucide-style inline SVG arrows (zero emojis), and mobile-first touch/contrast discipline.
- **`frontend-design`:** Pushed each prototype to commit to one unmistakable, non-templated visual centerpiece (bespoke 3D architectural monolith, sweeping dual-polarity kinetic shutter + vector compass, and dimensional 3D terrain + Ink/Paper conversion dock) rather than generic agency mockups, stock photos, or empty whitespace.
- **`ui-ux-pro-max` (Local Searches):**
  - `--domain style "3D motion-driven kinetic spatial"` -> informed GPU-accelerated layered parallax (3–5 layers), crisp `300–400ms` transitions, and mandatory `prefers-reduced-motion` static fallbacks.
  - `--stack threejs "lighting performance mobile shader"` -> informed normalized mouse + touch input handling (`pointermove` + `touchmove`), strict geometry/particle budgets for mobile 60fps, and choosing lightweight shading over unnecessary heavy PBR pipelines.
  - `--domain gsap "hero kinetic typography reveal"` -> informed disciplined masked-slit stagger timing (`< 8` children, `expo`/`studio` curves) and immediate final-state rendering under reduced motion.

---

## 3. 10-Criteria Comparative Evaluation (1–5 Scale)

| Evaluation Criterion | Concept A: Kinetic 3D Identity | Concept B: Experimental Motion Graphics | Concept C: Hybrid Immersive Experience |
| :--- | :---: | :---: | :---: |
| **1. Visual Impact** | **4.5 / 5** | **4.0 / 5** | **5.0 / 5** |
| **2. Originality** | **4.5 / 5** | **4.5 / 5** | **5.0 / 5** |
| **3. Premium Perception** | **5.0 / 5** | **4.0 / 5** | **5.0 / 5** |
| **4. Brand Relevance** | **4.5 / 5** | **4.0 / 5** | **5.0 / 5** |
| **5. Memorability** | **5.0 / 5** | **4.0 / 5** | **5.0 / 5** |
| **6. Typography & Composition** | **4.5 / 5** | **4.5 / 5** | **4.5 / 5** |
| **7. Motion Quality** | **5.0 / 5** | **4.5 / 5** | **5.0 / 5** |
| **8. Mobile Experience** | **4.5 / 5** | **4.5 / 5** | **4.0 / 5** *(fixable)* |
| **9. Technical Feasibility** | **4.5 / 5** | **5.0 / 5** | **4.5 / 5** |
| **10. Performance Considerations** | **4.5 / 5** | **5.0 / 5** | **4.5 / 5** |
| **Total Score** | **46.5 / 50** | **44.0 / 50** | **47.5 / 50** |

---

## 4. Recommended Creative Direction

### Recommendation: **Concept C — Hybrid Immersive Experience** *(incorporating Concept A's 9-slab sculptural richness)*

**Why Concept C has the strongest creative potential:**
1. **Unmistakable Studio Signature:** It combines real-time 3D dimensional depth (architectural elevation terrain + suspended obsidian/alabaster/cobalt prism), choreographed masked-slit typography, AND Coach Rise's high-contrast Ink & Paper conversion plinth — delivering both dramatic visual ambition and immediate commercial clarity.
2. **Cohesive Brand Storytelling:** The interactive `01 Your Brand.` / `02 Your Website.` / `03 Your System.` dock physically transforms the 3D architectural world in real time while keeping `#1D4ED8` **`Start Your Project`** locked on a high-contrast `#F6F7F5` Alabaster surface that bridges seamlessly into Section 02 (*The Challenge*).
3. **Production Upgrade Path:** During production implementation, replacing Concept C's 3-slab prism with Concept A's richer 9-slab helical architectural monolith (hovering above Concept C's 3D terrain) creates an even stronger sculptural silhouette while keeping the exact same lightweight zero-dependency Canvas 2D engine.

**Trade-offs to Manage in Production:**
- **Mobile above-the-fold height:** On `390×844` and `375×667` mobile, the prototype's vertical stack pushes the primary CTA to the lower edge of the first viewport. In production, compacting the mobile 3D stage to `210px–225px` and tightening dock padding brings `Start Your Project` cleanly above the fold on `390px` while preserving the dramatic 3D opening.

---

## 5. Production Technical Feasibility Assessment

| Dimension | Assessment |
| :--- | :--- |
| **Canvas 2D vs. WebGL / Three.js / R3F** | **Custom Canvas 2D 3D Engine is strongly recommended over Three.js / R3F.** Both Concept A and Concept C achieve crisp, specular-lit 3D perspective geometry at 60fps using **~4 KB of zero-dependency vanilla JS** — avoiding Three.js's `~150–180 KB` gzipped bundle, WebGL context-loss issues on iOS Instagram in-app browsers, and GPU warm-up stutter. (Three.js/WebGL would only be justified if photorealistic PBR textures, environment maps, or post-processing bloom were required.) |
| **Next.js App Router Integration** | Isolate the `<canvas>` + mode controls in a single leaf `"use client"` component (`HeroCanvas.jsx`), keeping the Hero headline, copy, and CTAs server-rendered for instant SSR/SEO and fast LCP. |
| **Mobile & Instagram In-App Performance** | Cap `devicePixelRatio` at `2`, reduce terrain grid density (`16×10` mobile vs. `26×14` desktop), pause `requestAnimationFrame` via `IntersectionObserver` when scrolled offscreen (`document.hidden` / out of viewport), and support passive `touchmove`. |
| **Accessibility & Reduced Motion** | Honor `prefers-reduced-motion: reduce` by rendering a crisp static 3D architectural keyframe with instant state switching on button click; provide full keyboard focus rings and `aria-pressed` semantics on the 3 mode controls; ensure `>= 48px` touch targets. |

---

## 6. Browser QA Results & Observed Limitations

Inspected all three prototypes on `http://localhost:3022` across `1440×900`, `1024×768`, `390×844`, and `375×667` (12 screenshots):
- **Console / Network Errors:** `0` across all 3 prototypes.
- **Horizontal Overflow:** `0` across all 12 viewport checks.
- **Interactive Mode Switching:** Verified on Concept A and Concept C (`02 Your Website.`) with `0` errors.
- **Limitations Noted for Production Polish:**
  1. **Concept B shutter alignment:** In the prototype, the sweeping Alabaster shutter's inner container padding slightly shifts `"Your System."` by ~12px relative to the dark base layer; in production, both layers should share identical `inset-0` container geometry.
  2. **Concept C mobile CTA fold position:** On `390×844` and `375×667`, the primary CTA sits near/just below the initial fold due to the combined height of the `270px` 3D canvas + 4-line headline + mode dock; tightening mobile vertical rhythm resolves this cleanly.
  3. **Prototype Header Mark:** Prototypes use a stylized `CR` box mark to stay self-contained without touching production assets; production will continue using the verified `BrandLogo.jsx` (`/images/brand/logo-cr-tight.png`).
