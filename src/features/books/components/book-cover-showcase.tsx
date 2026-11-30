"use client";

import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Book } from "@/types";

interface BookCoverShowcaseProps {
  book: Book;
  isAvailable: boolean;
  imageFailed: boolean;
  onImageError: () => void;
}

export function BookCoverShowcase({
  book,
  isAvailable,
  imageFailed,
  onImageError,
}: BookCoverShowcaseProps) {
  const hasCover = Boolean(book.coverUrl) && !imageFailed;

  return (
    <div data-aos="fade-up" data-aos-delay={100} className="min-w-0 lg:col-span-5">
      <div className="lg:sticky lg:top-24">
        <div className="group relative rounded-2xl border border-base-border bg-base-surface p-3 shadow-lg sm:p-4">
          <div
            aria-hidden
            className="absolute -left-3 top-8 hidden h-20 w-10 rounded-l-xl border border-r-0 border-base-border bg-accent-soft sm:block"
          />
          <div
            aria-hidden
            className="absolute -right-3 bottom-10 hidden h-24 w-10 rounded-r-xl border border-l-0 border-base-border bg-primary-soft sm:block"
          />

          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-base-muted">
            {hasCover && book.coverUrl ? (
              <img
                src={book.coverUrl}
                alt={`Cover of ${book.title}`}
                onError={onImageError}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-primary p-7 text-on-primary/95">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-on-primary/80">
                    {book.category.name}
                  </p>
                  <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-on-primary sm:text-4xl">
                    {book.title}
                  </h2>
                </div>
                <div className="border-t border-on-primary/20 pt-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-on-primary/70">
                    Author
                  </p>
                  <p className="mt-1 font-serif text-xl text-on-primary/80">{book.author}</p>
                </div>
              </div>
            )}

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-base/15"
            />
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-banner-ink/20 bg-banner/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-banner-ink shadow-lg backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {book.shelfNumber}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-base-border bg-base-surface px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              {isAvailable && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              )}
              <span
                className={cn(
                  "relative inline-flex h-2.5 w-2.5 rounded-full",
                  isAvailable ? "bg-primary" : "bg-ink-muted"
                )}
              />
            </span>
            <span className="truncate text-xs font-medium text-ink-muted">
              Shelf availability
            </span>
          </div>
          <p className="shrink-0 text-xs font-semibold text-ink">
            {book.availableCopies} of {book.totalCopies} copies
          </p>
        </div>
      </div>
    </div>
  );
}
