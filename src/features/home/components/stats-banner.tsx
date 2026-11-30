"use client";

import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { IMPACT_STATS } from "@/features/home/home-data";

export function StatsBanner() {
  return (
    <ScrollReveal className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl bg-banner shadow-xl shadow-banner/10">
        <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr]">
          <div className="border-b border-banner-ink/10 p-7 sm:p-10 md:border-b-0 md:border-r">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
              Library impact
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-banner-ink sm:text-4xl">
              A quiet space for ambitious minds.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-banner-muted">
              Every borrow, return, and reservation keeps our CST learning
              community moving forward.
            </p>
          </div>
          <StaggerContainer className="grid grid-cols-2">
            {IMPACT_STATS.map((stat, index) => (
              <StaggerItem key={stat.label} delay={(index % 3) * 100}>
                <div className="border-b border-r border-banner-ink/10 p-5 sm:p-7">
                  <stat.icon className="h-5 w-5 text-accent" />
                  <p className="mt-4 font-serif text-2xl font-bold text-banner-ink sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-banner-ink">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-banner-muted">
                    {stat.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </ScrollReveal>
  );
}
