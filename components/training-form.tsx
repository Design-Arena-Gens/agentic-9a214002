"use client";

import { useState } from "react";
import type { TrainingEvent, TrainingStatus } from "@/types/ehs";

interface TrainingFormProps {
  initialData?: TrainingEvent;
  onSubmit: (payload: Omit<TrainingEvent, "id">) => Promise<void>;
  onCancel: () => void;
}

const statusOptions: TrainingStatus[] = ["Planned", "In Progress", "Completed", "Past Due"];

export default function TrainingForm({ initialData, onSubmit, onCancel }: TrainingFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    topic: initialData?.topic ?? "",
    facilitator: initialData?.facilitator ?? "",
    scheduledFor: initialData?.scheduledFor ?? new Date().toISOString().slice(0, 10),
    location: initialData?.location ?? "",
    status: initialData?.status ?? "Planned",
    attendees: initialData?.attendees.join(", ") ?? "",
    certification: initialData?.certification ?? ""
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
        topic: form.topic,
        facilitator: form.facilitator,
        scheduledFor: form.scheduledFor,
        location: form.location,
        status: form.status as TrainingStatus,
        attendees: form.attendees
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        certification: form.certification || undefined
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
          <span>Topic</span>
          <input
            name="topic"
            value={form.topic}
            onChange={handleChange}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Facilitator</span>
          <input
            name="facilitator"
            value={form.facilitator}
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
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span>Attendees</span>
          <input
            name="attendees"
            value={form.attendees}
            onChange={handleChange}
            placeholder="Separate with commas"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
            required
          />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm text-slate-200">
        <span>Certification</span>
        <input
          name="certification"
          value={form.certification}
          onChange={handleChange}
          placeholder="Optional"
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
          {submitting ? "Saving..." : initialData ? "Update Training" : "Create Training"}
        </button>
      </div>
    </form>
  );
}
