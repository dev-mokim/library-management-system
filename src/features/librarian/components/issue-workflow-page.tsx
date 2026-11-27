"use client";

import { useState } from "react";
import { useBorrows } from "@/hooks/use-borrows";
import { CirculationFilters } from "./circulation-filters";
import { CirculationWorkflowTable } from "./circulation-workflow-table";

export function IssueWorkflowPage() {
  const [actionToast, setActionToast] = useState<string | null>(null);
  const { data: borrows = [] } = useBorrows();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">Issue Approved Books</h1>
        <p className="mt-1 text-sm text-ink-muted">Hand over approved physical copies and record Issue Date & Due Date.</p>
      </div>

      {actionToast && (
        <div className="rounded-lg border border-primary bg-primary-soft px-4 py-3 text-sm font-medium text-primary">
          {actionToast}
        </div>
      )}

      <CirculationFilters />

      <CirculationWorkflowTable borrows={borrows} onAction={setActionToast} />
    </div>
  );
}
