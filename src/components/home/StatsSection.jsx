import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion'
import { getActiveCourses } from '../../utils/courseHelpers'
import categories from '../../data/categories'
import { colors, fonts } from '../../styles/theme'

const EASE_OUT = [0.22, 1, 0.36, 1]

const styles = {
  section: {
    backgroundColor: colors.surface,
    borderBottom: `1px solid ${colors.border}`,
  },
  value: {
    fontFamily: fonts.heading,
    fontSize: 'clamp(1.625rem, 1.1rem + 1.65vw, 2.75rem)',
    fontWeight: 700,
    color: colors.primary,
    lineHeight: 1.05,
    letterSpacing: '-0.03em',
    fontVariantNumeric: 'tabular-nums',
  },
  valueWrap: {
    position: 'relative',
    display: 'inline-block',
    maxWidth: '100%',
  },
  valueGhost: {
    display: 'inline-block',
    visibility: 'hidden',
    whiteSpace: 'nowrap',
  },
  valueLive: {
    position: 'absolute',
    left: 0,
    top: 0,
    display: 'inline-flex',
    alignItems: 'baseline',
    whiteSpace: 'nowrap',
  },
  label: {
    marginTop: '0.75rem',
    fontFamily: fonts.heading,
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.07em',
    textTransform: 'uppercase',
    color: colors.ink,
    lineHeight: 1.4,
  },
  desc: {
    marginTop: '0.375rem',
    fontSize: '0.8125rem',
    color: colors.secondary,
    lineHeight: 1.6,
    maxWidth: '28ch',
  },
  srOnly: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: 0,
  },
}

function formatStatNumber(value, decimals = 0) {
  if (decimals > 0) {
    return value.toFixed(decimals)
  }
  return String(Math.round(value))
}

function AnimatedStatNumber({ target, decimals = 0, suffix = '', delay = 0, isInView, shouldReduceMotion }) {
  const finalText = formatStatNumber(target, decimals)
  const [displayText, setDisplayText] = useState(() => formatStatNumber(0, decimals))
  const count = useMotionValue(0)
  const completedRef = useRef(false)

  useEffect(() => {
    if (shouldReduceMotion || !isInView || completedRef.current) {
      return undefined
    }

    count.set(0)
    const controls = animate(count, target, {
      duration: 1.1,
      delay,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        const next = formatStatNumber(latest, decimals)
        setDisplayText((prev) => (prev === next ? prev : next))
      },
      onComplete: () => {
        completedRef.current = true
        setDisplayText(finalText)
      },
    })

    return () => controls.stop()
  }, [count, decimals, delay, finalText, isInView, shouldReduceMotion, target])

  const renderedText = shouldReduceMotion ? finalText : displayText

  return (
    <span style={styles.valueWrap}>
      <span style={styles.srOnly}>
        {finalText}
        {suffix}
      </span>
      <span aria-hidden="true" style={styles.valueGhost}>
        {finalText}
        {suffix}
      </span>
      <span aria-hidden="true" style={styles.valueLive}>
        <span>{renderedText}</span>
        {suffix ? <span>{suffix}</span> : null}
      </span>
    </span>
  )
}

export default function StatsSection() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const activeCoursesCount = getActiveCourses().length
  const categoriesCount = categories.length

  const highlights = [
    {
      type: 'number',
      target: activeCoursesCount,
      decimals: 0,
      suffix: '',
      label: 'IT & Tech Courses',
      desc: 'Structured programs across software, cloud, security & hardware',
    },
    {
      type: 'number',
      target: categoriesCount,
      decimals: 0,
      suffix: '',
      label: 'Career Domains',
      desc: 'Focused skill tracks aligned with industry role requirements',
    },
    {
      type: 'text',
      value: 'Lab-First',
      label: 'Practical Learning',
      desc: 'Hands-on exercises, tooling, and real-world capstone projects',
    },
    {
      type: 'text',
      value: 'Dedicated',
      label: 'Placement Assistance',
      desc: 'Resume guidance, portfolio reviews, and interview preparation',
    },
  ]

  return (
    <section
      ref={sectionRef}
      aria-label="Institute Highlights"
      className="r-stats-section"
      style={styles.section}
    >
      <div className="container-page">
        <div className="r-stats-grid">
          {highlights.map((item, idx) => {
            const itemDelay = idx * 0.08

            return (
              <div key={item.label} className="r-stat-item">
                {idx > 0 && (
                  <motion.span
                    aria-hidden="true"
                    className="r-stat-divider-v"
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.6,
                      delay: shouldReduceMotion ? 0 : 0.1 + idx * 0.06,
                      ease: 'easeOut',
                    }}
                  />
                )}

                {idx >= 2 && (
                  <motion.span
                    aria-hidden="true"
                    className="r-stat-divider-h"
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.6,
                      delay: shouldReduceMotion ? 0 : 0.18,
                      ease: 'easeOut',
                    }}
                  />
                )}

                <motion.div
                  style={styles.value}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.55,
                    delay: shouldReduceMotion ? 0 : itemDelay,
                    ease: EASE_OUT,
                  }}
                >
                  {item.type === 'number' ? (
                    <AnimatedStatNumber
                      target={item.target}
                      decimals={item.decimals}
                      suffix={item.suffix}
                      delay={itemDelay}
                      isInView={isInView}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  ) : (
                    <span>{item.value}</span>
                  )}
                </motion.div>

                <motion.div
                  style={styles.label}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : itemDelay + 0.14,
                    ease: EASE_OUT,
                  }}
                >
                  {item.label}
                </motion.div>

                <motion.p
                  style={styles.desc}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : itemDelay + 0.2,
                    ease: EASE_OUT,
                  }}
                >
                  {item.desc}
                </motion.p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
