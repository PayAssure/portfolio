export default function StoryHomeSection() {
  return (
    <section id="story" className="w-full border-y border-slate-200 bg-gradient-to-b from-white to-slate-50 py-12 sm:py-16">
      <div className="mx-auto w-full">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-stretch lg:gap-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-600">The Story Behind PayAssure</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-blue-700 sm:text-4xl">
              Clear payments. Clear supplier settlements.
            </h2>

            <div className="mt-8 space-y-6 text-base leading-8 text-slate-700 sm:text-lg">
              <p>
                Imagine you run a duka or supply stock to dukas. M-Pesa payments arrive, but cash handling and proof are still confusing. Suppliers wait and riders chase collections.
              </p>
              <p>
                The duka needs instant payment proof. The supplier needs to know who paid, how much, and when. Cash creates delays, disputes, and chasing that costs both sides time.
              </p>
              <p className="border-l-4 border-blue-600 pl-5 font-semibold text-slate-950">
                The problem is not lack of sales. It is the lack of clear digital collection and settlement proof.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-slate-950 px-6 py-8 text-white sm:px-10 lg:min-h-full">
            <h3 className="text-xl font-bold sm:text-2xl">How PayAssure solves it</h3>
            <p className="mt-5 leading-8 text-slate-200">
              PayAssure gives dukas a clear M-Pesa Paybill payment route and directs funds to the designated NCBA Trust arrangement. The supplier dashboard shows payment details and settlement progress. Both sides receive payment proof.
            </p>
            <p className="mt-6 font-semibold text-emerald-300">
              The result: less chasing, faster reconciliation, and clearer supplier payments.
            </p>
          </div>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          PayAssure is technology that helps suppliers and dukas collect and settle with clear records. It does not hold funds or provide banking services.
        </p>
      </div>
    </section>
  )
}
