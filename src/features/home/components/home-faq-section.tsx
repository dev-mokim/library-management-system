"use client";

import { BookOpen, Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils";
import { FAQS, GUIDELINES } from "@/features/home/home-data";

export function HomeFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <ScrollReveal className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-3xl border border-base-border bg-base-surface p-7 sm:p-9">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary-text">
          <BookOpen className="h-5 w-5" />
        </div>
        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary-text">
          Borrowing 101
        </p>
        <h2 className="mt-2 font-serif text-2xl font-bold leading-tight text-ink sm:text-3xl">
          Know the rules before you borrow.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          A few simple habits keep every copy moving and every student
          covered.
        </p>

        <ul className="mt-6 space-y-3">
          {GUIDELINES.map((rule) => (
            <li key={rule} className="flex gap-3 text-sm text-ink-muted">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-ink">
                <Check className="h-3 w-3" />
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-base-border bg-base-surface p-4 sm:p-6">
        <h3 className="sr-only">Frequently asked questions</h3>
        <div className="divide-y divide-base-border">
          {FAQS.map((faq, index) => {
            const panelId = `faq-panel-${index}`;
            const isOpen = openFaq === index;

            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-2 py-4 text-left transition-colors hover:text-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="font-serif text-[1rem] font-semibold leading-snug text-ink">
                    {faq.question}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-text">
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                    />
                  </span>
                </button>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="px-2 pb-4 pr-10 text-sm leading-relaxed text-ink-muted"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ScrollReveal>
  );
}
