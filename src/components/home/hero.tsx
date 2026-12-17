"use client";

import Image from "next/image";
import profilePic from "@/images/profile-bw.jpg";
import profilePicHover from "@/images/profile-color.jpg";
import { AgentTerminal } from "@/components/ui/agent-terminal";
import { ShimmerBorder } from "@/components/ui/shimmer-border";
import { IconArrowRight } from "@tabler/icons-react";
import React, { useRef, useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { data } from "@/data/data";

const FOCUS_DOMAINS = [
  "Edge Vision & Drones",
  "LLM Co-Pilots",
  "Computer Vision",
  "Full-Stack Systems",
];

export default function Hero() {
  const [wiggleIcon, setWiggleIcon] = useState<string | null>(null);
  const { status, dotColor } = getStatus();
  const ctaRef = useRef<HTMLAnchorElement>(null);

  const handleIconClick = (iconName: string) => {
    setWiggleIcon(iconName);
    setTimeout(() => setWiggleIcon(null), 600);
  };

  const handleCtaMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ctaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.transform = `translate(${px * 8}px, ${py * 6}px)`;
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const resetCta = () => {
    const el = ctaRef.current;
    if (!el) return;
    el.style.transform = "";
  };

  return (
    <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-7xl items-center overflow-x-clip px-4 pb-12 pt-24 sm:px-10 sm:pb-16 sm:pt-32 lg:px-12">
      <TooltipProvider>
        <div className="grid w-full min-w-0 items-center gap-10 sm:gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div
            className="relative z-10 min-w-0 lg:will-change-transform lg:[transform:translate3d(calc(var(--px,0)*-10px),calc(var(--py,0)*-8px),0)]"
          >
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <div className="group relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-zinc-300/70 dark:border-white/15">
                <Image
                  src={profilePic}
                  alt="Shivam Aggarwal"
                  className="absolute inset-0 h-full w-full object-cover opacity-100 transition-opacity duration-300 group-hover:opacity-0"
                  priority
                />
                <Image
                  src={profilePicHover}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-300/70 bg-white/60 px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-zinc-200">
                <span className="relative flex h-2 w-2">
                  <span
                    className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 ${
                      dotColor === "green" ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  />
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full ${
                      dotColor === "green" ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  />
                </span>
                {status}
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.28em] text-amber-700/85 dark:text-amber-200/75">
                AI Systems · Full-Stack
              </span>
            </div>

            <h1 className="mt-5 sm:mt-6 font-[family-name:var(--font-display)] text-[2.75rem] xs:text-5xl leading-[0.92] tracking-tight text-zinc-950 sm:text-7xl lg:text-[5.5rem] dark:text-zinc-50">
              Shivam{" "}
              <span className="bg-gradient-to-r from-amber-700 via-amber-500 to-violet-600 bg-clip-text text-transparent dark:from-amber-200 dark:via-amber-50 dark:to-violet-300">
                Aggarwal
              </span>
            </h1>

            <p className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
              Architecting edge-AI vision pipelines, LLM co-pilots, and
              scalable full-stack products engineered for real-world impact.
            </p>

            <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
              {FOCUS_DOMAINS.map((domain) => (
                <span
                  key={domain}
                  className="rounded-md border border-zinc-300/70 bg-white/50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                >
                  {domain}
                </span>
              ))}
            </div>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                ref={ctaRef}
                href="#projects"
                onClick={(e) => scrollToSection(e, "projects")}
                onMouseMove={handleCtaMove}
                onMouseLeave={resetCta}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-amber-700/30 bg-zinc-950 px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-medium text-amber-50 transition-colors dark:border-amber-200/20 dark:bg-white/5 dark:text-zinc-100"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(120px circle at var(--mx, 50%) var(--my, 50%), rgba(255,196,92,0.35), transparent 60%)",
                  }}
                />
                <span className="relative">Explore Projects</span>
                <IconArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                <ShimmerBorder />
              </a>

              <a
                href="#experience"
                onClick={(e) => scrollToSection(e, "experience")}
                className="inline-flex items-center rounded-full border border-zinc-300/70 bg-white/50 px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-zinc-800 backdrop-blur-md transition-colors hover:border-amber-500/40 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-amber-300/30 dark:hover:text-white"
              >
                Experience
              </a>

              <div className="flex items-center sm:ml-1 sm:pl-3 sm:border-l sm:border-zinc-300/70 dark:sm:border-white/10">
                <ContactIcons
                  wiggleIcon={wiggleIcon}
                  handleIconClick={handleIconClick}
                />
              </div>
            </div>
          </div>

          <div
            className="relative flex w-full min-w-0 items-center justify-center lg:will-change-transform lg:[transform:translate3d(calc(var(--px,0)*14px),calc(var(--py,0)*10px),0)]"
          >
            <AgentTerminal />
          </div>
        </div>
      </TooltipProvider>
    </div>
  );
}

const getStatus = () => {
  const now = new Date();
  const localTime = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    hour12: false,
  }).format(now);

  const currentHour = parseInt(localTime, 10);

  if (currentHour >= 8 && currentHour < 22) {
    return { status: "Available", dotColor: "green" };
  }
  return { status: "Away", dotColor: "amber" };
};

const iconClass = (label: string, wiggleIcon: string | null) =>
  `h-5 w-5 text-zinc-500 dark:text-zinc-300 ${
    wiggleIcon === label.toLowerCase()
      ? "animate-wiggle scale-150 transition-transform duration-200"
      : ""
  } hover:scale-125 hover:text-amber-500 dark:hover:text-amber-200 transition-transform duration-300`;

function ContactIcons({
  wiggleIcon,
  handleIconClick,
}: {
  wiggleIcon: string | null;
  handleIconClick: (label: string) => void;
}) {
  return (
    <div className="flex flex-row items-center gap-4">
      {data.contact
        .filter((link) => link.label !== "Instagram")
        .map((link) => {
          const isExternal = link.href.startsWith("http");
          return (
            <Tooltip key={link.label}>
              <TooltipTrigger asChild>
                <a
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={link.aria}
                  onClick={() => handleIconClick(link.label.toLowerCase())}
                >
                  {React.cloneElement(link.icon, {
                    className: iconClass(link.label, wiggleIcon),
                  })}
                </a>
              </TooltipTrigger>
              <TooltipContent side="bottom">{link.label}</TooltipContent>
            </Tooltip>
          );
        })}
    </div>
  );
}
