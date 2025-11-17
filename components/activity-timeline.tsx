import type { CorrectiveAction, Incident, Inspection, TrainingEvent } from "@/types/ehs";

interface ActivityTimelineProps {
  incidents: Incident[];
  inspections: Inspection[];
  trainings: TrainingEvent[];
  actions: CorrectiveAction[];
}

type TimelineEntry = {
  id: string;
  type: "Incident" | "Inspection" | "Training" | "Action";
  title: string;
  date: string;
  description: string;
};

export default function ActivityTimeline({ incidents, inspections, trainings, actions }: ActivityTimelineProps) {
  const entries: TimelineEntry[] = [
    ...incidents.map((incident) => ({
      id: incident.id,
      type: "Incident" as const,
      title: incident.title,
      date: incident.reportedOn,
      description: incident.description
    })),
    ...inspections.map((inspection) => ({
      id: inspection.id,
      type: "Inspection" as const,
      title: inspection.site,
      date: inspection.completedOn || inspection.scheduledFor,
      description: inspection.focusArea
    })),
    ...trainings.map((training) => ({
      id: training.id,
      type: "Training" as const,
      title: training.topic,
      date: training.scheduledFor,
      description: `${training.attendees.length} attendees`
    })),
    ...actions.map((action) => ({
      id: action.id,
      type: "Action" as const,
      title: action.title,
      date: action.dueDate,
      description: action.notes ?? "Corrective action"
    }))
  ]
    .filter((entry) => !!entry.date)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 8);

  return (
    <ol className="relative space-y-6 border-l border-slate-800 pl-6">
      {entries.map((entry) => (
        <li key={entry.id} className="relative">
          <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-primary-500 bg-slate-950" />
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-primary-300">{entry.type}</span>
              <span className="text-xs text-slate-400">{new Date(entry.date).toLocaleDateString()}</span>
            </div>
            <h3 className="mt-2 text-sm font-semibold text-white">{entry.title}</h3>
            <p className="mt-1 text-sm text-slate-300">{entry.description}</p>
          </div>
        </li>
      ))}
      {entries.length === 0 ? (
        <li className="text-sm text-slate-400">No recent activity.</li>
      ) : null}
    </ol>
  );
}
