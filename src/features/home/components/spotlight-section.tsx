"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/shared/motion-primitives";
import { Button } from "@/components/ui/button";
import { COVERS } from "@/features/home/home-data";
import type { Book } from "@/types";

interface SpotlightSectionProps {
  featuredBook: Book;
}

export function SpotlightSection({ featuredBook }: SpotlightSectionProps) {
  return (
    <ScrollReveal className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-base-border bg-base-surface lg:grid-cols-12">
        <div className="group relative min-h-[320px] overflow-hidden bg-banner sm:min-h-[380px] lg:col-span-5 lg:min-h-full">
          <Image
            src={featuredBook.coverUrl ?? COVERS.cleanCode}
            alt={`Cover of ${featuredBook.title}`}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-banner/80 via-banner/20 to-transparent"
          />
          <div className="absolute bottom-5 left-5 z-10 flex flex-col items-start gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-banner/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Editor&apos;s pick
            </span>
            <span className="rounded-full border border-banner-ink/20 bg-banner/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-banner-ink backdrop-blur-sm">
              Shelf {featuredBook.shelfNumber} · {featuredBook.category.name}
            </span>
          </div>
        </div>

        <div className="flex min-h-[320px] flex-col justify-between p-7 sm:min-h-[380px] sm:p-10 lg:col-span-7 lg:p-12">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary-text">
              Featured edition <span className="mx-1 text-ink-muted">•</span>{" "}
              {featuredBook.category.name}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {featuredBook.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-accent-hover">
              by {featuredBook.author}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-[1rem]">
              {featuredBook.description ??
                "A carefully selected edition from the CST collection, chosen for focused study, practical reference, and a smoother borrowing experience for every reader."}
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-4 rounded-xl border border-base-border bg-base/60 p-4 sm:grid-cols-3">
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
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              asChild
              variant="primary"
              size="lg"
              className="w-fit cursor-pointer gap-2"
            >
              <Link href={`/books/${featuredBook._id}`}>
                Borrow This Edition <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-fit cursor-pointer gap-2"
            >
              <Link href={`/books/${featuredBook._id}`}>
                View Full Details <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
