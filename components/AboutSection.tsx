export default function AboutSection() {
  return (
    <section id="about" className="w-full rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50/70 p-5 shadow-sm sm:p-8 lg:p-10">
      <div className="grid w-full gap-6 lg:grid-cols-2 lg:gap-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Mission</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Create a payment flow where suppliers and dukas have clear proof.</h2>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">Dukas pay digitally, suppliers receive settlement records, and every payment remains visible to both sides.</p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600 font-semibold">Vision</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950">Building dependable M-Pesa collection and supplier settlement.</h2>
          <p className="mt-4 text-gray-600 leading-7">A technology platform that makes M-Pesa collections and NCBA Trust settlements clear and auditable.</p>
        </div>
      </div>
    </section>
  )
}
