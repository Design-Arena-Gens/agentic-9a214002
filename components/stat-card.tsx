interface StatCardProps {
  label: string;
  value: string | number;
  change?: {
    trend: "up" | "down" | "steady";
    value: string;
  };
  description?: string;
  accent?: "primary" | "success" | "warning" | "danger";
}

const accents: Record<NonNullable<StatCardProps["accent"]>, string> = {
  primary: "bg-primary-500/10 text-primary-200 border-primary-500/40",
  success: "bg-success/10 text-success/80 border-success/40",
  warning: "bg-warning/10 text-warning/80 border-warning/40",
  danger: "bg-danger/10 text-danger/80 border-danger/40"
};

export default function StatCard({ label, value, change, description, accent = "primary" }: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-sm shadow-slate-900/30">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wide text-slate-400">{label}</span>
        {change ? (
          <span
            className={`rounded-full border px-2 py-1 text-xs font-semibold ${accents[accent]}`}
          >
            {change.trend === "up" ? "▲" : change.trend === "down" ? "▼" : "◆"} {change.value}
          </span>
        ) : null}
      </div>
      <div className="mt-3 text-3xl font-semibold text-white">{value}</div>
      {description ? <p className="mt-3 text-sm text-slate-400">{description}</p> : null}
    </div>
  );
}
