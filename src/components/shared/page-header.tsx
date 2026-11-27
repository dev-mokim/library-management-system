import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  eyebrow?: string;
  action?: ReactNode;
  actions?: ReactNode;
  className?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  actionsClassName?: string;
}

export function PageHeader({
  title,
  subtitle,
  description,
  eyebrow,
  action,
  actions,
  className,
  eyebrowClassName,
  titleClassName,
  subtitleClassName,
  actionsClassName,
}: PageHeaderProps) {
  const subtitleText = subtitle ?? description;
  const actionContent = action ?? actions;

  return (
    <div className={className}>
      <div>
        {eyebrow ? (
          <p className={cn("text-xs font-semibold uppercase tracking-[0.18em] text-primary", eyebrowClassName)}>
            {eyebrow}
          </p>
        ) : null}
        <h1 className={cn("font-serif text-3xl font-bold text-ink", titleClassName)}>
          {title}
        </h1>
        {subtitleText ? (
          <p className={cn("mt-1 text-sm text-ink-muted", subtitleClassName)}>
            {subtitleText}
          </p>
        ) : null}
      </div>
      {actionContent ? (
        <div className={cn("flex flex-wrap items-center gap-3", actionsClassName)}>
          {actionContent}
        </div>
      ) : null}
    </div>
  );
}
