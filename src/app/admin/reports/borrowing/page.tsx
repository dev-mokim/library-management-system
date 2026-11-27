"use client";
import { useQuery } from "@tanstack/react-query";
import { libraryService } from "@/services/library.service";
import { Badge } from "@/components/ui/badge";

export default function Admin_reports_borrowing_Page() {
  const { data: books = [] } = useQuery({ queryKey: ["books"], queryFn: () => libraryService.getBooks() });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Borrowing Analytics Report</h1>
        <p className="mt-1 text-sm text-ink-muted">Most borrowed titles and department-wise circulation breakdown.</p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-base-border bg-base-surface">
        <table className="w-full text-left text-sm">
          <thead className="bg-base-muted/60 text-xs uppercase text-ink-muted">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Author</th>
              <th className="px-5 py-3">ISBN</th>
              <th className="px-5 py-3">Shelf</th>
              <th className="px-5 py-3">Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-base-border">
            {books.map((b) => (
              <tr key={b._id}>
                <td className="px-5 py-3.5 font-medium text-ink">{b.title}</td>
                <td className="px-5 py-3.5 text-ink-muted">{b.author}</td>
                <td className="px-5 py-3.5 font-mono text-xs">{b.isbn}</td>
                <td className="px-5 py-3.5">{b.shelfNumber}</td>
                <td className="px-5 py-3.5"><Badge variant="available">{b.availableCopies}/{b.totalCopies}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
