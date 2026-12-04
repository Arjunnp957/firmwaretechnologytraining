import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { colors, fonts, sharedStyles } from '../../styles/theme'

const EASE_OUT = [0.22, 1, 0.36, 1]

const testimonials = [
  {
    name: 'Priya M',
    role: 'Frontend Developer at Infosys',
    course: 'Full Stack Web Development',
    initials: 'PM',
    avatarBg: '#2563eb',
    image: '/images/partners/i2.png',
    text: 'Coming from a non-CS background, I was intimidated by coding. The instructors at the institute broke down React and JavaScript so clearly and gave personal attention during lab hours. Within 2 months of graduation, I secured my first developer role!',
  },
  {
    name: 'Rahul K',
    role: 'Python & Automation Engineer',
    course: 'Python Programming',
    initials: 'RK',
    avatarBg: '#059669',
    image: '/images/partners/i1.png',
    text: 'The emphasis on practical code rather than boring slides made all the difference. The hands-on project assignments directly helped me clear the technical rounds during campus placement.',
  },
  {
    name: 'Ananya Nair',
    role: 'Data Analyst at Mu Sigma',
    course: 'Data Analytics with SQL & Python',
    initials: 'AN',
    avatarBg: '#1e3a5f',
    image: '/images/partners/i3.png',
    text: 'Excellent curriculum and real-world datasets! The trainers are industry professionals who shared genuine interview tips and reviewed my portfolio before every submission.',
  },
]

const slideVariants = {
  enter: ({ dir, reduced }) =>
    reduced
      ? { opacity: 0 }
      : { opacity: 0, x: dir > 0 ? 44 : -44 },
  center: {
    opacity: 1,
    x: 0,
  },
  exit: ({ dir, reduced }) =>
    reduced
      ? { opacity: 0 }
      : { opacity: 0, x: dir > 0 ? -44 : 44 },
}

const styles = {
  section: {
    backgroundColor: colors.surface,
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
  quoteIconWrap: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '2.5rem',
    height: '2.5rem',
    borderRadius: '0.75rem',
    backgroundColor: colors.primarySoft,
    color: colors.primary,
    marginBottom: '1.25rem',
  },
  blockquote: {
    margin: 0,
    fontFamily: fonts.heading,
    fontSize: 'clamp(1.125rem, 0.95rem + 0.7vw, 1.5rem)',
    fontWeight: 500,
    color: colors.ink,
    lineHeight: 1.55,
    letterSpacing: '-0.015em',
  },
  avatar: {
    display: 'flex',
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: fonts.heading,
    fontSize: '1.5rem',
    fontWeight: 700,
    color: colors.white,
    letterSpacing: '0.02em',
  },
  authorName: {
    fontFamily: fonts.heading,
    fontSize: '1rem',
    fontWeight: 700,
    color: colors.ink,
    lineHeight: 1.35,
  },
  authorRole: {
    marginTop: '0.1875rem',
    fontSize: '0.875rem',
    fontWeight: 600,
    color: colors.primary,
    lineHeight: 1.4,
  },
  authorCourse: {
    marginTop: '0.25rem',
    fontSize: '0.8125rem',
    color: colors.secondary,
    lineHeight: 1.4,
  },
  counter: {
    ...sharedStyles.monoLabel,
    color: colors.navy,
    fontWeight: 600,
    fontVariantNumeric: 'tabular-nums',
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

function StudentPortrait({ student, shouldReduceMotion }) {
  const [imgError, setImgError] = useState(false)
  const hasImage = Boolean(student.image) && !imgError

  return (
    <motion.div
      className="tm-portrait-frame"
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.42, delay: shouldReduceMotion ? 0 : 0.06, ease: EASE_OUT }}
    >
      {hasImage ? (
        <img
          src={student.image}
          alt={student.name}
          loading="lazy"
          decoding="async"
          className="tm-portrait-img"
          onError={() => setImgError(true)}
        />
      ) : (
        <div
          style={{ ...styles.avatar, backgroundColor: student.avatarBg }}
          aria-hidden="true"
        >
          {student.initials}
        </div>
      )}
    </motion.div>
  )
}

export default function TestimonialsSection() {
  const [[activeIndex, direction], setSlide] = useState([0, 1])
  const [hasInteracted, setHasInteracted] = useState(false)
  const touchStartRef = useRef(null)
  const shouldReduceMotion = Boolean(useReducedMotion())

  const total = testimonials.length
  const current = testimonials[activeIndex]
  const isFirst = activeIndex === 0
  const isLast = activeIndex === total - 1

  const goToSlide = (nextIndex, explicitDir) => {
    if (nextIndex < 0 || nextIndex >= total || nextIndex === activeIndex) return
    const dir = explicitDir ?? (nextIndex > activeIndex ? 1 : -1)
    setHasInteracted(true)
    setSlide([nextIndex, dir])
  }

  const goPrev = () => goToSlide(activeIndex - 1, -1)
  const goNext = () => goToSlide(activeIndex + 1, 1)

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goPrev()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      goNext()
    }
  }

  const handleTouchStart = (e) => {
    const touch = e.touches?.[0]
    if (!touch) return
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (e) => {
    const start = touchStartRef.current
    const touch = e.changedTouches?.[0]
    touchStartRef.current = null
    if (!start || !touch) return

    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="r-section-py-16-24"
      style={styles.section}
    >
      <div className="container-page">
        <motion.div
          style={{ maxWidth: '42rem' }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: EASE_OUT }}
        >
          <span style={sharedStyles.eyebrow}>Student Experiences</span>
          <h2 id="testimonials-heading" className="r-h2-30-36" style={styles.heading}>
            What Our Students Say.
          </h2>
          <p className="r-lead-16-18" style={styles.lead}>
            Real experiences from students who have been part of our learning journey.
          </p>
        </motion.div>

        <motion.div
          style={{ marginTop: '2rem' }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.08, ease: EASE_OUT }}
        >
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Student testimonials"
            onKeyDown={handleKeyDown}
          >
            <div
              className="tm-stage"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {hasInteracted && (
                <p aria-live="polite" style={styles.srOnly}>
                  Showing testimonial {activeIndex + 1} of {total}: {current.name}
                </p>
              )}

              <div className="tm-viewport">
                <AnimatePresence
                  mode="wait"
                  initial={false}
                  custom={{ dir: direction, reduced: shouldReduceMotion }}
                >
                  <motion.article
                    key={current.name}
                    custom={{ dir: direction, reduced: shouldReduceMotion }}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.36,
                      ease: EASE_OUT,
                    }}
                    className="tm-slide-grid"
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={styles.quoteIconWrap} aria-hidden="true">
                        <Quote size={18} strokeWidth={2.2} />
                      </div>
                      <blockquote style={styles.blockquote}>
                        “{current.text}”
                      </blockquote>
                    </div>

                    <div className="tm-profile-col">
                      <StudentPortrait
                        key={current.name}
                        student={current}
                        shouldReduceMotion={shouldReduceMotion}
                      />

                      <div style={{ minWidth: 0 }}>
                        <h3 style={styles.authorName}>{current.name}</h3>
                        <div style={styles.authorRole}>{current.role}</div>
                        <div style={styles.authorCourse}>Course: {current.course}</div>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>

            <div className="tm-controls">
              <div className="tm-pagination">
                <span style={styles.counter} aria-hidden="true">
                  {counterText}
                </span>

                <div className="tm-dots" role="tablist" aria-label="Choose a testimonial">
                  {testimonials.map((item, idx) => {
                    const isActive = idx === activeIndex
                    return (
                      <button
                        key={item.name}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Testimonial ${idx + 1} of ${total}: ${item.name}`}
                        onClick={() => goToSlide(idx)}
                        className="tm-dot-btn"
                      >
                        <motion.span
                          aria-hidden="true"
                          initial={false}
                          animate={{
                            width: isActive ? 28 : 8,
                            backgroundColor: isActive ? colors.primary : colors.slate300,
                          }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.26,
                            ease: EASE_OUT,
                          }}
                          style={{
                            display: 'block',
                            height: '6px',
                            borderRadius: '9999px',
                          }}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="tm-nav-group">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  aria-disabled={isFirst}
                  disabled={isFirst}
                  onClick={goPrev}
                  className="tm-nav-btn tm-nav-btn--prev"
                >
                  <ArrowLeft size={17} className="tm-nav-icon-prev" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  aria-label="Next testimonial"
                  aria-disabled={isLast}
                  disabled={isLast}
                  onClick={goNext}
                  className="tm-nav-btn tm-nav-btn--next"
                >
                  <ArrowRight size={17} className="tm-nav-icon-next" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
