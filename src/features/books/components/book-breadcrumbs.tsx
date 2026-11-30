"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

interface BookBreadcrumbsProps {
  categoryName: string;
  title: string;
}

export function BookBreadcrumbs({ categoryName, title }: BookBreadcrumbsProps) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={0}
      className="flex flex-col gap-4 border-b border-base-border pb-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <nav aria-label="Breadcrumb" className="min-w-0">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <li>
            <Link
              href="/books"
              className="inline-flex cursor-pointer items-center rounded-md px-1 py-0.5 transition-colors hover:text-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Books
            </Link>
          </li>
          <li aria-hidden>
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li className="max-w-[9rem] truncate sm:max-w-xs">{categoryName}</li>
          <li aria-hidden>
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li className="max-w-[10rem] truncate font-medium text-ink sm:max-w-sm">
            {title}
          </li>
        </ol>
      </nav>

      <Link
        href="/books"
        className="inline-flex cursor-pointer items-center gap-2 self-start text-sm font-semibold text-primary-text transition-all duration-300 hover:-translate-x-0.5 hover:text-primary-hover active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Catalog
      </Link>
    </div>
  );
}
