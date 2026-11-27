"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useBorrows } from "@/hooks/use-borrows";
import { useFines } from "@/hooks/use-fines";
import { StudentRecentBorrowsTable } from "./student-borrows-table";
import { StudentStats } from "./student-stats";

export function StudentDashboardPage() {
  const { data: borrows = [] } = useBorrows();
  const { data: fines = [] } = useFines();

  return (
    <div className="space-y-6">
      <div data-aos="fade-up" data-aos-delay={100} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-ink">Student Overview</h1>
          <p className="text-sm text-ink-muted">Track your active books, due dates, and pending requests.</p>
        </div>
        <Button variant="primary" asChild>
          <Link href="/books">Browse Books</Link>
        </Button>
      </div>

      <StudentStats borrows={borrows} fines={fines} />

      <div data-aos="fade-up" data-aos-delay={200} className="overflow-hidden rounded-xl border border-base-border bg-base-surface">
        <div className="border-b border-base-border px-5 py-4">
          <h2 className="font-serif text-lg font-bold text-ink">Recent Borrowing Activity</h2>
        </div>
        <StudentRecentBorrowsTable borrows={borrows} containerClassName="rounded-none border-0 bg-transparent" />
      </div>
    </div>
  );
}
