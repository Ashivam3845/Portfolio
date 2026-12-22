import {
  IconArrowLeft,
  IconArrowUpRight,
  IconCertificate,
  IconCode,
} from "@tabler/icons-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TransitionLink } from "@/components/ui/transition-link";
import { SpotlightGlow } from "@/components/ui/spotlight-glow";
import { Badge } from "@/components/ui/badge";
import { data } from "@/data/data";
import { SITE_NAME } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Certifications — ${SITE_NAME}`,
  description:
    "Verified certifications and technical skills of Shivam Aggarwal across Generative AI, MLOps, Data Analytics, and Software Engineering.",
};

export default function CertificationsPage() {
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
            Verified{" "}
            <span className="font-script font-normal text-[1.05em] leading-[1.4] align-baseline">
              certifications
            </span>
            .
          </h1>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl">
            Courses, credentials, and core technical competencies across
            Generative AI, data analytics, MLOps, and full-stack development.
          </p>
        </BlurFade>

        <section aria-label="Certifications" className="mb-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.certifications.map((cert, index) => (
              <BlurFade
                key={cert.title}
                delay={0.05 + index * 0.05}
                direction="up"
                inView
                className="h-full"
              >
                <div className="group/glow relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-indigo-400/50 hover:shadow-[0_12px_30px_-10px_rgba(30,41,59,0.1)] dark:border-border/70 dark:bg-background/80 dark:backdrop-blur-md dark:shadow-none dark:hover:border-amber-300/25">
                  <SpotlightGlow
                    color="rgba(79, 70, 229, 0.06)"
                    className="dark:hidden"
                  />
                  <SpotlightGlow
                    color="rgba(255, 196, 92, 0.12)"
                    className="hidden dark:block"
                  />
                  <div className="relative">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-300">
                        <IconCertificate className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-border/70 bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-700 dark:text-amber-200/90">
                        {cert.date}
                      </span>
                    </div>
                    <h2 className="text-base font-semibold leading-snug tracking-tight text-primary">
                      {cert.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        <section aria-label="Technical Skills">
          <div className="mb-6 flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.85)]" />
            <IconCode className="h-5 w-5 text-secondary-foreground" />
            <h2 className="text-xl sm:text-2xl font-bold text-secondary-foreground">
              Technical Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.skills.map((group, index) => (
              <BlurFade
                key={group.category}
                delay={0.05 + index * 0.04}
                direction="up"
                inView
                className="h-full"
              >
                <div className="group/glow relative h-full overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-indigo-400/50 hover:shadow-[0_12px_30px_-10px_rgba(30,41,59,0.1)] dark:border-border/70 dark:bg-background/80 dark:backdrop-blur-md dark:shadow-none dark:hover:border-amber-300/25">
                  <SpotlightGlow
                    color="rgba(79, 70, 229, 0.055)"
                    className="dark:hidden"
                  />
                  <SpotlightGlow
                    color="rgba(255, 196, 92, 0.1)"
                    className="hidden dark:block"
                  />
                  <h3 className="relative font-mono text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-amber-200/80">
                    {group.category}
                  </h3>
                  <div className="relative mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:text-slate-200"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-8 text-sm">
          <TransitionLink
            href="/achievements"
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
          >
            View achievements &amp; patents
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
