import Layout from "../../components/Layout";
import { analyzeJournalEntry } from "../../features/ai";

const sample = analyzeJournalEntry({
  content:
    "I feel overwhelmed by revision and I am afraid I will fail if I cannot catch up on time.",
  mood: "stressed",
  history: [
    "Family pressure is high this week.",
    "I stayed up late and still feel behind.",
  ],
});

export default function InsightsPage() {
  return (
    <Layout>
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_18px_70px_rgba(15,23,42,0.08)]">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-700">
            Hidden stress patterns
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">
            Recurring triggers become visible fast.
          </h1>
          <p className="mt-4 text-slate-600">
            MindMate AI can highlight exam anxiety, family pressure, fear of
            failure, poor time management, and burnout signals from your journal
            history.
          </p>
        </div>
        <div className="rounded-3xl bg-slate-950 p-8 text-white shadow-[0_18px_70px_rgba(15,23,42,0.16)]">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Metric label="Stress" value={`${sample.stressScore}%`} />
            <Metric label="Burnout" value={`${sample.burnoutScore}%`} />
            <Metric label="Sentiment" value={`${sample.sentimentScore}%`} />
            <Metric label="Risk" value={sample.riskLevel} />
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-200">
            {sample.summary}
          </p>
        </div>
      </section>
    </Layout>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs uppercase tracking-[0.18em] text-slate-400">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold">{value}</div>
    </div>
  );
}
