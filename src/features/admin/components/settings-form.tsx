"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { useSettings } from "@/hooks/use-admin";

export function SettingsForm() {
  const [saved, setSaved] = useState(false);
  const { data: settings } = useSettings();

  return (
    <form
      data-aos="fade-up"
      data-aos-delay={200}
      onSubmit={(e) => { e.preventDefault(); setSaved(true); }}
      className="max-w-xl space-y-4 rounded-xl border border-base-border bg-base-surface p-6"
    >
      {saved && (
        <div className="rounded-lg bg-primary-soft px-4 py-2.5 text-sm font-medium text-primary-text">
          System policy settings updated successfully.
        </div>
      )}
      <div data-aos="fade-up" data-aos-delay={0}>
        <FormField label="Fine Per Late Day (BDT)" controlClassName="mt-1.5">
          {({ className }) => (
            <Input type="number" defaultValue={settings?.finePerDay ?? 10} className={className} />
          )}
        </FormField>
      </div>
      <div data-aos="fade-up" data-aos-delay={100}>
        <FormField label="Default Borrow Duration (Days)" controlClassName="mt-1.5">
          {({ className }) => (
            <Input type="number" defaultValue={settings?.defaultBorrowDays ?? 14} className={className} />
          )}
        </FormField>
      </div>
      <div data-aos="fade-up" data-aos-delay={200}>
        <FormField label="Max Active Books Per Student" controlClassName="mt-1.5">
          {({ className }) => (
            <Input type="number" defaultValue={settings?.maxBooksPerStudent ?? 3} className={className} />
          )}
        </FormField>
      </div>
      <Button type="submit" variant="primary">Save Configuration</Button>
    </form>
  );
}
