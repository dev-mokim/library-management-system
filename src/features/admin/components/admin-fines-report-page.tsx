"use client";

import { PageHeader } from "@/components/shared/page-header";
import { BookStockTable } from "./book-stock-table";

export function AdminFinesReportPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Fine Collection Report"
        subtitle="Summary of collected and pending late return fines."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <BookStockTable />
      </div>
    </div>
  );
}
