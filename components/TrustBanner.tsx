export default function TrustBanner() {
  return (
    <section id="why-trust" className="w-full rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-slate-50 p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="w-full flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Why Trust?</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Your money is not with PayAssure.</h2>
        </div>
        <p className="w-full text-base leading-7 text-slate-600 sm:text-lg">Your money is with NCBA Bank Kenya PLC, a CBK-licensed bank, in a Trust Account. PayAssure is a technology provider and has no withdrawal rights.</p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white/85 px-5 py-5 text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"><p className="font-semibold">You can see every payment.</p><p className="mt-2 text-sm text-slate-600">Supplier sees Duka Name, Amount, Time, and Reference. Duka sees SMS confirmation immediately.</p></div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-5 text-slate-900 shadow-sm"><p className="font-semibold">You can prove every payment.</p><p className="mt-2 text-sm text-slate-600">Every payment has an M-Pesa code and Trust settlement record.</p></div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-5 text-slate-900 shadow-sm"><p className="font-semibold">No dispute. No lost cash.</p><p className="mt-2 text-sm text-slate-600">Both sides can verify the payment and supplier settlement.</p></div>
      </div>
    </section>
  )
}
