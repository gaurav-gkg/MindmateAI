"use client";

import { useState } from "react";
import JournalForm from "./JournalForm";
import VoiceJournalButton from "./VoiceJournalButton";
import type { JournalEntry } from "../schema";

type AnalysisPayload = {
  analysis: {
    emotion: string;
    sentimentScore: number;
    stressScore: number;
    burnoutScore: number;
    riskLevel: string;
    triggers: string[];
    summary: string;
    copingActions: string[];
  };
  crisis: {
    crisisDetected: boolean;
    severity: string;
    explanation: string;
    safeResponse: string;
    resources: string[];
  };
  wellnessPlan: {
    studySchedule: string[];
    breakSchedule: string[];
    breathingExercises: string[];
    meditation: string[];
    sleepPlan: string[];
    reminders: string[];
  };
  aiInsight: string;
};

export default function JournalWorkspace() {
  const [result, setResult] = useState<AnalysisPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(entry: JournalEntry) {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...entry, history: [] }),
      });
      const json = (await response.json()) as AnalysisPayload & {
        error?: string;
      };
      if (!response.ok)
        throw new Error(json.error ?? "Unable to analyze entry");
      setResult(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
      <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="mb-5">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-700">
            Daily check-in
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">
            Write what is on your mind
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Track mood, surface hidden stress triggers, and get calm guidance
            back in seconds.
          </p>
        </div>
        <div className="mb-4">
          <VoiceJournalButton />
        </div>
        <JournalForm onSubmit={handleSubmit} />
        {loading && (
          <p className="mt-4 text-sm text-slate-500">Analyzing your entry...</p>
        )}
        {error && (
          <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </p>
        )}
      </div>

      <aside className="space-y-4 rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_20px_80px_rgba(15,23,42,0.18)]">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
            Wellness intelligence
          </p>
          <h3 className="mt-2 text-xl font-semibold">What the AI returns</h3>
        </div>

        {result ? (
          <>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Stat label="Stress" value={`${result.analysis.stressScore}%`} />
              <Stat
                label="Burnout"
                value={`${result.analysis.burnoutScore}%`}
              />
              <Stat
                label="Sentiment"
                value={`${result.analysis.sentimentScore}%`}
              />
              <Stat label="Risk" value={result.analysis.riskLevel} />
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
                AI insight
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                {result.aiInsight}
              </p>
            </div>

            {result.crisis.crisisDetected ? (
              <div className="rounded-2xl border border-amber-300/30 bg-amber-400/10 p-4 text-amber-50">
                <p className="font-medium">Safety alert</p>
                <p className="mt-2 text-sm leading-6">
                  {result.crisis.safeResponse}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-amber-50/90">
                  {result.crisis.resources.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4 text-emerald-50">
                <p className="font-medium">No crisis language detected</p>
                <p className="mt-2 text-sm leading-6">
                  {result.analysis.summary}
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
                Adaptive plan
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                {result.wellnessPlan.reminders.slice(0, 3).map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300">
            Your latest emotional pattern, burnout risk, and coping steps will
            appear here after you save a journal entry.
          </div>
        )}
      </aside>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
      <div className="text-xs uppercase tracking-[0.18em] text-slate-400">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold">{value}</div>
    </div>
  );
}
