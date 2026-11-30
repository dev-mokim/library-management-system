import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: ReactNode;
  icon?: LucideIcon;
  hint?: string;
  tone?: "primary" | "accent" | "ink";
  accent?: boolean;
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
  iconClassName?: string;
  delay?: number;
}

const TONE_CLASSES: Record<NonNullable<StatCardProps["tone"]>, string> = {
  primary: "bg-primary/10 text-primary-text",
  accent: "bg-accent/15 text-ink",
  ink: "bg-ink/10 text-ink",
};

export function StatCard({
  label,
  value,
  icon: Icon,
  hint,
  tone = "primary",
  accent = false,
  className,
  labelClassName,
  valueClassName,
  iconClassName,
  delay = 0,
}: StatCardProps) {
  const content = (
    <>
      <p className={cn("text-xs font-semibold uppercase tracking-wider text-ink-muted", labelClassName)}>
        {label}
      </p>
      <p
        className={cn(
          "mt-2 font-serif text-3xl font-bold text-ink",
          accent && "text-primary-text",
          valueClassName
        )}
      >
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-ink/60">{hint}</p> : null}
    </>
  );

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className={cn("rounded-xl border border-base-border bg-base-surface p-5", className)}
    >
      {Icon ? (
        <div className="flex items-start justify-between gap-4">
          {content}
          <div className={cn("rounded-lg p-3", TONE_CLASSES[tone], iconClassName)}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
      ) : (
        content
      )}
    </div>
  );
}
