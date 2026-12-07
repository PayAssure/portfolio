export default function TransactionFeeSection() {
  return (
    <section id="pricing" className="w-full rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="mx-auto w-full space-y-8 text-slate-900">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">PayAssure Fee</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Transparent Pilot 1 settlement pricing.</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Pilot 1 pricing is agreed with each supplier. Publish no unsupported fees or guarantees on the homepage.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6">
            <p className="text-sm font-semibold text-slate-900">Transparent pricing</p>
            <p className="mt-2 text-sm text-slate-600 leading-6">No hidden costs—only a predictable, low fee that makes it easier to manage operational reconciliation.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Faster reconciliation</p>
            <p className="mt-2 text-sm text-slate-600 leading-6">Automated fee processing helps clear transactions faster and reduces manual overhead for finance teams.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Built for trust</p>
            <p className="mt-2 text-sm text-slate-600 leading-6">A low fee keeps the platform accessible while supporting the trust and proof expected from collection and settlement operations.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
