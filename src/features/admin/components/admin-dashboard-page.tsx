"use client";

import { CirculationChart } from "./circulation-chart";

export function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-ink">
          Administrator Executive Overview
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Dinajpur Govt Polytechnic Institute - Real-time Library Metrics
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Total Catalog", value: "124" },
          { label: "Active Students", value: "318" },
          { label: "Issued Copies", value: "41" },
          { label: "Unpaid Fines", value: "BDT 340" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-base-border bg-base-surface p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {stat.label}
            </p>
            <p className="mt-2 font-serif text-3xl font-bold text-ink">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <CirculationChart />
    </div>
  );
}
