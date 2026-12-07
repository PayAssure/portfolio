export default function RetailCreditCrisisSection() {
  return (
    <section id="retail-credit-crisis" className="w-full rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-10">
      <div className="w-full">
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-blue-600">Payment Delays</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-950 lg:text-4xl">The Cost of Cash Collections</h2>
        <p className="mt-5 max-w-5xl text-base leading-8 text-slate-600">
          Suppliers wait for confirmation, riders carry cash, and both parties lose time trying to prove whether a payment happened. PayAssure replaces that uncertainty with digital collection and settlement records.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <article className="border-t-4 border-emerald-500 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-slate-950">Clear Payment Proof</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">A duka gets immediate confirmation that its M-Pesa payment is recorded.</p>
          </article>
          <article className="border-t-4 border-blue-600 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-slate-950">One Paybill</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">A supplier sees the duka name, amount, time, and M-Pesa reference.</p>
          </article>
          <article className="border-t-4 border-amber-500 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-slate-950">Less Dispute</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">Every party can verify the payment and settlement without chasing or carrying cash.</p>
          </article>
        </div>

        <div className="mt-6 rounded-2xl bg-slate-950 px-6 py-7 text-white sm:px-8">
          <h3 className="text-xl font-bold sm:text-2xl">PayAssure improves collection and settlement visibility.</h3>
          <p className="mt-3 max-w-5xl text-sm leading-7 text-slate-300 sm:text-base">
            The platform gives suppliers and dukas a clear record of M-Pesa collections and Trust settlement activity, with no cash to carry and no missing payment arguments.
          </p>
        </div>
      </div>
    </section>
  )
}
