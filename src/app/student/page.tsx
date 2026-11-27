"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { libraryService } from "@/services/library.service";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function StudentDashboardPage() {
  const { data: borrows = [] } = useQuery({
    queryKey: ["borrows"],
    queryFn: () => libraryService.getBorrows(),
  });
  const { data: fines = [] } = useQuery({
    queryKey: ["fines"],
    queryFn: () => libraryService.getFines(),
  });

  const unpaidTotal = fines
    .filter((f) => f.status === "unpaid")
    .reduce((sum, f) => sum + f.totalAmount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-ink">Student Overview</h1>
          <p className="text-sm text-ink-muted">Track your active books, due dates, and pending requests.</p>
        </div>
        <Button variant="primary" asChild>
          <Link href="/books">Browse Books</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-base-border bg-base-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Active &amp; Overdue</p>
          <p className="mt-2 font-serif text-3xl font-bold text-ink">
            {borrows.filter((b) => ["issued", "overdue"].includes(b.status)).length}
          </p>
        </div>
        <div className="rounded-xl border border-base-border bg-base-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Pending Requests</p>
          <p className="mt-2 font-serif text-3xl font-bold text-primary">
            {borrows.filter((b) => b.status === "pending").length}
          </p>
        </div>
        <div className="rounded-xl border border-base-border bg-base-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Unpaid Fine</p>
          <p className="mt-2 font-serif text-3xl font-bold text-ink">BDT {unpaidTotal}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-base-border bg-base-surface">
        <div className="border-b border-base-border px-5 py-4">
          <h2 className="font-serif text-lg font-bold text-ink">Recent Borrowing Activity</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-base-muted/60 text-xs uppercase text-ink-muted">
              <tr>
                <th className="px-5 py-3">Book</th>
                <th className="px-5 py-3">Due Date</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-border">
              {borrows.map((rec) => (
                <tr key={rec._id}>
                  <td className="px-5 py-3.5 font-medium text-ink">{rec.book.title}</td>
                  <td className="px-5 py-3.5 text-ink-muted">{formatDate(rec.dueDate)}</td>
                  <td className="px-5 py-3.5">
                    <Badge
                      variant={
                        rec.status === "overdue"
                          ? "solidInk"
                          : rec.status === "issued"
                          ? "available"
                          : "accent"
                      }
                    >
                      {rec.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
