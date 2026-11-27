"use client";

import { useFines } from "@/hooks/use-fines";
import { StudentFinesTable } from "./student-fines-table";

export function StudentFinesPage() {
  const { data: fines = [] } = useFines();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Fine &amp; Late Fee Ledger</h1>
        <p className="mt-1 text-sm text-ink-muted">Automated fine calculations (Late Days x Fine Per Day). Pay in person at the library desk.</p>
      </div>
      <StudentFinesTable fines={fines} />
    </div>
  );
}
