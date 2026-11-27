"use client";

import { useBorrows } from "@/hooks/use-borrows";
import { StudentBorrowsTable } from "./student-borrows-table";

export function StudentBorrowedPage() {
  const { data: borrows = [] } = useBorrows();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Currently Borrowed Books</h1>
        <p className="mt-1 text-sm text-ink-muted">Books currently in your possession with due date countdowns.</p>
      </div>
      <StudentBorrowsTable borrows={borrows} />
    </div>
  );
}
