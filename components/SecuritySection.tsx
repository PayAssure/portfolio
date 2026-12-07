const securityItems = [
  { title: 'Data Security', detail: 'AES-256 encryption', color: 'emerald' },
  { title: 'Access Control', detail: 'Role-based permissions', color: 'blue' },
  { title: 'Audit Trails', detail: 'Immutable records', color: 'purple' },
  { title: 'Regulatory Compliance', detail: 'ODPC alignment', color: 'amber' },
  { title: 'Settlement Monitoring', detail: 'Real-time tracking', color: 'rose' },
]

const colorClasses = {
  emerald: 'border-emerald-200 bg-emerald-50',
  blue: 'border-blue-200 bg-blue-50',
  purple: 'border-purple-200 bg-purple-50',
  amber: 'border-amber-200 bg-amber-50',
  rose: 'border-rose-200 bg-rose-50',
}

export default function SecuritySection() {
  return (
    <section id="security" className="w-full">
      <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50/70 p-5 shadow-sm sm:p-8 lg:p-10">
        <div className="max-w-4xl space-y-4 border-b border-slate-200 pb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700 sm:text-sm sm:tracking-[0.28em]">Enterprise Security</p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Bank-grade controls for payments and data</h2>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {securityItems.map((item) => (
            <div key={item.title} className={`rounded-2xl border p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${colorClasses[item.color as keyof typeof colorClasses]}`}>
              <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm text-gray-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
