export default function ProblemSection() {
  return (
    <section id="who-is-this-for" className="w-full rounded-[2rem] border border-orange-100 bg-gradient-to-br from-orange-50 to-amber-50/70 p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="w-full">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700 sm:text-sm sm:tracking-[0.28em]">Who Is This For?</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Built for suppliers and dukas</h2>
      </div>
      <div className="mt-8 grid w-full gap-5 lg:grid-cols-2">
        <div className="group rounded-2xl border border-orange-100 bg-white p-6 text-slate-950 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">For Suppliers</p>
          <p className="mt-4 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">You deliver stock. You wait days to get paid. You chase riders for cash. PayAssure ends that.</p>
        </div>
        <div className="rounded-3xl border border-orange-200 bg-white p-6 text-slate-950 shadow-sm">
          <p className="text-sm uppercase tracking-[0.3em] text-orange-500">For Dukas</p>
          <p className="mt-4 text-lg leading-8">You pay by M-Pesa to one Paybill. You get instant SMS proof. No cash to hand to a rider. No argument about whether you paid.</p>
        </div>
      </div>
      <p className="mt-6 rounded-2xl border border-slate-200 bg-white/80 p-5 text-sm leading-7 text-slate-600 sm:p-6"><strong className="text-slate-950">Not for:</strong> We are not onboarding agencies, resellers, marketing partners, or design / SEO / content vendors at this stage. Thank you.</p>
    </section>
  )
}
