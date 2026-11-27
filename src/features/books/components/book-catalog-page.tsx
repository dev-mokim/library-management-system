"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { BookCard } from "@/features/books/components/book-card";
import { BookFilters } from "@/features/books/components/book-filters";
import { useBooks, useCategories } from "@/hooks/use-books";

export function BookCatalogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [availableOnly, setAvailableOnly] = useState(false);

  const { data: categories = [] } = useCategories();
  const { data: books = [], isLoading } = useBooks({ search, category, availableOnly });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        className="border-b border-base-border pb-6"
        eyebrow="Central Archive"
        title="Library Book Catalog"
        description="Search by title, author, or ISBN and check real-time shelf availability."
        titleClassName="mt-1 sm:text-4xl"
        subtitleClassName="mt-2"
      />

      <BookFilters
        categories={categories}
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        availableOnly={availableOnly}
        onAvailableOnlyChange={setAvailableOnly}
      />

      {isLoading ? (
        <p className="mt-10 text-sm text-ink-muted">Loading catalog...</p>
      ) : books.length === 0 ? (
        <div
          data-aos="fade-up"
          data-aos-delay={100}
          className="mt-12 rounded-xl border border-base-border bg-base-surface p-10 text-center"
        >
          <p className="font-serif text-xl font-semibold text-ink">
            No matching books found
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Try clearing your search term or selecting another category.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {books.map((book, index) => (
            <div
              key={book._id}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
              className="h-full"
            >
              <BookCard book={book} index={index} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
