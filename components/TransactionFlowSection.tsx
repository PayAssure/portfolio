export default function TransactionFlowSection() {
  return (
    <section id="transaction-flow" className="w-full rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
      <div className="w-full max-w-3xl space-y-4 mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Instant Splits</p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">See Money Split in Real-Time</h2>
        <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">Every transaction is instantly verified, split, and settled. No delays. No manual reconciliation.</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50/80 p-4 shadow-inner sm:p-6 lg:p-8">
        <div className="space-y-6">
          {/* Transaction header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-semibold">Customer Payment</p>
                <p className="text-3xl font-bold text-slate-950 mt-2">KES 10,000</p>
              </div>
              <div className="text-4xl">💳</div>
            </div>
          </div>

          {/* Processing */}
          <div className="flex justify-center">
            <div className="text-2xl text-slate-400">↓</div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-blue-600 p-5 text-white shadow-lg shadow-blue-900/10 sm:p-6">
            <p className="text-xs uppercase tracking-[0.3em] font-semibold">PayAssure Processing Engine</p>
            <p className="text-sm mt-2">Verification • Split • Settlement</p>
          </div>

          {/* Results */}
          <div className="flex justify-center">
            <div className="text-2xl text-slate-400">↓</div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 sm:p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-700 font-semibold">Supplier</p>
              <p className="text-2xl font-bold text-emerald-600 mt-3">KES 5,500</p>
              <p className="text-xs text-emerald-600 mt-2">✓ Instant</p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/80 p-5 sm:p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-blue-700 font-semibold">Duka</p>
              <p className="text-2xl font-bold text-blue-600 mt-3">KES 4,420</p>
              <p className="text-xs text-blue-600 mt-2">✓ Verified</p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 sm:p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-700 font-semibold">PayAssure</p>
              <p className="text-2xl font-bold text-amber-600 mt-3">KES 80</p>
              <p className="text-xs text-amber-600 mt-2">✓ Fee</p>
            </div>
          </div>

          {/* Confirmation */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 text-center sm:p-6">
            <p className="text-sm font-semibold text-emerald-700">✓ Settlements follow the agreed supplier arrangement</p>
          </div>
        </div>
      </div>
    </section>
  )
}
