import type { Incident } from "@/types/ehs";

interface KeyRiskListProps {
  incidents: Incident[];
}

const severityRanking: Record<Incident["severity"], number> = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1
};

export default function KeyRiskList({ incidents }: KeyRiskListProps) {
  const highRisk = [...incidents]
    .sort((a, b) => severityRanking[b.severity] - severityRanking[a.severity])
    .slice(0, 5);

  return (
    <ul className="space-y-3">
      {highRisk.map((incident) => (
        <li key={incident.id} className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">{incident.title}</p>
              <p className="text-xs text-slate-400">{incident.location} · {incident.reference}</p>
            </div>
            <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-300">
              {incident.severity} risk
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-300 line-clamp-2">{incident.description}</p>
        </li>
      ))}
      {highRisk.length === 0 ? (
        <li className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-center text-sm text-slate-400">
          No high risk incidents logged. Keep monitoring to stay ahead of hazards.
        </li>
      ) : null}
    </ul>
  );
}
