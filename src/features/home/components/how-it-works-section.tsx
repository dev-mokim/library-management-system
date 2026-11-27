"use client";

import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils";
import { HOW_IT_WORKS } from "@/features/home/home-data";

export function HowItWorksSection() {
  return (
    <ScrollReveal className="mt-16">
      <StaggerContainer className="grid grid-cols-1 gap-6 rounded-3xl border border-base-border bg-base-surface p-6 sm:p-10 md:grid-cols-3">
        {HOW_IT_WORKS.map((item, index) => (
          <StaggerItem
            key={item.step}
            delay={(index % 3) * 100}
          >
            <div className="space-y-3">
              <div
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-xl",
                  item.tone
                )}
              >
                <item.icon className="h-5 w-5" />
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Step {item.step}
              </p>
              <h3 className="font-serif text-lg font-bold text-ink">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </ScrollReveal>
  );
}
