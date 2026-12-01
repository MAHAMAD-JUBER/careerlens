"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { CategoryStat } from "@/lib/types";

export default function CategoryChart({ data }: { data: CategoryStat[] }) {
  const rows = data.map((d) => ({
    name: d.category,
    "You have": d.matched,
    Missing: d.total - d.matched,
  }));

  return (
    <div style={{ height: rows.length * 52 + 60 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} layout="vertical" margin={{ left: 8, right: 16, top: 4, bottom: 4 }}>
          <CartesianGrid horizontal={false} stroke="#e2e8f0" />
          <XAxis
            type="number"
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "#64748b" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={120}
            tick={{ fontSize: 12, fill: "#0f172a" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip cursor={{ fill: "#f1f5f9" }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="You have" stackId="skills" fill="#6366f1" barSize={20} />
          <Bar dataKey="Missing" stackId="skills" fill="#cbd5e1" barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}