export default function EcosystemSection() {
  return (
    <section id="ecosystem" className="w-full rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
      <div className="w-full max-w-3xl space-y-4 mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Supply Chain Ecosystem</p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">PayAssure at the Center</h2>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50/70 p-4 shadow-inner sm:p-6 lg:p-8">
        {/* Central PayAssure */}
        <div className="flex justify-center mb-12">
          <div className="w-full rounded-2xl border border-blue-600 bg-gradient-to-br from-blue-700 to-blue-600 p-6 text-center text-white shadow-lg shadow-blue-900/15 sm:w-72 sm:p-8">
            <div className="text-4xl mb-3">🔄</div>
            <h3 className="text-xl font-bold">PayAssure</h3>
            <p className="text-sm text-blue-100 mt-2">Collections and Settlement</p>
          </div>
        </div>

        {/* Four sides */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Suppliers */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 transition hover:shadow-md sm:p-7">
            <div className="text-3xl mb-3">🏭</div>
            <h3 className="text-xl font-bold text-slate-950 mb-2">Suppliers</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Settled according to agreement</li>
              <li>✓ Clear M-Pesa payment collection</li>
              <li>✓ Clear settlement records</li>
              <li>✓ Transparent payment tracking</li>
            </ul>
          </div>

          {/* Dukas */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/80 p-5 transition hover:shadow-md sm:p-7">
            <div className="text-3xl mb-3">🏪</div>
            <h3 className="text-xl font-bold text-slate-950 mb-2">Dukas</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Immediate payment proof</li>
              <li>✓ No cash handling to pay suppliers</li>
              <li>✓ Real-time cash flow visibility</li>
              <li>✓ Clear supplier settlement proof</li>
            </ul>
          </div>

          {/* Banks */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 transition hover:shadow-md sm:p-7">
            <div className="text-3xl mb-3">🏦</div>
            <h3 className="text-xl font-bold text-slate-950 mb-2">Banks</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Verified transaction data</li>
              <li>✓ Clear audit records</li>
              <li>✓ Trust settlement records</li>
              <li>✓ Trust account visibility</li>
            </ul>
          </div>

          {/* Enterprises */}
          <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-5 transition hover:shadow-md sm:p-7">
            <div className="text-3xl mb-3">🏢</div>
            <h3 className="text-xl font-bold text-slate-950 mb-2">Pilot 1 Participants</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Collection and settlement visibility</li>
              <li>✓ M-Pesa payment records</li>
              <li>✓ Risk monitoring & compliance</li>
              <li>✓ Pilot application support</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
