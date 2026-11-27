"use client";

import { BookStockTable } from "./book-stock-table";

export function AdminOverduePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">System Overdue Monitor</h1>
        <p className="mt-1 text-sm text-ink-muted">Track all overdue copies across departments.</p>
      </div>
      <BookStockTable />
    </div>
  );
}
