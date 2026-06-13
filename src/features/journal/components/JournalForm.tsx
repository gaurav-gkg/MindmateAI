"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { JournalEntrySchema, JournalEntry } from "../schema";
import { useState } from "react";

export default function JournalForm({
  onSubmit,
}: {
  onSubmit: (v: JournalEntry) => Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JournalEntry>({ resolver: zodResolver(JournalEntrySchema) });
  const [loading, setLoading] = useState(false);

  async function submit(data: JournalEntry) {
    setLoading(true);
    try {
      await onSubmit(data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">
          How are you feeling?
        </label>
        <select
          {...register("mood")}
          className="mt-1 w-full rounded-md border px-3 py-2"
        >
          <option value="neutral">Neutral</option>
          <option value="happy">Happy</option>
          <option value="very_happy">Very happy</option>
          <option value="sad">Sad</option>
          <option value="very_sad">Very sad</option>
          <option value="anxious">Anxious</option>
          <option value="stressed">Stressed</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Journal</label>
        <textarea
          {...register("content")}
          rows={6}
          className="mt-1 w-full rounded-md border p-3"
        />
        {errors.content && (
          <p className="text-sm text-red-600">
            {String(errors.content.message)}
          </p>
        )}
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-primary px-4 py-2 text-white"
        >
          {loading ? "Saving..." : "Save Entry"}
        </button>
      </div>
    </form>
  );
}
