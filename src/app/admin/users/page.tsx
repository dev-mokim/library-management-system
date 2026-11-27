"use client";
import { useQuery } from "@tanstack/react-query";
import { libraryService } from "@/services/library.service";
import { Badge } from "@/components/ui/badge";

export default function AdminUsersPage() {
  const { data: users = [] } = useQuery({ queryKey: ["users"], queryFn: () => libraryService.getUsers() });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">User &amp; Role Management</h1>
        <p className="mt-1 text-sm text-ink-muted">Manage Student, Librarian, and Administrator accounts and active permissions.</p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-base-border bg-base-surface">
        <table className="w-full text-left text-sm">
          <thead className="bg-base-muted/60 text-xs uppercase text-ink-muted">
            <tr>
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-base-border">
            {users.map((u) => (
              <tr key={u._id}>
                <td className="px-5 py-3.5 font-medium text-ink">{u.name}</td>
                <td className="px-5 py-3.5 text-ink-muted">{u.email}</td>
                <td className="px-5 py-3.5"><Badge variant="accent">{u.role}</Badge></td>
                <td className="px-5 py-3.5"><Badge variant="available">{u.isActive ? "Active" : "Disabled"}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
