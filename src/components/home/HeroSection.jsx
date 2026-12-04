import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle,
  Sparkles,
  Star,
  MessageCircle,
} from 'lucide-react'
import banners from '../../data/banners'
import institute from '../../data/institute'
import { getWhatsAppUrl } from '../../utils/whatsapp'
import { colors, fonts, shadows } from '../../styles/theme'

const HERO_EASE = [0.22, 1, 0.36, 1]

const styles = {
  section: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: colors.lightBlue,
    borderBottom: `1px solid ${colors.border}`,
  },
  glowLeft: {
    position: 'absolute',
    top: 0,
    left: '-5rem',
    height: '18rem',
    width: '18rem',
    borderRadius: '9999px',
    backgroundColor: 'rgb(96 165 250 / 0.14)',
    filter: 'blur(64px)',
    pointerEvents: 'none',
  },
  glowRight: {
    position: 'absolute',
    top: '1.5rem',
    right: '4%',
    height: '28rem',
    width: '28rem',
    borderRadius: '9999px',
    background:
      'radial-gradient(circle, rgb(37 99 235 / 0.15) 0%, rgb(96 165 250 / 0.09) 48%, transparent 74%)',
    filter: 'blur(48px)',
    pointerEvents: 'none',
  },
  mobileImg: {
    height: '100%',
    width: '100%',
    objectFit: 'cover',
    objectPosition: '72% 25%',
  },
  mobileFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '7rem',
    background: 'linear-gradient(to top, #EAF4FF, transparent)',
    pointerEvents: 'none',
  },
  desktopPhotoWrap: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    width: '65%',
    overflow: 'hidden',
    zIndex: 1,
  },
  desktopImg: {
    height: '100%',
    width: '100%',
    objectFit: 'cover',
    objectPosition: 'right',
  },
  desktopLeftFade: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '33.333333%',
    background: 'linear-gradient(to right, #EAF4FF, rgb(234 244 255 / 0.6), transparent)',
    pointerEvents: 'none',
    zIndex: 2,
  },
  desktopBottomFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '6rem',
    background: 'linear-gradient(to top, #EAF4FF, transparent)',
    pointerEvents: 'none',
    zIndex: 2,
  },
  innerWrap: {
    position: 'relative',
    zIndex: 10,
    pointerEvents: 'none',
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    pointerEvents: 'auto',
  },
  pill: {
    display: 'inline-flex',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: '0.5rem',
    borderRadius: '9999px',
    backgroundColor: colors.white,
    border: `1px solid ${colors.border}`,
    padding: '0.375rem 0.875rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.05em',
    color: colors.navy,
    boxShadow: shadows.xs,
  },
  h1: {
    fontFamily: fonts.sans,
    fontWeight: 900,
    letterSpacing: '-0.025em',
    color: colors.navy,
    lineHeight: 1.12,
  },
  subtitle: {
    color: colors.secondary,
    lineHeight: 1.625,
    maxWidth: '42rem',
    fontWeight: 400,
  },
  trustGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '0.75rem',
    paddingTop: '0.5rem',
    fontSize: '0.875rem',
    color: colors.navy,
  },
  trustItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  actionsRow: {
    paddingTop: '1rem',
  },
  primaryBtn: {
    '--ui-bg': colors.primary,
    '--ui-bg-hover': colors.primaryHover,
    '--ui-color': colors.white,
    '--ui-color-hover': colors.white,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    '--ui-shadow': shadows.md,
    '--ui-shadow-hover': shadows.lg,
    padding: '0.875rem 1.5rem',
    fontSize: '1rem',
    fontWeight: 700,
    minHeight: '3.25rem',
  },
  secondaryBtn: {
    '--ui-bg': colors.white,
    '--ui-bg-hover': colors.lightBlue,
    '--ui-color': colors.primary,
    '--ui-color-hover': colors.primaryHover,
    '--ui-border': colors.primary,
    '--ui-border-hover': colors.primaryHover,
    '--ui-shadow': shadows.xs,
    '--ui-shadow-hover': shadows.xs,
    borderWidth: '2px',
    padding: '0.875rem 1.5rem',
    fontSize: '1rem',
    fontWeight: 700,
    minHeight: '3.25rem',
  },
  socialProof: {
    paddingTop: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  avatarsWrap: {
    display: 'flex',
  },
  avatarBase: {
    display: 'flex',
    height: '2.25rem',
    width: '2.25rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '9999px',
    border: `2px solid ${colors.white}`,
    fontSize: '0.75rem',
    fontWeight: 700,
    color: colors.white,
    boxShadow: shadows.xs,
  },
}

const trustPoints = [
  '100% Practical Lab Training',
  'Dedicated Placement Cell',
  'Industry Expert Mentors',
  'Recognized Certifications',
]

function useIsCompactViewport() {
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  )

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const mq = window.matchMedia('(max-width: 1023px)')
    const onChange = (e) => setIsCompact(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return isCompact
}

export default function HeroSection() {
  const sectionRef = useRef(null)
  const hero = banners.hero
  const shouldReduceMotion = useReducedMotion()
  const isCompact = useIsCompactViewport()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Scroll-driven transforms (disabled cleanly for reduced-motion, dialed down on mobile/tablet)
  const disableParallax = Boolean(shouldReduceMotion || isCompact)

  const desktopImageY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, disableParallax ? 0 : -44]
  )
  const desktopImageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, shouldReduceMotion ? 1 : isCompact ? 1 : 0.94]
  )
  const desktopImageOpacity = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    [1, shouldReduceMotion ? 1 : 0.94, shouldReduceMotion ? 1 : 0.85]
  )

  const mobileImageY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : -12]
  )

  const headingScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : isCompact ? -16 : -44]
  )
  const bodyScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : isCompact ? -10 : -30]
  )
  const ctaScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : isCompact ? -8 : -22]
  )
  const contentScrollOpacity = useTransform(
    scrollYProgress,
    [0, 0.22, 0.82],
    [1, 1, shouldReduceMotion ? 1 : isCompact ? 0.55 : 0.15]
  )

  const glowScrollOpacity = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    shouldReduceMotion ? [0.65, 0.65, 0.65] : [0.65, 0.9, 0.35]
  )
  const glowScrollScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, shouldReduceMotion ? 1 : 1.08]
  )

  const demoWhatsAppUrl = getWhatsAppUrl(
    `Hello ${institute.name}! I would like to book a free demo session for IT certification courses.`
  )

  const durationScale = isCompact ? 0.75 : 1
  const distanceScale = isCompact ? 0.6 : 1

  const revealItem = (delay, distanceY = 14) =>
    shouldReduceMotion
      ? {
          initial: false,
          whileInView: { opacity: 1, y: 0 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y: Math.round(distanceY * distanceScale) },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.1 },
          transition: {
            duration: 0.52 * durationScale,
            delay: delay * durationScale,
            ease: HERO_EASE,
          },
        }

  const imageReveal = shouldReduceMotion
    ? {
        initial: false,
        whileInView: { opacity: 1, scale: 1, y: 0 },
        transition: { duration: 0 },
      }
    : {
        initial: {
          opacity: 0,
          scale: isCompact ? 0.97 : 0.94,
          y: isCompact ? 8 : 16,
        },
        whileInView: { opacity: 1, scale: 1, y: 0 },
        viewport: { once: true, amount: 0.1 },
        transition: {
          duration: isCompact ? 0.48 : 0.72,
          delay: 0.06,
          ease: HERO_EASE,
        },
      }

  return (
    <section ref={sectionRef} className="r-hero-section" style={styles.section}>
      <div style={styles.glowLeft} aria-hidden="true" />
      <motion.div
        style={{
          ...styles.glowRight,
          opacity: glowScrollOpacity,
          scale: glowScrollScale,
        }}
        aria-hidden="true"
      />

      {/* Mobile/tablet hero photo (minimal scroll offset, zero clipping) */}
      <div className="r-hero-mobile-img hide-lg-block">
        <motion.div style={{ height: '100%', width: '100%', y: mobileImageY }}>
          <motion.div {...imageReveal} style={{ height: '100%', width: '100%' }}>
            <img
              src="/images/hero-student.webp"
              alt="Student learning on a laptop"
              fetchPriority="high"
              style={styles.mobileImg}
            />
          </motion.div>
        </motion.div>
        <div style={styles.mobileFade} />
      </div>

      {/* Desktop hero photo: outer scroll parallax + scale (1 -> 0.94), inner entrance + subtle hover */}
      <div className="show-lg-block hero-photo-stage" style={styles.desktopPhotoWrap}>
        <motion.div
          style={{
            height: '100%',
            width: '100%',
            transformOrigin: 'center center',
            y: desktopImageY,
            scale: desktopImageScale,
            opacity: desktopImageOpacity,
            willChange: 'transform, opacity',
          }}
        >
          <motion.div
            {...imageReveal}
            style={{ height: '100%', width: '100%', transformOrigin: 'center center' }}
          >
            <img
              src="/images/hero-student.webp"
              alt="Student learning on a laptop"
              className="hero-img-hover"
              style={styles.desktopImg}
            />
          </motion.div>
        </motion.div>
        <div style={styles.desktopLeftFade} />
        <div style={styles.desktopBottomFade} />
      </div>

      <div className="container-page r-hero-inner" style={styles.innerWrap}>
        <div className="r-grid-12-lg" style={{ gap: '3rem', alignItems: 'center' }}>
          <div className="r-lg-col-span-7" style={styles.leftCol}>
            {/* 1. Eyebrow Pill */}
            <motion.div style={{ y: headingScrollY }}>
              <motion.div {...revealItem(0.05, 10)} style={styles.pill}>
                <Sparkles size={14} style={{ color: colors.primary }} aria-hidden="true" />
                <span>BUILD SKILLS. BUILD YOUR CAREER.</span>
              </motion.div>
            </motion.div>

            {/* 2. Main Headline */}
            <motion.div style={{ y: headingScrollY, willChange: 'transform' }}>
              <motion.h1
                {...revealItem(0.14, 16)}
                className="r-hero-h1"
                style={styles.h1}
              >
                Turn Your Passion for{' '}
                <span style={{ color: colors.primary }}>Technology</span> Into a Career.
              </motion.h1>
            </motion.div>

            {/* 3. Description + Trust Points */}
            <motion.div
              style={{
                y: bodyScrollY,
                opacity: contentScrollOpacity,
                willChange: 'transform, opacity',
              }}
            >
              <motion.div
                {...revealItem(0.24, 12)}
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                <p className="r-hero-sub" style={styles.subtitle}>
                  Learn in-demand IT skills through practical training, real-world projects, and expert guidance. Get career-ready with TTI.
                </p>

                <div style={styles.trustGrid}>
                  {trustPoints.map((point) => (
                    <div key={point} style={styles.trustItem}>
                      <CheckCircle
                        size={18}
                        style={{ color: colors.primary, flexShrink: 0 }}
                        aria-hidden="true"
                      />
                      <span style={{ fontWeight: 600 }}>{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* 4. CTAs & Social Proof */}
            <motion.div
              style={{
                y: ctaScrollY,
                opacity: contentScrollOpacity,
                willChange: 'transform, opacity',
              }}
            >
              <motion.div
                {...revealItem(0.34, 12)}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
              >
                <div className="r-hero-actions" style={styles.actionsRow}>
                  <Link
                    to={hero.buttonUrl || '/courses'}
                    className="ui-btn"
                    style={styles.primaryBtn}
                  >
                    <span>Explore Courses</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>

                  <a
                    href={demoWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-btn"
                    style={styles.secondaryBtn}
                  >
                    <MessageCircle size={19} style={{ color: colors.primary }} aria-hidden="true" />
                    <span>Contact Us</span>
                  </a>
                </div>

                <div style={styles.socialProof}>
                  <div style={styles.avatarsWrap}>
                    {['#2563eb', '#1e3a5f', '#059669', '#d97706'].map((bg, idx) => (
                      <div
                        key={idx}
                        style={{
                          ...styles.avatarBase,
                          backgroundColor: bg,
                          marginLeft: idx === 0 ? 0 : '-0.5rem',
                        }}
                      >
                        {['AK', 'PS', 'RG', 'NV'][idx]}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: colors.amber500 }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" aria-hidden="true" />
                      ))}
                      <span style={{ marginLeft: '0.25rem', fontSize: '0.75rem', fontWeight: 700, color: colors.navy }}>
                        4.9 / 5.0
                      </span>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: colors.secondary }}>
                      Rated by 1,200+ trained students &amp; alumni
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
