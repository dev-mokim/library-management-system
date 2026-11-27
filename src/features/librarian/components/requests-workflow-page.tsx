"use client";

import { CirculationWorkflowPage } from "./circulation-workflow-page";

export function RequestsWorkflowPage() {
  return (
    <CirculationWorkflowPage
      title="Pending Borrow Requests"
      description="Verify student eligibility and approve or reject incoming book requests."
    />
  );
}
