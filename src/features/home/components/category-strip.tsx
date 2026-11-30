"use client";

import { ScrollReveal } from "@/components/shared/motion-primitives";
import type { Category } from "@/types";
import { categoryButtonClass } from "@/features/home/home-data";

interface CategoryStripProps {
  categories: Category[];
  bookCount: number;
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
}

export function CategoryStrip({
  categories,
  bookCount,
  selectedCategory,
  onSelectCategory,
}: CategoryStripProps) {
  return (
    <ScrollReveal className="rounded-3xl border border-base-border bg-base-surface p-5 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-text">
            Explore the shelves
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
            Browse by category
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Find the right section before you reach the stack.
          </p>
        </div>
        <span className="self-start rounded-full bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary-text">
          {bookCount} titles
        </span>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => onSelectCategory("all")}
          className={categoryButtonClass(selectedCategory === "all")}
        >
          All books
        </button>
        {categories.map((cat) => (
          <button
            key={cat._id}
            type="button"
            onClick={() => onSelectCategory(cat.slug)}
            className={categoryButtonClass(selectedCategory === cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </ScrollReveal>
  );
}
