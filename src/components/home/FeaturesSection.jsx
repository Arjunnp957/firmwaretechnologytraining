import {
  Code2,
  Users2,
  BookOpenCheck,
  FolderGit2,
  Compass,
  Briefcase,
} from 'lucide-react'

const features = [
  {
    icon: Code2,
    title: 'Practical Hands-On Training',
    description:
      'Learn by building. Every module pairs core concepts with guided lab work, debugging drills, and production tooling rather than passive slide lectures.',
    tags: ['Guided Labs', 'Code Reviews', 'Real Tooling'],
    span: 'lg:col-span-7',
  },
  {
    icon: Briefcase,
    title: 'Dedicated Placement Assistance',
    description:
      'From ATS-ready resumes and GitHub portfolio feedback to technical mock interviews, we help prepare you for hiring rounds.',
    tags: ['Mock Interviews', 'Resume Prep'],
    span: 'lg:col-span-5',
  },
  {
    icon: Users2,
    title: 'Experienced Trainers',
    description:
      'Guidance from instructors across cloud, DevOps, full stack, hardware, and digital tracks.',
    span: 'lg:col-span-3',
  },
  {
    icon: BookOpenCheck,
    title: 'Industry-Relevant Curriculum',
    description:
      'Structured around current engineering practices and global ecosystems like Cisco, Microsoft, and EC-Council.',
    span: 'lg:col-span-3',
  },
  {
    icon: FolderGit2,
    title: 'Real-World Projects',
    description:
      'Complete practical capstone builds and technical case studies that demonstrate verifiable skills.',
    span: 'lg:col-span-3',
  },
  {
    icon: Compass,
    title: 'Personal Career Guidance',
    description:
      'Individual doubt support and track counselling tailored for beginners, students, and upskilling professionals.',
    span: 'lg:col-span-3',
  },
]

export default function FeaturesSection() {
  return (
    <section className="bg-canvas py-16 sm:py-24 border-b border-border">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">Why Choose Firmware Technology Training </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Built Around Practical Skills and Career Outcomes
          </h2>
          <p className="mt-3 text-base sm:text-lg text-secondary leading-relaxed">
            Focused technical instruction designed to bridge classroom fundamentals and real workplace expectations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className={`surface-card p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 hover:border-border-strong ${feature.span}`}
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {feature.tags && (
                  <div className="mt-5 pt-4 border-t border-border flex flex-wrap gap-2">
                    {feature.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-label rounded-md bg-canvas px-2.5 py-1 text-navy border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
