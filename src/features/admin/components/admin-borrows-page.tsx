"use client";

import { BookStockTable } from "./book-stock-table";

export function AdminBorrowsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Master Borrowing Ledger</h1>
        <p className="mt-1 text-sm text-ink-muted">Complete institutional record of all borrow requests, issues, and returns.</p>
      </div>
      <BookStockTable />
    </div>
  );
}
