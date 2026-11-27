"use client";

import { StatusBadge } from "@/components/ui/status-badge";
import { useActivityLogs } from "@/hooks/use-admin";

export function LogsList() {
  const { data: logs = [] } = useActivityLogs();

  return (
    <div className="space-y-3">
      {logs.map((log) => (
        <div key={log._id} className="flex items-center justify-between rounded-xl border border-base-border bg-base-surface p-4">
          <div>
            <p className="text-sm font-semibold text-ink">{log.action}: <span className="font-normal text-ink-muted">{log.target}</span></p>
            <p className="text-xs text-ink-muted">Actor: {log.actor.name} ({log.actor.role})</p>
          </div>
          <StatusBadge
            variant="outline"
            status={new Date(log.timestamp).toLocaleDateString()}
          />
        </div>
      ))}
    </div>
  );
}
