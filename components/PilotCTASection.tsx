export default function PilotCTASection() {
  return (
    <section id="pilot" className="relative w-full overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="absolute inset-y-0 right-0 hidden w-2/5 bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.10),_transparent_58%)] lg:block" aria-hidden="true" />

      <div className="relative mx-auto w-full text-slate-900">
        <div className="grid items-end gap-8 border-b border-slate-200 pb-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Pilot 1 is live - Kilifi
            </div>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Daily collections and settlement,<br className="hidden sm:block" /> tested locally.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              A small group of suppliers and their dukas is testing PayAssure across the complete collection and settlement workflow.
            </p>
          </div>

          <div className="lg:text-right">
            <p className="text-sm font-semibold text-slate-500">Applications are currently open</p>
            <a href="#contact" className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto">
              Apply for Pilot 1
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)]">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-slate-950 sm:text-2xl">What Pilot 1 includes</h3>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">Included</span>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                'Escrow account to hold payments',
                'Daily settlement from NCBA Trust',
                'Real-time payment status dashboard',
              ].map((item) => (
                <li key={item} className="border-t border-slate-200 pt-4 text-sm font-medium leading-6 text-slate-700">
                  <span className="mb-3 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-sm text-white" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-slate-950">Not included</h3>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-500">Future</span>
            </div>
            <div className="mt-5 flex items-start gap-3 border-t border-slate-200 pt-5">
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-slate-300 text-sm text-slate-500" aria-hidden="true">×</span>
              <div>
                <p className="font-semibold text-slate-950">Loans or credit</p>
                <p className="mt-1 text-sm leading-6 text-slate-500">Collections and settlement only.</p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Pilot 1 is by application only</p>
      </div>
    </section>
  )
}
