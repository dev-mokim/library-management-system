"use client";

import { useBorrows } from "@/hooks/use-borrows";
import { StudentBorrowsTable } from "./student-borrows-table";

export function StudentHistoryPage() {
  const { data: borrows = [] } = useBorrows();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Borrowing History</h1>
        <p className="mt-1 text-sm text-ink-muted">Complete archive of your returned library books.</p>
      </div>
      <StudentBorrowsTable borrows={borrows} />
    </div>
  );
}
