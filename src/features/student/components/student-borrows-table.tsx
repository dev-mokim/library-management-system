import { Badge } from "@/components/ui/badge";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { cn, formatDate } from "@/lib/utils";
import type { BorrowRecord } from "@/types";

const TABLE_CLASSES = {
  tableClassName: "w-full text-left text-sm",
  theadClassName: "bg-base-muted/60 text-xs uppercase text-ink-muted",
  headerCellClassName: "px-5 py-3 font-normal tracking-normal text-ink-muted",
  bodyClassName: "divide-y divide-base-border [&>tr>td[colspan]]:hidden",
  cellClassName: "px-5 py-3.5",
};

const BORROWS_COLUMNS: DataTableColumn<BorrowRecord>[] = [
  {
    key: "title",
    header: "Book Title",
    cellClassName: "font-medium text-ink",
    cell: (b) => b.book.title,
  },
  {
    key: "shelf",
    header: "Shelf",
    cellClassName: "font-mono text-xs",
    cell: (b) => b.book.shelfNumber,
  },
  {
    key: "requested",
    header: "Requested",
    cellClassName: "text-ink-muted",
    cell: (b) => formatDate(b.requestDate),
  },
  {
    key: "due",
    header: "Due Date",
    cellClassName: "text-ink-muted",
    cell: (b) => formatDate(b.dueDate),
  },
  {
    key: "status",
    header: "Status",
    cell: (b) => <Badge variant="accent">{b.status}</Badge>,
  },
];

const RECENT_COLUMNS: DataTableColumn<BorrowRecord>[] = [
  {
    key: "book",
    header: "Book",
    cellClassName: "font-medium text-ink",
    cell: (b) => b.book.title,
  },
  {
    key: "due",
    header: "Due Date",
    cellClassName: "text-ink-muted",
    cell: (b) => formatDate(b.dueDate),
  },
  {
    key: "status",
    header: "Status",
    cell: (b) => (
      <Badge
        variant={
          b.status === "overdue"
            ? "solidInk"
            : b.status === "issued"
            ? "available"
            : "accent"
        }
      >
        {b.status}
      </Badge>
    ),
  },
];

interface StudentBorrowsTableProps {
  borrows: BorrowRecord[];
  containerClassName?: string;
}

export function StudentBorrowsTable({ borrows, containerClassName }: StudentBorrowsTableProps) {
  return (
    <DataTable
      data={borrows}
      columns={BORROWS_COLUMNS}
      keyExtractor={(b) => b._id}
      emptyMessage=""
      containerClassName={cn("border-base-border bg-base-surface", containerClassName)}
      {...TABLE_CLASSES}
    />
  );
}

export function StudentRecentBorrowsTable({ borrows, containerClassName }: StudentBorrowsTableProps) {
  return (
    <DataTable
      data={borrows}
      columns={RECENT_COLUMNS}
      keyExtractor={(b) => b._id}
      emptyMessage=""
      containerClassName={cn("border-base-border bg-base-surface", containerClassName)}
      {...TABLE_CLASSES}
    />
  );
}
