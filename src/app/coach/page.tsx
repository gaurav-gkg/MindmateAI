import Layout from "../../components/Layout";

export default function CoachPage() {
  return (
    <Layout>
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_18px_70px_rgba(15,23,42,0.08)]">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-700">
            AI Wellness Coach
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">
            Personalized support for pressure, doubt, and focus.
          </h1>
          <p className="mt-4 max-w-xl text-slate-600">
            The coach endpoint can generate coping strategies, motivation
            nudges, and short emotional reset plans tailored to your current
            study stress.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-700">
            <p>• Anxiety management for pre-exam spirals</p>
            <p>• Focus recovery after distraction or fatigue</p>
            <p>• Motivation prompts when self-doubt spikes</p>
            <p>• Positive reinforcement without toxic pressure</p>
          </div>
        </div>
        <div className="rounded-3xl bg-slate-950 p-8 text-white shadow-[0_18px_70px_rgba(15,23,42,0.16)]">
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">
            Ready responses
          </p>
          <div className="mt-5 space-y-4 text-sm leading-6 text-slate-200">
            <blockquote className="rounded-2xl border border-white/10 bg-white/5 p-4">
              Take one deep breath, choose one chapter, and reduce the task
              until it feels possible again.
            </blockquote>
            <blockquote className="rounded-2xl border border-white/10 bg-white/5 p-4">
              Your pace matters more than a perfect day. Consistency is the win.
            </blockquote>
            <blockquote className="rounded-2xl border border-white/10 bg-white/5 p-4">
              If pressure feels too heavy, tell someone you trust before the
              stress compounds.
            </blockquote>
          </div>
        </div>
      </section>
    </Layout>
  );
}
