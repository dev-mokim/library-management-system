"use client";

import { BookStockTable } from "./book-stock-table";

export function AdminNewBookPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Catalog New Book</h1>
        <p className="mt-1 text-sm text-ink-muted">Register a new book with ISBN, shelf number, category, and total copies.</p>
      </div>
      <BookStockTable />
    </div>
  );
}
