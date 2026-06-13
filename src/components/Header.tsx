import Link from "next/link";

export default function Header() {
  return (
    <header className="flex flex-col gap-4 rounded-3xl border border-white/60 bg-white/75 px-5 py-4 shadow-[0_14px_50px_rgba(15,23,42,0.08)] backdrop-blur md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-400 to-emerald-300 shadow-lg shadow-sky-200" />
        <div>
          <div className="text-lg font-semibold tracking-tight text-slate-950">
            MindMate AI
          </div>
          <div className="text-sm text-slate-500">
            Mental wellness for exam prep
          </div>
        </div>
      </div>
      <nav className="flex flex-wrap gap-2 text-sm">
        <Link
          href="/"
          className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          Home
        </Link>
        <Link
          href="/journal"
          className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          Journal
        </Link>
        <Link
          href="/dashboard"
          className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          Dashboard
        </Link>
        <Link
          href="/coach"
          className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          Coach
        </Link>
        <Link
          href="/plans"
          className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          Plans
        </Link>
        <Link
          href="/insights"
          className="rounded-full px-4 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          Insights
        </Link>
      </nav>
    </header>
  );
}
