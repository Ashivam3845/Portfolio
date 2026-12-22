import {
  IconArrowLeft,
  IconArrowUpRight,
  IconAward,
  IconBulb,
  IconTrophy,
} from "@tabler/icons-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TransitionLink } from "@/components/ui/transition-link";
import { SpotlightGlow } from "@/components/ui/spotlight-glow";
import { Badge } from "@/components/ui/badge";
import { data } from "@/data/data";
import { SITE_NAME } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Achievements — ${SITE_NAME}`,
  description:
    "Hackathon victories, Smart India Hackathon 2024 win, coding milestones, and filed patents by Shivam Aggarwal.",
};

export default function AchievementsPage() {
  return (
    <div className="relative z-10 pt-32 sm:pt-40 pb-16 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <BlurFade delay={0.005} inView>
          <TransitionLink
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <IconArrowLeft className="h-4 w-4" />
            Back home
          </TransitionLink>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Honors &amp;{" "}
            <span className="font-script font-normal text-[1.05em] leading-[1.4] align-baseline">
              achievements
            </span>
            .
          </h1>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl">
            National hackathon wins, problem-solving milestones, and filed
            intellectual property across disaster robotics and smart systems.
          </p>
        </BlurFade>

        <section aria-label="Awards and Milestones" className="mb-16">
          <div className="mb-6 flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.85)]" />
            <IconTrophy className="h-5 w-5 text-secondary-foreground" />
            <h2 className="text-xl sm:text-2xl font-bold text-secondary-foreground">
              Awards &amp; Milestones
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {data.achievements.map((item, index) => (
              <BlurFade
                key={item.title}
                delay={0.05 + index * 0.05}
                direction="up"
                inView
              >
                <div className="group/glow relative overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-indigo-400/50 hover:shadow-[0_12px_30px_-10px_rgba(30,41,59,0.1)] dark:border-border/70 dark:bg-background/80 dark:backdrop-blur-md dark:shadow-none dark:hover:border-amber-300/25">
                  <SpotlightGlow
                    color="rgba(79, 70, 229, 0.06)"
                    className="dark:hidden"
                  />
                  <SpotlightGlow
                    color="rgba(255, 196, 92, 0.12)"
                    className="hidden dark:block"
                  />
                  <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-300">
                        <IconAward className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold leading-snug tracking-tight text-primary">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="w-fit shrink-0 whitespace-nowrap font-mono text-xs"
                    >
                      {item.badge}
                    </Badge>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        <section aria-label="Research and Patents">
          <div className="mb-6 flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.85)]" />
            <IconBulb className="h-5 w-5 text-secondary-foreground" />
            <h2 className="text-xl sm:text-2xl font-bold text-secondary-foreground">
              Research &amp; Filed Patents
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {data.patents.map((patent, index) => (
              <BlurFade
                key={patent.id}
                delay={0.05 + index * 0.05}
                direction="up"
                inView
              >
                <div className="group/glow relative overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-teal-400/50 hover:shadow-[0_12px_30px_-10px_rgba(15,118,110,0.1)] dark:border-border/70 dark:bg-background/80 dark:backdrop-blur-md dark:shadow-none dark:hover:border-violet-300/25">
                  <SpotlightGlow
                    color="rgba(13, 148, 136, 0.06)"
                    className="dark:hidden"
                  />
                  <SpotlightGlow
                    color="rgba(167, 139, 250, 0.14)"
                    className="hidden dark:block"
                  />
                  <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-teal-200/80 bg-teal-50 text-teal-700 dark:border-violet-300/20 dark:bg-violet-300/10 dark:text-violet-300">
                        <IconBulb className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold leading-snug tracking-tight text-primary">
                          {patent.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {patent.status}
                        </p>
                      </div>
                    </div>
                    <span className="w-fit shrink-0 rounded-md border border-border/70 bg-secondary/70 px-3 py-1 font-mono text-xs font-medium text-zinc-700 dark:text-zinc-200">
                      {patent.id}
                    </span>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-8 text-sm">
          <TransitionLink
            href="/certifications"
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
          >
            View certifications
            <IconArrowUpRight className="h-4 w-4" />
          </TransitionLink>
          <TransitionLink
            href="/projects"
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
          >
            Explore projects
            <IconArrowUpRight className="h-4 w-4" />
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
