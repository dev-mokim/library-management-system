"use client";

import { DataTable, DATA_TABLE_CLASS_PRESET } from "@/components/ui/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { useUsers } from "@/hooks/use-admin";
import type { User } from "@/types";

export function UsersTable() {
  const { data: users = [] } = useUsers();

  return (
    <DataTable<User>
      data={users}
      keyExtractor={(u) => u._id}
      containerClassName="overflow-x-auto rounded-xl border border-base-border bg-base-surface"
      {...DATA_TABLE_CLASS_PRESET}
      headerRowClassName=""
      headerCellClassName={`${DATA_TABLE_CLASS_PRESET.headerCellClassName} normal-case`}
      rowClassName=""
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
          cell: (u) => <StatusBadge variant="accent" status={u.role} />,
        },
        {
          key: "status",
          header: "Status",
          cell: (u) => <StatusBadge variant="available" status={u.isActive ? "Active" : "Disabled"} />,
        },
      ]}
    />
  );
}
