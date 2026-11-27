"use client";

import { useNotifications } from "@/hooks/use-admin";
import { StudentNotifications } from "./student-notifications";

export function StudentProfilePage() {
  const { data: notifications = [] } = useNotifications();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Profile &amp; Notifications</h1>
        <p className="mt-1 text-sm text-ink-muted">Your student roll details and recent library alerts.</p>
      </div>
      <StudentNotifications notifications={notifications} />
    </div>
  );
}
