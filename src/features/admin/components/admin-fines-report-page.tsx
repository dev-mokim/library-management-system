"use client";

import { BookStockTable } from "./book-stock-table";

export function AdminFinesReportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Fine Collection Report</h1>
        <p className="mt-1 text-sm text-ink-muted">Summary of collected and pending late return fines.</p>
      </div>
      <BookStockTable />
    </div>
  );
}
