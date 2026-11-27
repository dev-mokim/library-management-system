import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  headerClassName?: string;
  cellClassName?: string;
}

export const DATA_TABLE_CLASS_PRESET = {
  tableClassName: "w-full text-left text-sm",
  theadClassName: "bg-base-muted/60 text-xs uppercase text-ink-muted",
  headerCellClassName: "px-5 py-3 font-normal tracking-normal text-ink-muted",
  bodyClassName: "divide-y divide-base-border",
  cellClassName: "px-5 py-3.5",
} as const;

export const DATA_TABLE_HIDDEN_EMPTY_CLASS_PRESET = {
  ...DATA_TABLE_CLASS_PRESET,
  bodyClassName: "divide-y divide-base-border [&>tr>td[colspan]]:hidden",
} as const;

interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  keyExtractor: (row: T) => string;
  emptyMessage?: string;
  containerClassName?: string;
  tableClassName?: string;
  theadClassName?: string;
  headerRowClassName?: string;
  headerCellClassName?: string;
  bodyClassName?: string;
  rowClassName?: string;
  cellClassName?: string;
  delay?: number;
}

export function DataTable<T>({
  data,
  columns,
  keyExtractor,
  emptyMessage = "No records found.",
  containerClassName,
  tableClassName,
  theadClassName,
  headerRowClassName,
  headerCellClassName,
  bodyClassName,
  rowClassName,
  cellClassName,
  delay = 0,
}: DataTableProps<T>) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className={cn(
        "overflow-hidden rounded-xl border border-base-border bg-base-surface",
        containerClassName
      )}
    >
      <div className="overflow-x-auto">
        <table className={cn("w-full text-left text-sm", tableClassName)}>
          <thead className={cn("bg-base-muted/60", theadClassName)}>
            <tr className={headerRowClassName}>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    "px-4 py-3 text-xs font-semibold uppercase tracking-wider text-ink/60",
                    headerCellClassName,
                    column.headerClassName
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={cn("divide-y divide-base-border", bodyClassName)}>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-sm text-ink/60"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={keyExtractor(row)} className={rowClassName}>
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn("px-4 py-3", cellClassName, column.cellClassName)}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
