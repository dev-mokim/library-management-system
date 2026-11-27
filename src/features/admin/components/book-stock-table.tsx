"use client";

import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import { useBooks } from "@/hooks/use-books";
import type { Book } from "@/types";

export function BookStockTable() {
  const { data: books = [] } = useBooks();

  return (
    <DataTable<Book>
      data={books}
      keyExtractor={(b) => b._id}
      containerClassName="overflow-x-auto rounded-xl border border-base-border bg-base-surface"
      tableClassName="w-full text-left text-sm"
      theadClassName="bg-base-muted/60 text-xs uppercase text-ink-muted"
      headerRowClassName=""
      headerCellClassName="px-5 py-3 font-normal tracking-normal text-ink-muted normal-case"
      bodyClassName="divide-y divide-base-border"
      rowClassName=""
      cellClassName="px-5 py-3.5"
      columns={[
        {
          key: "title",
          header: "Title",
          cell: (b) => <span className="font-medium text-ink">{b.title}</span>,
        },
        {
          key: "author",
          header: "Author",
          cell: (b) => <span className="text-ink-muted">{b.author}</span>,
        },
        {
          key: "isbn",
          header: "ISBN",
          cell: (b) => <span className="font-mono text-xs">{b.isbn}</span>,
        },
        {
          key: "shelf",
          header: "Shelf",
          cell: (b) => b.shelfNumber,
        },
        {
          key: "stock",
          header: "Stock",
          cell: (b) => <Badge variant="available">{b.availableCopies}/{b.totalCopies}</Badge>,
        },
      ]}
    />
  );
}
