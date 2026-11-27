import { StatusBadge } from "@/components/ui/status-badge";
import type { AppNotification } from "@/types";

export function StudentNotifications({ notifications }: { notifications: AppNotification[] }) {
  return (
    <div className="space-y-3">
      {notifications.map((n, index) => (
        <div
          key={n._id}
          data-aos="fade-up"
          data-aos-delay={(index % 3) * 100}
          className="rounded-xl border border-base-border bg-base-surface p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-base font-bold text-ink">{n.title}</h3>
            <StatusBadge status={n.type} variant={n.isRead ? "outline" : "accent"} />
          </div>
          <p className="mt-1 text-sm text-ink-muted">{n.message}</p>
        </div>
      ))}
    </div>
  );
}
