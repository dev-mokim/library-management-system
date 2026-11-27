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
import { Badge } from "@/components/ui/badge";

const MONTHLY_STATS = [
  { month: "Jul", issued: 48, returned: 45 },
  { month: "Aug", issued: 62, returned: 58 },
  { month: "Sep", issued: 75, returned: 70 },
  { month: "Oct", issued: 84, returned: 79 },
  { month: "Nov", issued: 92, returned: 85 },
];

export default function AdminDashboardPage() {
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

      <div className="rounded-xl border border-base-border bg-base-surface p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-lg font-bold text-ink">
              Monthly Issue vs Return Trends
            </h2>
            <p className="text-xs text-ink-muted">
              Semester circulation activity across CST &amp; allied departments
            </p>
          </div>
          <Badge variant="available">2026 Academic Term</Badge>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MONTHLY_STATS}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DCDCD2" />
              <XAxis dataKey="month" stroke="#4A665D" fontSize={12} />
              <YAxis stroke="#4A665D" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#F6F6F2",
                  borderColor: "#DCDCD2",
                  color: "#0D2B22",
                }}
              />
              <Bar dataKey="issued" name="Issued" fill="#165B46" radius={[6, 6, 0, 0]} />
              <Bar dataKey="returned" name="Returned" fill="#D6B56E" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
