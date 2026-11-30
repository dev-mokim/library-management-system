"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const baseClasses =
    "inline-flex shrink-0 cursor-pointer items-center border border-base-border bg-base-surface text-ink transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft hover:text-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
  const shapeClasses = showLabel
    ? "w-full justify-start gap-3 rounded-xl px-4 py-2.5 text-sm font-medium"
    : "h-10 w-10 justify-center rounded-lg";

  if (!mounted) {
    return (
      <button
        type="button"
        disabled
        aria-label="Toggle theme"
        aria-pressed={false}
        className={cn(baseClasses, shapeClasses, "cursor-default opacity-70", className)}
      >
        <span className="h-[18px] w-[18px]" aria-hidden="true" />
        {showLabel && <span>Toggle theme</span>}
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";
  const targetTheme = isDark ? "light" : "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={() => setTheme(targetTheme)}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={cn(baseClasses, shapeClasses, className)}
    >
      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      {showLabel && <span>{isDark ? "Light mode" : "Dark mode"}</span>}
    </button>
  );
}
