// ============================================================================
//  SITE CONTENT — edit everything here. Components read from this file.
// ============================================================================

export const site = {
  name: "Grayson Chen",
  title: "Senior Software Engineer & AI Solutions Architect",
  // Long line — used for SEO / meta description:
  tagline:
    "I turn ideas into production-ready software — SaaS platforms, AI-powered apps, and scalable systems.",
  // Short line — used in the hero:
  heroTagline: "Building SaaS platforms, AI-powered apps & systems that scale.",
  yearsExperience: 8,
  location: "", // optional, e.g. "Calgary, Canada"
  email: "graysonchen003@gmail.com",
  resumeUrl: "", // optional, e.g. "/resume.pdf" (drop file in /public)
  avatar: "/grayson.png", // your photo, served from public/
};

export const socials = [
  { label: "Email", href: "mailto:graysonchen003@gmail.com", handle: "graysonchen003@gmail.com", icon: "mail" },
  { label: "WhatsApp", href: "https://wa.me/15878758589", handle: "+1 (587) 875-8589", icon: "whatsapp" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/grayson-chen-dev/", handle: "/grayson-chen-dev", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/devnight0507", handle: "/devnight0507", icon: "github" },
] as const;

// Contact section status line.
export const availability = {
  status: "Available for new projects",
  response: "Replies within 24 hours",
};

// About — shown in the About section.
export const about = {
  paragraphs: [
    "For 8 years I've shipped software that holds up in production — SaaS platforms, AI and voice integrations, and high-volume Shopify storefronts for brands like MaryRuth Organics.",
    "I work end-to-end: architecture, backend, web, and mobile, from the database up to the interface. Whether it's launching a startup or scaling an existing platform, I build for the long run — secure, maintainable, and ready for real traffic.",
    "Based remote, working with teams worldwide.",
  ],
  // "How I work" — shown in the right column.
  approach: [
    "Ship to production, not demos",
    "Design for scale from day one",
    "Secure & maintainable by default",
    "Own it end-to-end — architecture to UI",
  ],
  // Quick stats. NOTE: confirm/replace the projects + industries numbers.
  stats: [
    { value: "8+", label: "Years experience" },
    { value: "20+", label: "Projects delivered" },
    { value: "5+", label: "Industries served" },
  ],
};

// Skill groups — derived from your expertise list.
export const skillGroups = [
  {
    key: "product",
    title: "Product & Architecture",
    skills: ["SaaS Product Development", "System Design & Scalability", "API Design & Integration"],
  },
  {
    key: "ai/voice",
    title: "AI & Voice",
    skills: ["AI Integration & Automation", "Voice AI (ASR / TTS / NLU)", "ML Pipelines"],
  },
  {
    key: "web",
    title: "Full-Stack Web",
    skills: ["React / Next.js", "Node.js / TypeScript", "JavaScript"],
  },
  {
    key: "commerce",
    title: "E-commerce",
    skills: ["Shopify / Shopify Plus", "Liquid", "Payments (Stripe / Klarna)"],
  },
  {
    key: "mobile",
    title: "Mobile",
    skills: ["iOS (Swift)", "Android (Kotlin)", "React Native"],
  },
  {
    key: "cloud",
    title: "Cloud & DevOps",
    skills: ["Cloud Infrastructure", "CI/CD", "Docker"],
  },
  {
    key: "data",
    title: "Backend & Data",
    skills: ["Python", "PostgreSQL", "Database Optimization"],
  },
  {
    key: "automation",
    title: "Automation",
    skills: ["Workflow Automation", "Wix Velo", "Document Pipelines"],
  },
];

// ============================================================================
//  PROJECTS — TODO: fill in `role`, `description`, and `tech` for each.
//  Each project links out to the live site.
// ============================================================================
export type Project = {
  name: string;
  url: string;
  category: string;
  description: string;
  role: string;
  highlights: string[];
  tech: string[];
  image?: string; // optional, e.g. "/projects/followalice.jpg"
};

export const projects: Project[] = [
  {
    name: "Follow Alice",
    url: "https://followalice.com/",
    category: "Adventure Travel",
    description:
      "Boutique adventure-travel platform offering curated treks, mountain climbs, and safaris across Africa and Asia — with custom itineraries, multi-currency checkout, and live trip-planning support.",
    role: "Full-Stack Engineer",
    highlights: [
      "Built trip & itinerary pages with the booking flow",
      "Integrated multi-currency checkout",
      "Optimized frontend performance & responsiveness",
    ],
    tech: ["Next.js", "Node.js", "Headless CMS", "Stripe", "Responsive UI"],
    image: "/projects/follow-alice.png",
  },
  {
    name: "Top Green Card",
    url: "https://www.topgreencard.com/",
    category: "Legal SaaS",
    description:
      "SaaS platform that automates marriage-based green-card applications — guiding couples through USCIS form generation, document organization, and a ready-to-file package without a lawyer.",
    role: "Full-Stack Engineer",
    highlights: [
      "Built the SmartFile guided application workflow",
      "Automated USCIS form generation with consistency checks",
      "Document organization & ready-to-file packaging",
    ],
    tech: ["Wix Velo", "JavaScript", "Automated Forms", "SaaS", "Workflows"],
    image: "/projects/top-green-card.png",
  },
  {
    name: "Browcode",
    url: "https://browcode.us/",
    category: "E-commerce",
    description:
      "Direct-to-consumer e-commerce store for at-home eyebrow beauty products — tinting, lamination, and tools — shipping to 180+ countries with loyalty rewards and interactive games.",
    role: "Shopify Developer",
    highlights: [
      "Custom Shopify storefront theme",
      "Checkout & multi-gateway payment integrations",
      "Multi-currency support across 180+ countries",
    ],
    tech: ["Shopify", "Liquid", "JavaScript", "Stripe / Klarna", "Multi-currency"],
    image: "/projects/browcode.png",
  },
  {
    name: "MaryRuth Organics",
    url: "https://www.maryruthorganics.com/",
    category: "E-commerce",
    description:
      "High-volume e-commerce platform for an organic, vegan supplement brand — with life-stage product collections, subscriptions, and a certified clean-label catalog.",
    role: "Frontend / Shopify Developer",
    highlights: [
      "Storefront UX & life-stage product collections",
      "Subscription purchase flows",
      "Conversion-focused performance work",
    ],
    tech: ["Shopify Plus", "Liquid", "JavaScript", "Subscriptions", "Performance"],
    image: "/projects/maryruth-organics.png",
  },
  {
    name: "Spokestack",
    url: "https://www.spokestack.io/",
    category: "Voice AI",
    description:
      "Cross-platform voice-AI platform providing wake-word detection, speech-to-text, text-to-speech voice cloning, and natural-language understanding via native SDKs for iOS, Android, React Native, Python, and Node.",
    role: "Software Engineer",
    highlights: [
      "Voice SDK integration across platforms",
      "Wake-word, ASR, TTS & NLU features",
      "Shipped to iOS, Android, RN, Python & Node",
    ],
    tech: ["Python", "Machine Learning", "Swift", "Kotlin", "React Native", "Node.js"],
    image: "/projects/spokestack.png",
  },
];
