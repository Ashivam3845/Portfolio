
"use client";
// import { cn } from "@/lib/utils";
import { TracingBeam } from "../ui/tracing-beam"
import Image from "next/image";
import { data, type EducationEntry, type ExperienceEntry } from "@/data/data"
import { BlurFade } from "@/components/ui/blur-fade";
import { SectionHeading, headingIconClass } from "@/components/layout/section-heading";
import { IconBriefcase2, IconSchool } from "@tabler/icons-react"
import { SpotlightGlow } from "@/components/ui/spotlight-glow";

interface ExperienceProps {
  experience?: ExperienceEntry[];
  education?: EducationEntry;
}

export default function Experience({
  experience = data.experience,
  education = data.education,
}: ExperienceProps) {
  return (
    <div className="flex flex-col">
      <SectionHeading icon={<IconBriefcase2 className={headingIconClass} />}>
        Experience
      </SectionHeading>
      <TracingBeam>
        <div className="space-y-4">
          {experience.map((item, index) => (
            <BlurFade key={`${item.company}-${item.role}-${index}`} delay={0.10 + index * .05} direction="right" inView>
              <ExperienceItem
                image={item.image}
                company={item.company}
                role={item.role}
                date={item.date}
                description={item.description}
                location={item.location}
                skills={item.skills}
                href={item.href}
              />
            </BlurFade>
          ))}
        </div>
      </TracingBeam>

      <BlurFade delay={0.10} direction="right" inView>
        <SectionHeading className="my-8" icon={<IconSchool className={headingIconClass} />}>
          Education
        </SectionHeading>
        <ExperienceItem
          image={education.image}
          company={education.institution}
          role={education.degree}
          date={education.date}
          description={education.description}
          location={education.location}
          skills={education.skills}
          href={education.href}
        />
      </BlurFade>
    </div>
  );
}

interface ExperienceItemProps {
  image: string;
  company: string;
  role: string;
  date: string;
  description?: string;
  location: string;
  skills: string[];
  href?: string;
}

export const ExperienceItem = ({
  image,
  company,
  role,
  date,
  description = "",
  location,
  skills,
  href,
}: ExperienceItemProps) => {
  const logo = (
    <Image
      src={image}
      width={100}
      height={100}
      alt={`${company} logo`}
      className="h-8 w-8 rounded-sm sm:h-10 sm:w-10 sm:rounded-md mt-1"
    />
  );

  return (
    <div className="group/glow relative overflow-hidden p-4 border border-zinc-200/90 rounded-xl sm:rounded-lg bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-indigo-400/50 hover:shadow-[0_12px_30px_-10px_rgba(30,41,59,0.1)] dark:border-border/70 dark:bg-background/80 dark:backdrop-blur-md dark:shadow-none dark:hover:border-amber-300/25 transition-all duration-300">
      <SpotlightGlow color="rgba(79, 70, 229, 0.06)" className="dark:hidden" />
      <SpotlightGlow color="rgba(255, 196, 92, 0.12)" className="hidden dark:block" />
      <div className="flex flex-row space-x-2">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${company} website`}
            className="shrink-0 transition-opacity hover:opacity-80"
          >
            {logo}
          </a>
        ) : (
          logo
        )}
        <div className="flex flex-col mb-2">
          <p className="font-bold tracking-tight leading-normal text-balance text-sm sm:text-base text-primary">
            {role}
            <span className="mx-1"> • </span>
            {company}
          </p>
          <p className=" text-balance leading-none tracking-tight text-xs md:text-sm font-normal text-muted-foreground ">
            {date}
            <span className="mx-0.5"> • </span>
            {location}
          </p>
        </div>
      </div>
      {description && (
        <p className="text-left mt-2 text-sm sm:text-base text-muted-foreground">
          {description}
        </p>
      )}
      <div className="mt-4 flex flex-row flex-wrap gap-y-2 gap-x-2">
        {skills.map((skill, index) => (
          <BlurFade key={`${skill}-${index}`} delay={0.05 + index * 0.05} direction="up" inView>
            <div className="flex items-center justify-center bg-secondary transition-colors px-2 py-1 rounded-sm">
              <p className="leading-none tracking-tight text-xs md:text-sm font-semibold transition-colors text-zinc-700 dark:text-slate-200 ">
                {skill}
              </p>
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  );
};