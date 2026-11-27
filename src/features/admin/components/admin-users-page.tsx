"use client";

import { UsersTable } from "./users-table";

export function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">User &amp; Role Management</h1>
        <p className="mt-1 text-sm text-ink-muted">Manage Student, Librarian, and Administrator accounts and active permissions.</p>
      </div>
      <UsersTable />
    </div>
  );
}
