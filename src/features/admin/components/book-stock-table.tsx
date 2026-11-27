"use client";

import { DataTable, DATA_TABLE_CLASS_PRESET } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { useBooks } from "@/hooks/use-books";
import type { Book } from "@/types";

export function BookStockTable() {
  const { data: books = [] } = useBooks();

  return (
    <DataTable<Book>
      data={books}
      keyExtractor={(b) => b._id}
      containerClassName="overflow-x-auto rounded-xl border border-base-border bg-base-surface"
      {...DATA_TABLE_CLASS_PRESET}
      headerRowClassName=""
      headerCellClassName={`${DATA_TABLE_CLASS_PRESET.headerCellClassName} normal-case`}
      rowClassName=""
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
          cell: (b) => (
            <StatusBadge
              variant="available"
              status={`${b.availableCopies}/${b.totalCopies}`}
            />
          ),
        },
      ]}
    />
  );
}
