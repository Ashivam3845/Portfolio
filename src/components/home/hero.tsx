"use client";

import Image from "next/image";
import profilePic from "@/images/profile-bw.jpg";
import profilePicHover from "@/images/profile-color.jpg";
import { LivingSculpture } from "@/components/ui/living-sculpture";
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

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("projects");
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
    <div className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl items-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
      <TooltipProvider>
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          <div
            className="relative z-10 will-change-transform"
            style={{
              transform:
                "translate3d(calc(var(--px, 0) * -14px), calc(var(--py, 0) * -10px), 0)",
            }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.42em] text-amber-700/80 dark:text-amber-200/70">
              AI engineer · systems · motion
            </p>
            <h1 className="mt-5 font-[family-name:var(--font-display)] text-[4.2rem] leading-[0.86] tracking-tight text-zinc-950 sm:text-8xl dark:text-zinc-50">
              <span className="block">Shivam</span>
              <span className="block bg-gradient-to-r from-amber-700 via-amber-500 to-violet-600 bg-clip-text text-transparent dark:from-amber-200 dark:via-amber-50 dark:to-violet-300">
                Aggarwal
              </span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              I build intelligent, scalable full-stack systems — and the
              interfaces that make them feel alive.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-300/70 bg-white/50 px-3 py-1.5 text-xs font-medium text-zinc-700 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-zinc-200">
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
              <ContactIcons wiggleIcon={wiggleIcon} handleIconClick={handleIconClick} />
            </div>

            <a
              ref={ctaRef}
              href="#projects"
              onClick={handleCtaClick}
              onMouseMove={handleCtaMove}
              onMouseLeave={resetCta}
              className="group relative mt-8 inline-flex items-center gap-2 overflow-hidden rounded-full border border-amber-700/30 bg-zinc-950 px-5 py-2.5 text-sm font-medium text-amber-50 transition-colors dark:border-amber-200/20 dark:bg-white/5 dark:text-zinc-100"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(120px circle at var(--mx, 50%) var(--my, 50%), rgba(255,196,92,0.35), transparent 60%)",
                }}
              />
              <span className="relative">View the work</span>
              <IconArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              <ShimmerBorder />
            </a>
          </div>

          <div
            className="relative will-change-transform"
            style={{
              transform:
                "translate3d(calc(var(--px, 0) * 18px), calc(var(--py, 0) * 12px), 0)",
            }}
          >
            <LivingSculpture />
            <div className="absolute bottom-4 left-2 z-10 flex items-center gap-3 rounded-2xl border border-zinc-300/70 bg-white/80 px-3 py-2 shadow-[0_20px_50px_rgba(0,0,0,0.14)] backdrop-blur-xl sm:bottom-8 sm:left-0 dark:border-white/10 dark:bg-black/45 dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              <div className="group relative h-11 w-11 overflow-hidden rounded-full">
                <Image
                  src={profilePic}
                  alt="Shivam Aggarwal"
                  className="absolute inset-0 h-full w-full object-cover opacity-100 transition-opacity duration-300 group-hover:opacity-0"
                />
                <Image
                  src={profilePicHover}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
              <div className="pr-2">
                <p className="text-[10px] uppercase tracking-[0.22em] text-amber-700/80 dark:text-amber-200/70">
                  Now
                </p>
                <p className="text-sm text-zinc-900 dark:text-zinc-100">Designing with motion</p>
              </div>
            </div>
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
        .map((link) => (
          <Tooltip key={link.label}>
            <TooltipTrigger asChild>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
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
        ))}
    </div>
  );
}
