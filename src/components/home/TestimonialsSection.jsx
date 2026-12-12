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
    image: '/images/partners/i2.jpg',
    width: 1254,
    height: 1254,
    text: 'Coming from a non-CS background, I was intimidated by coding. The instructors at the institute broke down React and JavaScript so clearly and gave personal attention during lab hours. Within 2 months of graduation, I secured my first developer role!',
  },
  {
    name: 'Rahul K',
    role: 'Python & Automation Engineer',
    course: 'Python Programming',
    initials: 'RK',
    avatarBg: '#059669',
    image: '/images/partners/i1.jpg',
    width: 1254,
    height: 1254,
    text: 'The emphasis on practical code rather than boring slides made all the difference. The hands-on project assignments directly helped me clear the technical rounds during campus placement.',
  },
  {
    name: 'Ananya Nair',
    role: 'Data Analyst at Mu Sigma',
    course: 'Data Analytics with SQL & Python',
    initials: 'AN',
    avatarBg: '#1e3a5f',
    image: '/images/partners/i3.jpg',
    width: 1254,
    height: 1254,
    text: 'Excellent curriculum and real-world datasets! The trainers are industry professionals who shared genuine interview tips and reviewed my portfolio before every submission.',
  },
]

const cardSlideVariants = {
  enter: ({ dir, reduced }) =>
    reduced ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? 40 : -40, scale: 0.985 },
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: ({ dir, reduced }) =>
    reduced ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? -40 : 40, scale: 0.985 },
}

const previewVariants = {
  enter: ({ reduced }) => (reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }),
  center: { opacity: 1, scale: 1 },
  exit: ({ reduced }) => (reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }),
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
    color: colors.secondary,
    lineHeight: 1.625,
  },
  blockquote: {
    margin: 0,
    fontFamily: fonts.sans,
    fontSize: 'clamp(1rem, 0.95rem + 0.25vw, 1.125rem)',
    fontWeight: 400,
    color: colors.ink,
    lineHeight: 1.68,
  },
  avatar: {
    display: 'flex',
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: fonts.heading,
    fontSize: '1.375rem',
    fontWeight: 700,
    color: colors.white,
    letterSpacing: '0.02em',
  },
  authorName: {
    fontFamily: fonts.heading,
    fontSize: '1.0625rem',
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
    marginTop: '0.1875rem',
    fontSize: '0.8125rem',
    color: colors.secondary,
    lineHeight: 1.4,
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

function StudentPortrait({ student, imgClassName, decorative = false }) {
  const [imgError, setImgError] = useState(false)
  const hasImage = Boolean(student.image) && !imgError

  return hasImage ? (
    <img
      src={student.image}
      alt={decorative ? '' : student.name}
      width={student.width}
      height={student.height}
      loading="lazy"
      decoding="async"
      className={imgClassName}
      onError={() => setImgError(true)}
    />
  ) : (
    <div
      style={{ ...styles.avatar, backgroundColor: student.avatarBg }}
      aria-hidden="true"
    >
      {student.initials}
    </div>
  )
}

export default function TestimonialsSection() {
  const [[activeIndex, direction], setSlide] = useState([0, 1])
  const [hasInteracted, setHasInteracted] = useState(false)
  const touchStartRef = useRef(null)
  const shouldReduceMotion = Boolean(useReducedMotion())

  const total = testimonials.length
  const prevIndex = (activeIndex - 1 + total) % total
  const nextIndex = (activeIndex + 1) % total
  const current = testimonials[activeIndex]
  const prevStudent = testimonials[prevIndex]
  const nextStudent = testimonials[nextIndex]

  const goToSlide = (targetIndex, explicitDir) => {
    const normalized = ((targetIndex % total) + total) % total
    if (normalized === activeIndex) return
    const dir = explicitDir ?? (targetIndex > activeIndex ? 1 : -1)
    setHasInteracted(true)
    setSlide([normalized, dir])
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
    } else if (e.key === 'Home') {
      e.preventDefault()
      goToSlide(0, -1)
    } else if (e.key === 'End') {
      e.preventDefault()
      goToSlide(total - 1, 1)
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
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="r-section-py-16-24"
      style={styles.section}
    >
      <div className="container-page">
        {/* A. Section Header — Left Label/Heading, Right Supporting Description */}
        <motion.div
          className="tm-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: EASE_OUT }}
        >
          <div style={{ maxWidth: '34rem' }}>
            <span style={sharedStyles.eyebrow}>
              <Quote size={13} strokeWidth={2.2} aria-hidden="true" />
              <span>Student Testimonials</span>
            </span>
            <h2 id="testimonials-heading" className="r-h2-30-36" style={styles.heading}>
              What Our Students Say.
            </h2>
          </div>


        </motion.div>

        {/* B. Center-Focused Carousel + Side Previews */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: EASE_OUT,
          }}
        >
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Student testimonials"
            tabIndex={0}
            className="tm-carousel-region"
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {hasInteracted && (
              <p aria-live="polite" style={styles.srOnly}>
                Showing testimonial {activeIndex + 1} of {total}: {current.name}
              </p>
            )}

            <div className="tm-stage">
              {/* Left Side Preview (Previous Student) */}
              {total > 1 && (
                <div className="tm-side-preview">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={`View previous testimonial from ${prevStudent.name}`}
                    className="tm-side-btn tm-side-btn--prev"
                  >
                    <AnimatePresence
                      mode="wait"
                      initial={false}
                      custom={{ reduced: shouldReduceMotion }}
                    >
                      <motion.div
                        key={prevStudent.name}
                        custom={{ reduced: shouldReduceMotion }}
                        variants={previewVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          duration: shouldReduceMotion ? 0.01 : 0.25,
                          ease: EASE_OUT,
                        }}
                        style={{ width: '100%', height: '100%' }}
                      >
                        <StudentPortrait
                          student={prevStudent}
                          imgClassName="tm-active-img"
                          decorative
                        />
                      </motion.div>
                    </AnimatePresence>
                  </button>
                </div>
              )}

              {/* Active Center Testimonial Card */}
              <div className="tm-active-viewport">
                <AnimatePresence
                  mode="wait"
                  initial={false}
                  custom={{ dir: direction, reduced: shouldReduceMotion }}
                >
                  <motion.article
                    key={current.name}
                    custom={{ dir: direction, reduced: shouldReduceMotion }}
                    variants={cardSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.34,
                      ease: EASE_OUT,
                    }}
                    className="tm-active-card"
                  >
                    <div className="tm-active-media">
                      <StudentPortrait
                        student={current}
                        imgClassName="tm-active-img"
                      />
                    </div>

                    <div className="tm-active-body">
                      <div>
                        <div className="tm-quote-mark" aria-hidden="true">
                          <Quote size={18} strokeWidth={2.2} />
                        </div>
                        <blockquote style={styles.blockquote}>
                          “{current.text}”
                        </blockquote>
                      </div>

                      <div className="tm-author-bar">
                        <h3 style={styles.authorName}>{current.name}</h3>
                        {current.role && (
                          <p style={styles.authorRole}>{current.role}</p>
                        )}
                        {current.course && (
                          <p style={styles.authorCourse}>{current.course}</p>
                        )}
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              {/* Right Side Preview (Next Student) */}
              {total > 1 && (
                <div className="tm-side-preview">
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={`View next testimonial from ${nextStudent.name}`}
                    className="tm-side-btn tm-side-btn--next"
                  >
                    <AnimatePresence
                      mode="wait"
                      initial={false}
                      custom={{ reduced: shouldReduceMotion }}
                    >
                      <motion.div
                        key={nextStudent.name}
                        custom={{ reduced: shouldReduceMotion }}
                        variants={previewVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          duration: shouldReduceMotion ? 0.01 : 0.25,
                          ease: EASE_OUT,
                        }}
                        style={{ width: '100%', height: '100%' }}
                      >
                        <StudentPortrait
                          student={nextStudent}
                          imgClassName="tm-active-img"
                          decorative
                        />
                      </motion.div>
                    </AnimatePresence>
                  </button>
                </div>
              )}
            </div>

            {/* C. Centered Circular Navigation Buttons & Minimal Dots */}
            {total > 1 && (
              <div className="tm-nav-controls">
                <div className="tm-arrow-row">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={goPrev}
                    className="tm-circle-btn tm-circle-btn--prev"
                  >
                    <ArrowLeft size={18} className="tm-nav-icon-prev" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={goNext}
                    className="tm-circle-btn tm-circle-btn--next"
                  >
                    <ArrowRight size={18} className="tm-nav-icon-next" aria-hidden="true" />
                  </button>
                </div>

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
                            width: isActive ? 24 : 8,
                            backgroundColor: isActive ? colors.primary : colors.slate300,
                          }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.24,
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
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
