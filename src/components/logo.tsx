import React from "react";

interface LogoProps {
  tone?: "light" | "dark";
}

export function Logo({ tone = "light" }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <path
          d="M3 27V5h6l14 22h6V5h-6"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="3.5"
        />
        <path d="M9 5l14 22" stroke="var(--color-navy-foreground)" strokeWidth="3.5" fill="none" />
      </svg>
      <span className={tone === "light" ? "text-navy-foreground" : "text-navy"}>
        <span className="block font-display text-lg font-semibold leading-none tracking-tight">
          Nirach
        </span>
        <span className="block text-[0.6rem] font-medium tracking-[0.32em] opacity-70">
          ENGINEERING
        </span>
      </span>
    </div>
  );
}
