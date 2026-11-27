import {
  DATA_TABLE_HIDDEN_EMPTY_CLASS_PRESET,
  DataTable,
  type DataTableColumn,
} from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { cn, formatDate } from "@/lib/utils";
import type { BorrowRecord } from "@/types";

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
    cell: (b) => <StatusBadge status={b.status} variant="accent" />,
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
    cell: (b) => <StatusBadge status={b.status} />,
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
      {...DATA_TABLE_HIDDEN_EMPTY_CLASS_PRESET}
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
      {...DATA_TABLE_HIDDEN_EMPTY_CLASS_PRESET}
    />
  );
}
