"use client";

import { PageHeader } from "@/components/shared/page-header";
import { useBorrows } from "@/hooks/use-borrows";
import { StudentBorrowsTable } from "./student-borrows-table";

export function StudentBorrowedPage() {
  const { data: borrows = [] } = useBorrows();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Currently Borrowed Books"
        subtitle="Books currently in your possession with due date countdowns."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <StudentBorrowsTable borrows={borrows} />
      </div>
    </div>
  );
}
