import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { usePageMeta } from "@/src/lib/utils";
import {
  EXPERIENCE_HERO,
  NARRATIVE,
  PULL_QUOTE,
  TIMELINE,
  ENGAGEMENTS,
  STRENGTHS,
  COMMUNITY,
  type TimelineEntry,
} from "@/src/content/experience";
import { CERTIFICATIONS, CREDENTIALS_SUMMARY, STACK } from "@/src/content/profile";

const ease = [0.22, 1, 0.36, 1] as const;

const KIND_LABEL: Record<TimelineEntry["kind"], string | null> = {
  current: "Now",
  founder: "Founder",
  engagement: "Embedded engagement",
  career: null,
};

function TimelineItem({ entry, index }: { key?: string; entry: TimelineEntry; index: number }) {
  const kind = KIND_LABEL[entry.kind];
  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: Math.min(index, 3) * 0.06 }}
      className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 pl-10 md:pl-0"
    >
      {/* dot */}
      <span
        className={`absolute left-[7px] md:left-1/3 md:-ml-[7px] top-2 w-3.5 h-3.5 rounded-full ring-4 ring-surface ${
          entry.kind === "current" ? "bg-primary" : "bg-on-surface-variant/50"
        }`}
        aria-hidden
      />
      <div className="md:col-span-4 md:pr-10 md:text-right">
        <h3 className="font-headline font-bold text-xl md:text-2xl leading-tight">{entry.org}</h3>
        {entry.role && <p className="text-on-surface-variant font-semibold text-sm mt-1">{entry.role}</p>}
        <div className="mt-2 flex md:justify-end flex-wrap gap-2 items-center">
          {entry.period && <span className="text-xs font-bold text-on-surface-variant/70 tabular-nums">{entry.period}</span>}
          {kind && (
            <span className={`text-[10px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded-full ${entry.kind === "current" ? "bg-primary text-white" : "bg-primary/10 text-primary"}`}>
              {kind}
            </span>
          )}
        </div>
      </div>
      <div className="md:col-span-8 md:pl-10">
        <p className="text-on-surface font-medium leading-relaxed text-[1.02rem]">{entry.summary}</p>
        {entry.highlights.length > 0 && (
          <ul className="mt-4 space-y-2.5">
            {entry.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-on-surface-variant font-medium leading-relaxed text-[0.95rem]">
                <span className="mt-[0.65rem] w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.li>
  );
}

export default function Experience() {
  usePageMeta(
    "Experience",
    "Seventeen years from the retail sales floor to enterprise accounts to embedded technology partner: Verizon, Comcast Business, Creative Solutions Partners, Biz Boost Agency, IQ Fiber. AI-certified, Google Workspace admin, CRM builder, developer mentor.",
  );

  const namedCerts = CERTIFICATIONS.filter((c) => c.name);

  return (
    <div className="pt-36 md:pt-44 pb-0">
      {/* ── Hero Header ── */}
      <section className="page-container mb-20 md:mb-28">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
          <div className="section-label">
            <span className="section-label-line" />
            <span className="section-label-text">{EXPERIENCE_HERO.label}</span>
          </div>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease }}
          className="text-[clamp(2.5rem,6vw,4.25rem)] font-headline font-extrabold leading-[1.12] tracking-tight text-on-surface mb-6 max-w-3xl text-balance break-words"
        >
          {EXPERIENCE_HERO.lead} <span className="text-primary">{EXPERIENCE_HERO.accent}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.16, ease }}
          className="text-lg md:text-xl text-on-surface-variant font-medium leading-relaxed max-w-2xl"
        >
          {EXPERIENCE_HERO.sub}
        </motion.p>
      </section>

      {/* ── Narrative + Photo ── */}
      <section className="bg-surface-inverted section-spacing text-white">
        <div className="page-container">
          <div className="editorial-grid items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="col-span-12 lg:col-span-7 order-2 lg:order-1"
            >
              <div className="space-y-7 text-lg md:text-xl text-white/90 font-medium leading-[1.8]">
                {NARRATIVE.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-12 bg-white/10 p-8 md:p-10 rounded-2xl border-l-[6px] border-primary shadow-ambient"
              >
                <p className="italic text-white font-bold leading-relaxed text-xl md:text-2xl">"{PULL_QUOTE}"</p>
              </motion.div>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Founder", "Embedded Technology Partner", "AI Agent Architect", "Workspace & CRM Admin", "Developer Mentor", "Educator"].map((badge) => (
                  <span key={badge} className="strategy-pill !text-white !border-white/40 !bg-white/10">{badge}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="col-span-12 lg:col-span-5 order-1 lg:order-2 flex justify-center lg:-mt-10"
            >
              <div className="relative max-w-sm lg:max-w-none w-full">
                <div className="absolute -inset-12 bg-primary/8 rounded-full blur-[100px] pointer-events-none" />
                <div className="relative rounded-2xl overflow-hidden shadow-elevated bg-surface-card p-3 border border-border">
                  <img alt="Michelle Williams" className="w-full aspect-[4/5] object-cover rounded-xl" src="/headshot.png" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="section-spacing">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="mb-16 md:mb-20"
          >
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text">The Path</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Where the skills came from</h2>
          </motion.div>

          <ol className="relative space-y-14 md:space-y-16">
            <span className="absolute left-[13px] md:left-1/3 top-2 bottom-2 w-px bg-border" aria-hidden />
            {TIMELINE.map((entry, i) => (
              <TimelineItem key={entry.org} entry={entry} index={i} />
            ))}
          </ol>
        </div>
      </section>

      {/* ── Embedded engagements ── */}
      <section className="bg-surface-blush section-spacing border-y border-border">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="mb-12 md:mb-14 max-w-3xl"
          >
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text">Embedded Engagements</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">Businesses I've worked inside of</h2>
            <p className="text-on-surface-variant font-medium text-lg">
              Four to eight weeks at a time: learn the operation, fix or build the systems, train the team, report back to the owner with a plan.
            </p>
          </motion.div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ENGAGEMENTS.map((e, i) => (
              <motion.li
                key={e.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                className="bg-surface-card border border-border rounded-2xl p-6 flex flex-col gap-2 shadow-ambient"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-lg leading-snug">{e.name}</h3>
                  {e.url && (
                    <a href={e.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${e.name}`} className="text-on-surface-variant hover:text-primary transition-colors shrink-0">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <p className="text-on-surface-variant text-sm font-medium leading-relaxed">{e.what}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Credentials + Stack ── */}
      <section className="bg-surface-inverted section-spacing text-white">
        <div className="page-container grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="lg:col-span-5"
          >
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text">Credentials</span>
            </div>
            <div className="flex items-end gap-5 mb-6">
              <span className="font-headline font-extrabold text-7xl leading-none text-primary">{CERTIFICATIONS.length}</span>
              <span className="font-headline font-bold text-2xl leading-tight pb-1">AI professional<br />certifications</span>
            </div>
            <p className="text-white/80 font-medium leading-relaxed text-lg">{CREDENTIALS_SUMMARY}</p>
            {namedCerts.length > 0 && (
              <ul className="mt-6 space-y-3">
                {namedCerts.map((c) => (
                  <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                    <span className="font-semibold">{c.name}</span>
                    <span className="text-white/60 text-sm">{[c.issuer, c.year].filter(Boolean).join(" · ")}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>

          <div className="lg:col-span-7">
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text">Stack</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-headline font-bold mb-8 text-white">What I build with</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {STACK.map((group, i) => (
                <motion.div
                  key={group.group}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                >
                  <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/55 mb-3">{group.group}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="strategy-pill !text-white !border-white/25 !bg-white/8">{item}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Strengths ── */}
      <section className="section-spacing">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="mb-16 md:mb-20"
          >
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text">Core Strengths</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold">What I bring to every engagement</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {STRENGTHS.map((strength, i) => (
              <motion.div
                key={strength.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="flex min-h-[14rem] flex-col group"
              >
                <div className="pillar-glow-border h-full flex-1 rounded-2xl transition-[transform] duration-500 group-hover:-translate-y-0.5">
                  <div className="pillar-glow-border__inner flex flex-col p-8 md:p-9">
                    <h3 className="font-bold text-lg mb-3 text-on-surface leading-snug break-words">{strength.label}</h3>
                    <p className="text-on-surface-variant text-base font-medium leading-relaxed">{strength.items}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Community ── */}
      <section className="bg-surface-blush section-spacing border-t border-border">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="mb-12 md:mb-14"
          >
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text">{COMMUNITY.label}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold">{COMMUNITY.heading}</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMMUNITY.items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="bg-surface-card border border-border rounded-2xl p-7 shadow-ambient"
              >
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-on-surface-variant text-sm font-medium leading-relaxed">{item.desc}</p>
                {item.url && (
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-primary text-sm font-bold hover:gap-2.5 transition-all">
                    Visit <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-surface-inverted section-spacing">
        <div className="page-container text-center">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="text-3xl md:text-5xl font-headline font-bold text-white mb-8 leading-snug text-balance max-w-3xl mx-auto"
          >
            Ready to work with someone who understands both sides of the table?
          </motion.h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/projects" className="btn-primary px-8 py-4">
              See My Work <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="bg-surface-card text-on-surface px-8 py-4 rounded-full font-bold hover:opacity-90 transition-all duration-300">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
