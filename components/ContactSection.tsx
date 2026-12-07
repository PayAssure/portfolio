import { useState } from 'react'

type FormState = {
  applicantType: string
  company: string
  town: string
  businessDescription: string
  deliveriesPerWeek: string
  phone: string
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    applicantType: '',
    company: '',
    town: '',
    businessDescription: '',
    deliveriesPerWeek: '',
    phone: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        const payload = await response.json()
        throw new Error(payload?.error || 'Unable to submit application')
      }

      setStatus('success')
      setForm({ applicantType: '', company: '', town: '', businessDescription: '', deliveriesPerWeek: '', phone: '' })
    } catch (error) {
      setStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Unexpected error')
    }
  }

  return (
    <section id="contact" className="w-full rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50/70 p-5 shadow-sm sm:p-8 lg:p-10">
      <div className="w-full">
        <div className="grid items-start gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Apply For Pilot 1</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Join the PayAssure Pilot</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">Tell us whether you are a supplier or duka. We will use these details to assess Pilot 1 suitability.</p>

            <div className="space-y-3 pt-4">
              <a href="mailto:info@payassure.co.ke" className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 transition hover:border-blue-200 hover:bg-blue-100">
                <div className="text-2xl">✉️</div>
                <div><p className="text-sm font-semibold text-slate-950">Email</p><p className="text-sm text-blue-600">info@payassure.co.ke</p></div>
              </a>
              <a href="tel:+254791614036" className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 transition hover:border-emerald-200 hover:bg-emerald-100">
                <div className="text-2xl">📞</div>
                <div><p className="text-sm font-semibold text-slate-950">Phone / WhatsApp</p><p className="text-sm text-emerald-600">0791614036</p></div>
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-purple-100 bg-purple-50/70 p-4">
                <div className="text-2xl">📍</div>
                <div><p className="text-sm font-semibold text-slate-950">Location</p><p className="text-sm text-purple-600">Mombasa, Kenya</p></div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <h3 className="mb-1 text-lg font-bold text-slate-950 sm:text-xl">Submit Application</h3>

            {status === 'success' && <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">Thank you. Your Pilot 1 application has been received.</div>}
            {status === 'error' && <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{errorMessage || 'Unable to submit the application. Please try again.'}</div>}

            <label className="space-y-2 text-sm block"><span className="font-semibold text-slate-950">I am a: *</span>
              <select value={form.applicantType} onChange={handleChange('applicantType')} required className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                <option value="">Select one</option><option value="Supplier">Supplier</option><option value="Duka">Duka</option><option value="Other">Other</option>
              </select>
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm"><span className="font-semibold text-slate-950">Company / Duka Name *</span><input type="text" placeholder="Company or duka name" value={form.company} onChange={handleChange('company')} required className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" /></label>
              <label className="space-y-2 text-sm"><span className="font-semibold text-slate-950">Town *</span><input type="text" placeholder="Town" value={form.town} onChange={handleChange('town')} required className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" /></label>
            </div>

            <label className="space-y-2 text-sm block"><span className="font-semibold text-slate-950">What do you supply / sell? *</span><textarea rows={3} placeholder="Describe what you supply or sell" value={form.businessDescription} onChange={handleChange('businessDescription')} required className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-500 transition focus:ring-2 focus:ring-blue-500/20 resize-none rounded-xl" /></label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm"><span className="font-semibold text-slate-950">How many dukas / deliveries per week? *</span><input type="text" placeholder="Number per week" value={form.deliveriesPerWeek} onChange={handleChange('deliveriesPerWeek')} required className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" /></label>
              <label className="space-y-2 text-sm"><span className="font-semibold text-slate-950">Phone / WhatsApp *</span><input type="tel" placeholder="0791 614 036" value={form.phone} onChange={handleChange('phone')} required className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" /></label>
            </div>

            <button type="submit" disabled={status === 'loading'} className="mt-2 w-full rounded-xl bg-blue-600 px-6 py-4 text-base font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-70">{status === 'loading' ? 'Submitting…' : 'Submit Application'}</button>
          </form>
        </div>
      </div>
    </section>
  )
}
