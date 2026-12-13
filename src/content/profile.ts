/**
 * Site-wide profile content: hero, proof points, how I work, credentials, stack.
 * Edit copy here, not in the page components.
 */

export const SITE_DESCRIPTION =
  "Michelle Williams embeds with businesses as a technology partner: learns the operation in a week, builds the systems, trains the team, and leads the room. Founder of Biz Boost Agency, AI-certified, fluent in Google ADK, AWS, and Alibaba Cloud.";

export const HERO = {
  eyebrow: "Technology partner · Founder · Educator",
  /** Plain words, then the accent phrase, rendered word by word. */
  lead: ["I", "learn", "your", "business", "in", "a", "week,"],
  accent: ["then", "build", "what", "it", "needs."],
  sub: "Embedded technology partner, founder of Biz Boost Agency, and a sales leader who turned 17 years of closing into systems. I map the operation to the sales process, build the platform or the agent, train the team, and lead the meetings that move the business forward.",
  primaryCta: { label: "See the Work", to: "/projects" },
  secondaryCta: { label: "Start a Conversation", to: "/contact" },
};

/** Numbers behind the hero. Keep these in step with thebizboostagency.com. */
export const PROOF = [
  { value: "17+", label: "Years in sales and technology" },
  { value: "18", label: "Platforms and internal systems built" },
  { value: "7", label: "Brands taken from idea to launch" },
  { value: "3", label: "AI professional certifications" },
];

export const WHO_I_AM = {
  label: "Who I Am",
  heading: "Operator first. Builder by obsession. Teacher by habit.",
  paragraphs: [
    "I started on the sales floor and worked my way through Verizon, Best Buy, Apple, and Comcast Business, from leading retail teams to piloting Verizon's retail-to-business program to selling enterprise solutions. Those years taught me how customers decide, how teams perform, and how revenue actually moves.",
    "Everything technical I know, I taught myself, and I learn fast: a new industry, a new stack, or a new client's operation in about a week. Today I run Biz Boost Agency as an embedded technology partner. I join a business for a focused stretch, learn how it really works, build or fix the systems, train the people, and hand the owner a plan backed by data. I also mentor developers, consult on everything from web development to brand design, and I'm building a B2B territory at IQ Fiber, because I still love the corporate sales floor.",
  ],
  link: { label: "Read the full story", to: "/experience" },
};

export const HOW_I_WORK = {
  label: "How I Work",
  heading: "Four moves, every engagement.",
  sub: "The same pattern whether it's a two-person shop or a multi-vertical partner network.",
  moves: [
    {
      title: "Learn the business",
      desc: "Industry, customers, tools, team, and where revenue leaks. I compress months of onboarding into days.",
      proof: "At Creative Solutions Partners I learned three industries and the partner model in the first week.",
    },
    {
      title: "Map it to the sales process",
      desc: "Every system is judged by one question: does it help someone sell, serve, or decide faster?",
      proof: "Their CRM was rebuilt around how a lead actually moves, not around the software's defaults.",
    },
    {
      title: "Build or fix the system",
      desc: "Websites, portals, CRMs, internal tools, and AI agents. I build it myself or lead the developers who do.",
      proof: "I became their Google Workspace admin, built the CRM, and connected the two.",
    },
    {
      title: "Train the team and lead the room",
      desc: "Documentation, hands-on training, and client meetings I run myself, in language any level can follow.",
      proof: "I taught the entire team the new stack and presented the owner a research-backed growth plan.",
    },
  ],
};

/**
 * Certifications. Fill `name` and `issuer` as they should appear publicly;
 * entries without a name are counted but not listed.
 */
export const CERTIFICATIONS: { name: string; issuer: string; year?: string }[] = [
  { name: "", issuer: "" },
  { name: "", issuer: "" },
  { name: "", issuer: "" },
];

export const CREDENTIALS_SUMMARY =
  "Certified across three AI professional tracks, and I teach businesses how to put AI inside their operating systems, not beside them.";

export const STACK = [
  {
    group: "Agentic AI",
    items: ["Google ADK", "Gemini", "AG-UI / A2UI", "Model Context Protocol", "Claude", "Vertex AI"],
  },
  {
    group: "Cloud & Data",
    items: ["Google Cloud Run", "AWS", "Alibaba Cloud", "Firebase & Firestore", "Supabase", "Neon Postgres", "Vercel"],
  },
  {
    group: "Product Engineering",
    items: ["TypeScript", "React & Next.js", "Python & FastAPI", "Node & Express", "Drizzle & tRPC", "Tailwind"],
  },
  {
    group: "Revenue Operations",
    items: ["Google Workspace admin", "CRM design & migration", "Zoho", "Sales enablement tooling", "Territory planning", "Pipeline analytics"],
  },
];
