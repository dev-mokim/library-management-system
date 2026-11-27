"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { libraryService } from "@/services/library.service";
import { Badge } from "@/components/ui/badge";

export default function CategoriesPage() {
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => libraryService.getCategories(),
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        Classification
      </p>
      <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-ink">
        Browse by Academic Category
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-ink-muted">
        Explore curated subjects arranged by department and shelf section.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <Link
            key={cat._id}
            href={`/books?category=${cat.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-base-border bg-base-surface p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <Badge variant="available">{cat.bookCount} Books</Badge>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-primary" />
              </div>
              <h2 className="mt-4 font-serif text-xl font-bold text-ink group-hover:text-primary">
                {cat.name}
              </h2>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                {cat.description}
              </p>
            </div>
            <span className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary">
              Explore shelf &rarr;
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
