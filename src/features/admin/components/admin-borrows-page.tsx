"use client";

import { PageHeader } from "@/components/shared/page-header";
import { BookStockTable } from "./book-stock-table";

export function AdminBorrowsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Master Borrowing Ledger"
        subtitle="Complete institutional record of all borrow requests, issues, and returns."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <BookStockTable />
      </div>
    </div>
  );
}
