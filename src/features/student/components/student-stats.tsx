import type { BorrowRecord, Fine } from "@/types";

interface StudentStatsProps {
  borrows: BorrowRecord[];
  fines: Fine[];
}

export function StudentStats({ borrows, fines }: StudentStatsProps) {
  const unpaidTotal = fines
    .filter((f) => f.status === "unpaid")
    .reduce((sum, f) => sum + f.totalAmount, 0);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-xl border border-base-border bg-base-surface p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Active &amp; Overdue</p>
        <p className="mt-2 font-serif text-3xl font-bold text-ink">
          {borrows.filter((b) => ["issued", "overdue"].includes(b.status)).length}
        </p>
      </div>
      <div className="rounded-xl border border-base-border bg-base-surface p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Pending Requests</p>
        <p className="mt-2 font-serif text-3xl font-bold text-primary">
          {borrows.filter((b) => b.status === "pending").length}
        </p>
      </div>
      <div className="rounded-xl border border-base-border bg-base-surface p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Unpaid Fine</p>
        <p className="mt-2 font-serif text-3xl font-bold text-ink">BDT {unpaidTotal}</p>
      </div>
    </div>
  );
}
