const faqs = [
  { q: 'Is PayAssure a bank?', a: 'No. PayAssure is a technology provider. NCBA Bank holds the funds in Trust.' },
  { q: 'Does PayAssure hold my money?', a: 'No. PayAssure has no withdrawal rights from the NCBA Trust Account. Funds move from the Paybill to the Trust, then to the supplier.' },
  { q: 'How does a duka pay?', a: 'Duka goes to M-Pesa > Lipa na M-Pesa > Paybill > Enter 4100001 > Enter Duka Code > Enter Amount > Enter M-Pesa PIN. They get SMS proof instantly.' },
  { q: 'How fast does the supplier get paid?', a: 'Settlement is real time from the Trust, as agreed with the supplier in Pilot 1.' },
  { q: 'What if a duka pays the wrong amount?', a: 'The payment still shows on the dashboard with the M-Pesa code. Supplier and duka can see it and correct it. No cash is lost.' },
  { q: 'Do I need a smartphone or app?', a: 'Yes. A smartphone is the minimum gadget needed to host the app.' },
  { q: 'Do you offer loans?', a: 'No. Pilot 1 is collections and settlement only. No lending, no credit, no float.' },
  { q: 'Are you working with Safaricom?', a: 'We are working with Safaricom Daraja for Paybill integration, and with NCBA for Trust settlement.' },
  { q: 'I am an agency / designer / SEO / content company. Can we partner?', a: 'No, thank you. We are not onboarding agencies or marketing partners at this stage.' },
]

export default function HomeFAQSection() {
  return (
    <section id="faq" className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
      <p className="text-sm uppercase tracking-[0.3em] text-blue-600 font-semibold">FAQ</p>
      <h2 className="mt-3 text-4xl font-bold text-slate-950">Common questions</h2>
      <div className="mt-8 grid gap-4">
        {faqs.map((item) => (
          <details key={item.q} className="group rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
            <summary className="cursor-pointer list-none font-semibold text-slate-950 marker:hidden">
              <span className="flex items-center justify-between gap-4"><span>{item.q}</span><span className="text-blue-600 transition group-open:rotate-45" aria-hidden="true">+</span></span>
            </summary>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
