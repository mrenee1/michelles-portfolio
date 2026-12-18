/**
 * Project lineup. Previews are static captures or rendered cards in /public/projects.
 * `featured` entries appear in "Platforms & Products"; the rest in "Client Builds".
 */

export type ProjectStatus = "live" | "beta" | "coming-soon" | "case-study";

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  tag: string;
  status: ProjectStatus;
  role: string;
  stack: string[];
  description: string;
  url?: string;
  preview: string;
  previewLabel?: string;
  color: string;
  featured: boolean;
  elevated?: boolean;
  /** Show on the Home page "Selected work" row. */
  home?: boolean;
};

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: "Live",
  beta: "Private beta",
  "coming-soon": "Coming soon",
  "case-study": "Case study",
};

export const BRAND_PROJECT = {
  title: "Biz Boost Agency",
  tag: "Agency platform · Founded and built by me",
  description:
    "The home base. Biz Boost Agency is the embedded technology partner I founded: I join a business for a focused stretch, learn how it runs, build the systems, train the team, and hand the owner a plan. The agency site, blog, client hub, and the AI front desk are all builds of mine.",
  url: "https://thebizboostagency.com/",
  preview: "/projects/bizboost-agency.jpg",
  color: "#ff007a",
};

export const PROJECTS: Project[] = [
  {
    slug: "afterknock",
    title: "Afterknock",
    subtitle: "You knock. We handle the rest.",
    tag: "Agentic field sales app",
    status: "coming-soon",
    role: "Founder, product, and engineering",
    stack: ["Google ADK", "AG-UI / A2UI", "Gemini", "FastAPI", "Firestore", "Cloud Run"],
    description:
      "A field-day assistant for B2B door-to-door sales teams, built from my own 40-knocks-a-day routine. Reps plan the route, log every door by voice or a tap, snap a business card and let Gemini read it, pull property owners from county appraiser records for paperwork, and submit an end-of-day report the app writes for them.\n\nThe agent runs on Google's Agent Development Kit, streams review cards over AG-UI, and every screen works with plain buttons for reps who never want to type to an AI. White-label by design: each company runs it under its own name, plans, and paperwork.",
    preview: "/projects/afterknock.jpg",
    previewLabel: "Product preview",
    color: "#0b0f0e",
    featured: true,
    home: true,
  },
  {
    slug: "angie",
    title: "Angie",
    subtitle: "Remembering Together",
    tag: "AI companion · Grief & funeral planning",
    status: "beta",
    role: "Concept, architecture, and build",
    stack: ["Gemini Live", "Express", "PostgreSQL & Drizzle", "OpenAPI codegen", "Web push"],
    description:
      "A private companion for someone preparing to say goodbye. Angie holds voice and text conversations, listens for the stories that matter, and quietly turns them into structured memories with dates, places, and photos. From those memories she assembles a timeline, a map, a playable funeral slideshow, and editable planning checklists.\n\nThe hard part was restraint: Angie is an original companion, never an impersonation of the person lost, invited guests never create accounts, and transcripts stay private. It is the most emotionally demanding system I have built, and the most technically layered.",
    preview: "/projects/angie.jpg",
    previewLabel: "Product preview",
    color: "#2a1e3a",
    featured: true,
    home: true,
  },
  {
    slug: "outfitter-one",
    title: "Outfitter One",
    subtitle: "Hunter Portal",
    tag: "Vertical SaaS · Agentic client portal",
    status: "beta",
    role: "Founder, product, and engineering",
    stack: ["Next.js", "Supabase", "Row-level security", "AI agents"],
    description:
      "The operating system for hunting and fishing outfitters, and the client-facing Hunter Portal that goes with it. Hunters book, sign, pay, and get briefed by an agent that knows the trip; outfitters run reservations, guides, and seasons from one place instead of a phone and a notebook.\n\nBuilt on Next.js and Supabase with row-level security from day one, and scaffolded to expand into The Field, a creator and discovery platform for the outdoors.",
    url: "https://hunterportal.vercel.app/",
    preview: "/projects/outfitter-one.jpg",
    previewLabel: "Product preview",
    color: "#14241c",
    featured: true,
    home: true,
  },
  {
    slug: "csp-os",
    title: "CSP OS",
    subtitle: "Creative Solutions Partners",
    tag: "Unified CRM & operating system",
    status: "case-study",
    role: "Embedded partner: requirements, architecture, build, training",
    stack: ["React & tRPC", "Drizzle & Postgres", "Better Auth", "AWS S3", "AI note parsing"],
    description:
      "One CRM, two experiences: a master CRM for the operations team and a mini CRM for partners in the field, writing to the same records in real time. Messy shorthand notes become structured companies, contacts, opportunities, follow-ups, and tasks, so nobody has to fill out a form to be a good teammate.\n\nAround it: a partner hub for leads and commissions, a client workspace for onboarding and support, an executive dashboard, and the Lead Command intake that feeds Prospect Lens. Built during an embedded engagement where I was also their Workspace admin and trainer.",
    preview: "/projects/csp-os.jpg",
    previewLabel: "Internal platform",
    color: "#0f1b2d",
    featured: true,
    elevated: true,
  },
  {
    slug: "wildpost",
    title: "WILDPOST",
    tag: "Vertical SaaS · Early access",
    status: "live",
    role: "Founder, product, and engineering",
    stack: ["React", "Supabase", "Predictive AI", "Content generation"],
    description:
      "The social operating system for the outdoors: a platform that turns guides, charters, and outfitters into media brands. Social feeds, subscriptions, merch, predictive AI, and instant content generation combine to turn a full calendar into year-round revenue.",
    url: "https://wildpost.kimi.page/",
    preview: "/projects/wildpost.jpg",
    color: "#1c1917",
    featured: true,
  },
  {
    slug: "prospect-lens",
    title: "Prospect Lens",
    tag: "AI sales intelligence",
    status: "live",
    role: "Product and engineering",
    stack: ["Python", "Gemini", "Cloud Run"],
    description:
      "An AI research assistant for salespeople: paste a company or a prospect and get a meeting-ready brief, buying signals, and the questions worth asking. Built for the way reps actually prep, in the ten minutes before the call.",
    url: "https://prospect-lens-app-598433121830.us-west1.run.app",
    preview: "/projects/prospect-lens.jpg",
    color: "#006868",
    featured: true,
  },
  {
    slug: "agentspark",
    title: "AgentSpark",
    tag: "AI education product",
    status: "live",
    role: "Concept, curriculum, and build",
    stack: ["React", "Vercel", "Prompt library"],
    description:
      "A neurodivergent-friendly learning app that teaches AI agent architecture, prompt engineering, and real automation workflows through gamified one-minute quests. Short wins, sensory-friendly design, and a prompt library learners can put to work the same day.",
    url: "https://agent-spark-liart.vercel.app/",
    preview: "/projects/agentspark.jpg",
    color: "#1a0b2e",
    featured: true,
  },
  {
    slug: "territory-planner",
    title: "Territory Planner",
    tag: "B2B field sales command center",
    status: "beta",
    role: "Product and engineering",
    stack: ["React", "Client-side data", "CSV / Sheets import"],
    description:
      "Where to go, who to contact, where you've been, and who needs follow-up, in one app that runs the full-circle territory loop. A weekly battle plan tuned to call capacity, an outreach queue ranked by tier and recency, a deal board, and a follow-up queue with awaiting-reply aging. Bring your own spreadsheet; nothing leaves the browser.",
    preview: "/projects/territory-planner.jpg",
    previewLabel: "Demo data",
    color: "#111827",
    featured: true,
  },
  {
    slug: "creative-solutions-partners",
    title: "Creative Solutions Partners",
    tag: "Platform · Launched",
    status: "live",
    role: "Architecture, build, and launch",
    stack: ["React", "Automation", "Partner distribution"],
    description:
      "The public platform for a multi-vertical partner business spanning health, wealth, and technology. Built as a revenue system rather than a brochure: information architecture, partner distribution, trust, and automation in one connected build.",
    url: "https://www.creativesolutionspartners.com/",
    preview: "/projects/creative-solutions-partners.jpg",
    color: "#008080",
    featured: false,
  },
  {
    slug: "nobogeeys",
    title: "No Bogeeys",
    subtitle: "Golf lifestyle apparel",
    tag: "E-commerce",
    status: "live",
    role: "Design and build",
    stack: ["React", "Vercel", "Cart & checkout"],
    description:
      "A direct-to-consumer storefront for a golf lifestyle brand born in a garage and now stocked in pro shops across DFW: brand story, filterable headwear catalog, cart and checkout, print-on-demand concept lines, and a give-back mission in one fast, mobile-first shop.",
    url: "https://nobogeeys.vercel.app/",
    preview: "/projects/nobogeeys.jpg",
    color: "#141414",
    featured: false,
  },
  {
    slug: "diamond-home-services",
    title: "Diamond Home Services",
    tag: "Local business website",
    status: "live",
    role: "Design and build",
    stack: ["React", "Conversion design"],
    description:
      "A conversion-focused site for a family-owned company running two specialist crews under one name: Diamond Cutz for lawn and landscaping, and A Diamond Girl for home cleaning. Built to showcase both, earn trust with testimonials, and make booking either crew effortless.",
    url: "https://diamondhome.biz/",
    preview: "/projects/diamond-home-services.jpg",
    color: "#0b2545",
    featured: false,
  },
  {
    slug: "bizboost-blog",
    title: "Biz Boost Blog",
    tag: "Editorial platform",
    status: "live",
    role: "Build and editorial",
    stack: ["Express", "Google Cloud", "SEO & AEO"],
    description:
      "The editorial wing of Biz Boost Agency: practical guidance on websites, local SEO, lead generation, customer experience, operations, and AI for owners, published steadily to build authority and feed the pipeline.",
    url: "https://bizboost.blog/",
    preview: "/projects/bizboost-blog.jpg",
    color: "#111111",
    featured: false,
  },
];
