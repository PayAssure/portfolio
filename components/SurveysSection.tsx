type SurveyLinks = {
  retailer: string
  supplier: string
  general: string
}

const LINKS: SurveyLinks = {
  // Replace these placeholders with the actual Google Form URLs
  retailer: 'https://docs.google.com/forms/d/e/1FAIpQLSe7JNQ9JuK8QAEWkX7ckDpy3InDkXiwK5JNmXhoE3Rz9MYlVA/viewform',
  supplier: 'https://docs.google.com/forms/d/e/1FAIpQLSe5pkahhloaoAZFNJvyohKKvan4PVCOMCDc3Tu9hyBScYfmew/viewform',
  general: 'https://docs.google.com/forms/d/e/1FAIpQLSfRr7N_jlOvwJzURWb2sLUuwJvKzUxAXgKNvIDpVviTdaEL8Q/viewform',
}

export default function SurveysSection() {
  return (
    <section id="surveys" className="w-full rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-5 py-8 text-center shadow-sm sm:px-8 sm:py-10 lg:px-10">
      <div className="mx-auto w-full">
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Help Shape the Future of Business Payments</h2>
        <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          We are building PayAssure alongside suppliers and dukas in Kilifi. Your feedback helps improve collection and settlement processes.
        </p>

        <p className="mt-6 font-semibold">Choose the survey that best describes you:</p>

        <div className="mt-6 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 xl:grid-cols-3">
          <a href={LINKS.retailer} target="_blank" rel="noopener noreferrer" className="group flex h-full items-center justify-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-5">
            <span className="text-2xl">🏪</span>
            <div>
              <div className="font-semibold text-slate-900">Duka Survey</div>
              <div className="text-xs text-slate-500">Share payment experiences from the duka</div>
            </div>
          </a>

          <a href={LINKS.supplier} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-left shadow-sm hover:shadow-md transition">
            <span className="text-2xl">🏭</span>
            <div>
              <div className="font-semibold text-slate-900">Supplier Survey</div>
              <div className="text-xs text-slate-500">Tell us about collection and settlement needs</div>
            </div>
          </a>
          <a href={LINKS.general} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-left shadow-sm hover:shadow-md transition">
            <span className="text-2xl">👥</span>
            <div>
              <div className="font-semibold text-slate-900">Other Pilot 1 Feedback</div>
              <div className="text-xs text-slate-500">Feedback from another participant</div>
            </div>
          </a>
        </div>

        <p className="mt-6 text-xs text-slate-500">Each button opens the relevant Google Form in a new tab.</p>
      </div>
    </section>
  )
}
