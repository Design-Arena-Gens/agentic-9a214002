"use client";

import { format } from "date-fns";
import StatusPill from "@/components/status-pill";
import type { TrainingEvent } from "@/types/ehs";

const toneMap: Record<TrainingEvent["status"], Parameters<typeof StatusPill>[0]["tone"]> = {
  Planned: "blue",
  "In Progress": "yellow",
  Completed: "green",
  "Past Due": "red"
};

interface TrainingsTableProps {
  trainings: TrainingEvent[];
  onEdit: (training: TrainingEvent) => void;
  onDelete: (training: TrainingEvent) => void;
}

export default function TrainingsTable({ trainings, onEdit, onDelete }: TrainingsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <table className="min-w-full divide-y divide-slate-800">
        <thead className="bg-slate-900/60 text-xs uppercase tracking-wide text-slate-400">
          <tr>
            <th className="px-4 py-3 text-left">Topic</th>
            <th className="px-4 py-3 text-left">Facilitator</th>
            <th className="px-4 py-3 text-left">Schedule</th>
            <th className="px-4 py-3 text-left">Location</th>
            <th className="px-4 py-3 text-left">Attendees</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 text-sm text-slate-200">
          {trainings.map((training) => (
            <tr key={training.id} className="bg-slate-950/40">
              <td className="px-4 py-4">
                <div className="font-semibold text-white">{training.topic}</div>
                <div className="text-xs text-slate-400">{training.certification ?? "General competency"}</div>
              </td>
              <td className="px-4 py-4 text-slate-300">{training.facilitator}</td>
              <td className="px-4 py-4 text-slate-300">
                {format(new Date(training.scheduledFor), "MMM d, yyyy")}
              </td>
              <td className="px-4 py-4 text-slate-300">{training.location}</td>
              <td className="px-4 py-4 text-slate-300">{training.attendees.join(", ")}</td>
              <td className="px-4 py-4">
                <StatusPill value={training.status} tone={toneMap[training.status]} />
              </td>
              <td className="px-4 py-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(training)}
                    className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-primary-500 hover:text-primary-200"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(training)}
                    className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1 text-xs text-red-200 hover:bg-red-500/20"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {trainings.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">
                No training events scheduled. Create one to launch your program.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
