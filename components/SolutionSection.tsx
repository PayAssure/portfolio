export default function SolutionSection() {
  return (
    <section id="solution" className="w-full">
      <div className="rounded-3xl border border-slate-200 bg-white px-4 py-8 sm:p-8 shadow-sm">
        <div className="space-y-4 pb-8 border-b border-slate-200">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600 font-semibold">Collections and Settlement</p>
          <h2 className="text-3xl font-bold text-slate-950">How PayAssure Works</h2>
          <p className="text-gray-600 max-w-3xl">A simple M-Pesa collection and NCBA Trust settlement workflow for suppliers and dukas.</p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-emerald-50 px-4 py-6 sm:p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-700 font-semibold">Layer 1</p>
            <h3 className="mt-4 text-2xl font-bold text-slate-950">Duka Pays</h3>
            <p className="mt-4 text-gray-600">The duka pays by M-Pesa to the Paybill and enters the Duka Code as the Account Number.</p>
          </div>
          <div className="rounded-3xl bg-blue-50 px-4 py-6 sm:p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-blue-700 font-semibold">Layer 2</p>
            <h3 className="mt-4 text-2xl font-bold text-slate-950">Trust Holds</h3>
            <p className="mt-4 text-gray-600">Funds settle to the NCBA Trust Account. PayAssure is technology only and cannot withdraw from the Trust.</p>
          </div>
          <div className="rounded-3xl bg-amber-50 px-4 py-6 sm:p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-700 font-semibold">Layer 3</p>
            <h3 className="mt-4 text-2xl font-bold text-slate-950">Supplier Gets Paid</h3>
            <p className="mt-4 text-gray-600">The supplier is settled from the Trust. Both sides receive SMS proof for every payment.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
