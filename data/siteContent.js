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
  name: "CoachRise",
  tagline: "Your Brand. Your Website. Your System.",
  positioning:
    "A Dedicated Web Design Studio for Fitness, Wellness & Health Businesses.",
  primaryCta: "Start Your Project",
  logo: {
    primarySrc: "/images/brand/logo-cr-tight.png",
    width: 648,
    height: 409,
    alt: "CoachRise logo",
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
  eyebrow: "DEDICATED WEB DESIGN STUDIO",
  headline: "Your Business Deserves a Website That Works as Hard as You Do.",
  headlineLines: [
    "Your Business Deserves",
    "a Website That Works",
    "as Hard as You Do.",
  ],
  supportingCopy:
    "We build custom websites for fitness coaches, personal trainers, gyms, studios, wellness brands, and health clinics.",
  primaryCta: {
    label: "Start Your Project",
    href: "#project-inquiry",
  },
  secondaryCta: {
    label: "See What We Build",
    href: "#capabilities",
  },
  paymentReassurance: "No payment until you're 100% satisfied.",
  sectorsMeta: "FITNESS / WELLNESS / HEALTH",
  tagline: "Your Brand. Your Website. Your System.",
};

export const CHALLENGE_CONTENT = {
  index: "2",
  eyebrow: "THE CHALLENGE",
  heading:
    "Social Media Starts the Conversation. Your Website Takes It Further.",
  lead: "Social media is where people find your work and start a conversation. A dedicated website gives them a clear place to understand your services, see how you work, and take the next step with confidence.",
  note: "Rather than repeating your Instagram profile, your website brings your whole brand together in one place you own.",
  columns: {
    socialOnly: {
      label: "SOCIAL MEDIA ALONE",
      title: "Strong for Discovery",
      points: [
        {
          title: "Fast-Moving Content",
          detail:
            "Posts and reels introduce people to your brand, but key service details quickly scroll out of view.",
        },
        {
          title: "Unstructured Messages",
          detail:
            "Casual questions and serious client requests land in the same DM inbox without the details you need.",
        },
        {
          title: "Fixed Profile Layout",
          detail:
            "Every profile follows the same standard layout, leaving little room to show what makes your business different.",
        },
        {
          title: "Scattered Next Steps",
          detail:
            "Visitors often tap through multiple bio links, forms, and PDFs before finding the right way to reach out.",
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
            "Your coaching offers, plans, and treatments are laid out clearly so visitors know what fits them.",
        },
        {
          title: "Clear Client Requests",
          detail:
            "Interested clients share the right details upfront, so every conversation starts with the full picture.",
        },
        {
          title: "Consistent Brand Quality",
          detail:
            "Design, layout, and photography work together to match the real-world quality of your coaching, studio, or clinic.",
        },
        {
          title: "Built for Mobile Visitors",
          detail:
            "Designed for people tapping through from Instagram on their phone, so browsing and getting in touch feels easy.",
        },
      ],
    },
  },
};

export const WHO_WE_SERVE_CONTENT = {
  index: "3",
  eyebrow: "WHO WE WORK WITH",
  heading: "Built Exclusively for Fitness, Wellness, and Health Businesses.",
  lead: "We work solely with brands that help people move, recover, train, and live better. That focus shapes how we present your services, write your copy, and guide visitors to reach out.",
  sectors: [
    {
      id: "coaches",
      index: "1",
      title: "Fitness Coaches & Personal Trainers",
      subtitle: "In-person trainers & online coaching businesses",
      description:
        "For independent coaches and online coaching teams who want a website that reflects their approach, explains how coaching works, and turns followers into serious leads.",
      focusAreas: [
        "1-on-1 & online coaching structure",
        "Clear coaching approach & expectations",
        "Direct applications & client requests",
      ],
      image: "/images/concepts/personal-trainer-coaching.jpg",
      imageAlt: "Personal trainer coaching a client through a kettlebell strength exercise in a modern training studio",
      imagePosition: "object-[50%_20%]",
    },
    {
      id: "gyms",
      index: "2",
      title: "Gyms & Fitness Studios",
      subtitle: "Strength gyms, training facilities & boutique studios",
      description:
        "For strength gyms, conditioning facilities, and Pilates or movement studios that want a strong online presence showcasing their space, atmosphere, and membership options.",
      focusAreas: [
        "Showcasing your space & atmosphere",
        "Classes, training plans & membership options",
        "Local search visibility & trial requests",
      ],
      image: "/images/concepts/gym-studio.jpg",
      imageAlt: "Modern training gym and strength studio interior",
      imagePosition: "object-center",
    },
    {
      id: "wellness",
      index: "3",
      title: "Wellness Businesses",
      subtitle: "Nutrition, holistic wellness, recovery & lifestyle brands",
      description:
        "For nutritionists, recovery studios, and holistic wellness practices that want a calm, well-crafted website that builds trust without clutter or generic templates.",
      focusAreas: [
        "Calm, uncluttered visual design",
        "Clear services & consultation details",
        "Easy mobile reading & contact flow",
      ],
      image: "/images/concepts/wellness-coaching.jpg",
      imageAlt: "Woman preparing a fresh, healthy meal bowl in a bright kitchen filled with natural light",
      imagePosition: "object-[50%_28%]",
    },
    {
      id: "clinics",
      index: "4",
      title: "Health Clinics",
      subtitle: "Physiotherapy, sports medicine & healthcare providers",
      description:
        "For physiotherapy practices, sports medicine clinics, and private health providers who need professional credibility with a clear, approachable experience for patients.",
      focusAreas: [
        "Clear treatments & specialist profiles",
        "Patient trust & clear layout",
        "Simple consultation requests",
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
  heading: "Every Website Is Built as a Complete Brand System.",
  lead: "Rather than piecing together disconnected pages from a theme, we design and build every part of your website so your brand, message, and contact flow work together.",
  items: [
    {
      id: "custom-design",
      code: "SYS / 1",
      title: "Custom Website Design & Development",
      summary:
        "Custom design and clean, fast code built from scratch around your business — never squeezed into a recycled template.",
      roleInSystem: "Foundation — Layout, Speed & Visual Polish",
      outcome: "A standout website you own completely.",
    },
    {
      id: "brand-aligned",
      code: "SYS / 2",
      title: "Design That Matches Your Brand",
      summary:
        "Fonts, palette, photography, and layout chosen to match the real-world quality of your coaching, studio, or clinic.",
      roleInSystem: "Brand Identity — Style, Tone & Visual Clarity",
      outcome: "Immediate credibility from the first scroll.",
    },
    {
      id: "services-architecture",
      code: "SYS / 3",
      title: "Clear Services & Offers",
      summary:
        "We lay out your coaching plans, memberships, treatments, or packages clearly so potential clients quickly see what fits them.",
      roleInSystem: "Service Clarity — Clear Offers & Easy Comparisons",
      outcome: "Fewer repetitive questions and better-fit leads.",
    },
    {
      id: "proof-architecture",
      code: "SYS / 4",
      title: "Results & Credibility",
      summary:
        "Clean, credible sections built for your real client stories, qualifications, photos, and coaching approach — without hype.",
      roleInSystem: "Trust — Real Client Proof",
      outcome: "Quiet confidence that supports higher-value services.",
    },
    {
      id: "lead-systems",
      code: "SYS / 5",
      title: "Lead & Contact Systems",
      summary:
        "Simple contact forms with instant alerts so serious clients can send the right details and reach you directly.",
      roleInSystem: "Lead Flow — Clear, Direct Contact Forms",
      outcome: "Clear, ready-to-reply leads sent straight to you.",
    },
    {
      id: "mobile-first",
      code: "SYS / 6",
      title: "Mobile-First Design",
      summary:
        "Mobile layouts built and tested for real phone screens and Instagram's in-app browser, where most people first find your brand.",
      roleInSystem: "Mobile Experience — Easy Tapping & Smooth Scrolling",
      outcome: "Smooth reading and easy navigation on every screen size.",
    },
  ],
};

export const WHY_COACH_RISE_CONTENT = {
  index: "5",
  eyebrow: "WHY COACHRISE",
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
      title: "Review Before You Pay",
      description:
        "You review a live preview of your website and ask for any changes within scope before paying anything.",
    },
    {
      index: "5",
      title: "Lightweight by Design",
      description:
        "Focused, fast-loading pages built for easy navigation and smooth browsing on mobile and desktop — without clutter.",
    },
    {
      index: "6",
      title: "A Personal, Direct Process",
      description:
        "Work directly with us from first chat to launch, with clear communication at every stage.",
    },
  ],
};

export const PROCESS_CONTENT = {
  index: "6",
  eyebrow: "OUR PROCESS",
  heading: "A Clear, Structured Path from First Conversation to Launch.",
  lead: "We keep the process calm, clear, and predictable — from our first conversation and a live preview to final approval before payment.",
  stages: [
    {
      index: "1",
      title: "Discover",
      summary: "Understand your business, brand, services, and goals.",
      detail:
        "We review your Instagram profile, services, audience, and any existing brand assets so your website starts with a clear direction.",
    },
    {
      index: "2",
      title: "Design & Preview",
      summary: "Build your custom website and share a live preview.",
      detail:
        "We design and build your website around your brand, then send a preview link so you can see it in action before paying anything.",
    },
    {
      index: "3",
      title: "Review & Refine",
      summary: "Review your feedback and refine the site within scope.",
      detail:
        "Test the preview on desktop and mobile and let us know what you'd like changed. We make the agreed updates until you're completely happy with it.",
    },
    {
      index: "4",
      title: "Approve & Launch",
      summary: "Confirm final approval, complete payment, and go live.",
      detail:
        "We only ask for payment once you give final approval. After payment, your website goes live on its final link, and we can connect a custom domain if you'd like one.",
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
        "Not necessarily. We believe a professional website should be within reach for growing businesses. Our projects are priced fairly, with a defined scope and no unnecessary extras. We'll talk through your needs and send a clear quote before any work begins, so you know exactly what to expect.",
    },
    {
      id: "payment-timing",
      question: "When do I need to pay?",
      answer:
        "You don't pay until you're 100% satisfied. We design and build your website, then share a preview link so you can review it before paying anything. You can ask for the changes you need, and we'll refine the site within the agreed scope until you're completely happy with the result. Payment is only due after your final approval.",
    },
    {
      id: "pricing",
      question: "How is pricing structured?",
      answer:
        "Every project is priced individually based on your goals, the number of sections or pages, whether your text and photos are ready, and any features you need. Once you send your project details and we talk things through, we provide a clear written scope and quote before any work starts.",
    },
    {
      id: "revisions",
      question: "How do revisions and feedback work?",
      answer:
        "Once we send your website preview, you can review it thoroughly and let us know what you'd like adjusted. We complete the agreed updates within scope before final approval and payment, so everything feels right when your website goes live.",
    },
    {
      id: "custom-domain",
      question: "How is my website delivered, and what about a custom domain?",
      answer:
        "We share your preview through a demo link so you can review the site and ask for changes within scope before paying. After final approval and payment, your finished website goes live on its final link. If you'd like a custom domain, we can set it up and connect it after payment; domain registration and renewal costs are handled separately.",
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
        "Yes. We don't resell pre-made themes or force your business into a generic template. Every website's design, layout, and messaging are tailored to your brand and the clients you serve.",
    },
    {
      id: "mobile-instagram",
      question: "Will the website work smoothly on mobile and Instagram's browser?",
      answer:
        "Yes. Most fitness, wellness, and health clients first tap a link from Instagram, so we design and test on real phones — checking text readability, smooth scrolling, button sizing, and how easy the form is to complete.",
    },
    {
      id: "materials",
      question: "What materials do I need before we start?",
      answer:
        "You don't need everything ready before reaching out. We review your Instagram profile along with any logos, brand palette, photos, or notes about your services, and during the Discover stage we'll let you know if we need anything else.",
    },
    {
      id: "maintenance",
      question: "What about updates and ongoing maintenance after launch?",
      answer:
        "Once your website is live, we can discuss ongoing support or occasional updates that fit your business — whether that's small text and photo changes or adding new sections as your services grow.",
    },
    {
      id: "get-started",
      question: "How do we get started?",
      answer:
        "Complete the form below with your business details and a brief note on what you have in mind. We review every request personally and follow up directly to discuss next steps.",
    },
  ],
};

export const INQUIRY_CONTENT = {
  index: "8",
  eyebrow: "START YOUR PROJECT",
  heading: "Your Next Step Starts Here.",
  lead: "Tell us a little about your business. We'll look at what you need, suggest the right direction, and help you build a website around your goals.",
  trustStatementTitle: "No Payment Until You're 100% Satisfied.",
  trustStatement:
    "We design and build your website, then share a preview for your review. You can ask for the changes you need, and we'll refine the site within the agreed scope until you're completely happy with the result. Payment is only due after your final approval.",
  reassurance: [
    "Every request is reviewed personally — no automated replies.",
    "Share as much or as little detail as you have ready right now.",
    "We reply by email or WhatsApp — whichever works best for you.",
  ],
  businessTypes: [
    "Personal Trainer / Fitness Coach",
    "Online Coaching Business",
    "Gym / Fitness Club",
    "Fitness / Sports Studio",
    "Wellness Business",
    "Health Clinic",
    "Other",
  ],
  submitLabel: "Send Project Request",
  submittingLabel: "Sending Request...",
  successTitle: "We've Received Your Project Details.",
  successMessage:
    "Thank you for reaching out to CoachRise. We've received your details and will be in touch soon to discuss your website.",
};

export const FOOTER_CONTENT = {
  description:
    "Dedicated web design studio building custom websites for fitness coaches, personal trainers, gyms, wellness brands, and health clinics.",
  links: [
    { label: "The Challenge", href: "#challenge" },
    { label: "Who We Work With", href: "#who-we-serve" },
    { label: "What We Build", href: "#capabilities" },
    { label: "Our Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
    { label: "Start Your Project", href: "#project-inquiry" },
  ],
};
