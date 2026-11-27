"use client";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { CirculationChart } from "./circulation-chart";

export function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Administrator Executive Overview"
        subtitle="Dinajpur Govt Polytechnic Institute - Real-time Library Metrics"
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Total Catalog", value: "124" },
          { label: "Active Students", value: "318" },
          { label: "Issued Copies", value: "41" },
          { label: "Unpaid Fines", value: "BDT 340" },
        ].map((stat, index) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            delay={(index % 3) * 100}
          />
        ))}
      </div>

      <CirculationChart />
    </div>
  );
}
