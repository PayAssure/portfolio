const integrations = [
  'M-Pesa Paybill',
  'Safaricom Daraja',
  'NCBA Trust',
  'SMS Notifications',
  'Payment Dashboard',
]

export default function IntegrationsSection() {
  return (
    <section id="integrations" className="w-full rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50/80 to-white px-5 py-8 shadow-sm sm:px-8 sm:py-10 lg:px-10">
      <div className="w-full">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Integrations</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Pilot 1 payment integrations</h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <p className="rounded-2xl border border-slate-200 bg-white p-5 text-base leading-7 text-slate-700 shadow-sm sm:p-6">
            Pilot 1 uses M-Pesa Paybill, NCBA Trust settlement, and SMS proof.
          </p>
          <p className="text-base leading-8 text-slate-700">
            A smartphone is the minimum gadget needed to host the app. Pilot 1 is collections and settlement only and does not include cash-in / cash-out terminals or hardware.
          </p>
          <p className="text-base leading-8 text-slate-700">
            ERP integration is not included in Pilot 1. The pilot focuses on verified M-Pesa collections, dashboard visibility, and agreed supplier settlement.
          </p>
          <p className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 text-base font-semibold leading-7 text-slate-900 sm:p-6">
            Pilot 1 gives the duka and supplier clear payment confirmation and settlement records.
          </p>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <p className="text-sm font-semibold text-slate-700">Supported integrations</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
            {integrations.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 shadow-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">✓</span>
                <span className="text-sm font-semibold text-slate-900">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-500">Safaricom Daraja and NCBA Trust integration remain subject to operational confirmation.</p>
        </div>
      </div>
    </section>
  )
}
