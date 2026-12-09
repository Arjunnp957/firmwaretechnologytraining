import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Building2 } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { getActivePartners } from '../../utils/placementHelpers'
import { colors, fonts, sharedStyles } from '../../styles/theme'

const EASE_OUT = [0.22, 1, 0.36, 1]

const styles = {
  section: {
    backgroundColor: colors.surface,
    borderBottom: `1px solid ${colors.border}`,
  },
  contentCol: {
    minWidth: 0,
    maxWidth: '34rem',
  },
  heading: {
    marginTop: '0.75rem',
    fontWeight: 700,
    color: colors.ink,
    letterSpacing: '-0.025em',
  },
  lead: {
    marginTop: '1rem',
    color: colors.secondary,
    lineHeight: 1.65,
  },
  ctaWrap: {
    marginTop: '1.5rem',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '1rem',
  },
  cornerStripe: {
    position: 'absolute',
    top: 0,
    left: '1.5rem',
    width: '3.5rem',
    height: '3px',
    backgroundColor: colors.primary,
    borderBottomLeftRadius: '9999px',
    borderBottomRightRadius: '9999px',
    zIndex: 2,
    pointerEvents: 'none',
  },
  partnersWrap: {
    marginTop: '2.5rem',
    paddingTop: '1.75rem',
    borderTop: `1px solid ${colors.border}`,
  },
  partnersEyebrow: {
    fontFamily: fonts.heading,
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
    color: colors.muted,
    textAlign: 'center',
    marginBottom: '1.125rem',
  },
  fallbackName: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.375rem',
    color: colors.navy,
    fontWeight: 600,
    fontSize: '0.75rem',
    textAlign: 'center',
  },
}

function PartnerCard({ partner, idx, shouldReduceMotion }) {
  const [logoError, setLogoError] = useState(false)
  const hasRealLogo =
    partner.logo && partner.logo !== '/images/placeholder.svg' && !logoError

  const tile = (
    <div className="ph-partner-tile">
      {hasRealLogo ? (
        <img
          src={partner.logo}
          alt={`${partner.companyName} logo`}
          width={partner.width}
          height={partner.height}
          loading="lazy"
          decoding="async"
          className="ph-partner-logo"
          onError={() => setLogoError(true)}
        />
      ) : (
        <div style={styles.fallbackName}>
          <Building2
            size={16}
            style={{ color: colors.primary, flexShrink: 0 }}
            aria-hidden="true"
          />
          <span>{partner.companyName.replace(' (placeholder)', '')}</span>
        </div>
      )}
    </div>
  )

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        delay: shouldReduceMotion ? 0 : idx * 0.05,
        ease: EASE_OUT,
      }}
    >
      {partner.website ? (
        <a
          href={partner.website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${partner.companyName} website`}
          className="ph-partner-link"
        >
          {tile}
        </a>
      ) : (
        tile
      )}
    </motion.div>
  )
}

export default function PlacementHighlightsSection() {
  const partners = getActivePartners()
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="placement-highlights-heading"
      className="r-section-py-16-24"
      style={styles.section}
    >
      <div className="container-page">
        <div className="ph-split">
          {/* Left Side — Career Introduction */}
          <div style={styles.contentCol}>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE_OUT }}
            >
              <span style={sharedStyles.eyebrow}>Career &amp; Placement</span>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.52,
                delay: shouldReduceMotion ? 0 : 0.06,
                ease: EASE_OUT,
              }}
            >
              <h2
                id="placement-highlights-heading"
                className="r-h2-30-36"
                style={styles.heading}
              >
                Your Skills. Your Opportunities. Your Future.
              </h2>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.12,
                ease: EASE_OUT,
              }}
            >
              <p className="r-lead-16-18" style={styles.lead}>
                Build practical skills, develop confidence, and prepare for professional opportunities through structured learning and career guidance.
              </p>
            </motion.div>

            <motion.div
              style={styles.ctaWrap}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.48,
                delay: shouldReduceMotion ? 0 : 0.18,
                ease: EASE_OUT,
              }}
            >
              <Link
                to="/placements"
                className="ui-btn ui-btn-lg ui-group-cta"
                style={sharedStyles.btnPrimary}
              >
                <span>Explore Placement Highlights</span>
                <ArrowRight size={18} className="ui-group-cta-nudge" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* Right Side — Editorial Visual Showcase */}
          <div className="ph-media-stage">
            <div aria-hidden="true" className="ph-backdrop-accent" />

            <motion.div
              className="ph-media-frame"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.65,
                delay: shouldReduceMotion ? 0 : 0.1,
                ease: EASE_OUT,
              }}
            >
              <span aria-hidden="true" style={styles.cornerStripe} />
              <img
                src="/images/gallery/class.jfif"
                alt="Instructor guiding students in a computer classroom session at Firmware Technology Training"
                width={736}
                height={736}
                loading="lazy"
                decoding="async"
                className="ph-media-img"
              />
            </motion.div>
          </div>
        </div>

        {/* Verified Existing Partner Logos */}
        {partners.length > 0 && (
          <div style={styles.partnersWrap}>
            <p style={styles.partnersEyebrow}>Companies Where Our Alumni Work</p>
            <div className="r-partners-grid" style={{ gap: '1rem', alignItems: 'center' }}>
              {partners.map((partner, idx) => (
                <PartnerCard
                  key={partner.id}
                  partner={partner}
                  idx={idx}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
