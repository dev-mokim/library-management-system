"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { useCategories } from "@/hooks/use-books";

export function CategoriesPage() {
  const { data: categories = [] } = useCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Classification"
        title="Browse by Academic Category"
        description="Explore curated subjects arranged by department and shelf section."
        titleClassName="mt-1 sm:text-4xl"
        subtitleClassName="mt-2 max-w-2xl"
      />

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat, index) => (
          <div
            key={cat._id}
            data-aos="fade-up"
            data-aos-delay={(index % 3) * 100}
            className="h-full"
          >
            <Link
              href={`/books?category=${cat.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-base-border bg-base-surface p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <StatusBadge status={`${cat.bookCount} Books`} variant="available" />
                  <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-primary-text" />
                </div>
                <h2 className="mt-4 font-serif text-xl font-bold text-ink group-hover:text-primary-text">
                  {cat.name}
                </h2>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {cat.description}
                </p>
              </div>
              <span className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary-text">
                Explore shelf &rarr;
              </span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
