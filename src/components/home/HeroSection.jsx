import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MOTION_EASE } from '../animations/motionConfig'
import institute from '../../data/institute'
import { colors } from '../../styles/theme'

const DOMAIN_TAGS = ['Full Stack', 'Cloud & DevOps', 'Cyber Security', 'Networking']

const HEADING_LINES = [
  [
    { text: 'Learn', accent: false, delay: 0.06 },
    { text: 'Technology,', accent: false, delay: 0.12 },
  ],
  [
    { text: 'Build', accent: false, delay: 0.18 },
    { text: 'Your', accent: false, delay: 0.24 },
    { text: 'Career.', accent: true, delay: 0.3 },
  ],
]

const styles = {
  leftContent: {
    minWidth: 0,
    maxWidth: '46rem',
  },
  wordSpan: {
    display: 'inline-block',
  },
  headingAccent: {
    color: colors.primary,
  },
}

export default function HeroSection() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <section aria-labelledby="hero-heading" className="fv-hero">
      {/* Hero Student Photograph */}
      <div className="fv-hero-media-stage">
        <div className="fv-hero-media-frame">
          <span aria-hidden="true" className="fv-hero-corner-bar" />
          <img
            src="/images/hero-student.webp"
            alt="Student learning technology on a laptop at Firmware Technology Training"
            width={2752}
            height={1536}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="fv-hero-img"
          />
          <div aria-hidden="true" className="fv-hero-desktop-scrim" />
        </div>
      </div>

      {/* Editorial Content */}
      <div className="fv-hero-bottom">
        <div className="fv-hero-bottom-inner">
          <div style={styles.leftContent}>
            <motion.div
              className="fv-hero-subtitle"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.4,
                ease: MOTION_EASE,
              }}
            >
              <span className="fv-hero-subtitle-dot" aria-hidden="true" />
              <span>{institute.tagline}</span>
            </motion.div>

            <h1
              id="hero-heading"
              className="fv-hero-heading"
              aria-label="Learn Technology, Build Your Career."
            >
              <span aria-hidden="true">
                {HEADING_LINES.map((line, lineIdx) => (
                  <Fragment key={lineIdx}>
                    {lineIdx > 0 && <br />}
                    {line.map((word, tokenIdx) => (
                      <Fragment key={word.text}>
                        {tokenIdx > 0 && ' '}
                        <motion.span
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.42,
                            delay: shouldReduceMotion ? 0 : word.delay,
                            ease: MOTION_EASE,
                          }}
                          style={
                            word.accent
                              ? { ...styles.wordSpan, ...styles.headingAccent }
                              : styles.wordSpan
                          }
                        >
                          {word.text}
                        </motion.span>
                      </Fragment>
                    ))}
                  </Fragment>
                ))}
              </span>
            </h1>
          </div>

          <motion.div
            className="fv-hero-tags"
            aria-label="Key training tracks"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.42,
              delay: shouldReduceMotion ? 0 : 0.32,
              ease: MOTION_EASE,
            }}
          >
            {DOMAIN_TAGS.map((tag) => (
              <span key={tag} className="fv-hero-tag">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
