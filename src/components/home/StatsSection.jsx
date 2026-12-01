import { BookOpen, Layers, Wrench, Briefcase } from 'lucide-react'
import { getActiveCourses } from '../../utils/courseHelpers'
import categories from '../../data/categories'

export default function StatsSection() {
  const activeCoursesCount = getActiveCourses().length
  const categoriesCount = categories.length

  const highlights = [
    {
      icon: BookOpen,
      value: `${activeCoursesCount}`,
      label: 'IT & Tech Courses',
      desc: 'Structured programs across software, cloud, security & hardware',
    },
    {
      icon: Layers,
      value: `${categoriesCount}`,
      label: 'Career Domains',
      desc: 'Focused skill tracks aligned with industry role requirements',
    },
    {
      icon: Wrench,
      value: 'Lab-First',
      label: 'Practical Learning',
      desc: 'Hands-on exercises, tooling, and real-world capstone projects',
    },
    {
      icon: Briefcase,
      value: 'Dedicated',
      label: 'Placement Assistance',
      desc: 'Resume guidance, portfolio reviews, and interview preparation',
    },
  ]

  return (
    <section
      aria-label="Institute Highlights"
      className="border-b border-border bg-surface py-10 sm:py-12"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-border">
          {highlights.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-xl border border-border bg-canvas/50 p-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:py-1 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-heading text-2xl sm:text-[1.75rem] font-bold text-ink leading-none tracking-tight">
                    {item.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-navy">
                    {item.label}
                  </div>
                  <p className="mt-1 text-xs text-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
