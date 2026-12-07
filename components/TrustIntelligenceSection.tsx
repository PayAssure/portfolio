const intelligenceItems = [
  { title: 'Payment Visibility', detail: 'A score built from payment history, behaviour and risk patterns.', color: 'blue' },
  { title: 'Collection Tracking', detail: 'Operational reliability backed by real-time data.', color: 'emerald' },
  { title: 'Risk Monitoring', detail: 'Alerts for anomalies, delays, and payment gaps.', color: 'amber' },
  { title: 'Settlement Records', detail: 'A composite view of liquidity, inventory, and trust.', color: 'purple' },
  { title: 'SMS Proof', detail: 'Payment confirmation for both duka and supplier.', color: 'rose' },
]

const colorClasses = {
  blue: 'border-blue-200 bg-blue-50',
  emerald: 'border-emerald-200 bg-emerald-50',
  amber: 'border-amber-200 bg-amber-50',
  purple: 'border-purple-200 bg-purple-50',
  rose: 'border-rose-200 bg-rose-50',
}

export default function TrustIntelligenceSection() {
  return (
    <section id="intelligence" className="w-full">
      <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50/70 p-5 shadow-sm sm:p-8 lg:p-10">
        <div className="max-w-4xl space-y-4 border-b border-slate-200 pb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Supply Chain Intelligence</p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">PayAssure creates a digital financial identity for your business</h2>
          <p className="text-base leading-7 text-slate-600">Transaction data is used to show who paid, who has not paid, and which settlements have completed.</p>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {intelligenceItems.map((item) => (
            <div key={item.title} className={`rounded-2xl border p-5 text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${colorClasses[item.color as keyof typeof colorClasses]}`}>
              <h3 className="font-bold text-sm">{item.title}</h3>
              <p className="mt-3 text-xs text-gray-600 leading-5">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
