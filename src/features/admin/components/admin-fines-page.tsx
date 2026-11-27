"use client";

import { PageHeader } from "@/components/shared/page-header";
import { BookStockTable } from "./book-stock-table";

export function AdminFinesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Institutional Fine Ledger"
        subtitle="Audit paid and unpaid late-return fines."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <BookStockTable />
      </div>
    </div>
  );
}
