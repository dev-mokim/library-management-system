"use client";

import { useBorrows } from "@/hooks/use-borrows";
import { StudentBorrowsTable } from "./student-borrows-table";

export function StudentRequestsPage() {
  const { data: borrows = [] } = useBorrows();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">My Borrow Requests</h1>
        <p className="mt-1 text-sm text-ink-muted">Pending and approved requests awaiting Librarian issue.</p>
      </div>
      <StudentBorrowsTable borrows={borrows} />
    </div>
  );
}
