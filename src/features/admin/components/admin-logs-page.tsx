"use client";

import { LogsList } from "./logs-list";

export function AdminLogsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">System Activity &amp; Audit Logs</h1>
        <p className="mt-1 text-sm text-ink-muted">Immutable security log of administrative and librarian actions.</p>
      </div>
      <LogsList />
    </div>
  );
}
