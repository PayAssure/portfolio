const financingSteps = [
  {
    number: '01',
    title: 'Supplier confirms delivery',
    description:
      'The supplier delivers agreed stock to the onboarded retailer and records the delivery through a PayAssure-integrated POS.',
  },
  {
    number: '02',
    title: 'Lender approves the stock',
    description:
      'The lender reviews the delivery and independently decides whether to finance that specific stock for the retailer.',
  },
  {
    number: '03',
    title: 'Lender pays the supplier',
    description:
      'Approved financing is paid by the lender directly to the supplier. The retailer receives stock, not a cash disbursement.',
  },
  {
    number: '04',
    title: 'Sales are reconciled',
    description:
      'Each eligible customer sale paid through the Safaricom Daraja Paybill triggers real-time allocation of the agreed lender share through the NCBA Trust Account. Every transaction is recorded for all parties to reconcile.',
  },
]

const lenderBenefits = [
  {
    title: 'No cash disbursement to the retailer',
    description: 'Financing for approved stock goes from lender to supplier.',
  },
  {
    title: 'Delivery-linked records',
    description: 'Review the supplier, retailer, and delivery record tied to the financing request.',
  },
  {
    title: 'Shared reconciliation',
    description: 'Lender, supplier, and retailer can reference the same transaction history.',
  },
  {
    title: 'Your credit relationship stays yours',
    description: 'The lender sets credit assessments, pricing, and repayment terms.',
  },
]

export default function LenderFinancingSection() {
  return (
    <section id="lender-financing" className="w-full scroll-mt-24">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 text-white shadow-sm">
        <div className="grid gap-10 p-6 sm:p-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">
              For lenders
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Finance stock, not cash.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-300">
              SACCOs, banks, and other lenders can finance verified stock by paying
              the supplier directly for goods such as flour, oil, rice, sugar, or
              petroleum products. The retailer receives stock and repays from
              eligible sales, while PayAssure provides the transaction technology
              and reconciliation record.
            </p>

            <div className="mt-9 border-t border-white/15 pt-7">
              <h3 className="text-lg font-semibold">Why lenders use PayAssure</h3>
              <ul className="mt-5 space-y-4">
                {lenderBenefits.map((benefit) => (
                  <li key={benefit.title} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-300 text-xs font-bold text-slate-950"
                    >
                      ✓
                    </span>
                    <div>
                      <p className="font-semibold text-white">{benefit.title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-300">
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">How lender-financed stock works</h3>
            <ol className="mt-5 divide-y divide-white/15 border-y border-white/15">
              {financingSteps.map((step) => (
                <li key={step.number} className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr]">
                  <span className="font-mono text-sm font-semibold text-emerald-300">
                    {step.number}
                  </span>
                  <div>
                    <h4 className="font-semibold text-white">{step.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-xs leading-5 text-slate-400">
              PayAssure Technologies Limited is a technology provider only. It
              does not lend, hold customer funds, provide float or credit, or
              guarantee repayment. All financing decisions and terms are made
              solely by the participating lender. Settlements are processed
              through the NCBA Trust Account.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}