"use client";
import { useQuery } from "@tanstack/react-query";
import { libraryService } from "@/services/library.service";
import { Badge } from "@/components/ui/badge";

export default function AdminLogsPage() {
  const { data: logs = [] } = useQuery({ queryKey: ["logs"], queryFn: () => libraryService.getActivityLogs() });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">System Activity &amp; Audit Logs</h1>
        <p className="mt-1 text-sm text-ink-muted">Immutable security log of administrative and librarian actions.</p>
      </div>
      <div className="space-y-3">
        {logs.map((log) => (
          <div key={log._id} className="flex items-center justify-between rounded-xl border border-base-border bg-base-surface p-4">
            <div>
              <p className="text-sm font-semibold text-ink">{log.action}: <span className="font-normal text-ink-muted">{log.target}</span></p>
              <p className="text-xs text-ink-muted">Actor: {log.actor.name} ({log.actor.role})</p>
            </div>
            <Badge variant="outline">{new Date(log.timestamp).toLocaleDateString()}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
