export default function ArchitectureSection() {
  const layers = [
    {
      name: 'Layer 3: Supplier Settlement',
      description: 'Settlement from the NCBA Trust to the supplier',
      icon: '💰',
      color: 'bg-amber-50 border-amber-200',
    },
    {
      name: 'Layer 2: Trust Account',
      description: 'Funds held separately in the designated Trust',
      icon: '📊',
      color: 'bg-blue-50 border-blue-200',
    },
    {
      name: 'Layer 1: Instant Settlement',
      description: 'Atomic splits and trust-based payments',
      icon: '⚡',
      color: 'bg-emerald-50 border-emerald-200',
    },
  ]

  return (
    <section id="architecture" className="w-full rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50/80 to-white p-5 shadow-sm sm:p-8 lg:p-10">
      <div className="w-full max-w-3xl space-y-4 mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">3-Layer Foundation</p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-4xl sm:text-5xl">Enterprise Architecture</h2>
        <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">The payment flow covers M-Pesa collection, Trust holding, and supplier settlement.</p>
      </div>

      <div className="space-y-4">
        {layers.map((layer, index) => (
          <div
            key={layer.name}
            className={`rounded-2xl border p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-7 ${layer.color}`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="text-5xl">{layer.icon}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-950 sm:text-2xl">{layer.name}</h3>
                <p className="text-gray-600 mt-2">{layer.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-600 font-semibold mb-4">Enterprise Grade</p>
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-slate-900">99.99% Uptime</p>
            <p className="text-sm text-gray-600 mt-1">Bank-grade infrastructure</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">ISO 27001 Certified</p>
            <p className="text-sm text-gray-600 mt-1">Security & compliance</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Real-time Monitoring</p>
            <p className="text-sm text-gray-600 mt-1">24/7 operational oversight</p>
          </div>
        </div> 
      </div>*/}
    </section>
  )
}
