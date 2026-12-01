import { Link } from 'react-router-dom'
import {
  Target,
  Compass,
  Code2,
  BookOpenCheck,
  FolderGit2,
  Users2,
  Monitor,
  Wifi,
  Cpu,
  Users,
  ArrowRight,
} from 'lucide-react'
import SEO from '../components/common/SEO'
import institute from '../data/institute'
import trainers from '../data/trainers'
import { getActiveSorted } from '../utils/dataHelpers'
import usePointerInteraction from '../hooks/usePointerInteraction'

const learningApproach = [
  {
    step: '01',
    icon: Code2,
    title: 'Hands-On Practical Training',
    description:
      'Concepts are reinforced daily through guided lab assignments, coding exercises, and system troubleshooting.',
  },
  {
    step: '02',
    icon: BookOpenCheck,
    title: 'Industry-Relevant Content',
    description:
      'Course syllabi align with modern workplace tools and vendor ecosystems including Cisco, Microsoft, and EC-Council.',
  },
  {
    step: '03',
    icon: FolderGit2,
    title: 'Real-World Projects',
    description:
      'Learners complete capstone builds and practical case studies that demonstrate verifiable technical ability.',
  },
  {
    step: '04',
    icon: Users2,
    title: 'Personal Guidance & Career Prep',
    description:
      'Individual mentorship, doubt clearing, resume reviews, and interview preparation support your transition into work.',
  },
]

const facilitySpecs = [
  {
    icon: Monitor,
    title: 'Computer Laboratories',
    description:
      'Workstations configured with current developer tooling, networking simulators, and industry SDKs.',
  },
  {
    icon: Wifi,
    title: 'High-Speed Connectivity',
    description:
      'Reliable fiber internet supporting cloud deployments, package workflows, and remote lab environments.',
  },
  {
    icon: Cpu,
    title: 'Practical Learning Zones',
    description:
      'Collaborative spaces built for pair programming, hardware diagnostics, and project reviews.',
  },
  {
    icon: Users,
    title: 'Dedicated Mentorship',
    description:
      'One-on-one guidance desks where instructors help resolve doubts at each learner’s pace.',
  },
]

function TrainerCard({ trainer }) {
  const { ref, canInteract, handlers } = usePointerInteraction({ maxParallax: 4 })
  const cleanName = trainer.name.replace(' (placeholder)', '').trim()
  const visibleSkills = trainer.expertise?.slice(0, 5) || []
  const extraSkillsCount =
    trainer.expertise && trainer.expertise.length > 5
      ? trainer.expertise.length - 5
      : 0

  return (
    <article
      ref={ref}
      {...handlers}
      className="surface-card flex flex-col overflow-hidden transition-[box-shadow,border-color] duration-200 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)]"
    >
      <div className="aspect-4/3 w-full bg-canvas overflow-hidden border-b border-border">
        <img
          src={trainer.photo}
          alt={`${cleanName}, ${trainer.designation}`}
          loading="lazy"
          style={
            canInteract
              ? {
                  transform:
                    'translate3d(var(--parallax-x, 0px), var(--parallax-y, 0px), 0) scale(calc(1 + var(--hover-active, 0) * 0.05))',
                  transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
                }
              : undefined
          }
          className="h-full w-full object-cover object-top"
          onError={(e) => {
            e.currentTarget.src = '/images/placeholder.svg'
          }}
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-ink truncate">
              {cleanName}
            </h3>
            <p className="mt-0.5 text-xs font-semibold text-primary leading-snug">
              {trainer.designation}
            </p>
          </div>

          {trainer.linkedinUrl && (
            <a
              href={trainer.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-primary-soft hover:text-primary transition-colors"
              aria-label={`${cleanName} LinkedIn Profile`}
            >
              <svg
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          )}
        </div>

        {trainer.experience && (
          <p className="mt-2 font-mono-label text-xs text-muted">
            {trainer.experience} experience
          </p>
        )}

        {visibleSkills.length > 0 && (
          <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-1.5">
            {visibleSkills.map((skill, sIdx) => (
              <span
                key={sIdx}
                className="rounded-md bg-canvas border border-border px-2 py-0.5 text-xs font-medium text-secondary"
              >
                {skill}
              </span>
            ))}
            {extraSkillsCount > 0 && (
              <span className="rounded-md bg-canvas border border-border px-2 py-0.5 text-xs font-medium text-muted">
                +{extraSkillsCount}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function About() {
  const activeTrainers = getActiveSorted(trainers)

  return (
    <div>
      <SEO
        title="About Us | Dedicated IT Training Institute"
        description="Learn about our mission, experienced faculty, modern lab facilities, and commitment to practical technology education."
        canonicalUrl="/about"
      />

      {/* Section A: About TTI (Editorial Two-Column Intro + Vision & Mission) */}
      <section className="bg-canvas pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-7">
              <span className="eyebrow">About {institute.name}</span>
              <h1 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
                Empowering the Next Generation of IT Professionals.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-secondary leading-relaxed max-w-2xl">
                At Firmware Technology Training, we focus on helping students develop practical technology skills through structured training, hands-on learning and guidance from experienced trainers.
              </p>
              <p className="mt-4 text-sm sm:text-base text-secondary leading-relaxed max-w-2xl">
                {institute.about}
              </p>
            </div>

            {/* Authentic Classroom Visual */}
            <div className="lg:col-span-5">
              <figure className="surface-card overflow-hidden p-2">
                <div className="aspect-4/3 w-full overflow-hidden rounded-xl bg-canvas">
                  <img
                    src="/images/gallery/class.jfif"
                    alt="Interactive classroom training session at Firmware Technology Training"
                    className="h-full w-full object-cover object-center"
                    onError={(e) => {
                      e.currentTarget.src = '/images/placeholder.svg'
                    }}
                  />
                </div>
              </figure>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="surface-card p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Target size={20} aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-ink">Our Vision</h2>
              </div>
              <p className="mt-3.5 text-sm text-secondary leading-relaxed">
                {institute.vision}
              </p>
            </div>

            <div className="surface-card p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-navy">
                  <Compass size={20} aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-ink">Our Mission</h2>
              </div>
              <p className="mt-3.5 text-sm text-secondary leading-relaxed">
                {institute.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Our Approach to Learning */}
      <section className="bg-surface py-16 sm:py-20 border-y border-border">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Our Approach</span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-ink tracking-tight">
              Structured Learning Built Around Real Practice
            </h2>
            <p className="mt-3 text-base text-secondary leading-relaxed">
              Every program balances foundational clarity with consistent hands-on execution and mentor feedback.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {learningApproach.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border bg-canvas/60 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <span className="font-mono-label text-xs text-muted">
                        {item.step}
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
      </section>

      {/* Section C: Faculty and Training */}
      {activeTrainers.length > 0 && (
        <section className="bg-canvas py-16 sm:py-20 border-b border-border">
          <div className="container-page">
            <div className="max-w-2xl">
              <span className="eyebrow">Faculty &amp; Training</span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                Learn From Dedicated Technical Trainers
              </h2>
              <p className="mt-3 text-base text-secondary leading-relaxed">
                Our instructors guide students through cloud, full-stack development, hardware systems, and digital marketing tracks.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {activeTrainers.map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section D: Facilities and Learning Environment */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="eyebrow">Facilities &amp; Environment</span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                Spaces Designed for Focused Technical Training
              </h2>
              <p className="mt-3 text-base text-secondary leading-relaxed">
                Explore our computer labs, classrooms, and practical training setups where students build hands-on skills.
              </p>
            </div>

            <Link
              to="/gallery"
              className="btn btn-secondary shrink-0 self-start md:self-auto"
            >
              <span>View Gallery</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Facility Highlights */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {facilitySpecs.map((spec) => {
              const Icon = spec.icon
              return (
                <div
                  key={spec.title}
                  className="rounded-2xl border border-border bg-canvas/60 p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink">{spec.title}</h3>
                  <p className="mt-1.5 text-sm text-secondary leading-relaxed">
                    {spec.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section E: Final CTA */}
      <section className="bg-surface py-12 sm:py-16 border-t border-border">
        <div className="container-page">
          <div className="rounded-2xl bg-navy px-6 py-12 sm:px-12 sm:py-16 text-center text-white border border-navy-border shadow-[var(--shadow-elevated)]">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Take the Next Step in Your Technology Career.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
                Explore our IT training programs and discover a learning path that matches your goals.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  to="/courses"
                  className="btn btn-lg w-full sm:w-auto bg-white text-ink hover:bg-primary-soft shadow-sm"
                >
                  <span>Explore Courses</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="btn btn-lg w-full sm:w-auto border border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
