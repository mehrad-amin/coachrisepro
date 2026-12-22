# Coach Rise — Complete Website Content Master Export

- **Website URL:** https://coachrisepro.com
- **Date of Extraction:** 2026-12-22
- **Project Version:** `coach-rise-studio` v0.1.0 (Git commit `3c2aaa7`, plus local mobile navigation typography fix and Round 06 Conversion & Content Refinement)
- **Source Basis:** Extracted directly and verbatim from the current source implementation (`data/siteContent.js`, `app/layout.jsx`, `app/page.jsx`, `app/api/inquiry/route.js`, `components/navigation/*`, `components/sections/*`, `components/ui/*`, `lib/inquiryValidation.js`, and `lib/telegram.js`).
- **Editorial Note:** This document reflects the exact current website implementation. **No editorial rewriting, copy improvements, or summarizations have been performed.** Punctuation, capitalization, em-dashes, and content order are preserved verbatim.

---

## A. Brand and Website Identity

- **Brand Name:** `Coach Rise`
- **Main Tagline:** `Your Brand. Your Website. Your System.`
- **Brand Positioning Statement** *(defined in `SITE_BRAND.positioning`; not directly rendered in visible page sections)*:
  `A Specialized Web Design Studio for Fitness, Wellness & Health Businesses.`
- **Primary CTA Label** *(defined in `SITE_BRAND.primaryCta`, `NAV_CTA.label`, and `HERO_CONTENT.primaryCta.label`)*:
  `Start Your Project`
- **Website Title / SEO Title (`<title>`):**
  `Coach Rise | Websites for Fitness, Wellness & Health Businesses`
- **Meta Description:**
  `Coach Rise creates custom websites for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.`
- **Footer Brand Description:**
  `Specialized web design studio building custom digital systems for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.`
- **Structured Data (`Organization.description`):**
  `Coach Rise creates custom websites for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.`

---

## B. Main Navigation

### Desktop Navigation (`components/navigation/Navbar.jsx`)
- **Brand Wordmark Link (`#top`):** `Coach Rise`
- **Primary Navigation Labels (in order):**
  1. `Who We Work With` (`#who-we-serve`)
  2. `What We Build` (`#capabilities`)
  3. `Process` (`#process`)
  4. `FAQ` (`#faq`)
- **Navigation Primary CTA:** `Start Your Project` (`#project-inquiry`)

### Mobile Navigation Drawer (`components/navigation/MobileNav.jsx`)
- **Drawer Header Brand Wordmark Link (`#top`):** `Coach Rise`
- **Mobile Primary Navigation Labels (with displayed numeric index, in order):**
  1. `Who We Work With` — `1` (`#who-we-serve`)
  2. `What We Build` — `2` (`#capabilities`)
  3. `Process` — `3` (`#process`)
  4. `FAQ` — `4` (`#faq`)
- **Drawer Primary CTA:** `Start Your Project` (`#project-inquiry`)
- **Drawer Footer Tagline** *(styled uppercase via CSS)*: `Your Brand. Your Website. Your System.`

### Footer Navigation (`components/sections/FooterSection.jsx`)
- **Column Heading:** `NAVIGATION`
- **Footer Navigation Labels (in order):**
  1. `The Challenge` (`#challenge`)
  2. `Who We Work With` (`#who-we-serve`)
  3. `What We Build` (`#capabilities`)
  4. `Our Process` (`#process`)
  5. `FAQ` (`#faq`)
  6. `Start Your Project` (`#project-inquiry`)

---

## C. Hero Section (`#top`)

### Top Architectural Datum Rail
- **Section Index:** `1`
- **Divider:** `/`
- **Eyebrow:** `SPECIALIZED WEB DESIGN STUDIO`
- **Sectors Metadata** *(visible on `sm` / `>= 640px` and above)*: `FITNESS / WELLNESS / HEALTH`

### Brand Mark & Main Focal Composition
- **Brand Wordmark:** `Coach Rise`
- **Main Headline (`<h1>`):**
  `Your Business Deserves a Website That Works as Hard as You Do.`
  - *Line break structure (`HERO_CONTENT.headlineLines`, rendered as block lines on `md` / `>= 768px` and above):*
    - Line 1: `Your Business Deserves`
    - Line 2: `a Website That Works`
    - Line 3: `as Hard as You Do.`
- **Supporting Paragraph:**
  `We create custom websites for fitness coaches, personal trainers, gyms, fitness studios, wellness brands, and health clinics.`
- **Primary CTA:** `Start Your Project` (`#project-inquiry`)
- **Secondary CTA:** `See What We Build` (`#capabilities`)
- **Payment Reassurance Microcopy:** `No Payment Until You're 100% Satisfied.`

### Bottom Rail
- **Tagline:** `Your Brand. Your Website. Your System.`
- **Interaction Cue (Desktop, `md` / `>= 768px` and above):** `MOVE YOUR CURSOR TO CLEAR THE GLASS`
- **Interaction Cue (Mobile / `< 768px`):** `TOUCH & DRAG TO CLEAR THE GLASS`

### Ambient Background Overlay Copy *(Desktop `md` / `>= 768px` and above, low-opacity architectural rail)*
- **Top Label:** `COACH RISE / DIGITAL ARCHITECTURE`
- **Middle Label:** `SURFACE 1 / BEYOND THE FOG`
- **Middle Microcopy:** `Websites built around your business, your audience, and what makes your brand different.`
- **Bottom Label:** `BUILT AROUND YOUR BRAND`

---

## D. Challenge Section (`#challenge`)

- **Section Index:** `2`
- **Eyebrow:** `THE CHALLENGE`
- **Heading (`<h2>`):**
  `Your Social Presence Starts the Conversation. Your Website Takes It Further.`
- **Lead Paragraph:**
  `Social media is where people discover your work, connect with your energy, and begin a conversation. A dedicated website gives those visitors a clear, structured place to understand your services, explore your expertise, and take the next step without confusion.`
- **Supporting Note:**
  `Rather than repeating an Instagram profile, your website brings your entire brand experience together in one place you own.`

### Comparison Column 1
- **Label:** `SOCIAL MEDIA ALONE`
- **Title (`<h3>`):** `Strong for Discovery`
- **Points:**
  1. **Fast-Moving Content**
     `Posts and reels introduce people to your brand, though key service details quickly scroll out of view.`
  2. **Unstructured Inquiries**
     `Questions and serious requests often land in the same DM thread without the context you need.`
  3. **Shared Platform Format**
     `Profiles follow one standard layout, leaving limited room to reflect what makes your business distinct.`
  4. **Scattered Next Steps**
     `Visitors often tap through multiple bio links, forms, or PDFs before finding the right way to reach out.`

### Comparison Column 2
- **Label:** `DEDICATED BRAND WEBSITE`
- **Title (`<h3>`):** `Built to Take It Further`
- **Points:**
  1. **Clear Service Structure**
     `Programs, coaching offers, and treatments are organized clearly so visitors know what fits them.`
  2. **Structured Direct Inquiry**
     `Interested clients share the right details upfront, helping every conversation start with clarity.`
  3. **Cohesive Brand Experience**
     `Typography, layout, imagery, and pacing work together to reflect the quality of your studio or practice.`
  4. **Smooth Mobile Journey**
     `Built for people tapping through from Instagram on their phone so exploring and inquiring feels effortless.`
- **Column CTA:** `Build Your Website` (`#project-inquiry`)

---

## E. Who We Work With (`#who-we-serve`)

- **Section Index:** `3`
- **Eyebrow:** `WHO WE WORK WITH`
- **Heading (`<h2>`):**
  `Built Exclusively for Fitness, Wellness, and Health Businesses.`
- **Introduction:**
  `We focus solely on brands that help people move, recover, train, and live better. That specialization shapes how we structure offers, language, and client journeys.`
- **Desktop Photography Stage Overlay Labels:**
  - Left badge template: `SECTOR {sector.index}` *(renders `SECTOR 1`, `SECTOR 2`, `SECTOR 3`, `SECTOR 4`)*
  - Right badge: `CUSTOM ARCHITECTURE`

### Categories (in exact order)

#### 1. Fitness Coaches & Personal Trainers
- **Index:** `1`
- **Category Name:** `Fitness Coaches & Personal Trainers`
- **Subtitle:** `In-person trainers & online coaching businesses`
- **Description:**
  `For independent coaches and online coaching teams who want a website that reflects their methodology, explains how coaching works, and turns followers into serious applicants.`
- **Focus Areas:**
  - `1-on-1 & online coaching structure`
  - `Clear methodology & client expectations`
  - `Direct application & inquiry capture`

#### 2. Gyms & Fitness Studios
- **Index:** `2`
- **Category Name:** `Gyms & Fitness Studios`
- **Subtitle:** `Training facilities, gyms & boutique sports studios`
- **Description:**
  `For strength gyms, conditioning facilities, Pilates and movement studios that need an authoritative digital presence showcasing the space, training environment, and membership pathways.`
- **Focus Areas:**
  - `Facility atmosphere & visual presence`
  - `Programs, classes & membership clarity`
  - `Local discovery & direct trial inquiries`

#### 3. Wellness Businesses
- **Index:** `3`
- **Category Name:** `Wellness Businesses`
- **Subtitle:** `Nutrition, holistic wellness, recovery & lifestyle brands`
- **Description:**
  `For nutritionists, recovery studios, and holistic wellness practices seeking a refined, grounded website that communicates trust without visual clutter or generic templates.`
- **Focus Areas:**
  - `Calm, editorial brand presentation`
  - `Service & consultation positioning`
  - `Mobile-first reading & inquiry flow`

#### 4. Health Clinics
- **Index:** `4`
- **Category Name:** `Health Clinics`
- **Subtitle:** `Physiotherapy, sports medicine & healthcare providers`
- **Description:**
  `For physiotherapy practices, sports medicine clinics, and specialized health providers who require clinical credibility paired with modern, approachable patient navigation.`
- **Focus Areas:**
  - `Treatment & specialist clarity`
  - `Patient trust & calm visual hierarchy`
  - `Frictionless consultation requests`

---

## F. What We Build (`#capabilities`)

- **Section Index:** `4`
- **Eyebrow:** `WHAT WE BUILD`
- **Heading (`<h2>`):**
  `Every Website Is Engineered as a Cohesive Brand System.`
- **Introduction:**
  `Rather than assembling disconnected pages from a theme, we design and build each layer of your website so identity, clarity, and inquiry conversion reinforce one another.`

### Shared Architectural Panel & Card Labels
- **Desktop Active Header Template:** `{selected.code} / ACTIVE LAYER` *(e.g., `SYS / 1 / ACTIVE LAYER`)*
- **Desktop Blueprint Badge:** `SYSTEM BLUEPRINT`
- **Role Label:** `ROLE IN SYSTEM`
- **Outcome Label:** `BUSINESS OUTCOME`
- **Section CTA (Desktop panel & Mobile carousel cards):** `Discuss Your Project` (`#project-inquiry`)

### Mobile Carousel Visible Labels & Controls (`< 1024px`)
- **Top Rail Position Counter Template:** `{formattedCurrent} / {formattedTotal}` *(renders `1 / 6` through `6 / 6`)*
- **Top Rail Active Code:** `{activeItem.code}` *(renders `SYS / 1` through `SYS / 6`)*
- **Card Top Right Counter Template:** `{cardNumber} / {formattedTotal}` *(renders `1 / 6` through `6 / 6`)*
- **Navigation Buttons:** Icon-only Previous / Next buttons *(see Section M for accessible `aria-label` strings)*

### Six Capabilities (in exact order)

#### 1. Custom Website Design & Development
- **Code:** `SYS / 1`
- **Title:** `Custom Website Design & Development`
- **Description:**
  `Bespoke visual direction and clean, fast front-end engineering crafted from scratch around your business — never forced into a recycled template.`
- **Role in System:** `Foundation Layer — Architecture, Performance & Visual Precision`
- **Business Outcome:** `A distinct digital presence you own completely.`

#### 2. Brand-Aligned Digital Experiences
- **Code:** `SYS / 2`
- **Title:** `Brand-Aligned Digital Experiences`
- **Description:**
  `Typography, color atmosphere, imagery direction, and pacing calibrated to match the real-world quality of your coaching, studio, or clinic.`
- **Role in System:** `Identity Layer — Tone, Visual Hierarchy & Restraint`
- **Business Outcome:** `Immediate credibility from the first scroll.`

#### 3. Services & Programs Presentation
- **Code:** `SYS / 3`
- **Title:** `Services & Programs Presentation`
- **Description:**
  `Clear structuring of your coaching programs, memberships, treatments, or packages so prospective clients immediately understand what fits them.`
- **Role in System:** `Clarity Layer — Offer Framing & Decision Support`
- **Business Outcome:** `Fewer repetitive questions and better-fit prospects.`

#### 4. Results & Proof Architecture
- **Code:** `SYS / 4`
- **Title:** `Results & Proof Architecture`
- **Description:**
  `Thoughtful, credible layouts prepared for your real client stories, credentials, environment photography, and methodology without noisy hype.`
- **Role in System:** `Trust Layer — Authentic Evidence & Authority`
- **Business Outcome:** `Quiet confidence that supports higher-value services.`

#### 5. Lead Generation & Inquiry Systems
- **Code:** `SYS / 5`
- **Title:** `Lead Generation & Inquiry Systems`
- **Description:**
  `Structured inquiry pathways with clean validation and instant notifications so serious prospects can reach you directly without friction.`
- **Role in System:** `Conversion Layer — Focused Inquiry Capture`
- **Business Outcome:** `Organized leads delivered straight to your workflow.`

#### 6. Responsive Mobile-First Experiences
- **Code:** `SYS / 6`
- **Title:** `Responsive Mobile-First Experiences`
- **Description:**
  `Deliberately composed mobile layouts tested across real phone viewports and Instagram's in-app browser, where most prospects first meet your brand.`
- **Role in System:** `Experience Layer — Touch Ergonomics & Fluid Viewports`
- **Business Outcome:** `Seamless reading and action on every screen size.`

---

## G. Why Coach Rise (`#why-coach-rise`)

- **Section Index:** `5`
- **Eyebrow:** `WHY COACH RISE`
- **Heading (`<h2>`):**
  `A More Thoughtful Approach to Every Project.`
- **Introduction:**
  `No unnecessary complexity. Just a focused website shaped around your business, your audience, and a clear path to launch.`

### Principles (in exact order)

1. **`1` — Built Around Your Brand**
   `Every website is shaped around your identity, services, audience, and business goals so it reflects the real standard of your work.`
2. **`2` — A Dedicated Online Presence**
   `Give visitors a focused home for your business rather than relying solely on social media profiles or generic link-in-bio pages.`
3. **`3` — A Clear Customer Journey**
   `Each section serves a clear purpose: helping visitors understand what you offer, trust your expertise, and take the next step.`
4. **`4` — A Thoughtful Review Process**
   `You explore a live preview of your website and request agreed refinements before any payment is required.`
5. **`5` — Lightweight by Design**
   `Focused, fast-feeling pages built for clean navigation and effortless browsing across mobile and desktop without unnecessary clutter.`
6. **`6` — A Personal, Direct Process**
   `Work directly with us from initial discovery to final delivery, with clear communication at every stage.`

---

## H. Our Process (`#process`)

- **Section Index:** `6`
- **Eyebrow:** `OUR PROCESS`
- **Heading (`<h2>`):**
  `A Clear, Structured Path from First Conversation to Launch.`
- **Introduction:**
  `Collaboration stays calm, transparent, and predictable — from initial discovery and a live preview to final approval before payment.`
- **Repeated Stage Badge Label:** `STAGE`

### Process Stages (in exact order)

#### Stage 1 — Discover
- **Index:** `1`
- **Badge:** `STAGE`
- **Title:** `Discover`
- **Summary:** `Understand your business, brand, services, and goals.`
- **Detail:** `We review your Instagram profile, services, audience, preferences, and any existing brand materials so the website starts from real clarity.`

#### Stage 2 — Design & Preview
- **Index:** `2`
- **Badge:** `STAGE`
- **Title:** `Design & Preview`
- **Summary:** `Build your custom website and share an initial demo preview.`
- **Detail:** `We design and develop your website around your brand identity, then share an initial preview link so you can explore the result before paying anything.`

#### Stage 3 — Review & Refine
- **Index:** `3`
- **Badge:** `STAGE`
- **Title:** `Review & Refine`
- **Summary:** `Collect your feedback and refine within the agreed scope.`
- **Detail:** `You review the preview across desktop and mobile and share any changes you want. We complete the agreed refinements until you're completely satisfied.`

#### Stage 4 — Approve & Launch
- **Index:** `4`
- **Badge:** `STAGE`
- **Title:** `Approve & Launch`
- **Summary:** `Confirm final approval, complete payment, and go live.`
- **Detail:** `Payment is requested only after your final approval. Once complete, your website is delivered on its final link, with optional custom domain setup arranged afterward if requested.`

---

## I. FAQ (`#faq`)

- **Section Index:** `7`
- **Eyebrow:** `FREQUENTLY ASKED QUESTIONS`
- **Heading (`<h2>`):**
  `Practical Answers Before You Reach Out.`
- **Introduction:**
  `Clear, straightforward details on previews, pricing, payment, revisions, and custom domains.`

### Questions and Complete Answers (in exact order)

1. **Q: `Is a custom website going to be expensive?`**
   **A:** `Not necessarily. We believe a professional website should be within reach for growing businesses. Our projects are priced thoughtfully, with a clear scope and no unnecessary extras. We'll discuss your needs and provide a clear quote before any work begins, so you know exactly what to expect.`

2. **Q: `When do I need to pay?`**
   **A:** `No Payment Until You're 100% Satisfied. We design and build your website, then share an initial preview link so you can explore it before paying anything. You can request the changes you need, and we'll refine the website within the agreed project scope until you're completely happy with the result. Payment is only required after your final approval.`

3. **Q: `How is pricing structured?`**
   **A:** `Every project is scoped individually based on your business needs, number of sections or pages, content readiness, and the features needed. After you submit an inquiry and we discuss your goals, we provide a clear written scope and quote before any work begins.`

4. **Q: `How do revisions and feedback work?`**
   **A:** `Once we share your initial website preview, you can review it thoroughly and share the changes you'd like. We complete the agreed revisions within the project scope before final approval and payment, so everything feels right before your website goes live.`

5. **Q: `How is my website delivered, and what about a custom domain?`**
   **A:** `Your initial preview is shared through a demo link so you can explore the website and request agreed refinements before paying. After your final approval and payment, the finished website is delivered through its final live link. If you would like a custom domain, we can arrange its activation and connection after payment; any domain registration or related domain costs are handled separately.`

6. **Q: `How long does a website project typically take?`**
   **A:** `Timelines depend on the size of the website, custom design requirements, and how quickly brand materials and feedback are ready. We outline realistic milestones together during the Discover stage so you always know what comes next.`

7. **Q: `Is every website custom-designed for my brand?`**
   **A:** `Yes. We do not resell pre-made themes or force your business into a generic template. Each website's visual direction, layout structure, and messaging hierarchy are tailored to your brand and the clients you serve.`

8. **Q: `Will the website work smoothly on mobile and Instagram's browser?`**
   **A:** `Yes. Because many fitness, wellness, and health clients first tap a link from Instagram, we design and test mobile viewports deliberately — checking legibility, screen fit and smooth scrolling, touch targets, and form usability on real phone screen sizes.`

9. **Q: `What materials do I need before we start?`**
   **A:** `You do not need everything finalized before reaching out. We review your existing Instagram profile along with any logos, brand colors, photos, or notes about your services, and during the Discover stage we clarify anything else needed.`

10. **Q: `What about updates and ongoing maintenance after launch?`**
    **A:** `Once your website launches, we can discuss the level of ongoing support or periodic updates that makes sense for your business — whether you need occasional content adjustments or future section expansions as your services evolve.`

11. **Q: `How do we get started?`**
    **A:** `Fill out the Project Inquiry form below with your business details and a brief note on what you have in mind. We review every inquiry personally and follow up directly to discuss next steps.`

---

## J. Project Inquiry (`#project-inquiry`)

### Section Header & Trust Panel
- **Section Index:** `8`
- **Eyebrow:** `PROJECT INQUIRY`
- **Heading (`<h2>`):** `Your Next Step Starts Here.`
- **Introduction:**
  `Tell us a little about your business. We'll learn what you need, explore the right direction, and help you move forward with a website built around your goals.`
- **Trust Statement Heading:**
  `No Payment Until You're 100% Satisfied.`
- **Trust Statement Explanation:**
  `We design and build your website, then share an initial preview for your review. You can request the changes you need, and we'll refine the website within the agreed project scope until you're completely happy with the result. Payment is only required after your final approval.`
- **Reassurance Points:**
  - `Every inquiry is reviewed directly — no automated sales funnels.`
  - `Share as much or as little detail as you have ready right now.`
  - `We respond via email or WhatsApp based on what works best for you.`
- **Direct Contact Label:** `DIRECT INSTAGRAM`
- **Direct Contact Link Text:** `@coach_rise`

### Form Fields

1. **Full Name**
   - **Label:** `Full Name *`
   - **Requirement:** Required (`*`)
   - **Placeholder:** `Your full name`

2. **Business Name**
   - **Label:** `Business Name *`
   - **Requirement:** Required (`*`)
   - **Placeholder:** `Your business or brand name`

3. **Email Address**
   - **Label:** `Email Address *`
   - **Requirement:** Required (`*`)
   - **Placeholder:** `you@yourbusiness.com`

4. **Business Type**
   - **Label:** `Business Type *`
   - **Requirement:** Required (`*`)
   - **Default Option (Placeholder):** `Select business type`
   - **Selectable Options (in exact order):**
     1. `Personal Trainer / Fitness Coach`
     2. `Online Coaching Business`
     3. `Gym / Fitness Center`
     4. `Fitness / Sports Studio`
     5. `Wellness Business`
     6. `Health Clinic`
     7. `Other`

5. **Mobile / WhatsApp Number**
   - **Label:** `Mobile / WhatsApp Number *`
   - **Requirement:** Required (`*`)
   - **Country Code Trigger Default Text:** `Code`
   - **Country Code Trigger Selected Template:** `{selectedCountry.iso} +{selectedCountry.callingCode}` *(e.g., `US +1`, `GB +44`)*
   - **Country Search Input Placeholder:** `Search country or +code...`
   - **Country List Option Row Template:** `{country.iso} {country.name} +{country.callingCode}` *(dynamically populated via `libphonenumber-js/min` + `Intl.DisplayNames(["en"], { type: "region" })`, sorted alphabetically by country name)*
   - **Country Search Empty State:** `No matching country found.`
   - **Phone Input Placeholder:** `Your WhatsApp number`

6. **Instagram Profile**
   - **Label:** `Instagram Profile *`
   - **Requirement:** Required (`*`)
   - **Placeholder:** `@yourusername`

7. **Project Description**
   - **Label:** `Project Description (Optional)`
   - **Requirement:** Optional (`(Optional)`)
   - **Placeholder:** `Tell us briefly about your business, goals, or what you have in mind...`

### Form Actions & States
- **Submit Button (Default):** `Submit Project Inquiry`
- **Submit Button (Loading / Submitting):** `Sending Inquiry...`
- **Success Heading:** `Your Project Inquiry Has Been Received.`
- **Success Message:**
  `Thank you for reaching out to Coach Rise. We have received your details and will get in touch soon to discuss your website project.`
- **Post-Success Reset Button:** `Send another inquiry`

### Validation Messages (Client & Server — `lib/inquiryValidation.js`)
- **Full Name missing / `< 2` chars:** `Please enter your full name.`
- **Business Name missing / `< 2` chars:** `Please enter your business name.`
- **Email missing / invalid:** `Please enter a valid email address.`
- **Business Type missing / invalid:** `Please select your business type.`
- **Phone country code missing:** `Please select your country code.`
- **Phone country code invalid:** `Please select a valid country code.`
- **Phone number missing:** `Please enter your mobile or WhatsApp number.`
- **Phone number invalid for selected country:** `Please enter a valid mobile number for the selected country.`
- **Instagram missing:** `Please enter your Instagram profile.`
- **Instagram post/reel/reserved path:** `Please enter your Instagram username or profile link, not a post or reel.`
- **Instagram handle format invalid:** `Please enter a valid Instagram username (letters, numbers, periods, or underscores).`

### API & Network Error Messages (`app/api/inquiry/route.js`, `lib/telegram.js`, `components/sections/InquirySection.jsx`)
- **Validation summary (`400`, `VALIDATION_ERROR`):** `Please review the highlighted fields and try again.`
- **Rate limit exceeded (`429`, `RATE_LIMITED`):** `Too many inquiries sent from this connection. Please wait a few minutes and try again.`
- **Unsupported content-type or malformed body (`415` / `400`, `UNSUPPORTED_MEDIA_TYPE` / `INVALID_BODY`):** `Invalid inquiry request.`
- **Payload exceeds 16 KB (`413`, `PAYLOAD_TOO_LARGE`):** `Inquiry payload is too large.`
- **Honeypot triggered (`400`, `INVALID_SUBMISSION`):** `Unable to process submission.`
- **Server error / delivery failure / service unconfigured / network fallback (`500` / `502` / `503` / client catch):**
  `Something went wrong while submitting your inquiry. Please try again in a moment.`

---

## K. Footer (`components/sections/FooterSection.jsx`)

- **Brand Wordmark Link (`#top`):** `Coach Rise`
- **Brand Description:**
  `Specialized web design studio building custom digital systems for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.`
- **Tagline** *(styled uppercase via CSS)*: `Your Brand. Your Website. Your System.`
- **Navigation Column Heading:** `NAVIGATION`
- **Navigation Links:**
  - `The Challenge`
  - `Who We Work With`
  - `What We Build`
  - `Our Process`
  - `FAQ`
  - `Start Your Project`
- **Contact Column Heading:** `CONNECT`
- **Contact Links:**
  - `@coach_rise`
  - `WhatsApp`
- **Copyright Text Template:** `© {year} Coach Rise. All rights reserved.` *(rendered dynamically via `new Date().getFullYear()`, e.g., `© 2026 Coach Rise. All rights reserved.`)*
- **Bottom Rail Right Descriptor:** `FITNESS / WELLNESS / HEALTH WEB ARCHITECTURE`
- **Credits:** None present in the footer.

---

## L. Contact and Social Links

- **Instagram Display Label:** `@coach_rise`
- **Instagram URL:** `https://www.instagram.com/coach_rise/`
- **WhatsApp Display Label:** `WhatsApp`
- **WhatsApp URL:** `https://wa.me/14502874432`
- **Other Public Contact Links:** None. *(No private credentials, environment variables, Telegram Bot Tokens, Telegram Chat IDs, or internal secrets are included.)*

---

## M. Accessibility and Metadata Text

*(Separated from ordinary visible website copy)*

### Image Alt Text
- **Brand Logo (`BrandLogo.jsx`, when `showWordmark` is `false`):** `Coach Rise logo` *(when `showWordmark` is `true`, `alt=""` is used because the visible `Coach Rise` wordmark sits beside it)*
- **Who We Work With — Fitness Coaches & Personal Trainers:**
  `Personal trainer coaching a client through a kettlebell strength exercise in a modern training studio`
- **Who We Work With — Gyms & Fitness Studios:**
  `Architectural training gym and strength studio interior`
- **Who We Work With — Wellness Businesses:**
  `Woman preparing a fresh, healthy meal bowl in a bright kitchen filled with natural light.`
- **Who We Work With — Health Clinics:**
  `Modern health and physiotherapy clinic space`

### ARIA Labels & Screen-Reader-Only Text
- **Navbar Brand Link (`Navbar.jsx`):** `aria-label="Coach Rise home"`
- **Desktop Nav (`Navbar.jsx`):** `aria-label="Primary"`
- **Mobile Nav Open Button (`MobileNav.jsx`):** `aria-label="Open navigation menu"`
- **Mobile Nav Drawer Dialog (`MobileNav.jsx`):** `aria-label="Mobile navigation"`
- **Mobile Nav Brand Link (`MobileNav.jsx`):** `aria-label="Coach Rise home"`
- **Mobile Nav Close Button (`MobileNav.jsx`):** `aria-label="Close navigation menu"`
- **Mobile Nav Primary Nav (`MobileNav.jsx`):** `aria-label="Mobile primary"`
- **Capabilities Desktop Tablist (`CapabilitiesSection.jsx`):** `aria-label="Website system capabilities"`
- **Capabilities Mobile Carousel Region (`CapabilitiesMobileCarousel.jsx`):**
  - `aria-roledescription="carousel"`
  - `aria-label="Website system capabilities"`
  - Screen-reader-only counter suffix (`sr-only`, `aria-live="polite"`): ` — {activeItem.title}` *(e.g., `1 / 6 — Custom Website Design & Development`)*
  - Previous button: `aria-label="Previous capability"`
  - Next button: `aria-label="Next capability"`
  - Slide group (`role="group"`, `aria-roledescription="slide"`): `aria-label="{idx + 1} of {count}: {item.title}"` *(e.g., `1 of 6: Custom Website Design & Development`)*
  - Progress dot group: `aria-label="Select capability card"`
  - Individual progress buttons: `aria-label="Go to capability {idx + 1}: {item.title}"`
- **Inquiry Form (`InquirySection.jsx`):**
  - Country selector button (unselected): `aria-label="Select country code"`
  - Country selector button (selected): `aria-label="Country code {selectedCountry.name} +{selectedCountry.callingCode}"`
  - Country search input: `aria-label="Search country code"`
  - Country listbox: `aria-label="Country calling codes"`
  - Hidden anti-spam honeypot field (`aria-hidden="true"`, visually hidden offscreen): `<label htmlFor="companyWebsite">Company Website</label>`
- **Footer (`FooterSection.jsx`):**
  - Footer landmark: `aria-label="Site footer"`
  - Footer brand link: `aria-label="Coach Rise home"`
  - Footer WhatsApp link: `aria-label="Chat on WhatsApp"`

### SEO, Open Graph, Twitter & Structured Data (`app/layout.jsx`)
- **`<html lang>`:** `en`
- **`metadata.title`:** `Coach Rise | Websites for Fitness, Wellness & Health Businesses`
- **`metadata.description`:** `Coach Rise creates custom websites for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.`
- **`openGraph.title`:** `Coach Rise | Websites for Fitness, Wellness & Health Businesses`
- **`openGraph.description`:** `Coach Rise creates custom websites for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.`
- **`openGraph.type`:** `website`
- **`openGraph.locale`:** `en_US`
- **`openGraph.siteName`:** `Coach Rise`
- **`twitter.card`:** `summary_large_image`
- **`twitter.title`:** `Coach Rise | Websites for Fitness, Wellness & Health Businesses`
- **`twitter.description`:** `Coach Rise creates custom websites for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.`
- **JSON-LD (`application/ld+json`, `@type: "Organization"`):**
  - `name`: `Coach Rise`
  - `description`: `Coach Rise creates custom websites for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.`
  - `sameAs`: `["https://www.instagram.com/coach_rise/"]`
  - `url`: Dynamically set from `SITE_URL` environment variable when configured (`https://coachrisepro.com` in production).

---

## N. Dynamic and Conditional Text

| Text / Template | Trigger Condition | Source File |
|---|---|---|
| `MOVE YOUR CURSOR TO CLEAR THE GLASS` | Displayed on viewports `>= 768px` (`hidden md:inline`) | `components/sections/HeroVisual.jsx` |
| `TOUCH & DRAG TO CLEAR THE GLASS` | Displayed on viewports `< 768px` (`md:hidden`) | `components/sections/HeroVisual.jsx` |
| `SECTOR {activeSector.index}` (`SECTOR 1`–`4`) | Updates dynamically in desktop Who We Work With stage when a sector is selected | `components/sections/WhoWeServeSection.jsx` |
| `{selected.code} / ACTIVE LAYER` (`SYS / 1 / ACTIVE LAYER`–`SYS / 6 / ACTIVE LAYER`) | Updates dynamically in desktop What We Build panel when a capability tab is selected | `components/sections/CapabilitiesSection.jsx` |
| `{formattedCurrent} / {formattedTotal}` (`1 / 6`–`6 / 6`) + `sr-only`: ` — {activeItem.title}` | Updates dynamically in mobile What We Build carousel (`< 1024px`) as cards change | `components/sections/CapabilitiesMobileCarousel.jsx` |
| `{idx + 1} of {count}: {item.title}` (`aria-label`) | Applied to each mobile carousel slide | `components/sections/CapabilitiesMobileCarousel.jsx` |
| `Go to capability {idx + 1}: {item.title}` (`aria-label`) | Applied to each mobile carousel progress segment button | `components/sections/CapabilitiesMobileCarousel.jsx` |
| `Code` -> `{selectedCountry.iso} +{selectedCountry.callingCode}` | Displays `Code` until user selects a country calling code | `components/sections/InquirySection.jsx` |
| `Select country code` -> `Country code {name} +{callingCode}` (`aria-label`) | Switches when a country is selected | `components/sections/InquirySection.jsx` |
| `No matching country found.` | Displayed inside country listbox when search query matches 0 countries | `components/sections/InquirySection.jsx` |
| `Please enter your full name.` | Client/server validation error when Full Name is empty or `< 2` chars | `lib/inquiryValidation.js` |
| `Please enter your business name.` | Client/server validation error when Business Name is empty or `< 2` chars | `lib/inquiryValidation.js` |
| `Please enter a valid email address.` | Client/server validation error when Email is empty or fails email regex | `lib/inquiryValidation.js` |
| `Please select your business type.` | Client/server validation error when Business Type is unselected or invalid | `lib/inquiryValidation.js` |
| `Please select your country code.` | Client/server validation error when phone country code is unselected | `lib/inquiryValidation.js` |
| `Please select a valid country code.` | Client/server validation error when ISO code is unrecognized | `lib/inquiryValidation.js` |
| `Please enter your mobile or WhatsApp number.` | Client/server validation error when phone number input is empty | `lib/inquiryValidation.js` |
| `Please enter a valid mobile number for the selected country.` | Client/server validation error when `libphonenumber-js` rejects the number for the selected ISO country | `lib/inquiryValidation.js` |
| `Please enter your Instagram profile.` | Client/server validation error when Instagram input is empty | `lib/inquiryValidation.js` |
| `Please enter your Instagram username or profile link, not a post or reel.` | Client/server validation error when URL points to reserved paths (`p`, `reel`, `reels`, `stories`, `explore`, `direct`, `accounts`, `tv`) | `lib/inquiryValidation.js` |
| `Please enter a valid Instagram username (letters, numbers, periods, or underscores).` | Client/server validation error when Instagram username fails handle format validation | `lib/inquiryValidation.js` |
| `Sending Inquiry...` | Displayed on submit button while `status === "submitting"` | `components/sections/InquirySection.jsx` |
| `Your Project Inquiry Has Been Received.` / `Thank you for reaching out to Coach Rise. We have received your details and will get in touch soon to discuss your website project.` / `Send another inquiry` | Displayed only when `/api/inquiry` returns `200` with `{ ok: true, delivered: true }` | `components/sections/InquirySection.jsx` |
| `Please review the highlighted fields and try again.` | Returned by `/api/inquiry` on `400 VALIDATION_ERROR` | `app/api/inquiry/route.js` |
| `Too many inquiries sent from this connection. Please wait a few minutes and try again.` | Returned by `/api/inquiry` on `429 RATE_LIMITED` | `app/api/inquiry/route.js` |
| `Invalid inquiry request.` | Returned by `/api/inquiry` on `415 UNSUPPORTED_MEDIA_TYPE` or `400 INVALID_BODY` | `app/api/inquiry/route.js` |
| `Inquiry payload is too large.` | Returned by `/api/inquiry` on `413 PAYLOAD_TOO_LARGE` | `app/api/inquiry/route.js` |
| `Unable to process submission.` | Returned by `/api/inquiry` on `400 INVALID_SUBMISSION` (honeypot triggered) | `app/api/inquiry/route.js` |
| `Something went wrong while submitting your inquiry. Please try again in a moment.` | Displayed on `500`/`502`/`503` server or delivery error, or client network failure | `app/api/inquiry/route.js`, `lib/telegram.js`, `components/sections/InquirySection.jsx` |
| `© {year} Coach Rise. All rights reserved.` | Year computed dynamically via `new Date().getFullYear()` | `components/sections/FooterSection.jsx` |

---

## Completeness Checklist

- [x] **A. Brand and Website Identity** — Inspected `data/siteContent.js`, `app/layout.jsx`, `components/sections/FooterSection.jsx`
- [x] **B. Main Navigation** — Inspected `components/navigation/Navbar.jsx`, `components/navigation/MobileNav.jsx`, `components/sections/FooterSection.jsx`, `data/siteContent.js`
- [x] **C. Hero Section** — Inspected `components/sections/HeroSection.jsx`, `components/sections/HeroVisual.jsx`, `data/siteContent.js`
- [x] **D. Challenge Section** — Inspected `components/sections/ChallengeSection.jsx`, `data/siteContent.js`
- [x] **E. Who We Work With** — Inspected `components/sections/WhoWeServeSection.jsx`, `data/siteContent.js`
- [x] **F. What We Build** — Inspected `components/sections/CapabilitiesSection.jsx`, `components/sections/CapabilitiesMobileCarousel.jsx`, `data/siteContent.js`
- [x] **G. Why Coach Rise** — Inspected `components/sections/WhyCoachRiseSection.jsx`, `data/siteContent.js`
- [x] **H. Our Process** — Inspected `components/sections/ProcessSection.jsx`, `data/siteContent.js`
- [x] **I. FAQ** — Inspected `components/sections/FaqSection.jsx`, `data/siteContent.js` (all 11 Q&As verified verbatim)
- [x] **J. Project Inquiry** — Inspected `components/sections/InquirySection.jsx`, `data/siteContent.js`, `lib/inquiryValidation.js`, `app/api/inquiry/route.js`, `lib/telegram.js`
- [x] **K. Footer** — Inspected `components/sections/FooterSection.jsx`, `data/siteContent.js`
- [x] **L. Contact and Social Links** — Inspected `data/siteContent.js`, `components/sections/InquirySection.jsx`, `components/sections/FooterSection.jsx` (confirmed zero secrets exposed)
- [x] **M. Accessibility and Metadata Text** — Inspected `app/layout.jsx`, `components/ui/BrandLogo.jsx`, and all navigation/section components
- [x] **N. Dynamic and Conditional Text** — Inspected all client states, validation messages, API responses, and dynamic templates
