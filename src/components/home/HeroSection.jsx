import { motion, useReducedMotion } from 'framer-motion'
import institute from '../../data/institute'
import { colors } from '../../styles/theme'

const HERO_EASE = [0.16, 1, 0.3, 1]

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4'

const TOP_HIGHLIGHT_TAGS = ['Practical Lab Training', 'Industry Mentors']

const DOMAIN_TAGS = ['Full Stack', 'Cloud & DevOps', 'Cyber Security', 'Networking']

const styles = {
  topTagText: {
    fontSize: '11px',
    fontWeight: 500,
    color: colors.navy,
    letterSpacing: '0.01em',
    whiteSpace: 'nowrap',
  },
  topTagDivider: {
    width: '4px',
    height: '4px',
    borderRadius: '9999px',
    backgroundColor: colors.primary,
    opacity: 0.6,
  },
  leftContent: {
    minWidth: 0,
    maxWidth: '46rem',
  },
  headingAccent: {
    color: colors.primary,
  },
}

function BrandEmblemSvg() {
  return (
    <svg
      width="18"
      height="16"
      viewBox="0 0 22 18"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect
        x="2"
        y="6"
        width="10"
        height="4.5"
        rx="2.25"
        transform="rotate(-35 2 6)"
        fill={colors.primary}
      />
      <rect
        x="9"
        y="9"
        width="10"
        height="4.5"
        rx="2.25"
        transform="rotate(-35 9 9)"
        fill={colors.navy}
      />
    </svg>
  )
}

function GridDotsSvg() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="3" cy="3" r="1.4" />
      <circle cx="9" cy="3" r="1.4" />
      <circle cx="3" cy="9" r="1.4" />
      <circle cx="9" cy="9" r="1.4" />
    </svg>
  )
}

export default function HeroSection() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <section aria-labelledby="hero-heading" className="fv-hero">
      {/* Full-viewport background video */}
      <div className="fv-hero-video-stage" aria-hidden="true">
        <motion.div
          className="fv-hero-video-frame"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.8,
            ease: HERO_EASE,
          }}
        >
          <video
            className="fv-hero-video"
            src={HERO_VIDEO_URL}
            autoPlay
            muted
            loop
            playsInline
          />
        </motion.div>
      </div>

      {/* Top Tag Bar inside Hero */}
      <motion.div
        className="fv-hero-top"
        initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.8,
          ease: HERO_EASE,
        }}
      >
        <div className="fv-hero-top-pill">
          <BrandEmblemSvg />
          <span style={styles.topTagText}>{TOP_HIGHLIGHT_TAGS[0]}</span>
          <span style={styles.topTagDivider} aria-hidden="true" />
          <span style={styles.topTagText}>{TOP_HIGHLIGHT_TAGS[1]}</span>
        </div>

        <div className="fv-hero-top-right">
          <span className="fv-hero-dot-badge" aria-hidden="true">
            <GridDotsSvg />
          </span>
          <span className="fv-hero-top-label">IT Certification Hub</span>
        </div>
      </motion.div>

      {/* Bottom Editorial Content over White Gradient */}
      <motion.div
        className="fv-hero-bottom"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1,
          delay: shouldReduceMotion ? 0 : 0.5,
          ease: HERO_EASE,
        }}
      >
        <div className="fv-hero-bottom-inner">
          <div style={styles.leftContent}>
            <motion.div
              className="fv-hero-subtitle"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.8,
                delay: shouldReduceMotion ? 0 : 0.6,
                ease: HERO_EASE,
              }}
            >
              <span className="fv-hero-subtitle-dot" aria-hidden="true" />
              <span>{institute.tagline}</span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              className="fv-hero-heading"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.8,
                delay: shouldReduceMotion ? 0 : 0.8,
                ease: HERO_EASE,
              }}
            >
              Learn Technology,
              <br />
              Build Your <span style={styles.headingAccent}>Career.</span>
            </motion.h1>
          </div>

          <motion.div
            className="fv-hero-tags"
            aria-label="Key training tracks"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: shouldReduceMotion ? 0 : 1,
              ease: HERO_EASE,
            }}
          >
            {DOMAIN_TAGS.map((tag) => (
              <span key={tag} className="fv-hero-tag">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
