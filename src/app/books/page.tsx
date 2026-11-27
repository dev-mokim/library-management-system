"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { libraryService } from "@/services/library.service";
import { BookCard } from "@/features/books/components/book-card";
import { Input } from "@/components/ui/input";

export default function BooksCatalogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [availableOnly, setAvailableOnly] = useState(false);

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: () => libraryService.getCategories(),
  });

  const { data: books = [], isLoading } = useQuery({
    queryKey: ["books", search, category, availableOnly],
    queryFn: () => libraryService.getBooks({ search, category, availableOnly }),
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-base-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Central Archive
        </p>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-ink">
          Library Book Catalog
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Search by title, author, or ISBN and check real-time shelf availability.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by title, author, or ISBN..."
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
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
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="h-4 w-4 accent-primary"
            />
            Available copies only
          </label>
        </div>
      </div>

      {isLoading ? (
        <p className="mt-10 text-sm text-ink-muted">Loading catalog...</p>
      ) : books.length === 0 ? (
        <div className="mt-12 rounded-xl border border-base-border bg-base-surface p-10 text-center">
          <p className="font-serif text-xl font-semibold text-ink">
            No matching books found
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Try clearing your search term or selecting another category.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {books.map((book, idx) => (
            <BookCard key={book._id} book={book} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
