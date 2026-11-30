"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/motion-primitives";
import { Button } from "@/components/ui/button";

export function BorrowingCtaSection() {
  return (
    <ScrollReveal className="relative mt-10 overflow-hidden rounded-3xl bg-banner px-6 py-10 sm:px-10 sm:py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
            Ready when you are
          </p>
          <h2 className="mt-3 font-serif text-2xl font-bold leading-tight text-banner-ink sm:text-3xl">
            Your next great read is one click away.
          </h2>
          <p className="mt-2 max-w-xl text-sm text-banner-muted">
            Create your library account or browse the full catalog to
            request your next edition today.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
          <Button
            asChild
            variant="accent"
            size="lg"
            className="w-full gap-2 focus-visible:ring-accent sm:w-auto"
          >
            <Link href="/register" className="cursor-pointer">
              Create library account <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outlineLight"
            size="lg"
            className="w-full gap-2 transition-all duration-300 hover:-translate-y-0.5 focus-visible:ring-accent active:scale-[0.99] sm:w-auto"
          >
            <Link href="/books" className="cursor-pointer">
              Explore full catalog
            </Link>
          </Button>
        </div>
      </div>
    </ScrollReveal>
  );
}
