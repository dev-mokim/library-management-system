"use client";

import { PageHeader } from "@/components/shared/page-header";
import { BookStockTable } from "./book-stock-table";

export function AdminBorrowingReportPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Borrowing Analytics Report"
        subtitle="Most borrowed titles and department-wise circulation breakdown."
      />
      <BookStockTable />
    </div>
  );
}
