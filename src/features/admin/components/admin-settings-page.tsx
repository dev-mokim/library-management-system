"use client";

import { SettingsForm } from "./settings-form";

export function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Library Policy Settings</h1>
        <p className="mt-1 text-sm text-ink-muted">Configure daily fine rate (BDT/day), default loan duration, and max books per student.</p>
      </div>
      <SettingsForm />
    </div>
  );
}
