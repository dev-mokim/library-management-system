"use client";
import { useQuery } from "@tanstack/react-query";
import { libraryService } from "@/services/library.service";
import { Badge } from "@/components/ui/badge";

export default function StudentProfilePage() {
  const { data: notifications = [] } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => libraryService.getNotifications(),
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Profile &amp; Notifications</h1>
        <p className="mt-1 text-sm text-ink-muted">Your student roll details and recent library alerts.</p>
      </div>
      <div className="space-y-3">
        {notifications.map((n) => (
          <div key={n._id} className="rounded-xl border border-base-border bg-base-surface p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-base font-bold text-ink">{n.title}</h3>
              <Badge variant={n.isRead ? "outline" : "accent"}>{n.type}</Badge>
            </div>
            <p className="mt-1 text-sm text-ink-muted">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
