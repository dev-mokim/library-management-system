"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { Category } from "@/types";

interface BookFiltersProps {
  categories: Category[];
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  availableOnly: boolean;
  onAvailableOnlyChange: (value: boolean) => void;
}

export function BookFilters({
  categories,
  search,
  onSearchChange,
  category,
  onCategoryChange,
  availableOnly,
  onAvailableOnlyChange,
}: BookFiltersProps) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={100}
      className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
    >
      <div className="relative flex-1 max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Filter by title, author, or ISBN..."
          className="pl-10"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="h-11 rounded-lg border border-base-border bg-base-surface px-3.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-base-border bg-base-surface px-4 py-2.5 text-sm text-ink">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => onAvailableOnlyChange(e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
          Available copies only
        </label>
      </div>
    </div>
  );
}
