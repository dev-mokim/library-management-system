"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/motion-primitives";
import { BookCard } from "@/features/books/components/book-card";
import type { Book } from "@/types";

interface NewArrivalsSectionProps {
  books: Book[];
  isLoading: boolean;
}

export function NewArrivalsSection({ books, isLoading }: NewArrivalsSectionProps) {
  return (
    <ScrollReveal className="mt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-hover">
            Fresh on the shelves
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
            New arrivals
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Recently catalogued editions ready for student borrowing.
          </p>
        </div>
        <Link
          href="/books"
          className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary-text transition-colors hover:text-primary-hover"
        >
          View full catalog <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {isLoading ? (
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              data-aos="fade-up"
              data-aos-delay={(n % 3) * 100}
              className="h-[380px] animate-pulse rounded-2xl border border-base-border bg-base-muted"
            />
          ))}
        </div>
      ) : books.length > 0 ? (
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {books.slice(0, 8).map((book, idx) => (
            <div
              key={book._id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 100}
              className="h-full"
            >
              <BookCard book={book} index={idx} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-7 rounded-2xl border border-base-border bg-base-surface p-8 text-center text-sm text-ink-muted">
          No books found in this category yet.
        </div>
      )}
    </ScrollReveal>
  );
}
