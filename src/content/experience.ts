/**
 * Experience page content: timeline, embedded engagements, strengths, community.
 * `period` and `role` render only when set, so leave them empty until confirmed.
 */

export const EXPERIENCE_HERO = {
  label: "Experience",
  lead: "Seventeen years of selling, leading, and",
  accent: "building the systems that sell.",
  sub: "Retail floor to enterprise accounts to embedded technology partner. Every stop added a skill the next one needed.",
};

export const NARRATIVE = [
  "My career started where business meets people: the sales floor. Verizon, Best Buy, and Apple taught me customer psychology, how high-performing teams operate, and how to read a room. At Verizon I piloted the retail-to-business program, and the business channel became the love of my working life.",
  "Comcast Business moved me into enterprise and mid-market accounts, translating infrastructure into outcomes. That stretch widened the lens from transactions to systems, and I started building the tools I wished my teams had. Everything technical I know is self-taught, and I learn fast: a new industry or a new stack in about a week.",
  "Today I embed with businesses through Biz Boost Agency. At Creative Solutions Partners that meant becoming their Google Workspace admin, building their CRM, training the entire team, and leading client meetings with research-backed plans. I mentor developers, consult from web development to brand design, teach AI to business owners, and still work a B2B territory at IQ Fiber because I like the corporate world and I stay busy.",
];

export const PULL_QUOTE = "I can talk technology to anyone, at any level, and I would rather build the system than describe it.";

export type TimelineEntry = {
  org: string;
  role: string;
  period: string;
  kind: "current" | "founder" | "engagement" | "career";
  summary: string;
  highlights: string[];
};

export const TIMELINE: TimelineEntry[] = [
  {
    org: "IQ Fiber",
    role: "B2B Sales, Northeast Florida",
    period: "",
    kind: "current",
    summary:
      "Building a business territory for a regional fiber provider, door by door. The corporate sales floor is still where I sharpen the instincts everything else runs on.",
    highlights: [
      "Runs a full-circle territory plan: where to go, who to contact, where I've been, who needs follow-up.",
      "The field workflows I refined here became Afterknock and Territory Planner, built on my own time as white-label products.",
    ],
  },
  {
    org: "Biz Boost Agency",
    role: "Founder · Embedded Technology Partner",
    period: "",
    kind: "founder",
    summary:
      "An agency built the way I wish partners worked: embedded for a focused stretch, accountable for the outcome, and gone when the team can run it. Strategy, full-stack builds, AI agents, automation, and training from one seat.",
    highlights: [
      "Embedded engagements with Creative Solutions Partners, Clarity Commissions, Revline Consulting, Extra Rep, Outfitter One, No Bogeeys, and Diamond Home Services.",
      "Shipped 18 platforms and internal systems and took 7 brands from idea to launch.",
      "Mentor and lead for the developers who build under the Biz Boost brand.",
      "Technology consultant across web, software, AI, operations, and brand design.",
    ],
  },
  {
    org: "Creative Solutions Partners",
    role: "Strategic Technology Partner",
    period: "",
    kind: "engagement",
    summary:
      "Joined a multi-vertical partner business across health, wealth, and technology, learned the industries and the model in a week, and became the person the whole team came to for systems.",
    highlights: [
      "Google Workspace administrator; migrated and trained the entire team.",
      "Designed and built CSP OS, a unified CRM with AI note parsing, a partner hub, and a client workspace, mapped to how their leads actually move.",
      "Optimized tooling around the sales process, then trained the team and the owner on it.",
      "Led client meetings and presented data-backed, research-backed growth plans to the owner and stakeholders.",
      "Architected and launched the public platform at creativesolutionspartners.com.",
    ],
  },
  {
    org: "Comcast Business",
    role: "Enterprise & Mid-Market Sales",
    period: "",
    kind: "career",
    summary:
      "Sold connectivity and technology solutions to mid-market and enterprise accounts, translating complex infrastructure into business outcomes. The stretch that moved me from transactions to systems.",
    highlights: [],
  },
  {
    org: "Verizon",
    role: "Sales Leadership",
    period: "",
    kind: "career",
    summary:
      "Where the business channel became the love of my career. Led high-performing retail teams and piloted the retail-to-business program that moved small-business selling onto the store floor.",
    highlights: [
      "Piloted the retail-to-business program for the market.",
      "Recognized repeatedly for team performance and business sales.",
    ],
  },
  {
    org: "Apple · Best Buy",
    role: "Retail Sales & Team Leadership",
    period: "",
    kind: "career",
    summary:
      "Customer psychology, sales execution, and how high-performing teams operate: the foundation for everything since.",
    highlights: [],
  },
];

export type Engagement = { name: string; what: string; url?: string };

/** Embedded engagements, shown as a strip on the Experience page. */
export const ENGAGEMENTS: Engagement[] = [
  { name: "Creative Solutions Partners", what: "Workspace admin, CRM build, team training, client leadership", url: "https://www.creativesolutionspartners.com/" },
  { name: "Clarity Commissions", what: "Embedded technology and growth partner" },
  { name: "Revline Consulting", what: "Embedded technology and growth partner" },
  { name: "Extra Rep", what: "Embedded technology and growth partner" },
  { name: "Outfitter One", what: "Agentic hunter portal and operations platform" },
  { name: "No Bogeeys", what: "Direct-to-consumer storefront for a golf apparel brand", url: "https://nobogeeys.vercel.app/" },
  { name: "Diamond Home Services", what: "Conversion-focused website for a two-crew family business", url: "https://diamondhome.biz/" },
];

export const STRENGTHS = [
  { label: "Sales Process & Revenue", items: "I know what will work and what won't before it's built: pipeline design, enablement, territory planning, enterprise and SMB selling" },
  { label: "Agentic AI Systems", items: "Production agents on Google ADK with AG-UI streaming, Gemini, MCP tooling, and the judgment to keep AI measured in minutes and revenue" },
  { label: "Cloud & Platforms", items: "Google Cloud, AWS, and Alibaba Cloud; Supabase, Firestore, Neon; full-stack TypeScript and Python shipped to production" },
  { label: "CRM & Workspace Administration", items: "Google Workspace admin, CRM design and migration, sales enablement tooling, data models built around the real process" },
  { label: "Enablement & Education", items: "Team training, documentation, AI classes for business owners, and the ability to talk technology to any level in the room" },
  { label: "Leadership & Consulting", items: "Client meeting lead, developer mentor, founder of several businesses, consultant from web development to brand design" },
];

export const COMMUNITY = {
  label: "Beyond the Job",
  heading: "Active where builders and owners meet.",
  items: [
    { title: "Developer mentor", desc: "I lead and mentor the developers who build under Biz Boost, and others who ask." },
    { title: "Writer", desc: "The Biz Boost Blog: practical technology guidance for owners, published steadily.", url: "https://bizboost.blog/" },
    { title: "Community", desc: "Active in developer and technology groups, in Northeast Florida and online." },
    { title: "Educator", desc: "AI classes and workshops for business owners and teams, built around their operating systems." },
  ],
};
