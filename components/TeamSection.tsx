

type TeamMember = {
  name: string
  role: string
  email: string
  phone: string
  bio: string
  image: string
}

const teamMembers: TeamMember[] = [
  {
    name: 'Austine Jefwa Katsinye',
    role: 'CHIEF EXECUTIVE OFFICER',
    email: 'austinejefwa09@gmail.com',
    phone: '+254748 595 539',
    bio: 'Leads PayAssure’s vision, business strategy, and partnerships, focusing on clear M-Pesa collections and supplier settlements for suppliers and dukas.',
    image: '/austine.jpeg',
  },
  {
    name: 'Wilfred Mwaura Kimani',
    role: 'CHIEF TECHNOLOGY OFFICER',
    email: 'kimaniwilfred95@gmail.com',
    phone: '+254791614036',
    bio: 'Leads the company’s technology strategy and product development, designing secure, scalable financial systems and overseeing the engineering of PayAssure’s payment and settlement platform.',
    image: '/wilfred.png',
  },
  {
    name: 'Simon Amani Tunje',
    role: 'Business Adviser',
    email: 'tunjechiro2002@gmail.com',
    phone: '+254723 201 659',
    bio: 'Provides strategic business guidance, helping shape market expansion, partnership development, and long-term growth initiatives while ensuring the platform addresses real industry needs.',
    image: '/simon.jpeg',
  },
  {
    name: 'Esther Sidi Charo',
    role: 'Co-Adviser',
    email: 'esthersidi7@gmail.com',
    phone: '+254710 944 354',
    bio: 'Supports business planning and operational strategy, contributing insights that strengthen product direction, stakeholder engagement, and organizational development.',
    image: '/esther.jpeg',
  },
]

function getWhatsAppLink(phone: string, name: string) {
  const message = `Hello ${name}, I visited the PayAssure website and would like to get in touch with you.`;
  const encoded = encodeURIComponent(message)
  const formattedPhone = phone.replace(/[^0-9]/g, '')
  return `https://wa.me/${formattedPhone}?text=${encoded}`
}

export default function TeamSection() {
  return (
    <section id="team" className="w-full max-w-full overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50/70 p-5 shadow-sm sm:p-8 lg:p-10">
      <div className="w-full min-w-0 mx-auto">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700 sm:text-sm sm:tracking-[0.28em]">Team</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">PayAssure leadership and advisers</h2>
          <p className="mt-4 w-full text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">A lean leadership team guiding PayAssure’s product, technology, and market strategy with a focus on reliable collection and settlement operations for suppliers and dukas.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {teamMembers.map((member) => (
            <div key={member.email} className="group flex h-full min-w-0 flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg sm:p-6">
              <div className="relative h-32 w-32 flex-shrink-0 rounded-full border-4 border-white bg-slate-100 shadow-[0_0_0_1px_rgba(226,232,240,1),0_12px_24px_rgba(15,23,42,0.12)] sm:h-36 sm:w-36">
                {member.image && !member.image.toLowerCase().includes('logo') ? (
                  <img
                    src={member.image}
                    alt={`${member.name} profile`}
                    className="h-full w-full rounded-full object-cover"
                    style={{ objectPosition: member.name === 'Wilfred Mwaura Kimani' ? '50% 38%' : '50% 35%' }}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-blue-600 text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A7 7 0 0112 15a7 7 0 016.879 2.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                )}
              </div>

              <div className="mt-5 flex min-w-0 w-full flex-1 flex-col">
                <div>
                  <h3 className="break-words text-lg font-bold text-slate-950 sm:text-xl">{member.name}</h3>
                  <p className="mt-1 break-words text-xs font-bold uppercase tracking-[0.12em] text-blue-600">{member.role}</p>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-600">{member.bio}</p>

                <div className="mt-auto grid grid-cols-2 gap-2 pt-5 text-sm">
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 transition hover:border-blue-200 hover:bg-blue-50"
                  >
                    <span aria-hidden="true">✉</span>
                    <span className="min-w-0 truncate">Email</span>
                  </a>
                  <a
                    href={getWhatsAppLink(member.phone, member.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-emerald-900 transition hover:border-emerald-300 hover:bg-emerald-100"
                  >
                    <span aria-hidden="true">💬</span>
                    <span className="min-w-0 truncate">WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
