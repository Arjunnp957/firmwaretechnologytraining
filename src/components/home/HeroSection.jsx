import { Fragment, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MOTION_EASE } from '../animations/motionConfig'
import institute from '../../data/institute'
import { colors } from '../../styles/theme'

const SKILL_ROTATION_GROUPS = [
  ['React', 'Python', 'AWS', 'Docker', 'Linux', 'SQL', 'Cisco', 'Figma'],
  ['Node.js', 'Django', 'Azure', 'Java', 'Git', 'MongoDB', 'Tableau', 'Postman'],
  ['DevOps', 'AI & ML', 'Cloud', 'Security', 'Power BI', 'Selenium', 'Canva', 'TCP/IP'],
]

const HEADING_LINES = [
  [
    { text: 'Learn', accent: false, delay: 0.05 },
    { text: 'Technology,', accent: false, delay: 0.1 },
  ],
  [
    { text: 'Build', accent: false, delay: 0.15 },
    { text: 'Your', accent: false, delay: 0.2 },
    { text: 'Career.', accent: true, delay: 0.25 },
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
  const [groupIndex, setGroupIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return undefined

    const timer = window.setInterval(() => {
      setGroupIndex((prev) => (prev + 1) % SKILL_ROTATION_GROUPS.length)
    }, 3200)

    return () => window.clearInterval(timer)
  }, [isPaused, shouldReduceMotion])

  const activeGroup = SKILL_ROTATION_GROUPS[shouldReduceMotion ? 0 : groupIndex]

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

      {/* Editorial Content (Overlapping white panel on mobile, top-left on desktop) */}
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

            <motion.p
              className="fv-hero-desc"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.42,
                delay: shouldReduceMotion ? 0 : 0.28,
                ease: MOTION_EASE,
              }}
            >
              Practical lab training across software, cloud, security, and hardware tracks designed for real-world careers.
            </motion.p>
          </div>

          <motion.div
            className="fv-hero-skills-block"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.42,
              delay: shouldReduceMotion ? 0 : 0.34,
              ease: MOTION_EASE,
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <span className="fv-hero-tags-label">Skills &amp; Technologies We Train</span>

            <div className="fv-hero-skills-grid" aria-label="Core skills and technologies">
              {activeGroup.map((skill, slotIdx) => (
                <div key={slotIdx} className="fv-hero-skill-slot">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={skill}
                      className="fv-hero-skill-item"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.3,
                        delay: shouldReduceMotion ? 0 : slotIdx * 0.035,
                        ease: MOTION_EASE,
                      }}
                    >
                      <span className="fv-hero-skill-name">{skill}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
