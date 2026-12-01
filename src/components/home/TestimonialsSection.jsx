import { Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya M',
    role: 'Frontend Developer at Infosys',
    course: 'Full Stack Web Development',
    initials: 'PM',
    avatarBg: '#2563eb',
    text: 'Coming from a non-CS background, I was intimidated by coding. The instructors at the institute broke down React and JavaScript so clearly and gave personal attention during lab hours. Within 2 months of graduation, I secured my first developer role!',
  },
  {
    name: 'Rahul K',
    role: 'Python & Automation Engineer',
    course: 'Python Programming',
    initials: 'RK',
    avatarBg: '#059669',
    text: 'The emphasis on practical code rather than boring slides made all the difference. The hands-on project assignments directly helped me clear the technical rounds during campus placement.',
  },
  {
    name: 'Ananya Nair',
    role: 'Data Analyst at Mu Sigma',
    course: 'Data Analytics with SQL & Python',
    initials: 'AN',
    avatarBg: '#1e3a5f',
    text: 'Excellent curriculum and real-world datasets! The trainers are industry professionals who shared genuine interview tips and reviewed my portfolio before every submission.',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="bg-surface py-16 sm:py-24 border-b border-border">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">Student Stories</span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Hear From Our Alumni
          </h2>
          <p className="mt-3 text-base sm:text-lg text-secondary leading-relaxed">
            How learners across technical and non-technical backgrounds built practical confidence at TTI.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <article
              key={idx}
              className="surface-card flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <Quote size={20} className="text-primary/50 mb-4" aria-hidden="true" />
                <p className="text-sm sm:text-[15px] text-secondary leading-relaxed">
                  “{t.text}”
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-border flex items-center gap-3.5">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: t.avatarBg }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-ink leading-snug">{t.name}</h3>
                  <div className="text-xs font-semibold text-primary truncate">{t.role}</div>
                  <div className="text-xs text-muted truncate">Course: {t.course}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
