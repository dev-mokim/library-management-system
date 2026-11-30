"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { StatusBadge } from "@/components/ui/status-badge";
import { THEME_COLOR } from "@/lib/theme-tokens";

const MONTHLY_STATS = [
  { month: "Jul", issued: 48, returned: 45 },
  { month: "Aug", issued: 62, returned: 58 },
  { month: "Sep", issued: 75, returned: 70 },
  { month: "Oct", issued: 84, returned: 79 },
  { month: "Nov", issued: 92, returned: 85 },
];

export function CirculationChart() {
  return (
    <div data-aos="fade-up" data-aos-delay={200} className="rounded-xl border border-base-border bg-base-surface p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-lg font-bold text-ink">
            Monthly Issue vs Return Trends
          </h2>
          <p className="text-xs text-ink-muted">
            Semester circulation activity across CST &amp; allied departments
          </p>
        </div>
        <StatusBadge variant="available" status="2026 Academic Term" />
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={MONTHLY_STATS}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={THEME_COLOR.chartGrid}
            />
            <XAxis
              dataKey="month"
              stroke={THEME_COLOR.chartAxis}
              fontSize={12}
            />
            <YAxis stroke={THEME_COLOR.chartAxis} fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: THEME_COLOR.chartSurface,
                borderColor: THEME_COLOR.chartGrid,
                color: THEME_COLOR.chartText,
              }}
            />
            <Bar
              dataKey="issued"
              name="Issued"
              fill={THEME_COLOR.chartPrimary}
              radius={[6, 6, 0, 0]}
            />
            <Bar
              dataKey="returned"
              name="Returned"
              fill={THEME_COLOR.chartAccent}
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
