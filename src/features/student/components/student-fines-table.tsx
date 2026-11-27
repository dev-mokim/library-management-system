import { Badge } from "@/components/ui/badge";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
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
      <Badge variant={f.status === "paid" ? "available" : "solidInk"}>{f.status}</Badge>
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
      tableClassName="w-full text-left text-sm"
      theadClassName="bg-base-muted/60 text-xs uppercase text-ink-muted"
      headerCellClassName="px-5 py-3 font-normal tracking-normal text-ink-muted"
      bodyClassName="divide-y divide-base-border [&>tr>td[colspan]]:hidden"
      cellClassName="px-5 py-3.5"
    />
  );
}
