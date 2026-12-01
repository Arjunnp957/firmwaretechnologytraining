import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  Briefcase,
  FileText,
  Users2,
  Code2,
} from 'lucide-react'
import { getActivePartners, getPublishedAchievements } from '../../utils/placementHelpers'

const supportPillars = [
  {
    icon: FileText,
    title: 'Resume & Portfolio Review',
    desc: 'Structured technical resumes and project documentation tailored for hiring screens.',
  },
  {
    icon: Code2,
    title: 'Technical Interview Prep',
    desc: 'Practical problem-solving, core concept revision, and mock coding interviews.',
  },
  {
    icon: Users2,
    title: 'HR & Career Readiness',
    desc: 'Communication coaching and recruiter coordination through our placement cell.',
  },
]

export default function PlacementHighlightsSection() {
  const partners = getActivePartners()
  const achievements = getPublishedAchievements()

  return (
    <section className="bg-surface py-16 sm:py-24 border-b border-border">
      <div className="container-page">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="eyebrow">Placement Assistance</span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Structured Career Support Beyond the Classroom
            </h2>
            <p className="mt-3 text-base sm:text-lg text-secondary leading-relaxed">
              We support learners from project completion through interview readiness and employer introductions.
            </p>
          </div>

          <Link
            to="/placements"
            className="btn btn-secondary shrink-0 self-start md:self-auto"
          >
            <span>Explore Placement Support</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* Career Preparation Pillars */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {supportPillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border bg-canvas/60 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{pillar.title}</h3>
                <p className="mt-1.5 text-sm text-secondary leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Published Student Placement Highlights */}
        {achievements.length > 0 && (
          <div className="mt-12">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-5">
              Recent Placement Highlights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {achievements.map((item) => {
                const hasRealImage =
                  item.image && item.image !== '/images/placeholder.svg'
                return (
                  <div
                    key={item.id}
                    className="surface-card p-5 flex items-center gap-4"
                  >
                    <div className="relative h-14 w-14 shrink-0">
                      {hasRealImage ? (
                        <img
                          src={item.image}
                          alt={item.studentName || 'Placed alumni'}
                          loading="lazy"
                          className="h-14 w-14 rounded-full object-cover object-top border border-border"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                            const fallback = e.currentTarget.nextElementSibling
                            if (fallback) fallback.classList.remove('hidden')
                          }}
                        />
                      ) : null}
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary ${
                          hasRealImage ? 'hidden' : ''
                        }`}
                      >
                        <Briefcase size={22} aria-hidden="true" />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <div className="text-base font-bold text-ink truncate">
                        {item.studentName || 'Alumni Placement'}
                      </div>
                      <div className="text-sm font-medium text-primary truncate">
                        {item.jobRole}
                      </div>
                      <div className="mt-0.5 text-xs text-secondary flex items-center gap-1.5">
                        <span className="font-semibold text-navy">{item.companyName}</span>
                        <span aria-hidden="true">•</span>
                        <span>{item.year}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Hiring Partners */}
        {partners.length > 0 && (
          <div className="mt-12 pt-10 border-t border-border">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted text-center mb-6">
              Companies Where Our Alumni Work
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center">
              {partners.map((partner) => {
                const hasRealLogo =
                  partner.logo && partner.logo !== '/images/placeholder.svg'
                const cardInner = (
                  <div className="flex h-20 w-full items-center justify-center rounded-xl bg-surface border border-border p-3.5 transition-colors duration-150 hover:border-border-strong">
                    {hasRealLogo ? (
                      <img
                        src={partner.logo}
                        alt={`${partner.companyName} logo`}
                        loading="lazy"
                        className="max-h-10 max-w-[112px] w-auto object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                          const fallback = e.currentTarget.nextElementSibling
                          if (fallback) fallback.classList.remove('hidden')
                        }}
                      />
                    ) : null}
                    <div
                      className={`flex items-center gap-1.5 text-navy font-semibold text-xs text-center ${
                        hasRealLogo ? 'hidden' : ''
                      }`}
                    >
                      <Building2 size={16} className="text-primary shrink-0" aria-hidden="true" />
                      <span>{partner.companyName.replace(' (placeholder)', '')}</span>
                    </div>
                  </div>
                )

                if (partner.website) {
                  return (
                    <a
                      key={partner.id}
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={partner.companyName}
                      className="block rounded-xl"
                    >
                      {cardInner}
                    </a>
                  )
                }

                return <div key={partner.id}>{cardInner}</div>
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
