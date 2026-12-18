import { motion } from "motion/react";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/src/lib/utils";
import BrowserFrame, { PROJECT_FRAME_VIEWPORT_CLASS } from "@/src/components/BrowserFrame";
import { StatusBadge } from "@/src/components/StatusBadge";
import { BRAND_PROJECT, PROJECTS, type Project } from "@/src/content/projects";

const ease = [0.22, 1, 0.36, 1] as const;

function hostOf(url?: string, fallback = "") {
  if (!url) return fallback;
  try {
    return new URL(url).host;
  } catch {
    return fallback;
  }
}

/** Static preview in browser chrome. Links out when the project has a public URL. */
function PreviewFrame({ project }: { project: Project }) {
  const label = hostOf(project.url, project.title.toLowerCase().replace(/\s+/g, ""));
  const image = (
    <>
      <img
        src={project.preview}
        alt={`${project.title} preview`}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <span className="absolute top-3 left-3 z-[3]">
        <StatusBadge status={project.status} />
      </span>
      <span className="absolute bottom-3 right-3 z-[3] bg-surface-inverted/55 backdrop-blur-sm text-white/85 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-md pointer-events-none">
        {project.previewLabel ?? "Homepage preview"}
      </span>
    </>
  );
  return (
    <div className="rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-chrome-frame w-full">
      <div className="flex h-10 shrink-0 items-center gap-2 px-4 bg-chrome-toolbar border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <div className="flex-1 min-w-0 mx-3 bg-chrome-address/90 rounded-md px-3 py-1 text-xs text-white/35 font-mono tracking-wide truncate" title={label}>
          {label}
        </div>
      </div>
      <div className={`overflow-hidden ${PROJECT_FRAME_VIEWPORT_CLASS}`}>
        {project.url ? (
          <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} in a new tab`} className="absolute inset-0 block">
            {image}
          </a>
        ) : (
          image
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, index, large = false }: { key?: string; project: Project; index: number; large?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: Math.min(index, 2) * 0.08 }}
      className={`group ${project.elevated ? "md:col-span-2" : ""}`}
    >
      <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8">
        <div className="min-w-0 flex-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-primary font-bold uppercase tracking-[0.2em] text-[11px]">{project.tag}</span>
          </div>
          <h3 className={`font-headline font-bold break-words ${large ? "text-3xl md:text-4xl" : "text-2xl"} ${project.subtitle ? "mb-1" : "mb-3"}`}>
            {project.title}
          </h3>
          {project.subtitle && <p className="text-on-surface-variant/80 text-sm font-semibold mb-3">{project.subtitle}</p>}
          <div className="space-y-3 text-on-surface-variant font-medium leading-relaxed text-[0.938rem]">
            {project.description.split(/\n\n+/).map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph.trim()}</p>
            ))}
          </div>
          <dl className="mt-5 flex flex-col gap-2 text-sm">
            <div className="flex gap-2">
              <dt className="font-bold text-on-surface shrink-0">My role:</dt>
              <dd className="text-on-surface-variant font-medium">{project.role}</dd>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <dt className="sr-only">Stack</dt>
              {project.stack.map((s) => (
                <dd key={s} className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-surface-container-high text-on-surface-variant">{s}</dd>
              ))}
            </div>
          </dl>
        </div>
        <div className="shrink-0">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-surface-inverted text-white px-6 py-3 rounded-full text-sm font-bold hover:shadow-premium transition-all duration-300 hover:[background:linear-gradient(135deg,#ff007a_0%,#d6006e_50%,#c2185b_100%)]"
            >
              {project.status === "beta" ? "Open the Beta" : "View Live Site"} <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <StatusBadge status={project.status} className="!text-xs !px-4 !py-2 !shadow-none" />
          )}
        </div>
      </div>
      <PreviewFrame project={project} />
    </motion.article>
  );
}

export default function Projects() {
  usePageMeta(
    "Projects",
    "Production apps and platforms by Michelle Williams: Afterknock, Angie, Outfitter One, CSP OS, WILDPOST, Prospect Lens, AgentSpark, Territory Planner, and client builds for real businesses.",
  );

  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <div className="pt-36 md:pt-44 pb-0">
      {/* ── Header ── */}
      <section className="page-container mb-20 md:mb-28">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
          <div className="section-label">
            <span className="section-label-line" />
            <span className="section-label-text">Projects</span>
          </div>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease }}
          className="text-[clamp(2.5rem,6vw,4.25rem)] font-headline font-extrabold leading-[1.1] tracking-tight text-on-surface mb-6 max-w-3xl text-balance"
        >
          Built inside real businesses, <span className="text-primary">shipped to production.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.16, ease }}
          className="text-lg md:text-xl text-on-surface-variant max-w-2xl font-medium leading-relaxed"
        >
          Agentic apps, vertical SaaS, a unified CRM, and the client sites that paid for the lessons. Several are in private beta; ask and I'll walk you through them.
        </motion.p>
      </section>

      {/* ── Brand spotlight ── */}
      <section className="bg-surface-inverted section-spacing">
        <div className="page-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9 }}>
            <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div className="max-w-2xl min-w-0 flex-1">
                <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-3 block">{BRAND_PROJECT.tag}</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline font-bold text-white mb-4 leading-tight">{BRAND_PROJECT.title}</h2>
                <p className="text-lg text-white/60 font-medium leading-relaxed">{BRAND_PROJECT.description}</p>
              </div>
              <a href={BRAND_PROJECT.url} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0 px-8 py-4 text-sm w-fit">
                View Live Site <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <BrowserFrame src={BRAND_PROJECT.url} title={hostOf(BRAND_PROJECT.url)} preview={BRAND_PROJECT.preview} />
          </motion.div>
        </div>
      </section>

      {/* ── Platforms & Products ── */}
      <section className="section-spacing">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="mb-16 md:mb-24"
          >
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text">Platforms &amp; Products</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Things I own, or built as if I did</h2>
          </motion.div>
          <div className="space-y-24 md:space-y-32">
            {featured.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} large />
            ))}
          </div>
        </div>
      </section>

      {/* ── Client builds ── */}
      <section className="bg-surface-blush section-spacing">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="mb-12 md:mb-16"
          >
            <div className="section-label">
              <span className="section-label-line" />
              <span className="section-label-text">Client Builds</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Websites and storefronts for real businesses</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20">
            {rest.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-spacing">
        <div className="page-container max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease }}
            className="text-3xl md:text-5xl font-headline font-bold mb-4 leading-tight text-balance"
          >
            Want one of these for your business, or want to buy one?
          </motion.h2>
          <p className="text-on-surface-variant font-medium text-lg mb-8">
            Afterknock, Territory Planner, and Outfitter One are available to license white-label. Everything else I can build again, better, for you.
          </p>
          <Link to="/contact" className="btn-primary px-10 py-4 text-lg">
            Let's Talk <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
