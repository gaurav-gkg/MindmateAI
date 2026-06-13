import Link from "next/link";
import Header from "../components/Header";

export default function Home() {
  return (
    <main className="space-y-6">
      <Header />
      <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/85 p-8 shadow-[0_30px_100px_rgba(15,23,42,0.12)] backdrop-blur sm:p-10">
          <div className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] text-sky-700">
            Calm, premium exam support
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Track stress, prevent burnout, and stay emotionally steady during
            high-pressure prep.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            MindMate AI helps students preparing for JEE, NEET, UPSC, CAT, GATE,
            and CUET notice hidden stress patterns, receive personalized
            guidance, and keep a consistent wellness rhythm.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/journal"
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Start journal
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Open dashboard
            </Link>
            <Link
              href="/coach"
              className="rounded-full border border-sky-200 bg-sky-50 px-5 py-3 text-sm font-medium text-sky-800 transition hover:bg-sky-100"
            >
              Talk to coach
            </Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              ["Mood journal", "Daily check-ins with emotion scoring"],
              [
                "Stress detection",
                "Exam anxiety, pressure, and burnout patterns",
              ],
              ["Adaptive plans", "Study breaks, breathing, and sleep resets"],
            ].map(([title, description]) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="text-sm font-semibold text-slate-900">
                  {title}
                </div>
                <div className="mt-1 text-sm leading-6 text-slate-600">
                  {description}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-900/5 bg-slate-950 p-8 text-white shadow-[0_30px_100px_rgba(15,23,42,0.18)]">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
            Today&apos;s snapshot
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              ["Mood trend", "Stable"],
              ["Burnout risk", "Moderate"],
              ["Focus score", "72%"],
              ["Sleep target", "7.5h"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="text-xs uppercase tracking-[0.18em] text-slate-400">
                  {label}
                </div>
                <div className="mt-2 text-lg font-semibold">{value}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200">
            Hidden stress pattern: late-night revision, rising self-doubt, and
            family pressure before mock tests.
          </div>
        </div>
      </section>
    </main>
  );
}
