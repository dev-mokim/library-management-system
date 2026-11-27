"use client";

import { CirculationWorkflowPage } from "./circulation-workflow-page";

export function LibrarianDashboardPage() {
  return (
    <CirculationWorkflowPage
      title="Librarian Desk Overview"
      description="Daily circulation summary: pending approvals, active issues, and overdue alerts."
    />
  );
}
