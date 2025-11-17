"use client";

import { format } from "date-fns";
import StatusPill from "@/components/status-pill";
import type { Incident } from "@/types/ehs";

const severityTone: Record<Incident["severity"], Parameters<typeof StatusPill>[0]["tone"]> = {
  Low: "green",
  Medium: "yellow",
  High: "orange",
  Critical: "red"
};

const statusTone: Record<Incident["status"], Parameters<typeof StatusPill>[0]["tone"]> = {
  Open: "orange",
  "Under Review": "yellow",
  "Corrective Action": "blue",
  Closed: "green"
};

interface IncidentsTableProps {
  incidents: Incident[];
  onEdit: (incident: Incident) => void;
  onDelete: (incident: Incident) => void;
}

export default function IncidentsTable({ incidents, onEdit, onDelete }: IncidentsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <table className="min-w-full divide-y divide-slate-800">
        <thead className="bg-slate-900/60">
          <tr className="text-xs uppercase tracking-wide text-slate-400">
            <th className="px-4 py-3 text-left">Incident</th>
            <th className="px-4 py-3 text-left">Location</th>
            <th className="px-4 py-3 text-left">Severity</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Reported</th>
            <th className="px-4 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {incidents.map((incident) => (
            <tr key={incident.id} className="bg-slate-950/40 text-sm text-slate-200">
              <td className="px-4 py-4">
                <div className="font-semibold text-white">{incident.title}</div>
                <div className="text-xs text-slate-400">{incident.reference} · {incident.reportedBy}</div>
              </td>
              <td className="px-4 py-4 text-slate-300">{incident.location}</td>
              <td className="px-4 py-4">
                <StatusPill value={incident.severity} tone={severityTone[incident.severity]} />
              </td>
              <td className="px-4 py-4">
                <StatusPill value={incident.status} tone={statusTone[incident.status]} />
              </td>
              <td className="px-4 py-4 text-slate-300">
                {format(new Date(incident.reportedOn), "MMM d, yyyy")}
              </td>
              <td className="px-4 py-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(incident)}
                    className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-primary-500 hover:text-primary-200"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(incident)}
                    className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1 text-xs text-red-200 hover:bg-red-500/20"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {incidents.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-400">
                No incidents logged yet. Start by creating a new record.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
