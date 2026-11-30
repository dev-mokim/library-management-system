"use client";

import { BookOpen, BookmarkCheck, Clock3, Hash, Layers, MapPin } from "lucide-react";
import type { Book } from "@/types";

interface BookMetaGridProps {
  book: Book;
}

export function BookMetaGrid({ book }: BookMetaGridProps) {
  const metadata = [
    { label: "ISBN", value: book.isbn, icon: Hash },
    { label: "Shelf Location", value: book.shelfNumber, icon: MapPin },
    { label: "Publisher", value: book.publisher || "Academic Press", icon: Layers },
    {
      label: "Published Year",
      value: book.publishedYear ? String(book.publishedYear) : "N/A",
      icon: BookOpen,
    },
    { label: "Total Copies", value: `${book.totalCopies} copies`, icon: BookmarkCheck },
    { label: "Loan Period", value: "14 Days", icon: Clock3 },
  ];

  return (
    <dl
      data-aos="fade-up"
      data-aos-delay={200}
      className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3"
    >
      {metadata.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-base-border bg-base-surface p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
        >
          <div className="flex items-center gap-2">
            <item.icon className="h-4 w-4 shrink-0 text-primary-text" />
            <dt className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              {item.label}
            </dt>
          </div>
          <dd className="mt-2 break-words text-sm font-semibold text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
