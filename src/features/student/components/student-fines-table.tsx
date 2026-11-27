import {
  DATA_TABLE_HIDDEN_EMPTY_CLASS_PRESET,
  DataTable,
  type DataTableColumn,
} from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Fine } from "@/types";

const COLUMNS: DataTableColumn<Fine>[] = [
  {
    key: "book",
    header: "Book",
    cellClassName: "font-medium text-ink",
    cell: (f) => f.bookTitle,
  },
  {
    key: "lateDays",
    header: "Late Days",
    cell: (f) => (
      <>
        {f.lateDays} days (BDT {f.finePerDay}/day)
      </>
    ),
  },
  {
    key: "total",
    header: "Total Fine",
    cellClassName: "font-semibold",
    cell: (f) => <>BDT {f.totalAmount}</>,
  },
  {
    key: "status",
    header: "Status",
    cell: (f) => (
      <StatusBadge status={f.status} variant={f.status === "paid" ? "available" : "solidInk"} />
    ),
  },
];

export function StudentFinesTable({ fines }: { fines: Fine[] }) {
  return (
    <DataTable
      data={fines}
      columns={COLUMNS}
      keyExtractor={(f) => f._id}
      emptyMessage=""
      containerClassName="border-base-border bg-base-surface"
      {...DATA_TABLE_HIDDEN_EMPTY_CLASS_PRESET}
    />
  );
}
