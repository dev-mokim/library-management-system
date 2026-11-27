"use client";
import { useQuery } from "@tanstack/react-query";
import { libraryService } from "@/services/library.service";
import { Badge } from "@/components/ui/badge";

export default function StudentFinesPage() {
  const { data: fines = [] } = useQuery({
    queryKey: ["fines"],
    queryFn: () => libraryService.getFines(),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Fine &amp; Late Fee Ledger</h1>
        <p className="mt-1 text-sm text-ink-muted">Automated fine calculations (Late Days x Fine Per Day). Pay in person at the library desk.</p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-base-border bg-base-surface">
        <table className="w-full text-left text-sm">
          <thead className="bg-base-muted/60 text-xs uppercase text-ink-muted">
            <tr>
              <th className="px-5 py-3">Book</th>
              <th className="px-5 py-3">Late Days</th>
              <th className="px-5 py-3">Total Fine</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-base-border">
            {fines.map((f) => (
              <tr key={f._id}>
                <td className="px-5 py-3.5 font-medium text-ink">{f.bookTitle}</td>
                <td className="px-5 py-3.5">{f.lateDays} days (BDT {f.finePerDay}/day)</td>
                <td className="px-5 py-3.5 font-semibold">BDT {f.totalAmount}</td>
                <td className="px-5 py-3.5">
                  <Badge variant={f.status === "paid" ? "available" : "solidInk"}>{f.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
