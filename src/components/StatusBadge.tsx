import { STATUS_LABEL, type ProjectStatus } from "@/src/content/projects";

const STYLES: Record<ProjectStatus, string> = {
  live: "bg-secondary text-white",
  beta: "bg-tertiary text-surface-inverted",
  "coming-soon": "bg-primary text-white",
  "case-study": "bg-surface-inverted text-white",
};

export function StatusBadge({ status, className = "" }: { status: ProjectStatus; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 rounded-md shadow-lg ${STYLES[status]} ${className}`}
    >
      {status === "live" && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" aria-hidden />}
      {STATUS_LABEL[status]}
    </span>
  );
}
