"use client";

import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import { useUsers } from "@/hooks/use-admin";
import type { User } from "@/types";

export function UsersTable() {
  const { data: users = [] } = useUsers();

  return (
    <DataTable<User>
      data={users}
      keyExtractor={(u) => u._id}
      containerClassName="overflow-x-auto rounded-xl border border-base-border bg-base-surface"
      tableClassName="w-full text-left text-sm"
      theadClassName="bg-base-muted/60 text-xs uppercase text-ink-muted"
      headerRowClassName=""
      headerCellClassName="px-5 py-3 font-normal tracking-normal text-ink-muted normal-case"
      bodyClassName="divide-y divide-base-border"
      rowClassName=""
      cellClassName="px-5 py-3.5"
      columns={[
        {
          key: "name",
          header: "Name",
          cell: (u) => <span className="font-medium text-ink">{u.name}</span>,
        },
        {
          key: "email",
          header: "Email",
          cell: (u) => <span className="text-ink-muted">{u.email}</span>,
        },
        {
          key: "role",
          header: "Role",
          cell: (u) => <Badge variant="accent">{u.role}</Badge>,
        },
        {
          key: "status",
          header: "Status",
          cell: (u) => <Badge variant="available">{u.isActive ? "Active" : "Disabled"}</Badge>,
        },
      ]}
    />
  );
}
