"use client";

import { Line, LineChart, Tooltip, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

interface AnalyticsTrendChartProps {
  data: Array<{
    month: string;
    incidents: number;
    inspections: number;
    trainings: number;
  }>;
}

export default function AnalyticsTrendChart({ data }: AnalyticsTrendChartProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="4 4" stroke="#1f2937" />
          <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={{ stroke: "#1f2937" }} />
          <YAxis stroke="#94a3b8" tickLine={false} axisLine={{ stroke: "#1f2937" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #1e293b",
              borderRadius: "0.75rem"
            }}
            labelStyle={{ color: "#e2e8f0" }}
          />
          <Legend wrapperStyle={{ paddingTop: 10 }} />
          <Line type="monotone" dataKey="incidents" stroke="#f97316" strokeWidth={2} dot={false} name="Incidents" />
          <Line type="monotone" dataKey="inspections" stroke="#3b82f6" strokeWidth={2} dot={false} name="Inspections" />
          <Line type="monotone" dataKey="trainings" stroke="#22c55e" strokeWidth={2} dot={false} name="Trainings" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
