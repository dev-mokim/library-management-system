"use client";
import { useQuery } from "@tanstack/react-query";
import { libraryService } from "@/services/library.service";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default function Student_requests_Page() {
  const { data: borrows = [] } = useQuery({
    queryKey: ["borrows"],
    queryFn: () => libraryService.getBorrows(),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">My Borrow Requests</h1>
        <p className="mt-1 text-sm text-ink-muted">Pending and approved requests awaiting Librarian issue.</p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-base-border bg-base-surface">
        <table className="w-full text-left text-sm">
          <thead className="bg-base-muted/60 text-xs uppercase text-ink-muted">
            <tr>
              <th className="px-5 py-3">Book Title</th>
              <th className="px-5 py-3">Shelf</th>
              <th className="px-5 py-3">Requested</th>
              <th className="px-5 py-3">Due Date</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-base-border">
            {borrows.map((b) => (
              <tr key={b._id}>
                <td className="px-5 py-3.5 font-medium text-ink">{b.book.title}</td>
                <td className="px-5 py-3.5 font-mono text-xs">{b.book.shelfNumber}</td>
                <td className="px-5 py-3.5 text-ink-muted">{formatDate(b.requestDate)}</td>
                <td className="px-5 py-3.5 text-ink-muted">{formatDate(b.dueDate)}</td>
                <td className="px-5 py-3.5"><Badge variant="accent">{b.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
