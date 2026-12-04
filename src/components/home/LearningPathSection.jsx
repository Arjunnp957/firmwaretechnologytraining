import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Compass, Terminal, FolderGit2, Briefcase } from 'lucide-react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { colors, fonts, sharedStyles } from '../../styles/theme'

const EASE_OUT = [0.22, 1, 0.36, 1]
const MOBILE_QUERY = '(max-width: 639px)'

const steps = [
  {
    step: '01',
    icon: Compass,
    title: 'Learn',
    description:
      'Understand the fundamentals of your chosen software, cloud, or hardware track.',
  },
  {
    step: '02',
    icon: Terminal,
    title: 'Practice',
    description:
      'Develop your skills through structured classes and guided practical lab sessions.',
  },
  {
    step: '03',
    icon: FolderGit2,
    title: 'Build',
    description:
      'Apply core tools and frameworks to complete practical exercises and projects reviewed by trainers.',
  },
  {
    step: '04',
    icon: Briefcase,
    title: 'Grow',
    description:
      'Develop confidence through portfolio review and prepare for professional opportunities.',
  },
]

const styles = {
  section: {
    backgroundColor: colors.canvas,
    borderTop: `1px solid ${colors.border}`,
    borderBottom: `1px solid ${colors.border}`,
  },
  heading: {
    marginTop: '0.625rem',
    fontWeight: 700,
    color: colors.ink,
    letterSpacing: '-0.025em',
  },
  lead: {
    marginTop: '0.75rem',
    color: colors.secondary,
    lineHeight: 1.625,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: '1.125rem',
    fontWeight: 700,
    color: colors.ink,
    letterSpacing: '-0.015em',
    lineHeight: 1.3,
  },
  desc: {
    marginTop: '0.5rem',
    fontSize: '0.875rem',
    color: colors.secondary,
    lineHeight: 1.625,
  },
}

function useIsMobileTimeline() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false
    }
    return window.matchMedia(MOBILE_QUERY).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const media = window.matchMedia(MOBILE_QUERY)
    const onChange = (e) => setIsMobile(e.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return isMobile
}

export default function LearningPathSection() {
  const journeyRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(journeyRef, { once: true, amount: 0.25 })
  const isMobile = useIsMobileTimeline()

  const lineVisible = Boolean(shouldReduceMotion || isInView)

  return (
    <section
      aria-labelledby="learning-path-heading"
      className="r-section-py-12-16"
      style={styles.section}
    >
      <div className="container-page">
        <motion.div
          className="r-section-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE_OUT }}
        >
          <div style={{ maxWidth: '40rem' }}>
            <span style={sharedStyles.eyebrow}>Your Learning Journey</span>
            <h2 id="learning-path-heading" className="r-h2-30-36" style={styles.heading}>
              Learn. Practice. Build. Grow.
            </h2>
            <p className="r-lead-16-18" style={styles.lead}>
              A structured journey that helps you develop practical knowledge and prepare for professional opportunities.
            </p>
          </div>

          <Link
            to="/courses"
            className="ui-btn"
            style={{ ...sharedStyles.btnSecondary, flexShrink: 0, alignSelf: 'flex-start' }}
          >
            <span>Browse Curriculum</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>

        <div ref={journeyRef} className="journey-grid" style={{ marginTop: '2rem' }}>
          {steps.map((item, idx) => {
            const Icon = item.icon
            const fillScaleStyle = isMobile
              ? { scaleY: lineVisible ? 1 : 0, transformOrigin: 'top center' }
              : { scaleX: lineVisible ? 1 : 0, transformOrigin: 'left center' }

            return (
              <motion.div
                key={item.step}
                className="journey-step"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.48,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: EASE_OUT,
                }}
              >
                <div className="journey-step-rail">
                  <span
                    className={`journey-circle ${lineVisible ? 'journey-circle--active' : ''}`}
                    style={{
                      transitionDelay: shouldReduceMotion ? '0ms' : `${idx * 110}ms`,
                    }}
                  >
                    {item.step}
                  </span>

                  <div className="journey-connector" aria-hidden="true">
                    <motion.div
                      className="journey-connector-fill"
                      initial={false}
                      animate={fillScaleStyle}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.5,
                        delay: shouldReduceMotion ? 0 : 0.12 + idx * 0.14,
                        ease: EASE_OUT,
                      }}
                    />
                  </div>
                </div>

                <div className="journey-body">
                  <div className="journey-title-row">
                    <span className="journey-icon-pill" aria-hidden="true">
                      <Icon size={14} strokeWidth={2.2} />
                    </span>
                    <h3 style={styles.title}>{item.title}</h3>
                  </div>
                  <p style={styles.desc}>{item.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
