"use client";

import { PageHeader } from "@/components/shared/page-header";
import { BookStockTable } from "./book-stock-table";

export function AdminOverduePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="System Overdue Monitor"
        subtitle="Track all overdue copies across departments."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <BookStockTable />
      </div>
    </div>
  );
}
