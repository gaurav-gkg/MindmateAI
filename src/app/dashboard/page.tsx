import Layout from "../../components/Layout";
import MoodChart from "../../features/dashboard/components/MoodChart";

export default function DashboardPage() {
  const mock = [
    { date: "Mon", moodScore: 70 },
    { date: "Tue", moodScore: 60 },
    { date: "Wed", moodScore: 50 },
    { date: "Thu", moodScore: 40 },
    { date: "Fri", moodScore: 60 },
  ];

  return (
    <Layout>
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[2rem] border border-white/60 bg-white/90 p-6 shadow-[0_30px_100px_rgba(15,23,42,0.10)] backdrop-blur">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-700">Analytics dashboard</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Mood, stress, and burnout trends in one place.</h2>
            </div>
            <div className="rounded-2xl bg-slate-950 px-4 py-3 text-right text-white">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Burnout risk</div>
              <div className="mt-1 text-2xl font-semibold">42%</div>
            </div>
          </div>

          <div className="mt-6">
            <MoodChart data={mock} />
          </div>
        </div>

        <div className="space-y-4">
          {[
            ['Trigger frequency', 'Family pressure and fear of failure appear most often this week.'],
            ['Focus trend', 'Slight drop on heavy revision days suggests recovery blocks are needed.'],
            ['Weekly report', 'Stress climbed before the mock test and then eased after rest.'],
          ].map(([title, body]) => (
            <div key={title} className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_18px_70px_rgba(15,23,42,0.08)]">
              <h3 className="text-base font-semibold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
