import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { MOTION_EASE } from '../animations/motionConfig'
import { colors, fonts, sharedStyles } from '../../styles/theme'

const testimonials = [
  {
    name: 'Priya M',
    role: 'Frontend Developer at Infosys',
    course: 'Full Stack Web Development',
    text: 'Coming from a non-CS background, I was intimidated by coding. The instructors at the institute broke down React and JavaScript so clearly and gave personal attention during lab hours. Within 2 months of graduation, I secured my first developer role!',
  },
  {
    name: 'Rahul K',
    role: 'Python & Automation Engineer',
    course: 'Python Programming',
    text: 'The emphasis on practical code rather than boring slides made all the difference. The hands-on project assignments directly helped me clear the technical rounds during campus placement.',
  },
  {
    name: 'Ananya Nair',
    role: 'Data Analyst at Mu Sigma',
    course: 'Data Analytics with SQL & Python',
    text: 'Excellent curriculum and real-world datasets! The trainers are industry professionals who shared genuine interview tips and reviewed my portfolio before every submission.',
  },
]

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
  blockquote: {
    margin: 0,
    fontFamily: fonts.sans,
    fontSize: '0.9375rem',
    fontWeight: 400,
    color: colors.ink,
    lineHeight: 1.7,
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
    fontSize: '0.8125rem',
    fontWeight: 600,
    color: colors.primary,
    lineHeight: 1.4,
  },
  authorCourse: {
    marginTop: '0.125rem',
    fontSize: '0.75rem',
    color: colors.secondary,
    lineHeight: 1.4,
  },
}

export default function TestimonialsSection() {
  const trackRef = useRef(null)
  const firstCardRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(testimonials.length > 1)
  const shouldReduceMotion = Boolean(useReducedMotion())

  const updateScrollState = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
    const left = track.scrollLeft

    setCanScrollPrev(left > 6)
    setCanScrollNext(left < maxScroll - 6)

    if (maxScroll <= 0) {
      setActiveIndex(0)
      return
    }

    const ratio = Math.min(1, Math.max(0, left / maxScroll))
    setActiveIndex(Math.round(ratio * (testimonials.length - 1)))
  }, [])

  useEffect(() => {
    updateScrollState()
    window.addEventListener('resize', updateScrollState, { passive: true })
    return () => window.removeEventListener('resize', updateScrollState)
  }, [updateScrollState])

  const scrollToCard = (targetIndex) => {
    const track = trackRef.current
    if (!track) return
    const bounded = Math.max(0, Math.min(testimonials.length - 1, targetIndex))
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
    const targetLeft =
      testimonials.length > 1 ? (maxScroll * bounded) / (testimonials.length - 1) : 0

    track.scrollTo({
      left: targetLeft,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }

  const handlePrev = () => {
    const track = trackRef.current
    if (!track) return
    const firstCard = firstCardRef.current
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth * 0.8
    track.scrollBy({
      left: -step,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }

  const handleNext = () => {
    const track = trackRef.current
    if (!track) return
    const firstCard = firstCardRef.current
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth * 0.8
    track.scrollBy({
      left: step,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handlePrev()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleNext()
    } else if (e.key === 'Home') {
      e.preventDefault()
      scrollToCard(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      scrollToCard(testimonials.length - 1)
    }
  }

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="r-section-py-16-24"
      style={styles.section}
    >
      <div className="container-page">
        {/* Section Header + Left/Right Controls */}
        <motion.div
          className="tm-header"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.48, ease: MOTION_EASE }}
        >
          <div style={{ maxWidth: '36rem' }}>
            <span style={sharedStyles.eyebrow}>
              <Quote size={13} strokeWidth={2.2} aria-hidden="true" />
              <span>Student Testimonials</span>
            </span>
            <h2 id="testimonials-heading" className="r-h2-30-36" style={styles.heading}>
              What Our Students Say.
            </h2>
          </div>

          {testimonials.length > 1 && (
            <div className="tm-header-controls">
              <button
                type="button"
                aria-label="Scroll testimonials left"
                onClick={handlePrev}
                disabled={!canScrollPrev}
                className="tm-circle-btn tm-circle-btn--prev"
              >
                <ArrowLeft size={18} className="tm-nav-icon-prev" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Scroll testimonials right"
                onClick={handleNext}
                disabled={!canScrollNext}
                className="tm-circle-btn tm-circle-btn--next"
              >
                <ArrowRight size={18} className="tm-nav-icon-next" aria-hidden="true" />
              </button>
            </div>
          )}
        </motion.div>

        {/* Horizontal Scrollable Cards */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: MOTION_EASE,
          }}
        >
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Student testimonials"
            tabIndex={0}
            className="tm-carousel-region"
            onKeyDown={handleKeyDown}
          >
            <div
              ref={trackRef}
              onScroll={updateScrollState}
              className="tm-scroll-track"
            >
              {testimonials.map((item, idx) => (
                <article
                  key={item.name}
                  ref={idx === 0 ? firstCardRef : undefined}
                  className="tm-scroll-card ui-hover-card-blue"
                >
                  <div>
                    <div className="tm-quote-mark" aria-hidden="true">
                      <Quote size={18} strokeWidth={2.2} />
                    </div>
                    <blockquote style={styles.blockquote}>
                      “{item.text}”
                    </blockquote>
                  </div>

                  <div className="tm-author-bar">
                    <h3 style={styles.authorName}>{item.name}</h3>
                    {item.role && (
                      <p style={styles.authorRole}>{item.role}</p>
                    )}
                    {item.course && (
                      <p style={styles.authorCourse}>{item.course}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Minimal Scroll Position Indicators */}
            {testimonials.length > 1 && (
              <div className="tm-dots" role="tablist" aria-label="Scroll to testimonial">
                {testimonials.map((item, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={item.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Testimonial ${idx + 1} of ${testimonials.length}: ${item.name}`}
                      onClick={() => scrollToCard(idx)}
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
                          ease: MOTION_EASE,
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
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
