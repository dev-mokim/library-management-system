"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/motion-primitives";
import { POPULAR_COUNTS, POPULAR_FALLBACK_COVERS } from "@/features/home/home-data";
import type { Book } from "@/types";

interface PopularBooksSectionProps {
  books: Book[];
}

export function PopularBooksSection({ books }: PopularBooksSectionProps) {
  return (
    <ScrollReveal className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
            <TrendingUp className="h-3.5 w-3.5" />
            Most requested
          </div>
          <h2 className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
            Popular on campus
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            The titles CST students keep coming back for.
          </p>
        </div>
        <Link
          href="/books"
          className="inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-semibold text-primary-text transition-colors hover:text-primary-hover"
        >
          See all books <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <StaggerContainer className="mt-7 grid grid-cols-1 gap-5 items-stretch sm:grid-cols-2 lg:grid-cols-4">
        {books.map((book, index) => (
          <StaggerItem
            key={book._id}
            delay={(index % 3) * 100}
            className="h-full"
          >
            <Link
              href={`/books/${book._id}`}
              className="group flex h-full cursor-pointer flex-col justify-between gap-4 rounded-2xl border border-base-border bg-base-surface p-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="flex min-w-0 flex-1 gap-4">
                <div className="relative h-36 w-24 shrink-0 overflow-hidden rounded-xl bg-base-muted sm:w-28">
                  <Image
                    src={book.coverUrl ?? POPULAR_FALLBACK_COVERS[index % 4]}
                    alt={`Cover of ${book.title}`}
                    fill
                    sizes="(max-width: 640px) 96px, 112px"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-ink">
                        {POPULAR_COUNTS[book._id] ?? 40 - index * 6} borrows
                      </span>
                      <span className="font-serif text-lg font-bold text-accent-hover">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-2 line-clamp-2 font-serif text-[1rem] font-bold leading-snug text-ink transition-colors group-hover:text-primary-text">
                      {book.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs text-ink-muted">
                      {book.author}
                    </p>
                  </div>

                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[11px] font-semibold text-primary-text">
                    Quick view <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </ScrollReveal>
  );
}
