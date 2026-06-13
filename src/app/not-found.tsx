import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-700">
        Page not found
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-950">
        This route does not exist.
      </h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Return to the dashboard or start a new journal entry.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white"
        >
          Home
        </Link>
        <Link
          href="/journal"
          className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700"
        >
          Journal
        </Link>
      </div>
    </div>
  );
}
