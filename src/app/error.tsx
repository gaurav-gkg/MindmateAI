"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
      <div className="rounded-3xl border border-rose-200 bg-white p-8 shadow-[0_18px_70px_rgba(15,23,42,0.08)]">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-rose-600">
          Something went wrong
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-950">
          We could not load this section.
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Try again, or return to the previous screen if the issue persists.
        </p>
        <button
          onClick={reset}
          className="mt-6 rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
