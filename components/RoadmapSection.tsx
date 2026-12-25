const roadmap = [
  { phase: 'Phase 1', title: 'Core Settlement', color: 'blue' },
  { phase: 'Phase 2', title: 'Internal Pilot 1', color: 'emerald' },
  { phase: 'Phase 3', title: 'External Additional Pilot', color: 'amber' },
  { phase: 'Phase 4', title: 'Regional Expansion', color: 'purple' },
  { phase: 'Phase 5', title: 'Bank and Financial Institution Integration', color: 'rose' },
]

const colorClasses = {
  blue: 'border-blue-200 bg-blue-50',
  emerald: 'border-emerald-200 bg-emerald-50',
  amber: 'border-amber-200 bg-amber-50',
  purple: 'border-purple-200 bg-purple-50',
  rose: 'border-rose-200 bg-rose-50',
}

const phaseColorText = {
  blue: 'text-blue-600',
  emerald: 'text-emerald-600',
  amber: 'text-amber-600',
  purple: 'text-purple-600',
  rose: 'text-rose-600',
}

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="w-full">
      <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50/70 p-5 shadow-sm sm:p-8 lg:p-10">
        <div className="max-w-4xl space-y-4 border-b border-slate-200 pb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700 sm:text-sm sm:tracking-[0.28em]">Roadmap</p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">A clear growth path from launch to market expansion</h2>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {roadmap.map((item) => (
            <div key={item.phase} className={`rounded-2xl border p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${colorClasses[item.color as keyof typeof colorClasses]}`}>
              <p className={`text-sm uppercase tracking-[0.28em] font-semibold ${phaseColorText[item.color as keyof typeof phaseColorText]}`}>{item.phase}</p>
              <p className="mt-4 text-base font-bold text-slate-950 sm:text-lg">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
