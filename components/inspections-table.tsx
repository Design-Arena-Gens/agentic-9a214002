"use client";

import { format } from "date-fns";
import StatusPill from "@/components/status-pill";
import type { Inspection } from "@/types/ehs";

const toneMap: Record<Inspection["status"], Parameters<typeof StatusPill>[0]["tone"]> = {
  Scheduled: "yellow",
  "In Progress": "blue",
  Completed: "green",
  Overdue: "red"
};

interface InspectionsTableProps {
  inspections: Inspection[];
  onEdit: (inspection: Inspection) => void;
  onDelete: (inspection: Inspection) => void;
}

export default function InspectionsTable({ inspections, onEdit, onDelete }: InspectionsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <table className="min-w-full divide-y divide-slate-800">
        <thead className="bg-slate-900/60 text-xs uppercase tracking-wide text-slate-400">
          <tr>
            <th className="px-4 py-3 text-left">Site</th>
            <th className="px-4 py-3 text-left">Focus</th>
            <th className="px-4 py-3 text-left">Inspector</th>
            <th className="px-4 py-3 text-left">Schedule</th>
            <th className="px-4 py-3 text-left">Score</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 text-sm text-slate-200">
          {inspections.map((inspection) => (
            <tr key={inspection.id} className="bg-slate-950/40">
              <td className="px-4 py-4">
                <div className="font-semibold text-white">{inspection.site}</div>
                <div className="text-xs text-slate-400">{inspection.id.slice(0, 8).toUpperCase()}</div>
              </td>
              <td className="px-4 py-4 text-slate-300">{inspection.focusArea}</td>
              <td className="px-4 py-4 text-slate-300">{inspection.inspector}</td>
              <td className="px-4 py-4 text-slate-300">
                {format(new Date(inspection.scheduledFor), "MMM d, yyyy")}
              </td>
              <td className="px-4 py-4 text-slate-300">{inspection.score || "–"}</td>
              <td className="px-4 py-4">
                <StatusPill value={inspection.status} tone={toneMap[inspection.status]} />
              </td>
              <td className="px-4 py-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(inspection)}
                    className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-primary-500 hover:text-primary-200"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(inspection)}
                    className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1 text-xs text-red-200 hover:bg-red-500/20"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {inspections.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">
                No inspections planned yet. Schedule a walkthrough to get started.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
