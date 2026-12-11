import { motion, useReducedMotion } from 'framer-motion'
import institute from '../../data/institute'
import { colors } from '../../styles/theme'

const HERO_EASE = [0.16, 1, 0.3, 1]

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4'

const DOMAIN_TAGS = ['Full Stack', 'Cloud & DevOps', 'Cyber Security', 'Networking']

const styles = {
  leftContent: {
    minWidth: 0,
    maxWidth: '46rem',
  },
  headingAccent: {
    color: colors.primary,
  },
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
