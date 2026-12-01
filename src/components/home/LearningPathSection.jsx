import { Compass, Terminal, FolderGit2, Briefcase, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const steps = [
  {
    step: '01',
    icon: Compass,
    title: 'Track Selection & Guidance',
    description:
      'Discuss your background and goals with our advisors to choose the right IT, software, or infrastructure track.',
  },
  {
    step: '02',
    icon: Terminal,
    title: 'Foundations & Practical Labs',
    description:
      'Build technical fluency through structured classroom instruction and daily hands-on lab assignments.',
  },
  {
    step: '03',
    icon: FolderGit2,
    title: 'Real-World Projects',
    description:
      'Apply core tools and frameworks to build practical projects reviewed by experienced trainers.',
  },
  {
    step: '04',
    icon: Briefcase,
    title: 'Career & Interview Preparation',
    description:
      'Polish your resume, organize your project portfolio, and practice technical and HR interviews.',
  },
]

export default function LearningPathSection() {
  return (
    <section className="bg-canvas py-16 sm:py-24 border-y border-border">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="eyebrow">Learning Pathway</span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              From Core Fundamentals to Career Readiness
            </h2>
            <p className="mt-3 text-base sm:text-lg text-secondary leading-relaxed">
              A clear, step-by-step progression built to take learners from foundational concepts to practical competence.
            </p>
          </div>

          <Link
            to="/courses"
            className="btn btn-secondary shrink-0 self-start md:self-auto"
          >
            <span>Browse Curriculum</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 relative">
          {/* Desktop horizontal connector line */}
          <div
            className="hidden lg:block absolute top-11 left-[12.5%] right-[12.5%] h-px bg-border"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            {steps.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="surface-card p-6 flex flex-col justify-between relative"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary border border-primary/15">
                        <Icon size={18} aria-hidden="true" />
                      </div>
                      <span className="font-mono-label text-xs font-semibold text-primary bg-primary-soft px-2.5 py-1 rounded-md">
                        STEP {item.step}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
