import Layout from "../../components/Layout";

export default function SafetyPage() {
  return (
    <Layout>
      <section className="rounded-3xl border border-amber-200 bg-amber-50 p-8 shadow-[0_18px_70px_rgba(15,23,42,0.06)]">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-amber-700">
          Crisis support
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Immediate support replaces AI advice when language turns urgent.
        </h1>
        <p className="mt-4 max-w-2xl text-slate-700">
          When harmful or crisis-related language is detected, MindMate AI
          should stop normal coaching and show de-escalation guidance, trusted
          contacts, and local emergency resources.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <SupportCard
            title="Trusted contact"
            text="Call or message someone who can stay with you now."
          />
          <SupportCard
            title="Professional help"
            text="Use a counselor, doctor, or crisis hotline in your region."
          />
          <SupportCard
            title="Reduce stimulation"
            text="Put the phone down, dim the room, and breathe slowly."
          />
          <SupportCard
            title="Do not stay alone"
            text="Move toward people or a public place if possible."
          />
        </div>
      </section>
    </Layout>
  );
}

function SupportCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-white p-5">
      <h2 className="font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">{text}</p>
    </div>
  );
}
