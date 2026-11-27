"use client";

import { PageHeader } from "@/components/shared/page-header";
import { BookStockTable } from "./book-stock-table";

export function AdminNewBookPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Catalog New Book"
        subtitle="Register a new book with ISBN, shelf number, category, and total copies."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <BookStockTable />
      </div>
    </div>
  );
}
