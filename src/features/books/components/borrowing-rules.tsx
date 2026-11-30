"use client";

import { BookOpen, Clock3, Info, ShieldCheck } from "lucide-react";

export function BorrowingRules() {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={200}
      className="mt-6 rounded-2xl border border-base-border bg-accent-soft/60 p-5"
    >
      <div className="flex items-center gap-2">
        <Info className="h-4 w-4 text-ink" />
        <h2 className="font-serif text-lg font-bold text-ink">Library Borrowing Rules</h2>
      </div>
      <ul className="mt-4 grid grid-cols-1 gap-4 text-xs leading-relaxed text-ink-muted sm:grid-cols-3">
        <li className="flex gap-2.5">
          <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-primary-text" />
          <span>Standard loan period is 14 days from the issue date.</span>
        </li>
        <li className="flex gap-2.5">
          <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary-text" />
          <span>Late returns are charged at BDT 10/day per book.</span>
        </li>
        <li className="flex gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-text" />
          <span>Collect your copy at the desk with student ID verification.</span>
        </li>
      </ul>
    </div>
  );
}
