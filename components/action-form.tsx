"use client";

import { useEffect, useMemo, useState } from "react";
import type { CorrectiveAction, ActionStatus } from "@/types/ehs";

interface ActionFormProps {
  initialData?: CorrectiveAction;
  incidents: { id: string; title: string }[];
  inspections: { id: string; site: string }[];
  trainings: { id: string; topic: string }[];
  onSubmit: (payload: Omit<CorrectiveAction, "id">) => Promise<void>;
  onCancel: () => void;
}

const statusOptions: ActionStatus[] = ["Not Started", "In Progress", "Awaiting Verification", "Completed"];

export default function ActionForm({ initialData, incidents, inspections, trainings, onSubmit, onCancel }: ActionFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const defaultRelatedId =
    initialData?.relatedRecord.id ??
    incidents[0]?.id ??
    inspections[0]?.id ??
    trainings[0]?.id ??
    "";

  const [form, setForm] = useState({
    title: initialData?.title ?? "",
    owner: initialData?.owner ?? "",
    dueDate: initialData?.dueDate ?? new Date().toISOString().slice(0, 10),
    status: initialData?.status ?? "Not Started",
    relatedType: initialData?.relatedRecord.type ?? "Incident",
    relatedId: defaultRelatedId,
    notes: initialData?.notes ?? ""
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({
        title: form.title,
        owner: form.owner,
        dueDate: form.dueDate,
        status: form.status as ActionStatus,
        relatedRecord: {
          type: form.relatedType as CorrectiveAction["relatedRecord"]["type"],
          id: form.relatedId
        },
        notes: form.notes || undefined
      });
    } catch (err) {
      setError((err as Error).message || "Unable to submit");
    } finally {
      setSubmitting(false);
    }
  };

  const relatedOptions = useMemo(() => {
    if (form.relatedType === "Incident") {
      return incidents.map((item) => ({ id: item.id, label: item.title }));
    }
    if (form.relatedType === "Inspection") {
      return inspections.map((item) => ({ id: item.id, label: item.site }));
    }
    return trainings.map((item) => ({ id: item.id, label: item.topic }));
  }, [form.relatedType, incidents, inspections, trainings]);

  useEffect(() => {
    if (relatedOptions.length === 0) return;
    if (!relatedOptions.find((option) => option.id === form.relatedId)) {
      setForm((prev) => ({ ...prev, relatedId: relatedOptions[0].id }));
    }
  }, [relatedOptions, form.relatedId]);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Title</span>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Owner</span>
          <input
            name="owner"
            value={form.owner}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Due Date</span>
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Status</span>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
            required
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Linked Record Type</span>
          <select
            name="relatedType"
            value={form.relatedType}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
          >
            <option value="Incident">Incident</option>
            <option value="Inspection">Inspection</option>
            <option value="Training">Training</option>
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Linked Record</span>
          <select
            name="relatedId"
            value={form.relatedId}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
            required
          >
            {relatedOptions.length === 0 ? (
              <option value="" disabled>
                No records available
              </option>
            ) : null}
            {relatedOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm text-slate-200">
        <span>Notes</span>
        <textarea
          name="notes"
          rows={3}
          value={form.notes}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
        />
      </label>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:bg-slate-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-primary-600 px-5 py-2 text-sm font-semibold text-white hover:bg-primary-500 disabled:cursor-not-allowed disabled:bg-slate-700"
        >
          {submitting ? "Saving..." : initialData ? "Update Action" : "Create Action"}
        </button>
      </div>
    </form>
  );
}
