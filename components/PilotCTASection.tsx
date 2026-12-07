export default function PilotCTASection() {
  return (
    <section id="pilot" className="w-full rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-slate-50 p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="mx-auto w-full space-y-7 text-slate-900">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Pilot 1 Is Live - Kilifi</p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Daily collections and settlement, tested locally</h2>
          <p className="max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">We are working with a small group of suppliers and their dukas to test daily collections and settlement.</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <h3 className="text-xl font-semibold text-slate-950 sm:text-2xl">What Pilot 1 includes</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              <li>• One Paybill for all your dukas.</li>
              <li>• Daily settlement from NCBA Trust to you.</li>
              <li>• Real-time dashboard: who paid, who has not paid.</li>
              <li>• SMS proof to duka and supplier for every payment.</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold text-slate-950">What Pilot 1 does not include</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              <li>• Loans or credit.</li>
              <li>• Cash-in / cash-out terminals.</li>
              <li>• ERP integration.</li>
              <li>• Hardware.</li>
            </ul>
          </div>
        </div>
        <p className="text-sm font-semibold text-slate-700">Pilot 1 is by application only.</p>
        <a href="#contact" className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-4 text-base font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">Apply For Pilot 1</a>
      </div>
    </section>
  )
}
