"use client";

import { PageHeader } from "@/components/shared/page-header";
import { SettingsForm } from "./settings-form";

export function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Library Policy Settings"
        subtitle="Configure daily fine rate (BDT/day), default loan duration, and max books per student."
      />
      <SettingsForm />
    </div>
  );
}
