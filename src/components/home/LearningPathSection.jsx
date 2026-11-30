import { CheckCircle2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const steps = [
  {
    step: '01',
    title: 'Consultation & Roadmap',
    description:
      'Meet with our academic advisor to assess your goals, choose the right tech stack, and finalize your learning roadmap.',
  },
  {
    step: '02',
    title: 'Hands-on Lab Training',
    description:
      'Learn core concepts through live interactive sessions and daily coding assignments in state-of-the-art computer labs.',
  },
  {
    step: '03',
    title: 'Real-World Capstone Projects',
    description:
      'Build end-to-end applications solving real business problems under the direct supervision of senior software engineers.',
  },
  {
    step: '04',
    title: 'Mock Interviews & Placement',
    description:
      'Refine your resume, conquer data structures & algorithmic mock interviews, and connect directly with hiring companies.',
  },
]

export default function LearningPathSection() {
  return (
    <section className="bg-white py-16 sm:py-24 border-t border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block rounded-full bg-[#EAF4FF] px-3.5 py-1 text-xs font-semibold text-[#2563EB] border border-[#BFDBFE]">
            Proven Methodology
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#1E3A5F] tracking-tight">
            Your 4-Step Career Pathway
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475569]">
            A structured, result-driven training path crafted to transform beginners into confident, job-ready technology professionals.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl bg-[#F8FAFC] p-6 border border-[#E2E8F0] flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <span className="text-3xl font-black text-[#60A5FA]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#1E3A5F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                <CheckCircle2 size={14} className="text-[#2563EB]" />
                <span>Verified Milestones</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8] transition-colors"
          >
            <span>Explore All Training Courses</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

