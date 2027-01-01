"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconLink,
  IconLock,
  IconSettingsAutomation,
  IconSparkles,
  IconStack2,
  IconUserCheck,
} from "@tabler/icons-react";
import { data, type ProjectEntry } from "@/data/data";
import { Badge } from "@/components/ui/badge";
import { SpotlightGlow } from "@/components/ui/spotlight-glow";
import { ProjectFallbackVisual } from "@/components/projects/project-fallback-visual";
import { safeExternalUrl } from "@/lib/safe-url";

/**
 * Renders project video, image, or a stylized fallback preview card.
 */
function ProjectDetailMedia({ project }: { project: ProjectEntry }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-zinc-200/80 bg-muted dark:border-border/70">
      {project.video ? (
        <video
          src={project.video}
          poster={project.thumbnail}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover object-top"
        />
      ) : project.image ? (
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover object-center"
        />
      ) : (
        <ProjectFallbackVisual project={project} />
      )}
    </div>
  );
}

/**
 * Master-detail project showcase: selectable project list on the left,
 * structured detailed case study on the right.
 */
export function ProjectsShowcase({
  projects = data.projects,
  githubFallback = data.profile.github,
}: {
  projects?: ProjectEntry[];
  githubFallback?: string;
}) {
  const [selectedType, setSelectedType] = useState<string>("All");
  const [selectedTitle, setSelectedTitle] = useState<string>(
    projects[0]?.title ?? "",
  );

  const types = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.type).filter(Boolean)),
    );
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedType === "All") return projects;
    return projects.filter((p) => p.type === selectedType);
  }, [projects, selectedType]);

  const activeProject =
    filtered.find((p) => p.title === selectedTitle) ?? filtered[0];

  const githubDestination = safeExternalUrl(
    activeProject?.githubUrl ?? githubFallback,
    ["github.com"],
    githubFallback,
  );
  const liveDestination = safeExternalUrl(activeProject?.href);
  const hasLiveLink = Boolean(liveDestination && liveDestination !== "#");

  return (
    <div className="space-y-6">
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {types.map((type) => {
          const active = selectedType === type;
          return (
            <button
              key={type}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedType(type);
                const nextList =
                  type === "All"
                    ? projects
                    : projects.filter((p) => p.type === type);
                if (
                  nextList.length > 0 &&
                  !nextList.some((p) => p.title === selectedTitle)
                ) {
                  setSelectedTitle(nextList[0].title);
                }
              }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "border-slate-900 bg-slate-900 text-white dark:border-amber-200/30 dark:bg-amber-300/15 dark:text-amber-200"
                  : "border-zinc-200/90 bg-white text-slate-600 hover:border-indigo-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-amber-300/25 dark:hover:text-zinc-200"
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>

      {/* Master-Detail Split Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[310px_1fr] lg:items-start">
        {/* Left Sidebar: Clickable Project List */}
        <aside className="lg:sticky lg:top-24">
          <div className="divide-y divide-border/70 rounded-2xl border border-zinc-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:border-border/70 dark:bg-card/85 dark:backdrop-blur-md lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
            {filtered.map((item, idx) => {
              const isSelected = activeProject?.title === item.title;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setSelectedTitle(item.title)}
                  aria-current={isSelected ? "true" : undefined}
                  className={`relative flex w-full items-start gap-3 p-4 text-left transition-colors first:rounded-t-2xl last:rounded-b-2xl cursor-pointer ${
                    isSelected
                      ? "bg-indigo-50/75 dark:bg-amber-300/[0.08]"
                      : "hover:bg-zinc-50/90 dark:hover:bg-white/[0.03]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-detail-active"
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-indigo-600 dark:bg-amber-300"
                    />
                  )}
                  <span
                    className={`mt-0.5 font-mono text-xs font-semibold shrink-0 ${
                      isSelected
                        ? "text-indigo-600 dark:text-amber-300"
                        : "text-muted-foreground"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm font-semibold tracking-tight text-foreground leading-snug">
                      {item.title}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                      <span
                        className={
                          isSelected
                            ? "font-medium text-indigo-700 dark:text-amber-200"
                            : ""
                        }
                      >
                        {item.type}
                      </span>
                      {item.dates && (
                        <>
                          <span>·</span>
                          <span className="font-mono">{item.dates}</span>
                        </>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Pane: Detailed Project View */}
        {activeProject && (
          <div className="group/glow relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-7 shadow-[0_10px_34px_-14px_rgba(15,23,42,0.1)] dark:border-border/70 dark:bg-card/85 dark:backdrop-blur-md">
            <SpotlightGlow
              color="rgba(79, 70, 229, 0.05)"
              className="dark:hidden"
            />
            <SpotlightGlow
              color="rgba(255, 196, 92, 0.1)"
              className="hidden dark:block"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="relative space-y-6"
              >
                {/* 1. Top: Project Name & Meta */}
                <div className="space-y-2 border-b border-border/60 pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeProject.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700 dark:border-amber-300/25 dark:bg-amber-300/15 dark:text-amber-200">
                        <IconSparkles className="h-3 w-3" />
                        Flagship Project
                      </span>
                    )}
                    {activeProject.highlight && (
                      <span className="rounded-full border border-indigo-200/70 bg-indigo-50/70 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700 dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-200">
                        {activeProject.highlight}
                      </span>
                    )}
                    <span className="rounded-full border border-border/80 bg-secondary/70 px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground">
                      {activeProject.type}
                    </span>
                    {activeProject.dates && (
                      <span className="font-mono text-xs text-muted-foreground">
                        {activeProject.dates}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    {activeProject.title}
                  </h2>
                </div>

                {/* 2. Description on Left + Picture on Right */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.05fr_0.95fr] md:items-center">
                  <div className="space-y-2">
                    <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-amber-300">
                      Overview
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {activeProject.description}
                    </p>
                  </div>
                  <ProjectDetailMedia project={activeProject} />
                </div>

                {/* 3. Tech Stack */}
                <div className="space-y-2.5 border-t border-border/60 pt-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <IconStack2 className="h-4 w-4 text-indigo-600 dark:text-amber-300" />
                    <h3>Tech Stack</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="px-3 py-1 text-xs font-medium"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* 4. My Contribution */}
                {activeProject.contribution.length > 0 && (
                  <div className="space-y-2.5 border-t border-border/60 pt-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <IconUserCheck className="h-4 w-4 text-indigo-600 dark:text-amber-300" />
                      <h3>My Contribution</h3>
                    </div>
                    <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {activeProject.contribution.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600 dark:bg-amber-300" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 5. Working of the Project */}
                {activeProject.working.length > 0 && (
                  <div className="space-y-3 border-t border-border/60 pt-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <IconSettingsAutomation className="h-4 w-4 text-indigo-600 dark:text-amber-300" />
                      <h3>How It Works</h3>
                    </div>
                    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {activeProject.working.map((step, idx) => (
                        <li
                          key={step}
                          className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 text-xs sm:text-sm leading-relaxed text-muted-foreground dark:border-border/60 dark:bg-white/[0.02]"
                        >
                          <span className="mb-1.5 block font-mono text-[11px] font-semibold text-indigo-600 dark:text-amber-300">
                            Step {String(idx + 1).padStart(2, "0")}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* 6. GitHub Repository Link */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
                  <div>
                    <p className="text-xs font-medium text-foreground">
                      Source Code &amp; Repository
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activeProject.isPrivate
                        ? "Private production repository — not publicly available"
                        : "Explore implementation details on GitHub"}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {hasLiveLink && (
                      <Link
                        href={liveDestination}
                        target={
                          liveDestination.startsWith("http")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          liveDestination.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-indigo-400 dark:border-white/15 dark:bg-white/5 dark:hover:border-amber-300/40"
                      >
                        <IconLink className="h-3.5 w-3.5" />
                        Live Preview
                      </Link>
                    )}
                    {activeProject.isPrivate ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-100/80 px-4 py-2 text-xs font-medium text-muted-foreground dark:border-white/10 dark:bg-white/5">
                        <IconLock className="h-3.5 w-3.5" />
                        Private Repository
                      </span>
                    ) : (
                      <Link
                        href={githubDestination}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-slate-900 bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-all hover:bg-slate-800 dark:border-amber-300/30 dark:bg-amber-300/15 dark:text-amber-200 dark:hover:bg-amber-300/25"
                      >
                        <IconBrandGithub className="h-4 w-4" />
                        View GitHub Repo
                        <IconArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
