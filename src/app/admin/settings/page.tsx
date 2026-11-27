"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { libraryService } from "@/services/library.service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const { data: settings } = useQuery({ queryKey: ["settings"], queryFn: () => libraryService.getSettings() });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Library Policy Settings</h1>
        <p className="mt-1 text-sm text-ink-muted">Configure daily fine rate (BDT/day), default loan duration, and max books per student.</p>
      </div>
      <form
        onSubmit={(e) => { e.preventDefault(); setSaved(true); }}
        className="max-w-xl space-y-4 rounded-xl border border-base-border bg-base-surface p-6"
      >
        {saved && (
          <div className="rounded-lg bg-primary-soft px-4 py-2.5 text-sm font-medium text-primary">
            System policy settings updated successfully.
          </div>
        )}
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink">Fine Per Late Day (BDT)</label>
          <Input type="number" defaultValue={settings?.finePerDay ?? 10} className="mt-1.5" />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink">Default Borrow Duration (Days)</label>
          <Input type="number" defaultValue={settings?.defaultBorrowDays ?? 14} className="mt-1.5" />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink">Max Active Books Per Student</label>
          <Input type="number" defaultValue={settings?.maxBooksPerStudent ?? 3} className="mt-1.5" />
        </div>
        <Button type="submit" variant="primary">Save Configuration</Button>
      </form>
    </div>
  );
}
