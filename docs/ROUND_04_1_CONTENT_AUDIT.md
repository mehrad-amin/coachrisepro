# COACH RISE — Round 04.1 Complete Website Content Audit

**Date:** 2026-12-20  
**Source of Truth:** Live implementation in `data/siteContent.js`, `components/navigation/*`, `components/sections/*`, `lib/inquiryValidation.js`, `lib/telegram.js`, and `app/api/inquiry/route.js`.  
**Purpose:** Provide the owner with exact English wording, natural Persian translations, communication intent, and editorial assessments for **every customer-facing text across all 9 sections** (plus Header/Navigation), without silently altering approved copy.

> **Privacy Note:** The WhatsApp phone number used to construct the direct chat link in the Footer is intentionally omitted from this document to preserve owner privacy. Only the visible contact label (`WhatsApp`) and public Instagram handle (`@coach_rise`) are documented below.

---

## Recommendation Key

- **KEEP** — Clear, natural, accurate, and commercially effective.
- **REVIEW** — Acceptable as written, though minor refinement could sharpen clarity, reduce repetition, or strengthen trust.
- **REWRITE RECOMMENDED** — Meaningful communication, clarity, or conversion weakness that warrants owner-approved revision in a future round.

---

## Global Header & Mobile Navigation (`Navbar.jsx` / `MobileNav.jsx`)

| Element | Exact English | Natural Persian Translation | Intended Meaning | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Logo `aria-label` | `Coach Rise home` | خانه Coach Rise | Accessible label for the header brand link returning to `#top`. | Clear and standard. | **KEEP** |
| Nav link 1 | `Who We Serve` | مخاطبان ما | Jumps to Section 03 (`#who-we-serve`). | Short and scannable. Slight wording mismatch with Section 03 heading/footer label (`Who We Work With`). | **REVIEW** |
| Nav link 2 | `Capabilities` | توانمندی‌ها | Jumps to Section 04 (`#capabilities`). | Clear, though Footer calls the same section `What We Build`. Aligning labels can reduce subtle friction. | **REVIEW** |
| Nav link 3 | `Process` | فرایند کار | Jumps to Section 06 (`#process`). | Direct and intuitive. | **KEEP** |
| Nav link 4 | `FAQ` | سوالات متداول | Jumps to Section 07 (`#faq`). | Industry standard. | **KEEP** |
| Header CTA | `Start a Project` | شروع پروژه | Jumps to Section 08 (`#project-inquiry`). | Action-oriented and calm. Note slight difference from Hero/Footer CTA (`Start Your Project`). | **REVIEW** |
| Mobile menu open / close `aria-label` | `Open navigation menu` / `Close navigation menu` | باز کردن منوی ناوبری / بستن منوی ناوبری | Accessibility labels for the mobile drawer trigger and close button. | Clear and accurate. | **KEEP** |
| Mobile drawer footer | `Your Brand. Your Website. Your System.` | برند شما. وب‌سایت شما. سیستم شما. | Reinforces the core brand tagline inside the drawer. | Consistent with Hero and Footer. | **KEEP** |

---

## SECTION 01 — HERO (`HeroVisual.jsx` + `HERO_CONTENT`)

| Element | Exact English | Natural Persian Translation | Intended Meaning | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Top index & eyebrow | `01 / SPECIALIZED WEB DESIGN STUDIO` | ۰۱ / استودیو تخصصی طراحی وب‌سایت | Immediately positions Coach Rise as a focused studio rather than a generalist freelancer. | Strong, concise positioning. | **KEEP** |
| Top right metadata (desktop/tablet) | `FITNESS / WELLNESS / HEALTH` | تناسب اندام / تندرستی / سلامت | Defines the three core verticals at a glance. | Clean and unmistakable. | **KEEP** |
| Ambient right label (top, desktop) | `COACH RISE / DIGITAL ARCHITECTURE` | COACH RISE / معماری دیجیتال | Subtle background architectural label over the fogged glass. | Reinforces studio craft. Very low visual contrast by design (ambient). | **KEEP** |
| Ambient right label (mid, desktop) | `SURFACE 01 / BEYOND THE FOG` | سطح ۰۱ / فراتر از مه | Internal aesthetic label connecting to the glass/condensation concept. | Poetic, slightly self-referential for a first-time fitness coach. Non-intrusive, low contrast. | **REVIEW** |
| Ambient right note (mid, desktop) | `Websites built around your business, your audience, and what makes your brand different.` | وب‌سایت‌هایی ساخته شده بر اساس کسب‌وکار شما، مخاطبان شما و آن‌چه برند شما را متمایز می‌کند. | Explains bespoke positioning in plain business language. | Clear, natural, and grounded. | **KEEP** |
| Ambient right label (bottom, desktop) | `BUILT AROUND YOUR BRAND` | ساخته شده بر اساس برند شما | Subtle footer anchor inside the ambient glass column. | Consistent with brand message, though phrase repeats nearby copy slightly. | **REVIEW** |
| Main headline (`<h1>`) | `Your Business Deserves a Website That Works as Hard as You Do.` | کسب‌وکار شما شایسته وب‌سایتی است که به اندازه خودتان سخت کار کند. | Connects the visitor's effort and professionalism with their digital presence. | High emotional resonance, natural English, memorable cadence. | **KEEP** |
| Supporting paragraph | `We create custom websites for fitness coaches, personal trainers, gyms, fitness studios, wellness brands, and health clinics.` | ما برای مربیان تناسب اندام، مربیان شخصی، باشگاه‌ها، استودیوهای ورزشی، برندهای تندرستی و کلینیک‌های سلامت وب‌سایت‌های اختصاصی طراحی می‌کنیم. | Clearly names every target customer type immediately under the headline. | Very clear. No jargon, no hype. | **KEEP** |
| Primary CTA | `Start Your Project` | پروژه خود را شروع کنید | Directs ready visitors straight to `#project-inquiry`. | Strong, low-friction, clear commitment level. | **KEEP** |
| Secondary CTA | `Explore Our Approach` | با رویکرد ما آشنا شوید | Gives cautious visitors a path to `#capabilities`. | Good balance next to the primary CTA. | **KEEP** |
| Bottom tagline | `Your Brand. Your Website. Your System.` | برند شما. وب‌سایت شما. سیستم شما. | Anchors Coach Rise's core philosophy of ownership and structure. | Crisp, balanced three-beat tagline. | **KEEP** |
| Pointer cue (desktop) | `MOVE YOUR CURSOR TO CLEAR THE GLASS` | نشانگر خود را حرکت دهید تا شیشه پاک شود | Teaches desktop visitors the interactive glass-wiping experience. | Clear, unobtrusive, natural instruction. | **KEEP** |
| Touch cue (mobile) | `TOUCH & DRAG TO CLEAR THE GLASS` | لمس کنید و بکشید تا شیشه پاک شود | Teaches mobile visitors how to interact with the condensation layer. | Accurate for touchscreens. | **KEEP** |

---

## SECTION 02 — THE CHALLENGE (`ChallengeSection.jsx` + `CHALLENGE_CONTENT`)

| Element | Exact English | Natural Persian Translation | Intended Meaning | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Section index & eyebrow | `02 / THE CHALLENGE` | ۰۲ / چالش | Signals the problem/context section of the story. | Clear editorial pacing. | **KEEP** |
| Main heading (`<h2>`) | `Your Social Presence Starts the Conversation. Your Website Takes It Further.` | حضور شما در شبکه‌های اجتماعی گفت‌وگو را آغاز می‌کند؛ وب‌سایت شما آن را جلوتر می‌برد. | Frames the website as a natural partner to Instagram rather than attacking social media. | Respectful, persuasive, and aligned with coaches' reality. | **KEEP** |
| Lead paragraph | `Social media is where people discover your work, connect with your energy, and begin a conversation. A dedicated website gives those visitors a clear, structured place to understand your services, explore your expertise, and take the next step without confusion.` | شبکه‌های اجتماعی جایی است که افراد با کار شما آشنا می‌شوند، با انرژی شما ارتباط می‌گیرند و گفت‌وگو را شروع می‌کنند. یک وب‌سایت اختصاصی به این بازدیدکنندگان فضایی شفاف و ساختارمند می‌دهد تا خدمات شما را بهتر بشناسند، تخصص شما را بررسی کنند و بدون سردرگمی قدم بعدی را بردارند. | Explains the exact functional bridge from Instagram discovery to website conversion. | Natural, balanced, persuasive without sounding aggressive. | **KEEP** |
| Supporting note | `Rather than repeating an Instagram profile, your website brings your entire brand experience together in one place you own.` | وب‌سایت شما به‌جای تکرار پروفایل اینستاگرام، کل تجربه برندتان را در یک فضای واحد که مالکیتش با خودتان است گرد هم می‌آورد. | Highlights brand ownership and differentiation. | Concise and effective. | **KEEP** |
| Column A label | `SOCIAL MEDIA ALONE` | تنها تکیه بر شبکه‌های اجتماعی | Frames the limitations of relying exclusively on social platforms. | Fair and accurate. | **KEEP** |
| Column A heading | `Strong for Discovery` | قوی برای دیده شدن و آشنایی اولیه | Acknowledges social media's real strength before detailing its limits. | Smart, positive framing. | **KEEP** |
| Column A — Point 1 | **Fast-Moving Content** — `Posts and reels introduce people to your brand, though key service details quickly scroll out of view.` | **محتوای گذرا و سریع** — پست‌ها و ریلزها برند شما را به مخاطبان معرفی می‌کنند، اما جزئیات کلیدی خدمات به‌سرعت زیر محتوای جدید پنهان می‌شوند. | Explains why pinned/feed posts cannot replace permanent service pages. | Very relatable for fitness coaches. | **KEEP** |
| Column A — Point 2 | **Unstructured Inquiries** — `Questions and serious requests often land in the same DM thread without the context you need.` | **درخواست‌های بی‌ساختار** — پرسش‌های عمومی و درخواست‌های جدی همکاری اغلب بدون هیچ اطلاعات پیش‌زمینه‌ای در یک صندوق دایرکت جمع می‌شوند. | Shows the operational pain of qualifying leads through DMs alone. | Concrete and realistic. | **KEEP** |
| Column A — Point 3 | **Shared Platform Format** — `Profiles follow one standard layout, leaving limited room to reflect what makes your business distinct.` | **قالب مشترک پلتفرم** — تمام پروفایل‌ها از یک چیدمان استاندارد پیروی می‌کنند و فضای محدودی برای نمایش تفاوت‌های برند شما باقی می‌ماند. | Explains why premium brands need their own visual identity. | Accurate and non-hyped. | **KEEP** |
| Column A — Point 4 | **Scattered Next Steps** — `Visitors often tap through multiple bio links, forms, or PDFs before finding the right way to reach out.` | **مسیرهای پراکنده برای اقدام بعدی** — بازدیدکنندگان معمولاً مجبورند بین چندین لینک بیو، فرم یا فایل PDF جابه‌جا شوند تا راه درست تماس را پیدا کنند. | Captures the friction of link-in-bio stacks. | Very clear and practical. | **KEEP** |
| Column B label | `DEDICATED BRAND WEBSITE` | وب‌سایت اختصاصی برند | Contrasts social-only with a purpose-built brand website. | Clear parallel structure. | **KEEP** |
| Column B heading | `Built to Take It Further` | ساخته شده برای بردن مخاطب به مرحله بعد | Echoes the section heading smoothly. | Cohesive and clear. | **KEEP** |
| Column B — Point 1 | **Clear Service Structure** — `Programs, coaching offers, and treatments are organized clearly so visitors know what fits them.` | **ساختار شفاف خدمات** — برنامه‌ها، پکیج‌های مربیگری و خدمات درمانی به‌وضوح دسته‌بندی می‌شوند تا بازدیدکننده سریع بداند کدام گزینه مناسب اوست. | Explains how a website helps prospects self-qualify. | Directly addresses all three verticals (coaching, gyms, clinics). | **KEEP** |
| Column B — Point 2 | **Structured Direct Inquiry** — `Interested clients share the right details upfront, helping every conversation start with clarity.` | **درخواست همکاری هدفمند و مستقیم** — مشتریان علاقه‌مند از همان ابتدا اطلاعات لازم را ثبت می‌کنند تا هر گفت‌وگو با شفافیت آغاز شود. | Connects website design to better-quality leads. | Clear value proposition. | **KEEP** |
| Column B — Point 3 | **Cohesive Brand Experience** — `Typography, layout, imagery, and pacing work together to reflect the quality of your studio or practice.` | **تجربه برند یکپارچه** — تایپوگرافی، چیدمان، تصویرسازی و ریتم صفحه کنار هم قرار می‌گیرند تا کیفیت واقعی استودیو یا مرکز شما را بازتاب دهند. | Translates visual design into perceived business quality. | Strong studio-grade wording. | **KEEP** |
| Column B — Point 4 | **Smooth Mobile Journey** — `Built for people tapping through from Instagram on their phone so exploring and inquiring feels effortless.` | **تجربه روان روی موبایل** — طراحی شده برای افرادی که از اینستاگرام روی گوشی وارد می‌شوند تا گشت‌وگذار و ارسال درخواست کاملاً ساده و بی‌دردسر باشد. | Directly addresses Instagram in-app browser visitors. | Very relevant for the target audience. | **KEEP** |
| Column B CTA link | `Build your dedicated system` | سیستم اختصاصی خود را بسازید | Links to `#project-inquiry`. | Slightly abstract ("system"); could be slightly warmer, though consistent with tagline. | **REVIEW** |

---

## SECTION 03 — WHO WE WORK WITH (`WhoWeServeSection.jsx` + `WHO_WE_SERVE_CONTENT`)

| Element | Exact English | Natural Persian Translation | Intended Meaning | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Section index & eyebrow | `03 / WHO WE WORK WITH` | ۰۳ / ما با چه کسانی کار می‌کنیم | Identifies the target sectors clearly. | Clear and natural. | **KEEP** |
| Main heading (`<h2>`) | `Built Exclusively for Fitness, Wellness, and Health Businesses.` | ساخته شده به‌طور انحصاری برای کسب‌وکارهای تناسب اندام، تندرستی و سلامت. | Establishes sharp niche specialization. | Strong, credible positioning. | **KEEP** |
| Lead paragraph | `We focus solely on brands that help people move, recover, train, and live better. That specialization shapes how we structure offers, language, and client journeys.` | تمرکز ما فقط روی برندهایی است که به افراد کمک می‌کنند بهتر حرکت کنند، ریکاوری شوند، تمرین کنند و زندگی سالم‌تری داشته باشند. همین تخصص جهت‌گیری ما را در طراحی ساختار خدمات، لحن محتوا و مسیر مشتری شکل می‌دهد. | Explains *why* niche focus matters commercially to the buyer. | Natural, grounded, zero buzzwords. | **KEEP** |
| Stage metadata (desktop) | `SECTOR {01–04}` / `CUSTOM ARCHITECTURE` | بخش ۰۱ تا ۰۴ / معماری اختصاصی | Editorial framing labels over the featured photograph. | Clean, restrained. | **KEEP** |

### Category-by-Category Details & Image-Mapping Verification

#### 01 — Fitness Coaches & Personal Trainers
- **Targets:** Independent in-person personal trainers and online coaching businesses.
- **Title:** `Fitness Coaches & Personal Trainers` → مربیان تناسب اندام و مربیان شخصی
- **Subtitle:** `In-person trainers & online coaching businesses` → مربیان حضوری و کسب‌وکارهای مربیگری آنلاین
- **Description:** `For independent coaches and online coaching teams who want a website that reflects their methodology, explains how coaching works, and turns followers into serious applicants.`
  - **Persian:** برای مربیان مستقل و تیم‌های مربیگری آنلاین که می‌خواهند وب‌سایتی داشته باشند که متد کاری آن‌ها را نمایش دهد، روند مربیگری را شفاف توضیح دهد و دنبال‌کنندگان را به متقاضیان جدی تبدیل کند.
- **Focus Areas:**
  1. `1-on-1 & online coaching structure` → ساختار مربیگری خصوصی و آنلاین
  2. `Clear methodology & client expectations` → متد کاری شفاف و انتظارات روشن از همکاری
  3. `Direct application & inquiry capture` → جذب مستقیم درخواست‌ها و فرم‌های همکاری
- **Image Mapping Audit:**
  - *Previous image (MISMATCH — Corrected in Round 04.1):* `/images/concepts/wellness-coaching.jpg` showed a woman preparing a salad bowl in a kitchen — clearly nutrition/cooking lifestyle, NOT personal training or fitness coaching.
  - *Updated image:* `/images/concepts/personal-trainer-coaching.jpg` — authentic editorial photograph of a personal trainer coaching a client during a strength workout in a modern architectural training studio.
  - *Alt text:* Updated to match the actual coaching session photography.
- **Editorial Assessment:** Copy is sharp and commercially focused. With the corrected image, text and visual now match seamlessly. **KEEP**

#### 02 — Gyms & Fitness Studios
- **Targets:** Strength gyms, conditioning facilities, Pilates, and boutique sports/movement studios.
- **Title:** `Gyms & Fitness Studios` → باشگاه‌ها و استودیوهای ورزشی
- **Subtitle:** `Training facilities, gyms & boutique sports studios` → مجموعه‌های تمرینی، باشگاه‌ها و استودیوهای تخصصی ورزشی
- **Description:** `For strength gyms, conditioning facilities, Pilates and movement studios that need an authoritative digital presence showcasing the space, training environment, and membership pathways.`
  - **Persian:** برای باشگاه‌های قدرتی، مجموعه‌های آمادگی جسمانی، استودیوهای پیلاتس و حرکت که به حضوری دیجیتال و معتبر نیاز دارند تا فضا، محیط تمرین و مسیرهای عضویت را به‌خوبی نمایش دهند.
- **Focus Areas:**
  1. `Facility atmosphere & visual presence` → فضای مجموعه و هویت بصری قدرتمند
  2. `Programs, classes & membership clarity` → شفافیت برنامه‌ها، کلاس‌ها و گزینه‌های عضویت
  3. `Local discovery & direct trial inquiries` → دیده‌شدن محلی و جذب مستقیم درخواست جلسه آزمایشی
- **Image Mapping Audit:**
  - *Image:* `/images/concepts/gym-studio.jpg`
  - *Visual content:* Modern architectural strength gym interior with squat racks, dumbbells, barbells, concrete walls, and large industrial windows.
  - *Match:* **EXACT MATCH.** Communicates strength gym and boutique studio quality immediately.
- **Editorial Assessment:** Clear, specific, well-aligned with the image. **KEEP**

#### 03 — Wellness Businesses
- **Targets:** Nutritionists, holistic wellness brands, recovery studios, and lifestyle coaching practices.
- **Title:** `Wellness Businesses` → کسب‌وکارهای تندرستی
- **Subtitle:** `Nutrition, holistic wellness, recovery & lifestyle brands` → تغذیه، تندرستی جامع، ریکاوری و برندهای سبک زندگی
- **Description:** `For nutritionists, recovery studios, and holistic wellness practices seeking a refined, grounded website that communicates trust without visual clutter or generic templates.`
  - **Persian:** برای متخصصان تغذیه، استودیوهای ریکاوری و مجموعه‌های تندرستی که به دنبال وب‌سایتی آراسته و متین هستند که بدون شلوغی بصری و قالب‌های تکراری حس اعتماد ایجاد کند.
- **Focus Areas:**
  1. `Calm, editorial brand presentation` → ارائه آرام و حرفه‌ای برند
  2. `Service & consultation positioning` → جایگاه‌یابی شفاف خدمات و جلسات مشاوره
  3. `Mobile-first reading & inquiry flow` → تجربه مطالعه و ثبت درخواست بهینه روی موبایل
- **Image Mapping Audit:**
  - *Image:* `/images/concepts/wellness-coaching.jpg`
  - *Visual content:* Natural-light kitchen scene showing a smiling woman preparing a fresh healthy salmon, avocado, and greens meal bowl.
  - *Match:* **APPROPRIATE MATCH.** Aligns directly with the category's nutrition and healthy lifestyle positioning (`Nutrition, holistic wellness, recovery & lifestyle brands`).
  - *Alt text note:* Current `imageAlt` reads `"Wellness and recovery consultation environment"`, which slightly misdescribes a healthy meal preparation scene. Worth aligning in a future copy polish if desired (**REVIEW**).
- **Editorial Assessment:** Copy is calm and trustworthy; minor alt-text inaccuracy noted. **REVIEW** (alt text only)

#### 04 — Health Clinics
- **Targets:** Physiotherapy practices, sports medicine clinics, and specialized healthcare service providers.
- **Title:** `Health Clinics` → کلینیک‌های سلامت
- **Subtitle:** `Physiotherapy, sports medicine & healthcare providers` → فیزیوتراپی، پزشکی ورزشی و ارائه‌دهندگان خدمات درمانی
- **Description:** `For physiotherapy practices, sports medicine clinics, and specialized health providers who require clinical credibility paired with modern, approachable patient navigation.`
  - **Persian:** برای کلینیک‌های فیزیوتراپی، مراکز پزشکی ورزشی و ارائه‌دهندگان تخصصی سلامت که به اعتبار بالینی در کنار مسیر کاربری مدرن و صمیمی برای بیماران نیاز دارند.
- **Focus Areas:**
  1. `Treatment & specialist clarity` → معرفی شفاف خدمات درمانی و متخصصان
  2. `Patient trust & calm visual hierarchy` → جلب اعتماد بیمار و سلسله‌مراتب بصری آرام
  3. `Frictionless consultation requests` → ثبت ساده و بی‌دردسر درخواست مشاوره
- **Image Mapping Audit:**
  - *Image:* `/images/concepts/health-clinic.jpg`
  - *Visual content:* Calm, refined, daylight-filled treatment room with a clean examination/physiotherapy table, travertine wall, warm oak cabinetry, and olive tree.
  - *Match:* **EXACT MATCH.** Immediately communicates clinical trust and modern physiotherapy/healthcare environment.
- **Editorial Assessment:** Professional, reassuring, and clinically appropriate. **KEEP**

---

## SECTION 04 — WHAT WE BUILD (`CapabilitiesSection.jsx` + `CAPABILITIES_CONTENT`)

| Element | Exact English | Natural Persian Translation | Intended Meaning | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Section index & eyebrow | `04 / WHAT WE BUILD` | ۰۴ / چه چیزی می‌سازیم | Introduces core studio deliverables as a connected system. | Clear and direct. | **KEEP** |
| Main heading (`<h2>`) | `Every Website Is Engineered as a Cohesive Brand System.` | هر وب‌سایت به‌صورت یک سیستم برند یکپارچه مهندسی می‌شود. | Distinguishes bespoke architecture from assembled themes. | Strong and authoritative. Slightly technical (`Engineered`), acceptable for studio positioning. | **KEEP** |
| Lead paragraph | `Rather than assembling disconnected pages from a theme, we design and build each layer of your website so identity, clarity, and inquiry conversion reinforce one another.` | به‌جای کنار هم چیدن صفحات پراکنده از روی یک قالب آماده، هر لایه از وب‌سایت شما را طوری طراحی و پیاده‌سازی می‌کنیم که هویت برند، شفافیت پیام و تبدیل بازدیدکننده به درخواست همکاری یکدیگر را تقویت کنند. | Explains the business logic of the 6-layer blueprint. | Very clear and persuasive. | **KEEP** |
| Right panel labels | `{SYS / 01–06} / ACTIVE LAYER`, `SYSTEM BLUEPRINT`, `ROLE IN SYSTEM`, `BUSINESS OUTCOME` | لایه فعال / نقشه سیستم / نقش در سیستم / نتیجه تجاری | Structures the interactive spec sheet for each capability. | Cohesive with architectural aesthetic. | **KEEP** |
| Right panel CTA | `Discuss your website scope` | درباره نیازهای وب‌سایت خود صحبت کنید | Links directly to `#project-inquiry`. | Low-pressure and inviting. | **KEEP** |

### Complete Content of All 6 Interactive Blueprint Items

| Code | Title | Full Summary (EN / FA) | Role in System (EN / FA) | Business Outcome (EN / FA) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SYS / 01** | `Custom Website Design & Development`<br>طراحی و توسعه اختصاصی وب‌سایت | **EN:** `Bespoke visual direction and clean, fast front-end engineering crafted from scratch around your business — never forced into a recycled template.`<br>**FA:** هویت بصری اختصاصی و پیاده‌سازی تمیز و سریع از صفر، دقیقاً بر اساس کسب‌وکار شما؛ نه تحمیل‌شده درون یک قالب تکراری. | **EN:** `Foundation Layer — Architecture, Performance & Visual Precision`<br>**FA:** لایه زیرساخت — معماری، عملکرد و دقت بصری | **EN:** `A distinct digital presence you own completely.`<br>**FA:** حضوری دیجیتال و متمایز که مالکیت کامل آن با شماست. | **KEEP** |
| **SYS / 02** | `Brand-Aligned Digital Experiences`<br>تجربه دیجیتال هماهنگ با برند | **EN:** `Typography, color atmosphere, imagery direction, and pacing calibrated to match the real-world quality of your coaching, studio, or clinic.`<br>**FA:** تایپوگرافی، فضای رنگی، جهت‌گیری تصاویر و ریتم صفحه طوری تنظیم می‌شوند که دقیقاً با کیفیت واقعی مربیگری، استودیو یا کلینیک شما هم‌سطح باشند. | **EN:** `Identity Layer — Tone, Visual Hierarchy & Restraint`<br>**FA:** لایه هویت — لحن، سلسله‌مراتب بصری و ظرافت | **EN:** `Immediate credibility from the first scroll.`<br>**FA:** اعتبار و اعتمادسازی فوری از همان اسکرول اول. | **KEEP** |
| **SYS / 03** | `Services & Programs Presentation`<br>ارائه حرفه‌ای خدمات و برنامه‌ها | **EN:** `Clear structuring of your coaching programs, memberships, treatments, or packages so prospective clients immediately understand what fits them.`<br>**FA:** دسته‌بندی شفاف برنامه‌های مربیگری، عضویت‌ها، خدمات درمانی یا پکیج‌ها تا مشتریان بالقوه فوراً بفهمند کدام گزینه برایشان مناسب است. | **EN:** `Clarity Layer — Offer Framing & Decision Support`<br>**FA:** لایه شفافیت — قاب‌بندی خدمات و کمک به تصمیم‌گیری | **EN:** `Fewer repetitive questions and better-fit prospects.`<br>**FA:** پرسش‌های تکراری کمتر و مشتریان هماهنگ‌تر با خدمات شما. | **KEEP** |
| **SYS / 04** | `Results & Proof Architecture`<br>معماری نمایش نتایج و اعتبار | **EN:** `Thoughtful, credible layouts prepared for your real client stories, credentials, environment photography, and methodology without noisy hype.`<br>**FA:** چیدمان‌های سنجیده و معتبر برای نمایش داستان واقعی مشتریان، مدارک تخصصی، تصاویر محیط و متد کاری شما؛ بدون هیاهوی اغراق‌آمیز. | **EN:** `Trust Layer — Authentic Evidence & Authority`<br>**FA:** لایه اعتماد — شواهد واقعی و اعتبار حرفه‌ای | **EN:** `Quiet confidence that supports higher-value services.`<br>**FA:** اطمینان و اعتباری آرام که از ارائه خدمات ارزشمندتر پشتیبانی می‌کند. | **KEEP** |
| **SYS / 05** | `Lead Generation & Inquiry Systems`<br>سیستم‌های جذب سرنخ و ثبت درخواست | **EN:** `Structured inquiry pathways with clean validation and instant notifications so serious prospects can reach you directly without friction.`<br>**FA:** مسیرهای ساختارمند ثبت درخواست با اعتبارسنجی دقیق و اعلان فوری تا مشتریان جدی بدون هیچ اصطکاکی مستقیماً به شما برسند. | **EN:** `Conversion Layer — Focused Inquiry Capture`<br>**FA:** لایه تبدیل — جذب متمرکز درخواست‌ها | **EN:** `Organized leads delivered straight to your workflow.`<br>**FA:** درخواست‌های منظم که مستقیماً به جریان کاری شما می‌رسند. | **KEEP** |
| **SYS / 06** | `Responsive Mobile-First Experiences`<br>تجربه واکنش‌گرا و موبایل‌محور | **EN:** `Deliberately composed mobile layouts tested across real phone viewports and Instagram's in-app browser, where most prospects first meet your brand.`<br>**FA:** چیدمان‌های موبایل با دقت طراحی و روی ابعاد واقعی گوشی و مرورگر داخلی اینستاگرام آزمایش می‌شوند؛ جایی که بیشتر مشتریان برای اولین بار با برند شما آشنا می‌شوند. | **EN:** `Experience Layer — Touch Ergonomics & Fluid Viewports`<br>**FA:** لایه تجربه — راحتی لمس و نمایش روان در تمام اندازه‌ها | **EN:** `Seamless reading and action on every screen size.`<br>**FA:** مطالعه و اقدام بی‌نقص روی هر اندازه صفحه‌نمایش. | **KEEP** |

---

## SECTION 05 — WHY COACH RISE (`WhyCoachRiseSection.jsx` + `WHY_COACH_RISE_CONTENT`)

| Element | Exact English | Natural Persian Translation | Intended Meaning | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Section index & eyebrow | `05 / WHY COACH RISE` | ۰۵ / چرا Coach Rise | Introduces the studio's working principles. | Clear and direct. | **KEEP** |
| Main heading (`<h2>`) | `A More Thoughtful Approach to Every Project.` | رویکردی سنجیده‌تر برای هر پروژه. | Calm, confident differentiation without boastful superlatives. | Refined and authentic. | **KEEP** |
| Lead paragraph | `No templates. No unnecessary complexity. Just a website shaped around your business and the people you want to reach.` | بدون قالب آماده. بدون پیچیدگی اضافی. فقط وب‌سایتی شکل‌گرفته بر اساس کسب‌وکار شما و افرادی که می‌خواهید با آن‌ها ارتباط بگیرید. | Summarizes the studio promise in 19 plain words. | Crisp, memorable, high trust. | **KEEP** |

### All 6 Working Principles

| # | Principle (EN / FA) | Complete Description (EN / FA) | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- |
| **01** | `Built Around Your Brand`<br>ساخته شده بر اساس برند شما | **EN:** `Every project starts from your positioning, tone, and visual identity, never a pre-made layout waiting for a logo swap.`<br>**FA:** هر پروژه از جایگاه برند، لحن و هویت بصری شما شروع می‌شود؛ نه از یک چیدمان آماده که فقط لوگوی شما رویش قرار گیرد. | Strong and concrete. Slight repetition of "Built Around Your Brand" from Hero ambient label, though fine in context. | **KEEP** |
| **02** | `Designed for Your Audience`<br>طراحی شده برای مخاطبان شما | **EN:** `Structured around how fitness, wellness, and health clients read services, build trust, and decide to reach out.`<br>**FA:** بر اساس نحوه مطالعه خدمات، شکل‌گیری اعتماد و تصمیم‌گیری مشتریان تناسب اندام، تندرستی و سلامت ساختاردهی می‌شود. | Connects design directly to buyer behavior. | **KEEP** |
| **03** | `Responsive by Design`<br>واکنش‌گرا در ذات طراحی | **EN:** `Mobile layouts are shaped with the same care as desktop, with clear typography, comfortable tap targets, and natural scrolling.`<br>**FA:** چیدمان موبایل با همان دقت دسکتاپ شکل می‌گیرد؛ با تایپوگرافی خوانا، فضای لمس مناسب و اسکرول طبیعی. | Practical, specific proof of craft. | **KEEP** |
| **04** | `Clear Customer Journey`<br>مسیر شفاف مشتری | **EN:** `Each section serves one clear purpose: orient the visitor, explain what you offer, and make the next step easy.`<br>**FA:** هر بخش یک هدف مشخص دارد: راهنمایی بازدیدکننده، توضیح روشن خدمات شما و ساده‌کردن قدم بعدی. | Clear, memorable, zero fluff. | **KEEP** |
| **05** | `Custom, Not Cookie-Cutter`<br>اختصاصی، نه تکراری و کلیشه‌ای | **EN:** `No bloated page builders or recycled themes. Clean, tailored design built specifically for your studio, coaching, or clinic.`<br>**FA:** بدون صفحه‌سازهای سنگین و قالب‌های تکراری. طراحی تمیز و سفارشی، ویژه استودیو، خدمات مربیگری یا کلینیک شما. | Good anti-template positioning. Slightly echoes #01 and Section 04 `SYS / 01` — acceptable emphasis, though could be diversified if owner wants fresher nuance. | **REVIEW** |
| **06** | `Focused on Your Business Goals`<br>متمرکز بر اهداف کسب‌وکار شما | **EN:** `Design decisions support what matters most: presenting your business clearly and turning interest into real inquiries.`<br>**FA:** تمام تصمیم‌های طراحی در خدمت مهم‌ترین هدف است: معرفی شفاف کسب‌وکار شما و تبدیل علاقه به درخواست‌های واقعی. | Commercial, calm, and credible. | **KEEP** |

---

## SECTION 06 — OUR PROCESS (`ProcessSection.jsx` + `PROCESS_CONTENT`)

| Element | Exact English | Natural Persian Translation | Intended Meaning | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Section index & eyebrow | `06 / OUR PROCESS` | ۰۶ / فرایند کار ما | Sets expectations for collaboration. | Clear. | **KEEP** |
| Main heading (`<h2>`) | `A Clear, Structured Path from First Conversation to Launch.` | مسیری شفاف و ساختارمند از اولین گفت‌وگو تا راه‌اندازی. | Reassures busy owners that working together is organized. | Strong and inviting. | **KEEP** |
| Lead paragraph | `Collaboration stays calm, transparent, and predictable across four focused stages.` | همکاری ما در چهار مرحله متمرکز، آرام، شفاف و قابل پیش‌بینی پیش می‌رود. | Reinforces predictability without inventing fixed day counts. | Clear and reassuring. | **KEEP** |
| Card label | `STAGE` | مرحله | Small metadata eyebrow on each column (`01 STAGE` – `04 STAGE`). | Clean architectural rhythm. | **KEEP** |

### All 4 Process Stages (Complete Text)

| # | Stage Title | Summary (EN / FA) | Complete Detail (EN / FA) | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | `Discover`<br>شناخت و کشف | **EN:** `Understand the business, brand, audience, and requirements.`<br>**FA:** درک عمیق کسب‌وکار، برند، مخاطبان و نیازمندی‌ها. | **EN:** `We review your services, target clients, existing brand assets, and business goals so every design decision rests on real clarity.`<br>**FA:** خدمات، مشتریان هدف، دارایی‌های موجود برند و اهداف کسب‌وکار شما را بررسی می‌کنیم تا هر تصمیم طراحی بر پایه شفافیت واقعی باشد. | Clear and thorough. | **KEEP** |
| **02** | `Design & Build`<br>طراحی و پیاده‌سازی | **EN:** `Create a custom website based on the agreed direction.`<br>**FA:** خلق وب‌سایت اختصاصی بر اساس مسیر توافق‌شده. | **EN:** `We craft the visual system, page structure, responsive layouts, and inquiry flow with close attention to typography, pacing, and usability.`<br>**FA:** سیستم بصری، ساختار صفحات، چیدمان‌های واکنش‌گرا و مسیر ثبت درخواست را با دقت بالا در تایپوگرافی، ریتم و کاربری‌پذیری طراحی و پیاده‌سازی می‌کنیم. | Clear and accurate. | **KEEP** |
| **03** | `Review & Refine`<br>بازبینی و اصلاح | **EN:** `Collect feedback and make the agreed adjustments.`<br>**FA:** دریافت بازخورد و اعمال اصلاحات توافق‌شده. | **EN:** `You inspect the live build across desktop and mobile. We refine copy placement, visual details, and interactions until everything feels right.`<br>**FA:** شما نسخه زنده وب‌سایت را روی دسکتاپ و موبایل بررسی می‌کنید. جای‌گذاری متن‌ها، جزئیات بصری و تعاملات را تا زمانی که همه چیز درست و دقیق باشد اصلاح می‌کنیم. | Good. Note: "until everything feels right" is warm, though pairing this conceptually with agreed revision scope (without sounding rigid) protects against scope-creep expectations. | **REVIEW** |
| **04** | `Launch`<br>راه‌اندازی و انتشار | **EN:** `Prepare and publish the finished website.`<br>**FA:** آماده‌سازی و انتشار نسخه نهایی وب‌سایت. | **EN:** `We verify cross-device responsiveness, form delivery, metadata, and performance before publishing your finished website cleanly.`<br>**FA:** پیش از انتشار تمیز نسخه نهایی، نمایش روی دستگاه‌های مختلف، ارسال فرم، متادیتا و سرعت عملکرد را بررسی و تأیید می‌کنیم. | Very professional. Does not mention whether payment happens right before or after final launch approval — aligning this subtly with the payment-after-approval policy is worth considering. | **REVIEW** |

---

## SECTION 07 — FREQUENTLY ASKED QUESTIONS (`FaqSection.jsx` + `FAQ_CONTENT`)

| Element | Exact English | Natural Persian Translation | Intended Meaning | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Section index & eyebrow | `07 / FREQUENTLY ASKED QUESTIONS` | ۰۷ / سوالات متداول | Practical buyer-confidence section right before the Inquiry form. | Clear. | **KEEP** |
| Main heading (`<h2>`) | `Practical Answers Before You Reach Out.` | پاسخ‌های کاربردی پیش از آن‌که پیام دهید. | Calm, transparent pre-inquiry positioning. | Natural and welcoming. | **KEEP** |
| Lead paragraph | `Clear, straightforward details on how we approach scope, pricing, payment, and launch.` | جزئیات شفاف و صریح درباره نحوه قیمت‌گذاری، محدوده پروژه، پرداخت و راه‌اندازی. | Prepares the reader for pricing and payment clarity. | Accurate to the actual 9 questions. | **KEEP** |

### All 9 FAQ Items (Complete, Unabridged Questions & Answers)

#### FAQ 01 (`id: "expensive"`) — Pricing Affordability
- **Exact English Question:** `Is a custom website going to be expensive?`
- **Complete English Answer:** `Not necessarily. We believe a professional website should be within reach for growing businesses. Our projects are priced thoughtfully, with a clear scope and no unnecessary extras. We'll discuss your needs and provide a clear quote before any work begins, so you know exactly what to expect.`
- **Persian Question:** آیا طراحی وب‌سایت اختصاصی گران است؟
- **Persian Answer:** لزوماً نه. ما باور داریم یک وب‌سایت حرفه‌ای باید برای کسب‌وکارهای در حال رشد قابل دسترس باشد. پروژه‌های ما با قیمت‌گذاری منطقی، محدوده مشخص و بدون هزینه‌های اضافه و غیرضروری انجام می‌شوند. پیش از شروع هر کاری نیازهای شما را بررسی می‌کنیم و یک برآورد شفاف ارائه می‌دهیم تا دقیقاً بدانید چه انتظاری داشته باشید.
- **Customer Concern Addressed:** Budget anxiety — removes the fear that "custom" automatically means agency-level high cost or surprise charges.
- **Editorial Assessment:** Reassuring, transparent, and makes zero fabricated price claims or unrealistic guarantees. Strong tone.
- **Recommendation:** **KEEP**

#### FAQ 02 (`id: "payment-timing"`) — Payment After Approval
- **Exact English Question:** `When do I need to pay?`
- **Complete English Answer:** `You don't need to pay upfront. We complete the agreed project and give you the opportunity to review the finished website. Payment is only requested once you've reviewed the completed work and are fully satisfied with it. We want you to feel confident in what you're receiving before making your payment.`
- **Persian Question:** چه زمانی باید پرداخت انجام دهم؟
- **Persian Answer:** نیازی به پرداخت پیش‌پرداخت ندارید. ما پروژه توافق‌شده را کامل می‌کنیم و فرصت بررسی نسخه نهایی وب‌سایت را در اختیار شما می‌گذاریم. درخواست پرداخت تنها زمانی انجام می‌شود که کار کامل‌شده را بررسی کرده باشید و از نتیجه کاملاً راضی باشید. می‌خواهیم پیش از پرداخت، از چیزی که دریافت می‌کنید کاملاً مطمئن باشید.
- **Customer Concern Addressed:** Risk of paying upfront for a website that might not meet expectations.
- **Editorial Assessment:** Very clear and genuine differentiator. **Small commercial clarity note:** `"are fully satisfied with it"` is warm and trustworthy; just be aware that for operational protection you may eventually want internal clarity on how "agreed scope" and final approval before domain transfer/launch work together (no need to add legalese to the FAQ unless desired).
- **Recommendation:** **KEEP** (note subtle scope clarity for owner review)

#### FAQ 03 (`id: "pricing"`) — Pricing Structure
- **Exact English Question:** `How is pricing structured?`
- **Complete English Answer:** `Every project is scoped individually based on your business needs, number of sections or pages, content readiness, and functional requirements. After you submit an inquiry and we discuss your goals, we provide a clear, written scope and quote before any work begins.`
- **Persian Question:** ساختار قیمت‌گذاری چگونه است؟
- **Persian Answer:** محدوده و هزینه هر پروژه به‌صورت جداگانه و بر اساس نیازهای کسب‌وکار، تعداد بخش‌ها یا صفحات، آماده بودن محتوا و قابلیت‌های فنی مورد نیاز تعیین می‌شود. پس از ارسال درخواست و گفت‌وگو درباره اهداف شما، پیش از شروع کار یک شرح خدمات و پیش‌فاکتور مکتوب و شفاف ارائه می‌کنیم.
- **Customer Concern Addressed:** How the price is calculated and whether quotes are transparent.
- **Editorial Assessment:** Honest, clear, and complements FAQ 01 cleanly.
- **Recommendation:** **KEEP**

#### FAQ 04 (`id: "timeline"`) — Project Timelines
- **Exact English Question:** `How long does a website project typically take?`
- **Complete English Answer:** `Timelines depend on the size of the website, custom design requirements, and how quickly brand materials and feedback are ready. We outline realistic milestones together during the Discover stage so you always know what comes next.`
- **Persian Question:** طراحی یک وب‌سایت معمولاً چقدر زمان می‌برد؟
- **Persian Answer:** زمان‌بندی پروژه به اندازه وب‌سایت، میزان طراحی اختصاصی و سرعت آماده شدن محتوا و بازخوردهای شما بستگی دارد. در مرحله کشف و شناخت (Discover)، مراحل و زمان‌بندی واقع‌بینانه را با هم مشخص می‌کنیم تا همیشه بدانید قدم بعدی چیست.
- **Customer Concern Addressed:** Launch timing and predictability without fake fixed-day guarantees.
- **Editorial Assessment:** Honest and complies with no-invented-guarantees rule.
- **Recommendation:** **KEEP**

#### FAQ 05 (`id: "custom-design"`) — Custom vs. Template
- **Exact English Question:** `Is every website custom-designed for my brand?`
- **Complete English Answer:** `Yes. We do not resell pre-made themes or force your business into a generic template. Each website's visual direction, layout structure, and messaging hierarchy are tailored to your brand and the clients you serve.`
- **Persian Question:** آیا تمام وب‌سایت‌ها به‌صورت اختصاصی برای برند من طراحی می‌شوند؟
- **Persian Answer:** بله. ما قالب‌های آماده نمی‌فروشیم و کسب‌وکار شما را داخل یک الگوی تکراری قرار نمی‌دهیم. جهت‌گیری بصری، ساختار چیدمان و سلسله‌مراتب پیام در هر وب‌سایت متناسب با برند و مخاطبان شما طراحی می‌شود.
- **Customer Concern Addressed:** Fear of paying for a template disguised as custom work.
- **Editorial Assessment:** Clear, direct, confident answer.
- **Recommendation:** **KEEP**

#### FAQ 06 (`id: "mobile-instagram"`) — Mobile & Instagram Browser
- **Exact English Question:** `Will the website work smoothly on mobile and Instagram's browser?`
- **Complete English Answer:** `Yes. Because many fitness, wellness, and health clients first tap a link from Instagram, we design and test mobile viewports deliberately — checking legibility, viewport height behavior, touch targets, and form usability on real phone screen sizes.`
- **Persian Question:** آیا وب‌سایت روی موبایل و مرورگر داخلی اینستاگرام روان کار می‌کند؟
- **Persian Answer:** بله. از آن‌جا که بسیاری از مشتریان حوزه تناسب اندام، تندرستی و سلامت برای اولین بار از طریق لینک اینستاگرام وارد می‌شوند، نمایش موبایل را با دقت طراحی و آزمایش می‌کنیم؛ از جمله خوانایی متن‌ها، رفتار ارتفاع صفحه، اندازه دکمه‌های لمسی و کارکرد فرم روی ابعاد واقعی گوشی.
- **Customer Concern Addressed:** The #1 real-world traffic source for fitness coaches (Instagram bio link).
- **Editorial Assessment:** Specific and credible. Note: minor technical phrase `"viewport height behavior"` — perfectly accurate, though `"smooth scrolling and screen fit"` would be even friendlier for non-technical coaches.
- **Recommendation:** **REVIEW** (optional simplification)

#### FAQ 07 (`id: "materials"`) — Materials Needed Before Starting
- **Exact English Question:** `What materials do I need before we start?`
- **Complete English Answer:** `You do not need everything finalized before reaching out. Existing logos, brand colors, photos, or notes about your services are helpful starting points, and during the Discover stage we clarify exactly what is needed and how to structure your copy.`
- **Persian Question:** پیش از شروع همکاری چه مطالبی لازم است آماده داشته باشم؟
- **Persian Answer:** لازم نیست پیش از پیام دادن همه چیز کاملاً آماده باشد. لوگو، رنگ‌های برند، عکس‌ها یا یادداشت‌های اولیه درباره خدمات شما نقطه شروع بسیار خوبی هستند و در مرحله شناخت (Discover) دقیقاً مشخص می‌کنیم چه چیزهایی لازم است و چطور محتوای شما را ساختاردهی کنیم.
- **Customer Concern Addressed:** Procrastination / hesitation from owners who don't have copy or photos finalized yet.
- **Editorial Assessment:** Lowering the barrier to inquiry effectively.
- **Recommendation:** **KEEP**

#### FAQ 08 (`id: "maintenance"`) — Updates & Ongoing Maintenance
- **Exact English Question:** `What about updates and ongoing maintenance after launch?`
- **Complete English Answer:** `Once your website launches, we can discuss the level of ongoing support or periodic updates that makes sense for your business — whether you need occasional content adjustments or future section expansions as your services evolve.`
- **Persian Question:** وضعیت به‌روزرسانی و پشتیبانی پس از راه‌اندازی چگونه است؟
- **Persian Answer:** پس از راه‌اندازی وب‌سایت می‌توانیم درباره سطح پشتیبانی مستمر یا به‌روزرسانی‌های دوره‌ای متناسب با کسب‌وکار شما گفت‌وگو کنیم؛ چه نیاز به تغییرات مقطعی محتوا داشته باشید و چه بخواهید همگام با رشد خدماتتان بخش‌های جدیدی اضافه کنید.
- **Customer Concern Addressed:** Post-launch abandonment fears.
- **Editorial Assessment:** Honest and flexible without committing to unapproved maintenance pricing or SLAs.
- **Recommendation:** **KEEP**

#### FAQ 09 (`id: "get-started"`) — How to Start
- **Exact English Question:** `How do we get started?`
- **Complete English Answer:** `Fill out the Project Inquiry form below with your business details and a brief note on what you have in mind. We review every inquiry personally and follow up directly to discuss next steps.`
- **Persian Question:** چطور همکاری را شروع کنیم؟
- **Persian Answer:** فرم درخواست پروژه در بخش پایین را با مشخصات کسب‌وکار و توضیح کوتاهی درباره آن‌چه در نظر دارید تکمیل کنید. ما هر درخواست را شخصاً بررسی می‌کنیم و برای گفت‌وگو درباره مراحل بعدی مستقیماً با شما تماس می‌گیریم.
- **Customer Concern Addressed:** Clear, immediate next action.
- **Editorial Assessment:** Direct, personal, and reassuring.
- **Recommendation:** **KEEP**

### Commercial Messaging & Coverage Gap Check (FAQ)

| Required Topic | Covered? | Where & How | Gap / Observation |
| :--- | :--- | :--- | :--- |
| Pricing affordability | **Yes** | FAQ 01 (`expensive`) | Clearly states custom sites are not necessarily expensive and priced thoughtfully. |
| No upfront payment | **Yes** | FAQ 02 (`payment-timing`) + Inquiry trust statement | Directly says `"You don't need to pay upfront."` |
| Payment after reviewing & approving | **Yes** | FAQ 02 (`payment-timing`) + Inquiry trust statement | Clearly states payment is requested only after review & satisfaction. |
| Transparent pricing before work begins | **Yes** | FAQ 01 & FAQ 03 | Both confirm a clear written scope & quote before any work begins. |
| Revision expectations | **Partial / Gap** | Mentioned in Process Stage 03 (`Review & Refine`), **NOT** as a dedicated FAQ item | Owners and clients sometimes ask *"How many revisions are included?"* — currently there is no FAQ answering revisions or scope adjustments. |
| Project timelines | **Yes** | FAQ 04 (`timeline`) | Outlined honestly without invented guarantees. |
| What is included in the service | **Partial / Gap** | Covered in Section 04 (`What We Build`), **NOT** explicitly summarized as an FAQ (*"What's included in a website project?"* / domain & hosting responsibility) | Adding a concise clarity note on domain/hosting/copy ownership in a future round may prevent pre-sales confusion. |
| How to start | **Yes** | FAQ 09 (`get-started`) | Points directly to the inquiry form. |

---

## SECTION 08 — PROJECT INQUIRY (`InquirySection.jsx` + `INQUIRY_CONTENT` + Validation/API)

### Section Copy & Trust Elements

| Element | Exact English | Natural Persian Translation | Intended Meaning | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Section index & eyebrow | `08 / PROJECT INQUIRY` | ۰۸ / درخواست پروژه | Labels the primary conversion section. | Clear. | **KEEP** |
| Main heading (`<h2>`) | `Your Next Step Starts Here.` | قدم بعدی شما از اینجا شروع می‌شود. | Calm, direct invitation to begin. | Warm, concise, less cliché than generic "Contact Us". | **KEEP** |
| Supporting paragraph | `Tell us a little about your business. We'll learn what you need, explore the right direction, and help you move forward with a website built around your goals.` | کمی درباره کسب‌وکار خودتان برایمان بنویسید. نیازهای شما را می‌شناسیم، مسیر درست را بررسی می‌کنیم و کمک می‌کنیم با وب‌سایتی متناسب با اهدافتان به جلو حرکت کنید. | Low-pressure framing of the inquiry conversation. | Natural, welcoming, authentic. | **KEEP** |
| Trust statement | `Clear pricing. No upfront payment. You approve the finished website before you pay.` | قیمت‌گذاری شفاف. بدون پرداخت پیش‌پرداخت. پیش از پرداخت، نسخه نهایی وب‌سایت را تأیید می‌کنید. | Surfaces Coach Rise's strongest risk-reversal differentiator directly beside the form. | Outstanding conversion copy — concise, clear, scannable. | **KEEP** |
| Reassurance bullet 1 | `Every inquiry is reviewed directly — no automated sales funnels.` | هر درخواست مستقیماً توسط تیم ما بررسی می‌شود؛ بدون قیف‌های فروش خودکار. | Builds personal human trust. | Strong and honest. | **KEEP** |
| Reassurance bullet 2 | `Share as much or as little detail as you have ready right now.` | هر مقدار از اطلاعات که در حال حاضر آماده دارید را بنویسید. | Reduces form friction for busy coaches. | Effective conversion reassurance. | **KEEP** |
| Reassurance bullet 3 | `We respond via email or WhatsApp based on what works best for you.` | بر اساس آن‌چه برای شما راحت‌تر است، از طریق ایمیل یا واتس‌اپ پاسخ می‌دهیم. | Clarifies how follow-up works. | Clear and practical. | **KEEP** |
| Direct Instagram label | `DIRECT INSTAGRAM` | اینستاگرام مستقیم | Alternative light-touch contact path. | Clear. | **KEEP** |
| Direct Instagram link | `@coach_rise` (`https://www.instagram.com/coach_rise/`) | `@coach_rise` | Automatically updated via `SITE_BRAND.contact` in Round 04.1. | Matches confirmed owner account. | **KEEP** |

### Complete Form Fields Specification (6 Required + 1 Optional)

| # | Label (EN / FA) | Required? | Placeholder / Default Option | Options / Notes | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `Full Name *`<br>نام و نام خانوادگی | **Required** | `Your full name` | Text input (`autoComplete="name"`). | **KEEP** |
| 2 | `Business Name *`<br>نام کسب‌وکار | **Required** | `Your brand, gym, or clinic name` | Text input (`autoComplete="organization"`). | **KEEP** |
| 3 | `Email Address *`<br>نشانی ایمیل | **Required** | `you@yourbusiness.com` | Email input (`autoComplete="email"`). | **KEEP** |
| 4 | `Business Type *`<br>نوع کسب‌وکار | **Required** | Default: `Select business type` | Options: `Personal Trainer / Fitness Coach`, `Online Coaching Business`, `Gym / Fitness Center`, `Fitness / Sports Studio`, `Wellness Business`, `Health Clinic`, `Other`. | **KEEP** |
| 5 | `Mobile / WhatsApp Number *`<br>شماره موبایل / واتس‌اپ | **Required** | Country button: `Code` (no forced US default)<br>Phone input: `Local mobile or WhatsApp number`<br>Search placeholder: `Search country, ISO, or +code...`<br>Empty search: `No matching country found.` | Searchable listbox built from `libphonenumber-js/min` (ISO + country name + `+code`). `aria-label` when unselected: `Select country calling code`. | **KEEP** |
| 6 | `Instagram Profile *`<br>پروفایل اینستاگرام | **Required** | `@yourusername or instagram.com/yourusername` | Accepts `@handle`, `handle`, or full/partial Instagram profile URL. | **KEEP** |
| 7 | `Project Description (Optional)`<br>توضیحات پروژه (اختیاری) | **Optional** | `Tell us briefly about your business, goals, or what you have in mind...` | Textarea, 4 rows, `maxLength={2000}`. | **KEEP** |

*(Note: A visually hidden honeypot field `companyWebsite` / label `Company Website` is present strictly for anti-spam with `aria-hidden="true"` and `tabIndex={-1}`.)*

### Complete User-Visible Form Status & Validation Messages

| Category | Source File | Exact English Message | Natural Persian Translation | Status |
| :--- | :--- | :--- | :--- | :--- |
| Submit button (idle) | `data/siteContent.js` | `Submit Project Inquiry` | ارسال درخواست پروژه | **KEEP** |
| Submit button (loading) | `data/siteContent.js` | `Sending Inquiry...` | در حال ارسال درخواست... | **KEEP** |
| Success title | `data/siteContent.js` | `Your Project Inquiry Has Been Received.` | درخواست پروژه شما دریافت شد. | **KEEP** |
| Success message | `data/siteContent.js` | `Thank you for reaching out to Coach Rise. We have received your details and will get in touch soon to discuss your website project.` | از تماس شما با Coach Rise سپاسگزاریم. اطلاعات شما دریافت شد و به‌زودی برای گفت‌وگو درباره پروژه وب‌سایتتان با شما تماس خواهیم گرفت. | **KEEP** |
| Reset button (after success) | `InquirySection.jsx` | `Send another inquiry` | ارسال یک درخواست دیگر | **KEEP** |
| Validation — Full Name | `lib/inquiryValidation.js` | `Please enter your full name.` | لطفاً نام و نام خانوادگی خود را وارد کنید. | **KEEP** |
| Validation — Business Name | `lib/inquiryValidation.js` | `Please enter your business name.` | لطفاً نام کسب‌وکار خود را وارد کنید. | **KEEP** |
| Validation — Email | `lib/inquiryValidation.js` | `Please enter a valid email address.` | لطفاً یک نشانی ایمیل معتبر وارد کنید. | **KEEP** |
| Validation — Business Type | `lib/inquiryValidation.js` | `Please select your business type.` | لطفاً نوع کسب‌وکار خود را انتخاب کنید. | **KEEP** |
| Validation — Missing country code | `lib/inquiryValidation.js` | `Please select your country code.` | لطفاً پیش‌شماره کشور خود را انتخاب کنید. | **KEEP** |
| Validation — Invalid country code | `lib/inquiryValidation.js` | `Please select a valid country code.` | لطفاً یک پیش‌شماره کشور معتبر انتخاب کنید. | **KEEP** |
| Validation — Missing phone number | `lib/inquiryValidation.js` | `Please enter your mobile or WhatsApp number.` | لطفاً شماره موبایل یا واتس‌اپ خود را وارد کنید. | **KEEP** |
| Validation — Invalid phone number | `lib/inquiryValidation.js` | `Please enter a valid mobile number for the selected country.` | لطفاً یک شماره موبایل معتبر برای کشور انتخاب‌شده وارد کنید. | **KEEP** |
| Validation — Missing Instagram | `lib/inquiryValidation.js` | `Please enter your Instagram profile.` | لطفاً آدرس یا شناسه پروفایل اینستاگرام خود را وارد کنید. | **KEEP** |
| Validation — Reserved Instagram path | `lib/inquiryValidation.js` | `Please enter a valid Instagram profile handle, not a post or reel link.` | لطفاً شناسه یک پروفایل معتبر اینستاگرام وارد کنید، نه لینک پست یا ریلز. | **KEEP** |
| Validation — Invalid Instagram format | `lib/inquiryValidation.js` | `Please enter a valid Instagram handle (letters, numbers, periods, or underscores).` | لطفاً یک شناسه اینستاگرام معتبر وارد کنید (حروف، اعداد، نقطه یا زیرخط). | **KEEP** |
| API — Rate limit (429) | `app/api/inquiry/route.js` | `Too many inquiries sent from this connection. Please wait a few minutes and try again.` | تعداد درخواست‌های ارسالی از این اتصال زیاد است. لطفاً چند دقیقه صبر کنید و دوباره تلاش کنید. | **KEEP** |
| API — Invalid body (400) | `app/api/inquiry/route.js` | `Invalid inquiry request.` | درخواست نامعتبر است. | **KEEP** |
| API — Honeypot reject (400) | `app/api/inquiry/route.js` | `Unable to process submission.` | امکان پردازش این درخواست وجود ندارد. | **KEEP** |
| API — Validation summary (400) | `app/api/inquiry/route.js` | `Please review the highlighted fields and try again.` | لطفاً بخش‌های مشخص‌شده را بررسی و دوباره تلاش کنید. | **KEEP** |
| API — Telegram unconfigured (503) | `lib/telegram.js` | `The inquiry service is temporarily unavailable. Please try again later or reach out via Instagram.` | سرویس ارسال درخواست موقتاً در دسترس نیست. لطفاً بعداً دوباره تلاش کنید یا از طریق اینستاگرام با ما در ارتباط باشید. | **KEEP** |
| API — Delivery failed (502) & client fallback | `lib/telegram.js` / `InquirySection.jsx` | `We couldn't deliver your inquiry right now. Your details are still here—please try again in a moment.` | در حال حاضر امکان ارسال درخواست وجود ندارد. اطلاعات شما همچنان محفوظ است؛ لطفاً لحظاتی دیگر دوباره تلاش کنید. | **KEEP** |
| API — Unexpected server error (500) | `app/api/inquiry/route.js` | `Something went wrong while sending your inquiry. Your details are preserved—please try again.` | هنگام ارسال درخواست مشکلی پیش آمد. اطلاعات شما حفظ شده است؛ لطفاً دوباره تلاش کنید. | **KEEP** |
| Client — Network failure catch | `InquirySection.jsx` | `A network error occurred while sending your inquiry. Your details are preserved—please try again.` | خطای شبکه هنگام ارسال درخواست رخ داد. اطلاعات شما حفظ شده است؛ لطفاً دوباره تلاش کنید. | **KEEP** |

---

## SECTION 09 — FOOTER (`FooterSection.jsx` + `FOOTER_CONTENT` + `SITE_BRAND`)

*(Reflects finalized Round 04.1 contact corrections.)*

| Element | Exact English | Natural Persian Translation | Intended Meaning | Assessment | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Logo `aria-label` | `Coach Rise home` | خانه Coach Rise | Returns visitor to `#top`. | Standard and accessible. | **KEEP** |
| Brand description | `Specialized web design studio building custom digital systems for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.` | استودیو تخصصی طراحی وب که سیستم‌های دیجیتال اختصاصی برای مربیان تناسب اندام، مربیان شخصی، باشگاه‌ها، برندهای تندرستی و کلینیک‌های سلامت می‌سازد. | Summarizes brand positioning at the bottom of the page. | Clear and accurate. | **KEEP** |
| Tagline | `Your Brand. Your Website. Your System.` | برند شما. وب‌سایت شما. سیستم شما. | Echoes Hero tagline to close the page consistently. | Strong brand closure. | **KEEP** |
| Column 2 heading | `NAVIGATION` | دسترسی سریع | Heads the 6 anchor links. | Clean and scannable. | **KEEP** |
| Navigation links | `The Challenge`, `Who We Work With`, `What We Build`, `Our Process`, `FAQ`, `Start Your Project` | چالش، ما با چه کسانی کار می‌کنیم، چه چیزی می‌سازیم، فرایند کار ما، سوالات متداول، پروژه خود را شروع کنید | Covers every core section on the page. | Minor naming alignment note vs Header (`Who We Serve` / `Capabilities` / `Start a Project`). | **REVIEW** |
| Column 3 heading | `CONNECT` | راه‌های ارتباط | Heads the direct contact links. | Clean and direct. | **KEEP** |
| Instagram link | `@coach_rise` (`https://www.instagram.com/coach_rise/`) | `@coach_rise` | Confirmed official Instagram account, opens in new tab with icon. | Exact confirmed username and URL. | **KEEP** |
| WhatsApp link | `WhatsApp` (accessible label: `Chat on WhatsApp`) | `WhatsApp` (گفت‌وگو در واتس‌اپ) | Direct WhatsApp chat destination configured privately without exposing the phone number anywhere in visible text, tooltips, or aria labels. | Replaces the old email contact cleanly while honoring full privacy. | **KEEP** |
| Copyright notice | `© {year} Coach Rise. All rights reserved.` | © {year} Coach Rise. تمامی حقوق محفوظ است. | Standard dynamic copyright notice. | Accurate. | **KEEP** |
| Bottom right rail | `FITNESS / WELLNESS / HEALTH WEB ARCHITECTURE` | معماری وب برای تناسب اندام / تندرستی / سلامت | Subtle closing positioning line. | Clean and consistent. | **KEEP** |

---

## Executive Editorial Summary (Recommendations Only — No Unapproved Copy Changes Applied)

1. **Overall Quality:** The website's English copy is genuinely strong, natural, calm, and authentic. There are **no grammar/spelling errors**, no fake metrics, no invented testimonials, no emojis, and no aggressive sales hype.
2. **Pricing & Payment-After-Approval Positioning:** Very well handled across `FAQ 01`, `FAQ 02`, `FAQ 03`, and the Section 08 `trustStatement`. Together they clearly communicate accessible pricing, written scope before starting, zero upfront payment, and payment strictly after review and satisfaction.
3. **Top Minor Improvements to Consider in a Future Approved Copy Round:**
   - **Label consistency between Header and Footer/Sections:** Align `Who We Serve` vs `Who We Work With`, `Capabilities` vs `What We Build`, and `Start a Project` vs `Start Your Project`.
   - **FAQ Gap — Revisions:** Add a short FAQ explaining how revisions and feedback rounds work (connecting smoothly to Process Stage 03 `Review & Refine`).
   - **FAQ Gap — Scope / Ownership / Hosting:** Briefly clarify what is included (e.g., domain, hosting, and ongoing ownership) so prospective clients know there are no hidden post-launch surprises.
   - **Wellness Image Alt Text:** Update `wellness-coaching.jpg`'s `imageAlt` from `"Wellness and recovery consultation environment"` to accurately describe the healthy meal/nutrition preparation scene.
   - **Light Terminology Polish:** Optional softening of `"viewport height behavior"` (FAQ 06), `"Build your dedicated system"` (Section 02 link), and ambient `"SURFACE 01 / BEYOND THE FOG"` (Hero) if you prefer purely plain-spoken commercial phrasing.
