"use client";

import { PageHeader } from "@/components/shared/page-header";
import { useBorrows } from "@/hooks/use-borrows";
import { StudentBorrowsTable } from "./student-borrows-table";

export function StudentHistoryPage() {
  const { data: borrows = [] } = useBorrows();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Borrowing History"
        subtitle="Complete archive of your returned library books."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <StudentBorrowsTable borrows={borrows} />
      </div>
    </div>
  );
}
