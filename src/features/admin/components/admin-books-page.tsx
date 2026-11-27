"use client";

import { PageHeader } from "@/components/shared/page-header";
import { BookStockTable } from "./book-stock-table";

export function AdminBooksPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Library Books"
        subtitle="Add, edit, or archive books and manage shelf copy counts."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <BookStockTable />
      </div>
    </div>
  );
}
