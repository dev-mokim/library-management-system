"use client";

import { PageHeader } from "@/components/shared/page-header";
import { UsersTable } from "./users-table";

export function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="User & Role Management"
        subtitle="Manage Student, Librarian, and Administrator accounts and active permissions."
      />
      <div data-aos="fade-up" data-aos-delay={200}>
        <UsersTable />
      </div>
    </div>
  );
}
