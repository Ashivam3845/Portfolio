import { IconCpu, IconLock, IconSparkles, IconTerminal2, IconTrendingUp } from "@tabler/icons-react";
import type { ProjectEntry } from "@/data/data";

function getCategoryIcon(type: string) {
  if (type.includes("Vision") || type.includes("Edge")) {
    return IconCpu;
  }
  if (type.includes("Generative") || type.includes("Agentic")) {
    return IconSparkles;
  }
  if (type.includes("Fintech")) {
    return IconTrendingUp;
  }
  return IconTerminal2;
}

/**
 * Stylized visual preview rendered when a project has no static screenshot or video.
 */
export function ProjectFallbackVisual({
  project,
  compact = false,
}: {
  project: ProjectEntry;
  compact?: boolean;
}) {
  const Icon = getCategoryIcon(project.type);

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/60 to-zinc-100 p-5 dark:from-zinc-950 dark:via-zinc-900 dark:to-amber-950/20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.45] dark:opacity-[0.25]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-400/15 blur-2xl dark:bg-amber-300/10"
      />

      <div className="relative flex items-center justify-between gap-2">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-200/80 bg-white/90 text-indigo-600 shadow-xs dark:border-amber-300/25 dark:bg-white/5 dark:text-amber-300">
          <Icon className="h-4 w-4" />
        </span>
        {project.isPrivate && (
          <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-white/85 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
            <IconLock className="h-3 w-3" />
            Private System
          </span>
        )}
      </div>

      <div className="relative space-y-2">
        <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-600 dark:text-amber-300">
          {project.highlight || project.type}
        </p>
        <p
          className={`font-semibold tracking-tight text-foreground ${
            compact ? "line-clamp-2 text-base" : "line-clamp-2 text-lg"
          }`}
        >
          {project.title}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-zinc-200/90 bg-white/85 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
