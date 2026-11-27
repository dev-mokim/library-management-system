"use client";

import { PageHeader } from "@/components/shared/page-header";
import { useFines } from "@/hooks/use-fines";
import { StudentFinesTable } from "./student-fines-table";

export function StudentFinesPage() {
  const { data: fines = [] } = useFines();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fine & Late Fee Ledger"
        subtitle="Automated fine calculations (Late Days x Fine Per Day). Pay in person at the library desk."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <StudentFinesTable fines={fines} />
      </div>
    </div>
  );
}
