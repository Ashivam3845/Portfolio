"use client";

import { useMemo, useState } from "react";
import { data } from "@/data/data";
import { ProjectCard } from "@/components/home/projects";
import { BlurFade } from "@/components/ui/blur-fade";

export function ProjectsShowcase() {
  const [selectedType, setSelectedType] = useState<string>("All");

  const types = useMemo(() => {
    const unique = Array.from(
      new Set(data.projects.map((p) => p.type).filter(Boolean)),
    );
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (selectedType === "All") return data.projects;
    return data.projects.filter((p) => p.type === selectedType);
  }, [selectedType]);

  return (
    <div className="space-y-8">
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
              onClick={() => setSelectedType(type)}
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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 w-full">
        {filtered.map((item, index) => (
          <BlurFade
            key={item.title}
            delay={0.03 + index * 0.04}
            className={
              selectedType === "All" && item.featured
                ? "md:col-span-2"
                : undefined
            }
          >
            <ProjectCard
              href={item.href}
              title={item.title}
              description={item.description}
              dates={item.dates}
              type={item.type}
              tags={item.technologies}
              image={item.image}
              video={item.video}
              thumbnail={item.thumbnail}
              featured={selectedType === "All" && Boolean(item.featured)}
            />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
