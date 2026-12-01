import { Link } from 'react-router-dom'
import {
  FileText,
  Code2,
  Users2,
  CalendarCheck,
  Building2,
  Handshake,
  Briefcase,
  MessageCircle,
  ArrowRight,
} from 'lucide-react'
import SEO from '../components/common/SEO'
import institute from '../data/institute'
import {
  getActivePartners,
  getPublishedAchievements,
} from '../utils/placementHelpers'
import { getWhatsAppUrl } from '../utils/whatsapp'
import usePointerInteraction from '../hooks/usePointerInteraction'

const preparationPhases = [
  {
    icon: FileText,
    step: '01',
    title: 'Resume & Portfolio Review',
    description:
      'Guidance on structuring technical resumes, updating LinkedIn profiles, and organizing project repositories on GitHub.',
  },
  {
    icon: Code2,
    step: '02',
    title: 'Technical & Mock Interviews',
    description:
      'Practice coding exercises, core subject revision, and mock technical screenings aligned with hiring formats.',
  },
  {
    icon: Users2,
    step: '03',
    title: 'HR & Communication Prep',
    description:
      'Support with clear technical communication, behavioral interview questions, and professional readiness.',
  },
  {
    icon: CalendarCheck,
    step: '04',
    title: 'Employer Connects & Referrals',
    description:
      'Coordination of interview opportunities with hiring organizations and placement desk referrals as openings arise.',
  },
]

function AchievementCard({ item }) {
  const { ref, canInteract, handlers } = usePointerInteraction({ maxTilt: 2.5 })
  const hasRealImage =
    item.image && item.image !== '/images/placeholder.svg'

  return (
    <article
      ref={ref}
      {...handlers}
      style={
        canInteract
          ? {
              transform:
                'perspective(1000px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translateY(calc(var(--hover-active, 0) * -2px))',
              transition:
                'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease, border-color 200ms ease',
            }
          : undefined
      }
      className="surface-card p-5 flex items-center gap-4 transition-[box-shadow,border-color] duration-200 hover:border-primary/40 hover:shadow-[var(--shadow-card-hover)]"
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
        <h3 className="text-base font-bold text-ink truncate">
          {item.studentName || 'Alumni Placement'}
        </h3>
        <div className="text-sm font-medium text-primary truncate">
          {item.jobRole}
        </div>
        <div className="mt-0.5 text-xs text-secondary flex items-center gap-1.5">
          <span className="font-semibold text-navy">{item.companyName}</span>
          {item.year && (
            <>
              <span aria-hidden="true">•</span>
              <span>{item.year}</span>
            </>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Placements() {
  const partners = getActivePartners().filter((p) => Boolean(p?.companyName))
  const achievements = getPublishedAchievements().filter((item) =>
    Boolean(item?.companyName && item?.jobRole)
  )

  const placementWhatsAppUrl = getWhatsAppUrl(
    `Hello ${institute.name}, I would like to know more about placement support and career preparation.`
  )

  const employerWhatsAppUrl = getWhatsAppUrl(
    `Hello ${institute.name}, I represent an organization and would like to discuss hiring trained candidates.`
  )

  return (
    <div>
      <SEO
        title="Placements & Career Support"
        description="Career preparation and placement assistance for IT students: resume reviews, technical mock interviews, and employer introductions."
        canonicalUrl="/placements"
      />

      {/* 1. Editorial Introduction */}
      <section className="bg-canvas pt-10 pb-14 sm:pt-14 sm:pb-16 border-b border-border">
        <div className="container-page">
          <div className="max-w-3xl">
            <span className="eyebrow">Career Services</span>
            <h1 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
              Placement Assistance &amp; Career Support
            </h1>
            <p className="mt-3.5 text-base sm:text-lg text-secondary leading-relaxed">
              Structured career preparation, portfolio reviews, and interview readiness designed to help students transition into technical roles.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Placement Achievements */}
      <section className="bg-surface py-16 sm:py-20 border-b border-border">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <span className="eyebrow">Placement Highlights</span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-ink tracking-tight">
              Recent Student Placements
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-secondary leading-relaxed">
              Published alumni placement updates shared with student permission.
            </p>
          </div>

          {achievements.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {achievements.map((item) => (
                <AchievementCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="surface-card border-dashed border-border-strong p-8 sm:p-10 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary mb-3">
                <Briefcase size={20} aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-ink">
                No placement records published yet
              </h3>
              <p className="mt-1.5 text-sm text-secondary max-w-md mx-auto">
                Verified alumni placement highlights will appear here once published. Contact our admissions desk for recent batch details.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. Hiring Partners */}
      <section className="bg-canvas py-16 sm:py-20 border-b border-border">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <span className="eyebrow">Hiring Network</span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-ink tracking-tight">
              Companies &amp; Recruiting Organizations
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-secondary leading-relaxed">
              Organizations across software, IT infrastructure, and technology services.
            </p>
          </div>

          {partners.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {partners.map((partner) => {
                const hasRealLogo =
                  partner.logo && partner.logo !== '/images/placeholder.svg'
                const cleanCompany = partner.companyName
                  .replace(' (placeholder)', '')
                  .trim()

                const cardInner = (
                  <div className="flex h-22 w-full flex-col items-center justify-center rounded-xl bg-surface border border-border p-4 transition-colors duration-150 hover:border-border-strong text-center">
                    {hasRealLogo ? (
                      <img
                        src={partner.logo}
                        alt={`${cleanCompany} logo`}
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
                      className={`flex flex-col items-center gap-1 ${
                        hasRealLogo ? 'hidden' : ''
                      }`}
                    >
                      <Building2
                        size={20}
                        className="text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold text-ink line-clamp-1">
                        {cleanCompany}
                      </span>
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
                      title={cleanCompany}
                      className="block rounded-xl"
                    >
                      {cardInner}
                    </a>
                  )
                }

                return <div key={partner.id}>{cardInner}</div>
              })}
            </div>
          ) : (
            <div className="surface-card border-dashed border-border-strong p-8 text-center">
              <p className="text-sm text-secondary">
                Active recruiting organization listings are currently being updated.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4. Career Preparation */}
      <section className="bg-surface py-16 sm:py-20 border-b border-border">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <span className="eyebrow">Career Preparation</span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-ink tracking-tight">
              How Our Placement Cell Prepares You
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-secondary leading-relaxed">
              A four-step preparation workflow that supports students from project completion through job interviews.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {preparationPhases.map((phase) => {
              const Icon = phase.icon
              return (
                <div
                  key={phase.step}
                  className="rounded-2xl border border-border bg-canvas/60 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <span className="font-mono-label text-xs text-primary bg-primary-soft px-2.5 py-1 rounded-md">
                        PHASE {phase.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-bold text-ink">
                      {phase.title}
                    </h3>
                    <p className="mt-2 text-sm text-secondary leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Employer Connect Note */}
          <div className="mt-10 rounded-2xl border border-border bg-canvas p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <Handshake size={15} aria-hidden="true" />
                <span>For Employers</span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-ink">
                Looking to Hire Trained Tech Candidates?
              </h3>
              <p className="mt-1.5 text-sm text-secondary leading-relaxed">
                Connect with our placement cell to coordinate technical hiring discussions for trained learners across software, cloud, networking, and IT support tracks.
              </p>
            </div>

            <a
              href={employerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary shrink-0 self-start md:self-auto text-whatsapp hover:border-whatsapp/40 hover:bg-whatsapp-soft"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. Closing Enquiry CTA */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="container-page">
          <div className="rounded-2xl bg-navy px-6 py-12 sm:px-12 sm:py-16 text-center text-white border border-navy-border shadow-[var(--shadow-elevated)]">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Have Questions About Career Support?
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
                Speak with our admissions team to explore course options, practical training schedules, and career preparation guidance.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  to="/contact"
                  className="btn btn-lg w-full sm:w-auto bg-white text-ink hover:bg-primary-soft shadow-sm"
                >
                  <span>Contact Admissions</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <a
                  href={placementWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-lg w-full sm:w-auto border border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
