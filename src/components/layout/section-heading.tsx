import React from "react";

interface SectionHeadingProps {
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const headingIconClass = "h-5 w-5 sm:h-6 sm:w-6 text-secondary-foreground";

export function SectionHeading({ icon, children, className = "" }: SectionHeadingProps) {
  return (
    <div className={`flex items-center gap-2.5 mb-8 ${className}`}>
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.45)] dark:bg-amber-400 dark:shadow-[0_0_12px_rgba(251,191,36,0.85)]" />
      <span className="text-secondary-foreground">{icon}</span>
      <span className="text-xl sm:text-2xl font-bold text-secondary-foreground">{children}</span>
      <span aria-hidden className="ml-2 h-px flex-1 bg-gradient-to-r from-border/80 to-transparent" />
    </div>
  );
}