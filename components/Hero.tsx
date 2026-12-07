export default function Hero() {
  return (
    <section
      className="relative isolate mt-2 min-h-[620px] w-full overflow-hidden rounded-[1.25rem] border border-slate-200 bg-cover bg-center shadow-[0_24px_70px_-40px_rgba(15,23,42,0.35)]"
      style={{ backgroundImage: "linear-gradient(90deg, rgba(7,18,38,0.94) 0%, rgba(7,18,38,0.78) 48%, rgba(7,18,38,0.22) 100%), url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1800&q=85')" }}
    >
      <div className="grid min-h-[620px] grid-cols-1 lg:grid-cols-[58%_42%]">
        <div className="flex flex-col justify-between px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12 xl:px-16 xl:py-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-blue-300">PayAssure</p>
            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.25rem] xl:text-[4.25rem]">
              Get paid on time.<br />Pay suppliers on time.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
              For suppliers and dukas in Kenya. Collect via M-Pesa Paybill. Settle through an NCBA Trust arrangement. No cash. No chasing. No lost payments.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a href="#contact" className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 xl:px-8">I Am A Supplier - Join Pilot 1</a>
              <a href="#how-it-works" className="inline-flex items-center justify-center rounded-lg border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white xl:px-8">I Am A Duka - How It Works</a>
            </div>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12">
            <div className="rounded-xl border border-white/20 bg-slate-950/55 p-4 backdrop-blur-md sm:p-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-300">M-Pesa Collection</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">1</span>
                <p className="text-sm font-bold text-white">Duka pays by Paybill</p>
              </div>
            </div>
            <div className="rounded-xl border border-white/20 bg-slate-950/55 p-4 backdrop-blur-md sm:p-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-300">Payment Proof</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-slate-950">✓</span>
                <p className="text-sm font-bold text-white">Both sides see every payment</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-end p-5 sm:p-7 lg:p-8 xl:p-10">
          <div className="w-full max-w-md space-y-3 lg:ml-auto">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-emerald-300">Payment flow</p>
            <div className="flex items-center gap-4 rounded-xl border border-white/20 bg-slate-950/75 p-4 backdrop-blur-md">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-bold text-blue-700">D</span>
              <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Duka</p><p className="mt-1 text-sm font-bold text-white sm:text-base">Pays by M-Pesa Paybill</p></div>
            </div>
            <div className="ml-5 flex items-center gap-4 rounded-xl border border-white/20 bg-slate-950/75 p-4 backdrop-blur-md">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-300 text-sm font-bold text-slate-950">T</span>
              <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">NCBA Trust</p><p className="mt-1 text-sm font-bold text-white sm:text-base">Holds the funds securely</p></div>
            </div>
            <div className="ml-10 flex items-center gap-4 rounded-xl border border-emerald-300/30 bg-emerald-950/85 p-4 backdrop-blur-md">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-400 text-sm font-bold text-slate-950">S</span>
              <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">Supplier</p><p className="mt-1 text-sm font-bold text-white sm:text-base">Gets paid promptly</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
