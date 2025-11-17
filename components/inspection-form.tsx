"use client";

import { useState } from "react";
import type { Inspection, InspectionStatus } from "@/types/ehs";

interface InspectionFormProps {
  initialData?: Inspection;
  onSubmit: (payload: Omit<Inspection, "id">) => Promise<void>;
  onCancel: () => void;
}

const statusOptions: InspectionStatus[] = ["Scheduled", "In Progress", "Completed", "Overdue"];

export default function InspectionForm({ initialData, onSubmit, onCancel }: InspectionFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    site: initialData?.site ?? "",
    inspector: initialData?.inspector ?? "",
    scheduledFor: initialData?.scheduledFor ?? new Date().toISOString().slice(0, 10),
    completedOn: initialData?.completedOn ?? "",
    status: initialData?.status ?? "Scheduled",
    focusArea: initialData?.focusArea ?? "",
    findings: initialData?.findings.join("\n") ?? "",
    score: initialData?.score ?? 0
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
        site: form.site,
        inspector: form.inspector,
        scheduledFor: form.scheduledFor,
        completedOn: form.completedOn || undefined,
        status: form.status as InspectionStatus,
        focusArea: form.focusArea,
        findings: form.findings
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        score: Number(form.score ?? 0)
      });
    } catch (err) {
      setError((err as Error).message || "Unable to submit");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Site</span>
          <input
            name="site"
            value={form.site}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Inspector</span>
          <input
            name="inspector"
            value={form.inspector}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Scheduled For</span>
          <input
            type="date"
            name="scheduledFor"
            value={form.scheduledFor}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Completed On</span>
          <input
            type="date"
            name="completedOn"
            value={form.completedOn}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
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
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Score</span>
          <input
            type="number"
            name="score"
            min={0}
            max={100}
            value={form.score}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
          />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm text-slate-200">
        <span>Focus Area</span>
        <input
          name="focusArea"
          value={form.focusArea}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
          required
        />
      </label>
      <label className="flex flex-col gap-2 text-sm text-slate-200">
        <span>Findings (one per line)</span>
        <textarea
          name="findings"
          rows={4}
          value={form.findings}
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
          {submitting ? "Saving..." : initialData ? "Update Inspection" : "Create Inspection"}
        </button>
      </div>
    </form>
  );
}
