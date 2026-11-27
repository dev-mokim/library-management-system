"use client";

import { BookStockTable } from "./book-stock-table";

export function AdminBooksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Manage Library Books</h1>
        <p className="mt-1 text-sm text-ink-muted">Add, edit, or archive books and manage shelf copy counts.</p>
      </div>
      <BookStockTable />
    </div>
  );
}
