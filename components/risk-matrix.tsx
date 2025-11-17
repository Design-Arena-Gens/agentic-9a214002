"use client";

import type { AnalyticsSnapshot, Severity } from "@/types/ehs";

const severityColors: Record<Severity, string> = {
  Low: "bg-green-500/20 border-green-500/40",
  Medium: "bg-yellow-500/20 border-yellow-500/40",
  High: "bg-orange-500/20 border-orange-500/40",
  Critical: "bg-red-500/20 border-red-500/40"
};

const severityOrder: Severity[] = ["Low", "Medium", "High", "Critical"];
const likelihoodOrder: AnalyticsSnapshot["riskMatrix"][number]["likelihood"][] = [
  "Rare",
  "Unlikely",
  "Possible",
  "Likely",
  "Almost Certain"
];

interface RiskMatrixProps {
  data: AnalyticsSnapshot["riskMatrix"];
}

export default function RiskMatrix({ data }: RiskMatrixProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800">
      <div className="grid grid-cols-[120px_repeat(5,minmax(0,1fr))]">
        <div className="bg-slate-900/60 p-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Severity
        </div>
        {likelihoodOrder.map((likelihood) => (
          <div key={likelihood} className="bg-slate-900/60 p-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-400">
            {likelihood}
          </div>
        ))}
      </div>
      {severityOrder.map((severity) => (
        <div key={severity} className="grid grid-cols-[120px_repeat(5,minmax(0,1fr))]">
          <div className="flex items-center justify-center border-t border-slate-800 bg-slate-900/50 px-3 py-4 text-sm font-semibold text-slate-200">
            {severity}
          </div>
          {likelihoodOrder.map((likelihood) => {
            const cell = data.find((item) => item.severity === severity && item.likelihood === likelihood);
            const levelClass = severityColors[severity];
            const intensity = cell && cell.count > 0 ? "bg-opacity-100" : "bg-opacity-0";
            return (
              <div
                key={`${severity}-${likelihood}`}
                className={`border-t border-l border-slate-800 px-3 py-4 text-center text-sm text-slate-200 ${levelClass} ${intensity}`}
              >
                <div className="text-lg font-semibold text-white">{cell?.count ?? 0}</div>
                <div className="text-xs text-slate-300">records</div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
