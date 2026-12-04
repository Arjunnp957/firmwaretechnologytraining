import { useMemo, useState } from 'react'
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
  User,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/common/SEO'
import institute from '../data/institute'
import {
  getActivePartners,
  getPublishedAchievements,
} from '../utils/placementHelpers'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { colors, sharedStyles } from '../styles/theme'

const EASE_OUT = [0.22, 1, 0.36, 1]

function cleanCompanyName(name) {
  return String(name || '')
    .replace(/\s*\(placeholder\)\s*/gi, '')
    .trim()
}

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

const styles = {
  mediaFallback: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    color: colors.primary,
  },
  partnerTile: {
    display: 'flex',
    height: '5.5rem',
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.75rem',
    backgroundColor: colors.surface,
    border: `1px solid ${colors.border}`,
    padding: '1rem',
    textAlign: 'center',
    '--ui-bg': colors.surface,
    '--ui-bg-hover': colors.surface,
    '--ui-border': colors.border,
    '--ui-border-hover': colors.borderStrong,
  },
  phaseCard: {
    borderRadius: '1rem',
    border: `1px solid ${colors.border}`,
    backgroundColor: 'rgb(248 250 252 / 0.6)',
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
}

function StudentProfileCard({ item, idx, shouldReduceMotion }) {
  const [photoError, setPhotoError] = useState(false)

  const displayName = item.studentName || 'Placed Graduate'
  const cleanCompany = cleanCompanyName(item.companyName)
  const hasRealPhoto =
    Boolean(item.image) && item.image !== '/images/placeholder.svg' && !photoError

  const altParts = [item.studentName || 'Placed student']
  if (item.jobRole) altParts.push(item.jobRole)
  if (cleanCompany) altParts.push(`at ${cleanCompany}`)

  return (
    <motion.article
      className="sp-card"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.4,
        delay: shouldReduceMotion ? 0 : Math.min(idx, 4) * 0.045,
        ease: EASE_OUT,
      }}
    >
      <div className="sp-media">
        {hasRealPhoto ? (
          <img
            src={item.image}
            alt={altParts.join(' ')}
            loading={idx < 5 ? 'eager' : 'lazy'}
            decoding="async"
            className="sp-media-img"
            onError={() => setPhotoError(true)}
          />
        ) : (
          <div style={styles.mediaFallback} aria-hidden="true">
            <User size={32} strokeWidth={1.6} />
          </div>
        )}
      </div>

      <div className="sp-body">
        <h3 className="sp-name truncate-1">{displayName}</h3>
        {cleanCompany && (
          <p className="sp-company truncate-1">{cleanCompany}</p>
        )}
        {item.jobRole && (
          <p className="sp-role truncate-1">{item.jobRole}</p>
        )}
      </div>
    </motion.article>
  )
}

function HiringPartnerCard({ partner }) {
  const [logoError, setLogoError] = useState(false)
  const hasRealLogo =
    partner.logo && partner.logo !== '/images/placeholder.svg' && !logoError
  const cleanCompany = cleanCompanyName(partner.companyName)

  const cardInner = (
    <div className="ui-hover-surface" style={styles.partnerTile}>
      {hasRealLogo ? (
        <img
          src={partner.logo}
          alt={`${cleanCompany} logo`}
          loading="lazy"
          style={{ maxHeight: '2.5rem', maxWidth: '112px', width: 'auto', objectFit: 'contain' }}
          onError={() => setLogoError(true)}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
          <Building2 size={20} style={{ color: colors.primary }} aria-hidden="true" />
          <span className="clamp-1" style={{ fontSize: '0.75rem', fontWeight: 600, color: colors.ink }}>
            {cleanCompany}
          </span>
        </div>
      )}
    </div>
  )

  if (partner.website) {
    return (
      <a
        href={partner.website}
        target="_blank"
        rel="noopener noreferrer"
        title={cleanCompany}
        style={{ display: 'block', borderRadius: '0.75rem' }}
      >
        {cardInner}
      </a>
    )
  }

  return <div>{cardInner}</div>
}

export default function Placements() {
  const shouldReduceMotion = useReducedMotion()

  const partners = useMemo(
    () => getActivePartners().filter((p) => Boolean(p?.companyName)),
    []
  )
  const achievements = useMemo(
    () => getPublishedAchievements().filter((item) => Boolean(item?.companyName || item?.jobRole || item?.studentName)),
    []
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

      {/* Intro */}
      <section
        className="r-section-pt-10-14-pb-14-16"
        style={{ backgroundColor: colors.canvas, borderBottom: `1px solid ${colors.border}` }}
      >
        <div className="container-page">
          <div style={{ maxWidth: '48rem' }}>
            <span style={sharedStyles.eyebrow}>Career Services</span>
            <h1 className="r-h1-30-36" style={{ marginTop: '0.625rem', fontWeight: 700, color: colors.ink, letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Placement Assistance &amp; Career Support
            </h1>
            <p className="r-lead-16-18" style={{ marginTop: '0.875rem', color: colors.secondary, lineHeight: 1.625 }}>
              Structured career preparation, portfolio reviews, and interview readiness designed to help students transition into technical roles.
            </p>
          </div>
        </div>
      </section>

      {/* Clean Minimal Student Profile Grid */}
      <section
        aria-labelledby="recent-placements-heading"
        className="r-section-py-16-20"
        style={{ backgroundColor: colors.surface, borderBottom: `1px solid ${colors.border}` }}
      >
        <div className="container-page">
          <div style={{ maxWidth: '42rem', marginBottom: '1.75rem' }}>
            <span style={sharedStyles.eyebrow}>Placement Highlights</span>
            <h2
              id="recent-placements-heading"
              className="r-h2-24-30"
              style={{ marginTop: '0.625rem', fontWeight: 700, color: colors.ink, letterSpacing: '-0.025em' }}
            >
              Recent Student Placements
            </h2>
            <p className="r-body-14-16" style={{ marginTop: '0.625rem', color: colors.secondary, lineHeight: 1.625 }}>
              Published alumni placement updates shared with student permission.
            </p>
          </div>

          {achievements.length > 0 ? (
            <div className="sp-grid">
              {achievements.map((item, idx) => (
                <StudentProfileCard
                  key={item.id}
                  item={item}
                  idx={idx}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </div>
          ) : (
            <div
              style={{
                ...sharedStyles.surfaceCard,
                border: `1px dashed ${colors.borderStrong}`,
                padding: '2.5rem',
                textAlign: 'center',
              }}
            >
              <div style={{ ...sharedStyles.iconWell, height: '2.75rem', width: '2.75rem', marginInline: 'auto', marginBottom: '0.75rem' }}>
                <Briefcase size={20} aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: colors.ink }}>
                No placement records published yet
              </h3>
              <p style={{ marginTop: '0.375rem', fontSize: '0.875rem', color: colors.secondary, maxWidth: '28rem', marginInline: 'auto' }}>
                Verified alumni placement highlights will appear here once published. Contact our admissions desk for recent batch details.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Hiring Partners */}
      <section
        className="r-section-py-16-20"
        style={{ backgroundColor: colors.canvas, borderBottom: `1px solid ${colors.border}` }}
      >
        <div className="container-page">
          <div style={{ maxWidth: '42rem', marginBottom: '1.75rem' }}>
            <span style={sharedStyles.eyebrow}>Hiring Network</span>
            <h2 className="r-h2-24-30" style={{ marginTop: '0.625rem', fontWeight: 700, color: colors.ink, letterSpacing: '-0.025em' }}>
              Companies &amp; Recruiting Organizations
            </h2>
            <p className="r-body-14-16" style={{ marginTop: '0.625rem', color: colors.secondary, lineHeight: 1.625 }}>
              Organizations across software, IT infrastructure, and technology services.
            </p>
          </div>

          {partners.length > 0 ? (
            <div className="r-partners-grid" style={{ gap: '1rem' }}>
              {partners.map((partner) => (
                <HiringPartnerCard key={partner.id} partner={partner} />
              ))}
            </div>
          ) : (
            <div
              style={{
                ...sharedStyles.surfaceCard,
                border: `1px dashed ${colors.borderStrong}`,
                padding: '2rem',
                textAlign: 'center',
              }}
            >
              <p style={{ fontSize: '0.875rem', color: colors.secondary }}>
                Active recruiting organization listings are currently being updated.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Career Preparation */}
      <section
        className="r-section-py-16-20"
        style={{ backgroundColor: colors.surface, borderBottom: `1px solid ${colors.border}` }}
      >
        <div className="container-page">
          <div style={{ maxWidth: '42rem', marginBottom: '1.75rem' }}>
            <span style={sharedStyles.eyebrow}>Career Preparation</span>
            <h2 className="r-h2-24-30" style={{ marginTop: '0.625rem', fontWeight: 700, color: colors.ink, letterSpacing: '-0.025em' }}>
              How Our Placement Cell Prepares You
            </h2>
            <p className="r-body-14-16" style={{ marginTop: '0.625rem', color: colors.secondary, lineHeight: 1.625 }}>
              A four-step preparation workflow that supports students from project completion through job interviews.
            </p>
          </div>

          <div className="r-grid-2-sm-4-lg" style={{ gap: '1.125rem' }}>
            {preparationPhases.map((phase) => {
              const Icon = phase.icon
              return (
                <div key={phase.step} style={styles.phaseCard}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <div style={sharedStyles.iconWell}>
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <span
                        style={{
                          ...sharedStyles.monoLabel,
                          color: colors.primary,
                          backgroundColor: colors.primarySoft,
                          padding: '0.25rem 0.625rem',
                          borderRadius: '0.375rem',
                        }}
                      >
                        PHASE {phase.step}
                      </span>
                    </div>
                    <h3 style={{ marginTop: '1.25rem', fontSize: '1rem', fontWeight: 700, color: colors.ink }}>
                      {phase.title}
                    </h3>
                    <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: colors.secondary, lineHeight: 1.625 }}>
                      {phase.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Employer Connect */}
          <div
            className="r-section-header r-card-pad-lg"
            style={{
              marginTop: '1.75rem',
              borderRadius: '1rem',
              border: `1px solid ${colors.border}`,
              backgroundColor: colors.canvas,
              alignItems: 'center',
            }}
          >
            <div style={{ maxWidth: '42rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: colors.primary }}>
                <Handshake size={15} aria-hidden="true" />
                <span>For Employers</span>
              </div>
              <h3 style={{ marginTop: '0.5rem', fontSize: '1.25rem', fontWeight: 700, color: colors.ink }}>
                Looking to Hire Trained Tech Candidates?
              </h3>
              <p style={{ marginTop: '0.375rem', fontSize: '0.875rem', color: colors.secondary, lineHeight: 1.625 }}>
                Connect with our placement cell to coordinate technical hiring discussions for trained learners across software, cloud, networking, and IT support tracks.
              </p>
            </div>

            <a
              href={employerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn"
              style={{ ...sharedStyles.btnSecondaryWhatsapp, flexShrink: 0, alignSelf: 'flex-start' }}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="r-section-py-12-16" style={{ backgroundColor: colors.surface }}>
        <div className="container-page">
          <div className="r-cta-card" style={{ ...sharedStyles.darkBannerCard, textAlign: 'center' }}>
            <div style={{ marginInline: 'auto', maxWidth: '42rem' }}>
              <h2 className="r-h2-30-36" style={{ fontWeight: 700, color: colors.white, letterSpacing: '-0.025em' }}>
                Have Questions About Career Support?
              </h2>
              <p className="r-lead-16-18" style={{ marginTop: '1rem', color: colors.slate200, lineHeight: 1.625 }}>
                Speak with our admissions team to explore course options, practical training schedules, and career preparation guidance.
              </p>

              <div className="r-cta-row" style={{ marginTop: '1.5rem' }}>
                <Link
                  to="/contact"
                  className="ui-btn ui-btn-lg r-btn-w-auto-sm"
                  style={sharedStyles.btnOnDarkWhite}
                >
                  <span>Contact Admissions</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <a
                  href={placementWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-btn ui-btn-lg r-btn-w-auto-sm"
                  style={sharedStyles.btnOnDarkGhost}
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
