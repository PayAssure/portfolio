const features = [
  'Payment Orchestration',
  'Settlement Tracking',
  'Payment Visibility',

  'Batch Tracking',
  'Risk Monitoring',
  'Compliance',
]

const featureDetails: Record<string, string> = {
  'Payment Orchestration': 'Clear M-Pesa collection records and settlement tracking.',
  'Settlement Tracking': 'Agreed daily and real-time settlement records.',
  'Payment Visibility': 'Who paid, who has not paid, and settlement status.',

  'Batch Tracking': 'Product-level and batch-level visibility.',
  'Risk Monitoring': 'Alerts and fraud detection.',
  Compliance: 'Audit trails and regulatory support.',
}

export default function FeaturesSection() {
  return (
    <section id="features" className="w-full rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50/80 to-slate-50 p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="w-full">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Pilot 1 Capabilities</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Built for clear collections and settlement</h2>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {features.map((feature) => (
          <div key={feature} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-6">
            <h3 className="text-base font-bold text-slate-950 sm:text-lg">{feature}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{featureDetails[feature]}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
