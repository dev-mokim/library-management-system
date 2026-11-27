"use client";

import { PageHeader } from "@/components/shared/page-header";
import { useNotifications } from "@/hooks/use-admin";
import { StudentNotifications } from "./student-notifications";

export function StudentProfilePage() {
  const { data: notifications = [] } = useNotifications();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile & Notifications"
        subtitle="Your student roll details and recent library alerts."
      />
      <StudentNotifications notifications={notifications} />
    </div>
  );
}
