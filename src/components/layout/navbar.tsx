"use client";
import React, { JSX, useState, useEffect } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";
import { cn } from "@/lib/utils";
import { ModeToggle } from "../theme-toggle";
import { useTheme } from "next-themes";
import { AnimatedLogo } from "../ui/logo-animation";
import { useTransitionRouter } from "next-view-transitions";
import { CommandPaletteButton } from "../command-palette/command-palette-button";
import { IconBrandGithub, IconStar } from "@tabler/icons-react";
import { useGitHubStars } from "@/hooks/useGitHubStars";
import { safeExternalUrl } from "@/lib/safe-url";
import { GITHUB_REPO_URL } from "@/lib/site";

export const Navbar = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: JSX.Element;
  }[];
  className?: string;
}) => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { data: starsData } = useGitHubStars();
  const repoUrl = safeExternalUrl(starsData?.url, ["github.com"], GITHUB_REPO_URL);
  const stars = starsData?.stars ?? 0;
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const router = useTransitionRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useMotionValueEvent(scrollY, "change", (current) => {
    if (typeof current === "number") {
      setScrolled(current > 12);
    }
  });

  const handleNavClick = (link: string) => {
    if (link.startsWith("/")) {
      router.push(link);
      return;
    }
    if (window.location.pathname !== "/") {
      router.push(`/#${link}`);
      return;
    }
    const section = document.getElementById(link);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLogoClick = () => {
    router.push("/");
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-[5000] w-full border-b transition-colors duration-200 backdrop-blur-xl",
        scrolled
          ? "border-zinc-200/90 bg-[#F8F7F4]/88 shadow-[0_6px_24px_-8px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-zinc-950/75 dark:shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          : "border-zinc-200/50 bg-[#F8F7F4]/65 dark:border-white/5 dark:bg-zinc-950/40",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-10 sm:py-3.5 lg:px-12">
        <div className="flex items-center shrink-0">
          {mounted && (
            <AnimatedLogo
              theme={resolvedTheme === "dark" ? "dark" : "light"}
              className="w-6 h-6 sm:w-7 sm:h-7"
              onClick={handleLogoClick}
            />
          )}
        </div>

        <nav className="flex items-center gap-2 xs:gap-3 sm:gap-6 ml-auto">
          {navItems.map((navItem, idx) => (
            <button
              type="button"
              key={`link=${idx}`}
              aria-label={navItem.name}
              onClick={() => handleNavClick(navItem.link)}
              className="relative font-semibold text-slate-700 dark:text-muted-foreground items-center flex space-x-1 hover:text-black dark:hover:text-white transition-colors duration-200 p-1 sm:p-0"
            >
              <span className="block sm:hidden">{navItem.icon}</span>
              <span className="hidden sm:block text-sm">{navItem.name}</span>
            </button>
          ))}
          <span
            aria-hidden
            className="h-5 w-px self-center bg-zinc-300/60 dark:bg-zinc-700/60"
          />
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Star this site on GitHub (${stars} stars)`}
            className="group inline-flex items-center gap-1 sm:gap-1.5 rounded-md border border-border/60 bg-background/40 hover:bg-background/70 hover:border-border px-1.5 sm:px-2 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <IconBrandGithub className="h-3.5 w-3.5" />
            <span className="flex items-center gap-0.5 tabular-nums">
              <IconStar className="h-3 w-3 transition-colors group-hover:text-amber-400 group-hover:animate-spin-grow" />
              {stars}
            </span>
          </a>
          <CommandPaletteButton />
          <ModeToggle />
        </nav>
      </div>
    </header>
  );
};
