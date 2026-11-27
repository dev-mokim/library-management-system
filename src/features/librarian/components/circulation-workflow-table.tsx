"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { cn, formatDate } from "@/lib/utils";
import type { BorrowRecord } from "@/types";

interface CirculationWorkflowTableProps {
  borrows: BorrowRecord[];
  onAction: (message: string) => void;
}

const HEADER_CELL_CLASS_NAME = "px-5 py-3 font-bold tracking-normal text-ink-muted";

export function CirculationWorkflowTable({ borrows, onAction }: CirculationWorkflowTableProps) {
  const columns: DataTableColumn<BorrowRecord>[] = [
    {
      key: "student",
      header: "Student",
      cell: (record) => (
        <>
          <div className="font-medium text-ink">{record.student.name}</div>
          <div className="text-xs text-ink-muted">Roll: {record.student.studentId}</div>
        </>
      ),
    },
    {
      key: "book",
      header: "Book",
      cellClassName: "font-medium text-ink",
      cell: (record) => record.book.title,
    },
    {
      key: "dueDate",
      header: "Due Date",
      cellClassName: "text-ink-muted",
      cell: (record) => formatDate(record.dueDate),
    },
    {
      key: "status",
      header: "Status",
      cell: (record) => (
        <Badge variant={record.status === "overdue" ? "solidInk" : "accent"}>
          {record.status}
        </Badge>
      ),
    },
    {
      key: "action",
      header: "Workflow Action",
      headerClassName: "text-right",
      cellClassName: "text-right space-x-2",
      cell: (record) => (
        <Button
          size="sm"
          variant="primary"
          onClick={() =>
            onAction(`Updated workflow status for "${record.book.title}" (${record.student.name})`)
          }
        >
          Process
        </Button>
      ),
    },
  ];

  if (borrows.length === 0) {
    return (
      <div className="overflow-x-auto rounded-xl border border-base-border bg-base-surface">
        <table className="w-full text-left text-sm">
          <thead className="bg-base-muted/60 text-xs uppercase text-ink-muted">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(HEADER_CELL_CLASS_NAME, column.headerClassName)}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-base-border" />
        </table>
      </div>
    );
  }

  return (
    <DataTable
      data={borrows}
      columns={columns}
      keyExtractor={(record) => record._id}
      containerClassName="rounded-xl border border-base-border bg-base-surface"
      tableClassName="w-full text-left text-sm"
      theadClassName="bg-base-muted/60 text-xs uppercase text-ink-muted"
      headerCellClassName={HEADER_CELL_CLASS_NAME}
      bodyClassName="divide-y divide-base-border"
      cellClassName="px-5 py-3.5"
    />
  );
}
