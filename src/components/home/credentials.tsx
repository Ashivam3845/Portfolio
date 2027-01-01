"use client";

import {
  data,
  type AchievementEntry,
  type CertificationEntry,
  type PatentEntry,
  type SkillGroup,
} from "@/data/data";
import { BlurFade } from "@/components/ui/blur-fade";
import {
  SectionHeading,
  headingIconClass,
} from "@/components/layout/section-heading";
import { SpotlightGlow } from "@/components/ui/spotlight-glow";
import { Badge } from "@/components/ui/badge";
import {
  IconArrowUpRight,
  IconAward,
  IconBulb,
  IconCertificate,
  IconCode,
  IconTrophy,
} from "@tabler/icons-react";
import { TransitionLink } from "@/components/ui/transition-link";

interface CredentialsProps {
  achievements?: AchievementEntry[];
  patents?: PatentEntry[];
  certifications?: CertificationEntry[];
  skills?: SkillGroup[];
}

export default function Credentials({
  achievements = data.achievements,
  patents = data.patents,
  certifications = data.certifications,
  skills = data.skills,
}: CredentialsProps) {
  return (
    <div className="flex flex-col space-y-16 sm:space-y-24">
      {/* Achievements & Patents */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-8">
        {/* Key Achievements */}
        <div className="flex flex-col">
          <SectionHeading icon={<IconTrophy className={headingIconClass} />}>
            Achievements
          </SectionHeading>
          <div className="flex flex-col gap-4">
            {achievements.map((item, index) => (
              <BlurFade
                key={item.title}
                delay={0.08 + index * 0.05}
                direction="up"
                inView
              >
                <div className="group/glow relative overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-indigo-400/50 hover:shadow-[0_12px_30px_-10px_rgba(30,41,59,0.1)] dark:border-border/70 dark:bg-background/80 dark:backdrop-blur-md dark:shadow-none dark:hover:border-amber-300/25 sm:rounded-lg">
                  <SpotlightGlow color="rgba(79, 70, 229, 0.06)" className="dark:hidden" />
                  <SpotlightGlow color="rgba(255, 196, 92, 0.12)" className="hidden dark:block" />
                  <div className="relative flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-300">
                        <IconAward className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold leading-snug tracking-tight text-primary sm:text-base">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="shrink-0 whitespace-nowrap font-mono text-[11px]"
                    >
                      {item.badge}
                    </Badge>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
          <div className="mt-5 flex justify-start">
            <TransitionLink
              href="/achievements"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              View achievements &amp; patents
              <IconArrowUpRight className="h-4 w-4" />
            </TransitionLink>
          </div>
        </div>

        {/* Research & Patents */}
        <div className="flex flex-col">
          <SectionHeading icon={<IconBulb className={headingIconClass} />}>
            Research &amp; Patents
          </SectionHeading>
          <div className="flex flex-col gap-4">
            {patents.map((patent, index) => (
              <BlurFade
                key={patent.id}
                delay={0.08 + index * 0.05}
                direction="up"
                inView
              >
                <div className="group/glow relative overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-teal-400/50 hover:shadow-[0_12px_30px_-10px_rgba(15,118,110,0.1)] dark:border-border/70 dark:bg-background/80 dark:backdrop-blur-md dark:shadow-none dark:hover:border-violet-300/25 sm:rounded-lg">
                  <SpotlightGlow color="rgba(13, 148, 136, 0.06)" className="dark:hidden" />
                  <SpotlightGlow color="rgba(167, 139, 250, 0.14)" className="hidden dark:block" />
                  <div className="relative flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-teal-200/80 bg-teal-50 text-teal-700 dark:border-violet-300/20 dark:bg-violet-300/10 dark:text-violet-300">
                        <IconBulb className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold leading-snug tracking-tight text-primary sm:text-base">
                          {patent.title}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {patent.status}
                        </p>
                      </div>
                    </div>
                    <span className="w-fit shrink-0 rounded-md border border-border/70 bg-secondary/70 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-200">
                      {patent.id}
                    </span>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="flex flex-col">
        <SectionHeading icon={<IconCertificate className={headingIconClass} />}>
          Certifications
        </SectionHeading>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {certifications.map((cert, index) => (
            <BlurFade
              key={cert.title}
              delay={0.08 + index * 0.05}
              direction="up"
              inView
              className="h-full"
            >
              <div className="group/glow relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-indigo-400/50 hover:shadow-[0_12px_30px_-10px_rgba(30,41,59,0.1)] dark:border-border/70 dark:bg-background/80 dark:backdrop-blur-md dark:shadow-none dark:hover:border-amber-300/25 sm:rounded-lg">
                <SpotlightGlow color="rgba(79, 70, 229, 0.06)" className="dark:hidden" />
                <SpotlightGlow color="rgba(255, 196, 92, 0.12)" className="hidden dark:block" />
                <div className="relative">
                  <h3 className="text-sm font-semibold leading-snug tracking-tight text-primary sm:text-base">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {cert.issuer}
                  </p>
                </div>
                <div className="relative mt-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium text-indigo-700 dark:font-normal dark:text-amber-200/80">
                    {cert.date}
                  </span>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
        <div className="mt-6 flex justify-center">
          <TransitionLink
            href="/certifications"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            View all certifications
            <IconArrowUpRight className="h-4 w-4" />
          </TransitionLink>
        </div>
      </div>

      {/* Technical Skills */}
      <div className="flex flex-col">
        <SectionHeading icon={<IconCode className={headingIconClass} />}>
          Technical Skills
        </SectionHeading>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => (
            <BlurFade
              key={group.category}
              delay={0.06 + index * 0.04}
              direction="up"
              inView
              className="h-full"
            >
              <div className="group/glow relative h-full overflow-hidden rounded-xl border border-zinc-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-indigo-400/50 hover:shadow-[0_12px_30px_-10px_rgba(30,41,59,0.1)] dark:border-border/70 dark:bg-background/80 dark:backdrop-blur-md dark:shadow-none dark:hover:border-amber-300/25 sm:rounded-lg">
                <SpotlightGlow color="rgba(79, 70, 229, 0.055)" className="dark:hidden" />
                <SpotlightGlow color="rgba(255, 196, 92, 0.1)" className="hidden dark:block" />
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
      </div>
    </div>
  );
}
