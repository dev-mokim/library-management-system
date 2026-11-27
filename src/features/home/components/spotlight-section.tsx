"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FadeInSection } from "@/components/shared/motion-primitives";
import { Button } from "@/components/ui/button";
import { COVERS } from "@/features/home/home-data";
import type { Book } from "@/types";

interface SpotlightSectionProps {
  featuredBook: Book;
}

export function SpotlightSection({ featuredBook }: SpotlightSectionProps) {
  return (
    <FadeInSection className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-base-border bg-base-surface lg:grid-cols-2">
        <div className="relative min-h-[360px] overflow-hidden bg-ink p-7 sm:min-h-[460px] sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 top-10 h-64 w-64 rounded-full bg-primary/25 blur-3xl"
          />
          <div className="relative mx-auto aspect-[3/4] h-full max-h-[360px] w-full max-w-[290px] overflow-hidden rounded-2xl border border-base/15 shadow-2xl sm:max-h-[400px] sm:max-w-[320px]">
            <Image
              src={featuredBook.coverUrl ?? COVERS.cleanCode}
              alt={`Cover of ${featuredBook.title}`}
              fill
              sizes="(max-width: 1024px) 80vw, 320px"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-ink-light/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            Editor&apos;s pick
          </div>
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
            Featured edition
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {featuredBook.title}
          </h2>
          <p className="mt-2 text-sm font-medium text-accent-hover">
            by {featuredBook.author}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-[1rem]">
            {featuredBook.description ??
              "A carefully selected edition from the CST collection, ready for your next study session."}
          </p>

          <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-base-border py-5 sm:grid-cols-3">
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                ISBN
              </dt>
              <dd className="mt-1 text-xs font-medium text-ink">
                {featuredBook.isbn}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Shelf location
              </dt>
              <dd className="mt-1 font-mono text-xs font-medium text-ink">
                {featuredBook.shelfNumber}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Available copies
              </dt>
              <dd className="mt-1 text-xs font-medium text-ink">
                {featuredBook.availableCopies} of {featuredBook.totalCopies}
              </dd>
            </div>
          </dl>

          <Button asChild variant="primary" size="lg" className="mt-7 w-fit gap-2">
            <Link href={`/books/${featuredBook._id}`}>
              Borrow This Edition <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </FadeInSection>
  );
}
