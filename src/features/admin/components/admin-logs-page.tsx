"use client";

import { PageHeader } from "@/components/shared/page-header";
import { LogsList } from "./logs-list";

export function AdminLogsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="System Activity & Audit Logs"
        subtitle="Immutable security log of administrative and librarian actions."
      />
      <LogsList />
    </div>
  );
}
