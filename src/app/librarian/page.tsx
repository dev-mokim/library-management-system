"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { libraryService } from "@/services/library.service";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Librarian_overview_Page() {
  const [actionToast, setActionToast] = useState<string | null>(null);
  const { data: borrows = [] } = useQuery({
    queryKey: ["borrows"],
    queryFn: () => libraryService.getBorrows(),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Librarian Desk Overview</h1>
        <p className="mt-1 text-sm text-ink-muted">Daily circulation summary: pending approvals, active issues, and overdue alerts.</p>
      </div>

      {actionToast && (
        <div className="rounded-lg border border-primary bg-primary-soft px-4 py-3 text-sm font-medium text-primary">
          {actionToast}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-base-border bg-base-surface">
        <table className="w-full text-left text-sm">
          <thead className="bg-base-muted/60 text-xs uppercase text-ink-muted">
            <tr>
              <th className="px-5 py-3">Student</th>
              <th className="px-5 py-3">Book</th>
              <th className="px-5 py-3">Due Date</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Workflow Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-base-border">
            {borrows.map((rec) => (
              <tr key={rec._id}>
                <td className="px-5 py-3.5">
                  <div className="font-medium text-ink">{rec.student.name}</div>
                  <div className="text-xs text-ink-muted">Roll: {rec.student.studentId}</div>
                </td>
                <td className="px-5 py-3.5 font-medium text-ink">{rec.book.title}</td>
                <td className="px-5 py-3.5 text-ink-muted">{formatDate(rec.dueDate)}</td>
                <td className="px-5 py-3.5">
                  <Badge variant={rec.status === "overdue" ? "solidInk" : "accent"}>
                    {rec.status}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-right space-x-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() =>
                      setActionToast(`Updated workflow status for "${rec.book.title}" (${rec.student.name})`)
                    }
                  >
                    Process
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
