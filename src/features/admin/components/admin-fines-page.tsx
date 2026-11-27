"use client";

import { BookStockTable } from "./book-stock-table";

export function AdminFinesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Institutional Fine Ledger</h1>
        <p className="mt-1 text-sm text-ink-muted">Audit paid and unpaid late-return fines.</p>
      </div>
      <BookStockTable />
    </div>
  );
}
