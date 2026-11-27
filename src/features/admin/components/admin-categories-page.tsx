"use client";

import { BookStockTable } from "./book-stock-table";

export function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Category Management</h1>
        <p className="mt-1 text-sm text-ink-muted">Organize library books into academic subjects and archive unused categories.</p>
      </div>
      <BookStockTable />
    </div>
  );
}
