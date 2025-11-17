"use client";

import { format } from "date-fns";
import StatusPill from "@/components/status-pill";
import type { CorrectiveAction } from "@/types/ehs";

const toneMap: Record<CorrectiveAction["status"], Parameters<typeof StatusPill>[0]["tone"]> = {
  "Not Started": "slate",
  "In Progress": "blue",
  "Awaiting Verification": "yellow",
  Completed: "green"
};

interface ActionsTableProps {
  actions: CorrectiveAction[];
  onEdit: (action: CorrectiveAction) => void;
  onDelete: (action: CorrectiveAction) => void;
}

export default function ActionsTable({ actions, onEdit, onDelete }: ActionsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <table className="min-w-full divide-y divide-slate-800">
        <thead className="bg-slate-900/60 text-xs uppercase tracking-wide text-slate-400">
          <tr>
            <th className="px-4 py-3 text-left">Action</th>
            <th className="px-4 py-3 text-left">Owner</th>
            <th className="px-4 py-3 text-left">Due</th>
            <th className="px-4 py-3 text-left">Linked To</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 text-sm text-slate-200">
          {actions.map((action) => (
            <tr key={action.id} className="bg-slate-950/40">
              <td className="px-4 py-4">
                <div className="font-semibold text-white">{action.title}</div>
                <div className="text-xs text-slate-400">{action.notes ?? "No notes"}</div>
              </td>
              <td className="px-4 py-4 text-slate-300">{action.owner}</td>
              <td className="px-4 py-4 text-slate-300">
                {format(new Date(action.dueDate), "MMM d, yyyy")}
              </td>
              <td className="px-4 py-4 text-slate-300">
                {action.relatedRecord.type} · {action.relatedRecord.id.slice(0, 8).toUpperCase()}
              </td>
              <td className="px-4 py-4">
                <StatusPill value={action.status} tone={toneMap[action.status]} />
              </td>
              <td className="px-4 py-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(action)}
                    className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-primary-500 hover:text-primary-200"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(action)}
                    className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1 text-xs text-red-200 hover:bg-red-500/20"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {actions.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-400">
                No corrective actions assigned. Create an action to close the loop on risk.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
