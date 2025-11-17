"use client";

import { useState } from "react";
import type { Incident, IncidentStatus, Severity } from "@/types/ehs";

interface IncidentFormProps {
  initialData?: Incident;
  onSubmit: (payload: Omit<Incident, "id" | "reference" | "correctiveActions"> & { correctiveActions?: string[] }) => Promise<void>;
  onCancel: () => void;
  submitting?: boolean;
}

const severityOptions: Severity[] = ["Low", "Medium", "High", "Critical"];
const statusOptions: IncidentStatus[] = ["Open", "Under Review", "Corrective Action", "Closed"];

export default function IncidentForm({ initialData, onSubmit, onCancel }: IncidentFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: initialData?.title ?? "",
    reportedBy: initialData?.reportedBy ?? "",
    location: initialData?.location ?? "",
    reportedOn: initialData?.reportedOn ?? new Date().toISOString().slice(0, 10),
    severity: initialData?.severity ?? "Medium",
    status: initialData?.status ?? "Open",
    description: initialData?.description ?? "",
    rootCause: initialData?.rootCause ?? ""
  });
  const [error, setError] = useState<string | null>(null);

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
        reportedBy: form.reportedBy,
        location: form.location,
        reportedOn: form.reportedOn,
        severity: form.severity as Severity,
        status: form.status as IncidentStatus,
        description: form.description,
        rootCause: form.rootCause,
        correctiveActions: initialData?.correctiveActions ?? []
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
          <span>Reported By</span>
          <input
            name="reportedBy"
            value={form.reportedBy}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Location</span>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Reported On</span>
          <input
            name="reportedOn"
            type="date"
            value={form.reportedOn}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Severity</span>
          <select
            name="severity"
            value={form.severity}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
            required
          >
            {severityOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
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
      </div>
      <label className="flex flex-col gap-2 text-sm text-slate-200">
        <span>Description</span>
        <textarea
          name="description"
          rows={4}
          value={form.description}
          onChange={handleChange}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
          required
        />
      </label>
      <label className="flex flex-col gap-2 text-sm text-slate-200">
        <span>Root Cause</span>
        <textarea
          name="rootCause"
          rows={3}
          value={form.rootCause}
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
          {submitting ? "Saving..." : initialData ? "Update Incident" : "Create Incident"}
        </button>
      </div>
    </form>
  );
}
