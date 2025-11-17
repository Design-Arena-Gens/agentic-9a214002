import classNames from "classnames";

type ColorVariant = "slate" | "green" | "yellow" | "red" | "blue" | "orange";

const palette: Record<ColorVariant, string> = {
  slate: "bg-slate-500/10 text-slate-200 border border-slate-500/30",
  green: "bg-green-500/10 text-green-200 border border-green-500/30",
  yellow: "bg-yellow-500/10 text-yellow-200 border border-yellow-500/30",
  red: "bg-red-500/10 text-red-200 border border-red-500/30",
  blue: "bg-blue-500/10 text-blue-200 border border-blue-500/30",
  orange: "bg-orange-500/10 text-orange-200 border border-orange-500/30"
};

export default function StatusPill({ value, tone = "slate" }: { value: string; tone?: ColorVariant }) {
  return (
    <span className={classNames("inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium", palette[tone])}>
      <span className="h-2 w-2 rounded-full bg-current" />
      {value}
    </span>
  );
}
