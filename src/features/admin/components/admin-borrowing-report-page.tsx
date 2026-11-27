"use client";

import { BookStockTable } from "./book-stock-table";

export function AdminBorrowingReportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Borrowing Analytics Report</h1>
        <p className="mt-1 text-sm text-ink-muted">Most borrowed titles and department-wise circulation breakdown.</p>
      </div>
      <BookStockTable />
    </div>
  );
}
