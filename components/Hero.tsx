export default function Hero() {
  return (
    <section className="relative isolate mt-2 grid w-full items-center gap-8 overflow-hidden rounded-[2rem] border border-blue-100 bg-gradient-to-br from-white via-white to-blue-50/70 px-5 py-8 shadow-sm sm:px-8 sm:py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:px-12 lg:py-14 xl:gap-12">
      <div className="w-full space-y-6 xl:space-y-8">
        <div className="w-full space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600 sm:text-sm sm:tracking-[0.32em]">PayAssure</p>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl 2xl:text-6xl">Get paid on time. Pay suppliers on time.</h1>
          <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">For suppliers and dukas in Kenya. Collect via M-Pesa Paybill. Settle via NCBA Trust. No cash. No chasing. No lost payments.</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <a href="#contact" className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 xl:px-8 xl:py-4 xl:text-base">I Am A Supplier - Join Pilot 1</a>
          <a href="#how-it-works" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-blue-200 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 xl:px-8 xl:py-4 xl:text-base">I Am A Duka - How It Works</a>
        </div>

        <p className="rounded-2xl border border-emerald-200 bg-emerald-50/90 px-5 py-4 text-sm leading-6 font-semibold text-emerald-900">PayAssure never holds your money. All funds settle to an NCBA Trust Account.</p>

        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-xl shadow-slate-900/5 backdrop-blur sm:p-6 xl:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-900 px-4 py-4 text-white sm:p-5 xl:p-6">
              <div className="text-xs uppercase tracking-[0.3em] text-slate-400 font-semibold">M-Pesa Collection</div>
              <div className="mt-6 space-y-4 text-sm font-semibold">
                <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold">D</span>Duka pays by Paybill</div>
                <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500 text-xs font-bold">T</span>Money settles to Trust</div>
              </div>
            </div>
            <div className="rounded-xl bg-slate-100/50 px-4 py-4 sm:p-5 xl:p-6">
              <div className="text-xs uppercase tracking-[0.3em] text-slate-600 font-semibold">Payment Proof</div>
              <div className="mt-6 rounded-lg bg-white p-4 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">Both sides see every payment.</p>
                <div className="mt-4 space-y-2 text-xs text-gray-600"><p>• M-Pesa code</p><p>• Duka name and amount</p><p>• SMS confirmation</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-6 text-white shadow-xl shadow-slate-900/15 sm:p-6 xl:p-10">
        <div className="text-xs uppercase tracking-[0.3em] text-emerald-400 font-semibold">Payment Flow</div>
        <div className="mt-5 space-y-3 xl:mt-8 xl:space-y-4">
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-3 sm:p-4 xl:p-5"><p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-semibold">Duka</p><p className="mt-2 text-base font-bold text-blue-400 xl:text-lg">Pays by M-Pesa Paybill</p></div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-3 sm:p-4 xl:p-5"><p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-semibold">NCBA Trust</p><p className="mt-2 text-base font-bold text-amber-400 xl:text-lg">Holds the funds securely</p></div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-3 sm:p-4 xl:p-5"><p className="text-xs uppercase tracking-[0.3em] text-slate-400 font-semibold">Supplier</p><p className="mt-2 text-base font-bold text-emerald-400 xl:text-lg">Gets paid promptly ✓</p></div>
        </div>
      </div>
    </section>
  )
}
