export default function TrustScoreSection() {
  const benefits = [
    { label: 'Less Cash Handling', icon: '📉' },
    { label: 'Clear Payment Status', icon: '💳' },
    { label: 'Payment Records', icon: '⚡' },
    { label: 'SMS Confirmation', icon: '⭐' },
  ]

  return (
    <section id="trust-score" className="w-full rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
      <div className="w-full max-w-4xl space-y-3 mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Pilot 1 Dashboard</p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">Payment Visibility: Clear Payment Records</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        {/* Score Card */}
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600 font-semibold">Payment Visibility</p>
            
            {/* Circular Progress */}
            <div className="mt-8 flex justify-center">
              <div className="relative h-44 w-44 sm:h-48 sm:w-48">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
                  <circle cx="80" cy="80" r="70" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="#1e4ed8"
                    strokeWidth="8"
                    strokeDasharray={`${2 * 3.14159 * 70} ${2 * 3.14159 * 70}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-5xl font-bold text-blue-600">100</div>
                  <p className="text-xs text-slate-600 mt-1">Verified</p>
                </div>
              </div>
            </div>

            <p className="mt-8 text-sm text-gray-600">Based on M-Pesa collection and Trust settlement records</p>
          </div>
        </div>

        {/* Benefits */}
        <div className="space-y-4">
          <p className="text-lg font-semibold text-slate-950 mb-6">Pilot 1 Benefits</p>
          {benefits.map((benefit) => (
            <div key={benefit.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-md sm:p-6">
              <div className="flex items-start gap-4">
                <div className="text-3xl">{benefit.icon}</div>
                <div>
                  <p className="font-semibold text-slate-950">{benefit.label}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {benefit.label === 'Less Cash Handling' && 'Remove the need to carry and reconcile cash'}
                  </p>
                  <p className="text-sm text-gray-600">
                    {benefit.label === 'Clear Payment Status' && 'View duka payment status and settlement records'}
                  </p>
                  <p className="text-sm text-gray-600">
                    {benefit.label === 'Payment Records' && 'Show M-Pesa proof and Trust settlement activity'}
                  </p>
                  <p className="text-sm text-gray-600">
                    {benefit.label === 'SMS Confirmation' && 'Receive payment confirmation by SMS'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
