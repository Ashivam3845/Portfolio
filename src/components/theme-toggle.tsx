"use client";

import { IconMoonStars, IconSun } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";

    const spinIcon = () => {
      setIsToggling(true);
      setTimeout(() => setIsToggling(false), 500);
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => unknown) => { finished: Promise<void> };
    };

    if (typeof doc.startViewTransition !== "function") {
      setTheme(next);
      spinIcon();
      return;
    }

    const transition = doc.startViewTransition(() => setTheme(next));
    transition.finished.then(spinIcon).catch(() => spinIcon());
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={
        !mounted
          ? "Toggle theme"
          : resolvedTheme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
      }
      className="relative flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 transition-colors hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-zinc-300 dark:hover:text-zinc-50"
    >
      <IconSun
        aria-hidden="true"
        className={`h-5 w-5 dark:hidden transition-transform duration-500 ${
          isToggling ? "animate-spin-grow" : ""
        }`}
      />
      <IconMoonStars
        aria-hidden="true"
        className={`hidden h-5 w-5 dark:block transition-transform duration-500 ${
          isToggling ? "animate-spin-grow" : ""
        }`}
      />
    </button>
  );
}
