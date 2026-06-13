import Layout from "../../components/Layout";

export default function PlansPage() {
  return (
    <Layout>
      <section className="grid gap-6 lg:grid-cols-3">
        <PlanCard
          title="Study rhythm"
          items={[
            "45-minute focus blocks",
            "10-minute recovery breaks",
            "One review block at night",
          ]}
        />
        <PlanCard
          title="Reset routine"
          items={[
            "Box breathing",
            "Short walk",
            "Water check",
            "Phone-free wind-down",
          ]}
        />
        <PlanCard
          title="Sleep support"
          items={[
            "Fixed bedtime",
            "Lower light after 9 PM",
            "No last-minute revision sprint",
          ]}
        />
      </section>
    </Layout>
  );
}

function PlanCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_70px_rgba(15,23,42,0.08)]">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm text-slate-600">
        {items.map((item) => (
          <li key={item} className="rounded-2xl bg-slate-50 px-4 py-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
