"use client";

import { CirculationWorkflowPage } from "./circulation-workflow-page";

export function ReturnWorkflowPage() {
  return (
    <CirculationWorkflowPage
      title="Process Book Return"
      description="Accept returned books, increment available stock, and calculate any late fine."
    />
  );
}
