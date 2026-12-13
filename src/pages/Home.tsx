import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/src/lib/utils";
import LightRays from "@/src/components/react-bits/LightRays";
import { HERO, PROOF, WHO_I_AM, HOW_I_WORK, STACK, SITE_DESCRIPTION } from "@/src/content/profile";
import { PROJECTS, STATUS_LABEL } from "@/src/content/projects";
import { StatusBadge } from "@/src/components/StatusBadge";

const ease = [0.22, 1, 0.36, 1] as const;

/** First sentence of a description, without regex lookbehind (unsupported in Safari before 16.4). */
function firstSentence(text: string) {
  const end = text.indexOf(". ");
  return end === -1 ? text : text.slice(0, end + 1);
}

export default function Home() {
  usePageMeta(undefined, SITE_DESCRIPTION);

  const selected = PROJECTS.filter((p) => p.home);
  const fluentIn = STACK.slice(0, 2).flatMap((g) => g.items);

  return (
    <div className="pt-32 md:pt-40">
      {/* ═══════════════════════════════════
          1. HERO
          ═══════════════════════════════════ */}
      <section className="page-container pb-20 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="section-label"
            >
              <span className="section-label-line" />
              <span className="section-label-text">{HERO.eyebrow}</span>
            </motion.div>
            <h1 className="text-[clamp(2.6rem,6.4vw,4.75rem)] font-headline font-extrabold leading-[1.08] tracking-tight text-on-surface mb-8 text-balance break-words">
              {HERO.lead.map((word, i) => (
                <motion.span
                  key={`lead-${i}`}
                  initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.4, delay: 0.12 + i * 0.05, ease }}
                  className="inline-block mr-[0.27em]"
                >
                  {word}
                </motion.span>
              ))}
              {HERO.accent.map((word, i) => (
                <motion.span
                  key={`accent-${i}`}
                  initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.45, delay: 0.5 + i * 0.06, ease }}
                  className="inline-block mr-[0.27em] text-primary"
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.85, ease }}
              className="text-lg md:text-xl text-on-surface-variant font-medium leading-relaxed mb-10 max-w-2xl"
            >
              {HERO.sub}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 1.05, ease }}
              className="flex flex-wrap gap-4"
            >
              <Link to={HERO.primaryCta.to} className="btn-primary px-8 py-4 text-base">
                {HERO.primaryCta.label} <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to={HERO.secondaryCta.to}
                className="bg-surface-inverted text-white px-8 py-4 rounded-full font-bold text-base hover:bg-surface-inverted/90 transition-all duration-300"
              >
                {HERO.secondaryCta.label}
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[22rem] lg:max-w-[24rem]">
              <div className="absolute -inset-10 bg-primary/10 rounded-full blur-[90px] pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden shadow-elevated bg-surface-card p-3 border border-border">
                <img
                  alt="Michelle Williams"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                  src="/headshot.png"
                />
              </div>
              <div className="absolute -bottom-5 -left-4 md:-left-8 bg-surface-inverted text-white rounded-2xl px-5 py-4 shadow-premium">
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary mb-1">Based in</div>
                <div className="font-headline font-bold text-sm">Yulee · Jacksonville, FL</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Proof strip */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2, ease }}
          className="mt-20 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 border-t border-border pt-10"
        >
          {PROOF.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-headline font-extrabold text-4xl md:text-5xl tracking-tight text-on-surface">{stat.value}</dd>
              <dd className="mt-2 text-sm font-semibold text-on-surface-variant leading-snug">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </section>

      {/* ═══════════════════════════════════
          2. WHO I AM
          ═══════════════════════════════════ */}
      <section className="relative overflow-x-clip bg-surface-inverted section-spacing">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.48] dark:opacity-[0.4]" aria-hidden>
          <LightRays
            raysOrigin="top-center"
            raysColor="#ff007a"
            raysSpeed={0.52}
            lightSpread={3}
            rayLength={1.24}
            fadeDistance={1.2}
            saturation={0.78}
            followMouse={false}
            mouseInfluence={0}
            noiseAmount={0.02}
            distortion={0}
            className="min-h-[28rem] md:min-h-[32rem]"
          />
        </div>
        <div className="page-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="section-label mb-8">
              <span className="section-label-line" />
              <span className="section-label-text">{WHO_I_AM.label}</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-headline font-bold leading-snug text-balance mb-8 text-white">
              {WHO_I_AM.heading}
            </h2>
            <div className="space-y-6 text-lg font-medium leading-[1.8] text-white/88">
              {WHO_I_AM.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="mt-8">
              <Link
                to={WHO_I_AM.link.to}
                className="inline-flex items-center gap-2 text-primary text-sm font-bold hover:gap-3 transition-all duration-300"
              >
                {WHO_I_AM.link.label} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          3. HOW I WORK
          ═══════════════════════════════════ */}
      <section className="section-spacing bg-gradient-to-b from-surface via-surface-blush/40 to-surface-blush dark:via-surface-container-low dark:to-surface-blush">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="mb-14 md:mb-20 max-w-3xl"
          >
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text">{HOW_I_WORK.label}</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-headline font-bold leading-snug text-balance mb-4">
              {HOW_I_WORK.heading}
            </h2>
            <p className="text-lg text-on-surface-variant font-medium">{HOW_I_WORK.sub}</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
            {HOW_I_WORK.moves.map((move, i) => (
              <motion.div
                key={move.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="flex flex-col group"
              >
                <div className="pillar-glow-border h-full flex-1 rounded-2xl transition-[transform] duration-500 group-hover:-translate-y-0.5">
                  <div className="pillar-glow-border__inner flex h-full flex-col p-7 lg:p-8">
                    <div className="font-headline text-5xl font-black leading-none text-primary/80 mb-6">0{i + 1}</div>
                    <h3 className="font-bold text-xl mb-3 leading-snug">{move.title}</h3>
                    <p className="text-on-surface-variant text-[0.95rem] font-medium leading-relaxed">{move.desc}</p>
                    <p className="mt-auto pt-6 text-sm leading-relaxed text-on-surface border-l-2 border-primary pl-4 italic">
                      {move.proof}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          4. SELECTED WORK
          ═══════════════════════════════════ */}
      <section id="live-work" className="section-spacing">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <div className="max-w-2xl">
              <div className="section-label">
                <span className="section-label-line" />
                <span className="section-label-text">Selected Work</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-headline font-bold leading-snug text-balance">
                Production apps, built from the inside of real businesses.
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all duration-300 shrink-0"
            >
              All projects <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {selected.map((project, i) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group flex flex-col"
              >
                <Link to="/projects" className="relative block rounded-2xl overflow-hidden border border-border shadow-card bg-surface-card">
                  <img
                    src={project.preview}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-3 left-3">
                    <StatusBadge status={project.status} />
                  </span>
                </Link>
                <div className="pt-6">
                  <div className="text-primary font-bold uppercase tracking-[0.2em] text-[11px] mb-2">{project.tag}</div>
                  <h3 className="font-headline font-bold text-2xl mb-2">
                    {project.title}
                    {project.subtitle && <span className="text-on-surface-variant font-semibold text-base"> · {project.subtitle}</span>}
                  </h3>
                  <p className="text-on-surface-variant font-medium leading-relaxed text-[0.95rem]">
                    {firstSentence(project.description)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.slice(0, 3).map((s) => (
                      <span key={s} className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-surface-container-high text-on-surface-variant">{s}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="sr-only">Statuses: {Object.values(STATUS_LABEL).join(", ")}</p>
        </div>
      </section>

      {/* ═══════════════════════════════════
          5. FLUENT IN
          ═══════════════════════════════════ */}
      <section className="bg-surface-blush py-14 md:py-16 border-y border-border">
        <div className="page-container flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
          <div className="shrink-0 lg:w-56">
            <div className="section-label mb-2">
              <span className="section-label-line" />
              <span className="section-label-text">Fluent in</span>
            </div>
            <p className="text-sm font-semibold text-on-surface-variant">Agentic AI and the clouds it runs on.</p>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {fluentIn.map((item) => (
              <li key={item} className="strategy-pill">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══════════════════════════════════
          6. CTA
          ═══════════════════════════════════ */}
      <section className="bg-surface-inverted section-spacing">
        <div className="page-container max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold mb-6 leading-[1.15] text-white text-balance"
          >
            Have a business worth getting obsessed with?
          </motion.h2>
          <p className="text-white/70 text-lg font-medium mb-10 max-w-xl mx-auto">
            Embedded engagements, AI training for your team, or a product you want built. Tell me what you're building.
          </p>
          <Link to="/contact" className="btn-primary px-12 py-5 text-lg">
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
