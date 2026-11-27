import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: ReactNode;
  icon: LucideIcon;
  hint?: string;
  tone?: "primary" | "accent" | "ink";
  className?: string;
  iconClassName?: string;
}

const TONE_CLASSES: Record<NonNullable<StatCardProps["tone"]>, string> = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/15 text-accent",
  ink: "bg-ink/10 text-ink",
};

export function StatCard({
  label,
  value,
  icon: Icon,
  hint,
  tone = "primary",
  className,
  iconClassName,
}: StatCardProps) {
  return (
    <div className={cn("rounded-xl border border-base-border bg-base-surface p-5", className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-ink/60">{label}</p>
          <p className="mt-2 font-serif text-3xl text-ink">{value}</p>
          {hint ? <p className="mt-1 text-xs text-ink/50">{hint}</p> : null}
        </div>
        <div className={cn("rounded-lg p-3", TONE_CLASSES[tone], iconClassName)}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
