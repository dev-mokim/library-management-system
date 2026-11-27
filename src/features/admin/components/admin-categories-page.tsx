"use client";

import { PageHeader } from "@/components/shared/page-header";
import { BookStockTable } from "./book-stock-table";

export function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Category Management"
        subtitle="Organize library books into academic subjects and archive unused categories."
      />
      <BookStockTable />
    </div>
  );
}
