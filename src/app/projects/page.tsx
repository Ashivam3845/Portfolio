import { IconArrowLeft } from "@tabler/icons-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TransitionLink } from "@/components/ui/transition-link";
import { ProjectsShowcase } from "@/components/projects/projects-showcase";
import { data } from "@/data/data";
import { SITE_NAME } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Projects — ${SITE_NAME}`,
  description:
    "AI, edge computer vision, MLOps, and full-stack engineering projects built by Shivam Aggarwal.",
};

export default function ProjectsPage() {
  return (
    <div className="relative z-10 pt-32 sm:pt-40 pb-16 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <BlurFade delay={0.005} inView>
          <TransitionLink
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <IconArrowLeft className="h-4 w-4" />
            Back home
          </TransitionLink>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Selected{" "}
            <span className="font-script font-normal text-[1.05em] leading-[1.4] align-baseline">
              projects
            </span>
            .
          </h1>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl">
            {data.projects.length} engineered systems spanning autonomous rescue
            drones, edge computer vision, generative &amp; agentic AI, fintech
            production platforms, and full-stack automation.
          </p>
        </BlurFade>

        <ProjectsShowcase />
      </div>
    </div>
  );
}
