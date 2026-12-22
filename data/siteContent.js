/**
 * Coach Rise — Centralized Site Content (All 9 Sections)
 *
 * Authenticity Guardrails:
 * - No portfolio grid, no fictional client websites, no invented testimonials or stats.
 * - No fixed pricing/delivery guarantees.
 * - No emojis or decorative Unicode pictographs anywhere in UI copy.
 * - Anchor contract: #top, #challenge, #who-we-serve, #capabilities, #why-coach-rise,
 *   #process, #faq, #project-inquiry.
 */

export const SITE_BRAND = {
  name: "Coach Rise",
  tagline: "Your Brand. Your Website. Your System.",
  positioning:
    "A Specialized Web Design Studio for Fitness, Wellness & Health Businesses.",
  primaryCta: "Start Your Project",
  logo: {
    primarySrc: "/images/brand/logo-cr-tight.png",
    width: 648,
    height: 409,
    alt: "Coach Rise logo",
  },
  contact: {
    instagramHandle: "@coach_rise",
    instagramUrl: "https://www.instagram.com/coach_rise/",
    whatsappLabel: "WhatsApp",
    whatsappUrl: "https://wa.me/14502874432",
  },
};

export const NAV_ITEMS = [
  { label: "Who We Work With", href: "#who-we-serve" },
  { label: "What We Build", href: "#capabilities" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const NAV_CTA = {
  label: "Start Your Project",
  href: "#project-inquiry",
};

export const HERO_CONTENT = {
  eyebrow: "SPECIALIZED WEB DESIGN STUDIO",
  headline: "Your Business Deserves a Website That Works as Hard as You Do.",
  headlineLines: [
    "Your Business Deserves",
    "a Website That Works",
    "as Hard as You Do.",
  ],
  supportingCopy:
    "We create custom websites for fitness coaches, personal trainers, gyms, fitness studios, wellness brands, and health clinics.",
  primaryCta: {
    label: "Start Your Project",
    href: "#project-inquiry",
  },
  secondaryCta: {
    label: "See What We Build",
    href: "#capabilities",
  },
  paymentReassurance: "No Payment Until You're 100% Satisfied.",
  sectorsMeta: "FITNESS / WELLNESS / HEALTH",
  tagline: "Your Brand. Your Website. Your System.",
};

export const CHALLENGE_CONTENT = {
  index: "2",
  eyebrow: "THE CHALLENGE",
  heading:
    "Your Social Presence Starts the Conversation. Your Website Takes It Further.",
  lead: "Social media is where people discover your work, connect with your energy, and begin a conversation. A dedicated website gives those visitors a clear, structured place to understand your services, explore your expertise, and take the next step without confusion.",
  note: "Rather than repeating an Instagram profile, your website brings your entire brand experience together in one place you own.",
  columns: {
    socialOnly: {
      label: "SOCIAL MEDIA ALONE",
      title: "Strong for Discovery",
      points: [
        {
          title: "Fast-Moving Content",
          detail:
            "Posts and reels introduce people to your brand, though key service details quickly scroll out of view.",
        },
        {
          title: "Unstructured Inquiries",
          detail:
            "Questions and serious requests often land in the same DM thread without the context you need.",
        },
        {
          title: "Shared Platform Format",
          detail:
            "Profiles follow one standard layout, leaving limited room to reflect what makes your business distinct.",
        },
        {
          title: "Scattered Next Steps",
          detail:
            "Visitors often tap through multiple bio links, forms, or PDFs before finding the right way to reach out.",
        },
      ],
    },
    brandSystem: {
      label: "DEDICATED BRAND WEBSITE",
      title: "Built to Take It Further",
      points: [
        {
          title: "Clear Service Structure",
          detail:
            "Programs, coaching offers, and treatments are organized clearly so visitors know what fits them.",
        },
        {
          title: "Structured Direct Inquiry",
          detail:
            "Interested clients share the right details upfront, helping every conversation start with clarity.",
        },
        {
          title: "Cohesive Brand Experience",
          detail:
            "Typography, layout, imagery, and pacing work together to reflect the quality of your studio or practice.",
        },
        {
          title: "Smooth Mobile Journey",
          detail:
            "Built for people tapping through from Instagram on their phone so exploring and inquiring feels effortless.",
        },
      ],
    },
  },
};

export const WHO_WE_SERVE_CONTENT = {
  index: "3",
  eyebrow: "WHO WE WORK WITH",
  heading: "Built Exclusively for Fitness, Wellness, and Health Businesses.",
  lead: "We focus solely on brands that help people move, recover, train, and live better. That specialization shapes how we structure offers, language, and client journeys.",
  sectors: [
    {
      id: "coaches",
      index: "1",
      title: "Fitness Coaches & Personal Trainers",
      subtitle: "In-person trainers & online coaching businesses",
      description:
        "For independent coaches and online coaching teams who want a website that reflects their methodology, explains how coaching works, and turns followers into serious applicants.",
      focusAreas: [
        "1-on-1 & online coaching structure",
        "Clear methodology & client expectations",
        "Direct application & inquiry capture",
      ],
      image: "/images/concepts/personal-trainer-coaching.jpg",
      imageAlt: "Personal trainer coaching a client through a kettlebell strength exercise in a modern training studio",
      imagePosition: "object-[50%_20%]",
    },
    {
      id: "gyms",
      index: "2",
      title: "Gyms & Fitness Studios",
      subtitle: "Training facilities, gyms & boutique sports studios",
      description:
        "For strength gyms, conditioning facilities, Pilates and movement studios that need an authoritative digital presence showcasing the space, training environment, and membership pathways.",
      focusAreas: [
        "Facility atmosphere & visual presence",
        "Programs, classes & membership clarity",
        "Local discovery & direct trial inquiries",
      ],
      image: "/images/concepts/gym-studio.jpg",
      imageAlt: "Architectural training gym and strength studio interior",
      imagePosition: "object-center",
    },
    {
      id: "wellness",
      index: "3",
      title: "Wellness Businesses",
      subtitle: "Nutrition, holistic wellness, recovery & lifestyle brands",
      description:
        "For nutritionists, recovery studios, and holistic wellness practices seeking a refined, grounded website that communicates trust without visual clutter or generic templates.",
      focusAreas: [
        "Calm, editorial brand presentation",
        "Service & consultation positioning",
        "Mobile-first reading & inquiry flow",
      ],
      image: "/images/concepts/wellness-coaching.jpg",
      imageAlt: "Woman preparing a fresh, healthy meal bowl in a bright kitchen filled with natural light.",
      imagePosition: "object-[50%_28%]",
    },
    {
      id: "clinics",
      index: "4",
      title: "Health Clinics",
      subtitle: "Physiotherapy, sports medicine & healthcare providers",
      description:
        "For physiotherapy practices, sports medicine clinics, and specialized health providers who require clinical credibility paired with modern, approachable patient navigation.",
      focusAreas: [
        "Treatment & specialist clarity",
        "Patient trust & calm visual hierarchy",
        "Frictionless consultation requests",
      ],
      image: "/images/concepts/health-clinic.jpg",
      imageAlt: "Modern health and physiotherapy clinic space",
      imagePosition: "object-center",
    },
  ],
};

export const CAPABILITIES_CONTENT = {
  index: "4",
  eyebrow: "WHAT WE BUILD",
  heading: "Every Website Is Engineered as a Cohesive Brand System.",
  lead: "Rather than assembling disconnected pages from a theme, we design and build each layer of your website so identity, clarity, and inquiry conversion reinforce one another.",
  items: [
    {
      id: "custom-design",
      code: "SYS / 1",
      title: "Custom Website Design & Development",
      summary:
        "Bespoke visual direction and clean, fast front-end engineering crafted from scratch around your business — never forced into a recycled template.",
      roleInSystem: "Foundation Layer — Architecture, Performance & Visual Precision",
      outcome: "A distinct digital presence you own completely.",
    },
    {
      id: "brand-aligned",
      code: "SYS / 2",
      title: "Brand-Aligned Digital Experiences",
      summary:
        "Typography, color atmosphere, imagery direction, and pacing calibrated to match the real-world quality of your coaching, studio, or clinic.",
      roleInSystem: "Identity Layer — Tone, Visual Hierarchy & Restraint",
      outcome: "Immediate credibility from the first scroll.",
    },
    {
      id: "services-architecture",
      code: "SYS / 3",
      title: "Services & Programs Presentation",
      summary:
        "Clear structuring of your coaching programs, memberships, treatments, or packages so prospective clients immediately understand what fits them.",
      roleInSystem: "Clarity Layer — Offer Framing & Decision Support",
      outcome: "Fewer repetitive questions and better-fit prospects.",
    },
    {
      id: "proof-architecture",
      code: "SYS / 4",
      title: "Results & Proof Architecture",
      summary:
        "Thoughtful, credible layouts prepared for your real client stories, credentials, environment photography, and methodology without noisy hype.",
      roleInSystem: "Trust Layer — Authentic Evidence & Authority",
      outcome: "Quiet confidence that supports higher-value services.",
    },
    {
      id: "lead-systems",
      code: "SYS / 5",
      title: "Lead Generation & Inquiry Systems",
      summary:
        "Structured inquiry pathways with clean validation and instant notifications so serious prospects can reach you directly without friction.",
      roleInSystem: "Conversion Layer — Focused Inquiry Capture",
      outcome: "Organized leads delivered straight to your workflow.",
    },
    {
      id: "mobile-first",
      code: "SYS / 6",
      title: "Responsive Mobile-First Experiences",
      summary:
        "Deliberately composed mobile layouts tested across real phone viewports and Instagram's in-app browser, where most prospects first meet your brand.",
      roleInSystem: "Experience Layer — Touch Ergonomics & Fluid Viewports",
      outcome: "Seamless reading and action on every screen size.",
    },
  ],
};

export const WHY_COACH_RISE_CONTENT = {
  index: "5",
  eyebrow: "WHY COACH RISE",
  heading: "A More Thoughtful Approach to Every Project.",
  lead: "No unnecessary complexity. Just a focused website shaped around your business, your audience, and a clear path to launch.",
  principles: [
    {
      index: "1",
      title: "Built Around Your Brand",
      description:
        "Every website is shaped around your identity, services, audience, and business goals so it reflects the real standard of your work.",
    },
    {
      index: "2",
      title: "A Dedicated Online Presence",
      description:
        "Give visitors a focused home for your business rather than relying solely on social media profiles or generic link-in-bio pages.",
    },
    {
      index: "3",
      title: "A Clear Customer Journey",
      description:
        "Each section serves a clear purpose: helping visitors understand what you offer, trust your expertise, and take the next step.",
    },
    {
      index: "4",
      title: "A Thoughtful Review Process",
      description:
        "You explore a live preview of your website and request agreed refinements before any payment is required.",
    },
    {
      index: "5",
      title: "Lightweight by Design",
      description:
        "Focused, fast-feeling pages built for clean navigation and effortless browsing across mobile and desktop without unnecessary clutter.",
    },
    {
      index: "6",
      title: "A Personal, Direct Process",
      description:
        "Work directly with us from initial discovery to final delivery, with clear communication at every stage.",
    },
  ],
};

export const PROCESS_CONTENT = {
  index: "6",
  eyebrow: "OUR PROCESS",
  heading: "A Clear, Structured Path from First Conversation to Launch.",
  lead: "Collaboration stays calm, transparent, and predictable — from initial discovery and a live preview to final approval before payment.",
  stages: [
    {
      index: "1",
      title: "Discover",
      summary: "Understand your business, brand, services, and goals.",
      detail:
        "We review your Instagram profile, services, audience, preferences, and any existing brand materials so the website starts from real clarity.",
    },
    {
      index: "2",
      title: "Design & Preview",
      summary: "Build your custom website and share an initial demo preview.",
      detail:
        "We design and develop your website around your brand identity, then share an initial preview link so you can explore the result before paying anything.",
    },
    {
      index: "3",
      title: "Review & Refine",
      summary: "Collect your feedback and refine within the agreed scope.",
      detail:
        "You review the preview across desktop and mobile and share any changes you want. We complete the agreed refinements until you're completely satisfied.",
    },
    {
      index: "4",
      title: "Approve & Launch",
      summary: "Confirm final approval, complete payment, and go live.",
      detail:
        "Payment is requested only after your final approval. Once complete, your website is delivered on its final link, with optional custom domain setup arranged afterward if requested.",
    },
  ],
};

export const FAQ_CONTENT = {
  index: "7",
  eyebrow: "FREQUENTLY ASKED QUESTIONS",
  heading: "Practical Answers Before You Reach Out.",
  lead: "Clear, straightforward details on previews, pricing, payment, revisions, and custom domains.",
  items: [
    {
      id: "expensive",
      question: "Is a custom website going to be expensive?",
      answer:
        "Not necessarily. We believe a professional website should be within reach for growing businesses. Our projects are priced thoughtfully, with a clear scope and no unnecessary extras. We'll discuss your needs and provide a clear quote before any work begins, so you know exactly what to expect.",
    },
    {
      id: "payment-timing",
      question: "When do I need to pay?",
      answer:
        "No Payment Until You're 100% Satisfied. We design and build your website, then share an initial preview link so you can explore it before paying anything. You can request the changes you need, and we'll refine the website within the agreed project scope until you're completely happy with the result. Payment is only required after your final approval.",
    },
    {
      id: "pricing",
      question: "How is pricing structured?",
      answer:
        "Every project is scoped individually based on your business needs, number of sections or pages, content readiness, and the features needed. After you submit an inquiry and we discuss your goals, we provide a clear written scope and quote before any work begins.",
    },
    {
      id: "revisions",
      question: "How do revisions and feedback work?",
      answer:
        "Once we share your initial website preview, you can review it thoroughly and share the changes you'd like. We complete the agreed revisions within the project scope before final approval and payment, so everything feels right before your website goes live.",
    },
    {
      id: "custom-domain",
      question: "How is my website delivered, and what about a custom domain?",
      answer:
        "Your initial preview is shared through a demo link so you can explore the website and request agreed refinements before paying. After your final approval and payment, the finished website is delivered through its final live link. If you would like a custom domain, we can arrange its activation and connection after payment; any domain registration or related domain costs are handled separately.",
    },
    {
      id: "timeline",
      question: "How long does a website project typically take?",
      answer:
        "Timelines depend on the size of the website, custom design requirements, and how quickly brand materials and feedback are ready. We outline realistic milestones together during the Discover stage so you always know what comes next.",
    },
    {
      id: "custom-design",
      question: "Is every website custom-designed for my brand?",
      answer:
        "Yes. We do not resell pre-made themes or force your business into a generic template. Each website's visual direction, layout structure, and messaging hierarchy are tailored to your brand and the clients you serve.",
    },
    {
      id: "mobile-instagram",
      question: "Will the website work smoothly on mobile and Instagram's browser?",
      answer:
        "Yes. Because many fitness, wellness, and health clients first tap a link from Instagram, we design and test mobile viewports deliberately — checking legibility, screen fit and smooth scrolling, touch targets, and form usability on real phone screen sizes.",
    },
    {
      id: "materials",
      question: "What materials do I need before we start?",
      answer:
        "You do not need everything finalized before reaching out. We review your existing Instagram profile along with any logos, brand colors, photos, or notes about your services, and during the Discover stage we clarify anything else needed.",
    },
    {
      id: "maintenance",
      question: "What about updates and ongoing maintenance after launch?",
      answer:
        "Once your website launches, we can discuss the level of ongoing support or periodic updates that makes sense for your business — whether you need occasional content adjustments or future section expansions as your services evolve.",
    },
    {
      id: "get-started",
      question: "How do we get started?",
      answer:
        "Fill out the Project Inquiry form below with your business details and a brief note on what you have in mind. We review every inquiry personally and follow up directly to discuss next steps.",
    },
  ],
};

export const INQUIRY_CONTENT = {
  index: "8",
  eyebrow: "PROJECT INQUIRY",
  heading: "Your Next Step Starts Here.",
  lead: "Tell us a little about your business. We'll learn what you need, explore the right direction, and help you move forward with a website built around your goals.",
  trustStatementTitle: "No Payment Until You're 100% Satisfied.",
  trustStatement:
    "We design and build your website, then share an initial preview for your review. You can request the changes you need, and we'll refine the website within the agreed project scope until you're completely happy with the result. Payment is only required after your final approval.",
  reassurance: [
    "Every inquiry is reviewed directly — no automated sales funnels.",
    "Share as much or as little detail as you have ready right now.",
    "We respond via email or WhatsApp based on what works best for you.",
  ],
  businessTypes: [
    "Personal Trainer / Fitness Coach",
    "Online Coaching Business",
    "Gym / Fitness Center",
    "Fitness / Sports Studio",
    "Wellness Business",
    "Health Clinic",
    "Other",
  ],
  submitLabel: "Submit Project Inquiry",
  submittingLabel: "Sending Inquiry...",
  successTitle: "Your Project Inquiry Has Been Received.",
  successMessage:
    "Thank you for reaching out to Coach Rise. We have received your details and will get in touch soon to discuss your website project.",
};

export const FOOTER_CONTENT = {
  description:
    "Specialized web design studio building custom digital systems for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.",
  links: [
    { label: "The Challenge", href: "#challenge" },
    { label: "Who We Work With", href: "#who-we-serve" },
    { label: "What We Build", href: "#capabilities" },
    { label: "Our Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
    { label: "Start Your Project", href: "#project-inquiry" },
  ],
};
