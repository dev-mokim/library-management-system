import { StatCard } from "@/components/ui/stat-card";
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
      <StatCard
        label="Active & Overdue"
        value={borrows.filter((b) => ["issued", "overdue"].includes(b.status)).length}
        delay={0}
      />
      <StatCard
        label="Pending Requests"
        value={borrows.filter((b) => b.status === "pending").length}
        accent
        delay={100}
      />
      <StatCard
        label="Unpaid Fine"
        value={<>BDT {unpaidTotal}</>}
        delay={200}
      />
    </div>
  );
}
