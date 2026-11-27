"use client";

import { useState } from "react";
import { ActionToast } from "@/components/shared/action-toast";
import { PageHeader } from "@/components/shared/page-header";
import { useBorrows } from "@/hooks/use-borrows";
import { CirculationFilters } from "./circulation-filters";
import { CirculationWorkflowTable } from "./circulation-workflow-table";

interface CirculationWorkflowPageProps {
  title: string;
  description: string;
}

export function CirculationWorkflowPage({ title, description }: CirculationWorkflowPageProps) {
  const [actionToast, setActionToast] = useState<string | null>(null);
  const { data: borrows = [] } = useBorrows();

  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={description} />
      <ActionToast message={actionToast} />
      <div data-aos="fade-up" data-aos-delay={100}>
        <CirculationFilters />
      </div>
      <div data-aos="fade-up" data-aos-delay={200}>
        <CirculationWorkflowTable borrows={borrows} onAction={setActionToast} />
      </div>
    </div>
  );
}
