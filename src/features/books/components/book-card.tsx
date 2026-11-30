"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/utils";
import { Book } from "@/types";

interface BookCardProps {
  book: Book;
  index?: number;
}

const FALLBACK_TONES = [
  { cover: "bg-primary", title: "text-on-primary/95", meta: "text-on-primary/80" },
  { cover: "bg-banner", title: "text-banner-ink", meta: "text-accent" },
  { cover: "bg-accent", title: "text-on-accent", meta: "text-on-accent/80" },
  { cover: "bg-base-surface", title: "text-ink", meta: "text-primary-text" },
];

export function BookCard({ book, index = 0 }: BookCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [book.coverUrl]);

  const tone = FALLBACK_TONES[index % FALLBACK_TONES.length];
  const isAvailable = book.availableCopies > 0;
  const hasCover = Boolean(book.coverUrl) && !imageFailed;

  return (
    <Link
      href={`/books/${book._id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-base-border bg-base-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-[4/4.6] overflow-hidden bg-base-muted">
        {hasCover && book.coverUrl ? (
          <Image
            src={book.coverUrl}
            alt={`Cover of ${book.title}`}
            fill
            sizes="(max-width: 375px) 85vw, (max-width: 640px) 45vw, (max-width: 1024px) 30vw, 260px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            className={cn(
              "flex h-full w-full flex-col justify-between p-5",
              tone.cover
            )}
          >
            <span
              className={cn(
                "font-serif text-xl font-semibold leading-snug line-clamp-3",
                tone.title
              )}
            >
              {book.title}
            </span>
            <span
              className={cn(
                "text-[10px] font-semibold uppercase tracking-[0.18em]",
                tone.meta
              )}
            >
              {book.author}
            </span>
          </div>
        )}

        <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-2 p-3">
          <span className="max-w-[65%] truncate rounded-full bg-banner/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-banner-ink backdrop-blur-sm">
            {book.category.name}
          </span>
          <span className="shrink-0 rounded-md border border-banner-ink/20 bg-banner/60 px-2 py-1 font-mono text-[10px] text-banner-ink backdrop-blur-sm">
            {book.shelfNumber}
          </span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-banner/60 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-serif text-lg font-bold leading-snug text-ink transition-colors group-hover:text-primary-text line-clamp-2">
          {book.title}
        </h3>
        <p className="mt-1.5 text-xs text-ink-muted line-clamp-1">
          by {book.author}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 border-t border-base-border pt-3">
            <StatusBadge
              status={isAvailable ? `${book.availableCopies} available` : "On loan"}
              variant={isAvailable ? "available" : "outline"}
              className="px-2.5 py-1 text-[10px]"
            />
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary-text opacity-100 transition-all duration-300 group-hover:translate-x-0.5 sm:opacity-0 sm:group-hover:opacity-100">
              View Details <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
