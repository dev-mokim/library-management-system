"use client";

import { PageHeader } from "@/components/shared/page-header";
import { useBorrows } from "@/hooks/use-borrows";
import { StudentBorrowsTable } from "./student-borrows-table";

export function StudentRequestsPage() {
  const { data: borrows = [] } = useBorrows();

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Borrow Requests"
        subtitle="Pending and approved requests awaiting Librarian issue."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <StudentBorrowsTable borrows={borrows} />
      </div>
    </div>
  );
}
