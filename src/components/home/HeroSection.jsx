import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MOTION_EASE } from '../animations/motionConfig'
import institute from '../../data/institute'
import { colors } from '../../styles/theme'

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
  const videoRef = useRef(null)
  const [videoFailed, setVideoFailed] = useState(false)

  const attemptPlay = useCallback(() => {
    const video = videoRef.current
    if (!video || videoFailed) return

    // Enforce muted & inline DOM properties synchronously for iOS Safari / Android Chrome autoplay.
    video.defaultMuted = true
    video.muted = true
    video.playsInline = true
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')

    if (!video.paused) return

    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {})
    }
  }, [videoFailed])

  useEffect(() => {
    if (videoFailed) return undefined
    attemptPlay()

    const handleResume = () => attemptPlay()
    window.addEventListener('touchstart', handleResume, { passive: true, once: true })
    window.addEventListener('pointerdown', handleResume, { passive: true, once: true })
    document.addEventListener('visibilitychange', handleResume)

    return () => {
      window.removeEventListener('touchstart', handleResume)
      window.removeEventListener('pointerdown', handleResume)
      document.removeEventListener('visibilitychange', handleResume)
    }
  }, [attemptPlay, videoFailed])

  return (
    <section aria-labelledby="hero-heading" className="fv-hero">
      {/* Full-viewport background video */}
      <div className="fv-hero-video-stage" aria-hidden="true">
        <motion.div
          className="fv-hero-video-frame"
          initial={shouldReduceMotion ? false : { scale: 1.02 }}
          animate={{ scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.75,
            ease: MOTION_EASE,
          }}
        >
          {!videoFailed ? (
            <video
              ref={videoRef}
              className="fv-hero-video"
              src={HERO_VIDEO_URL}
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              preload="auto"
              onLoadedData={attemptPlay}
              onCanPlay={attemptPlay}
              onError={() => setVideoFailed(true)}
            />
          ) : (
            <img
              src="/images/hero-student.webp"
              alt=""
              className="fv-hero-video"
              loading="eager"
              decoding="async"
            />
          )}
        </motion.div>
      </div>

      {/* Bottom Editorial Content over White Gradient */}
      <div className="fv-hero-bottom">
        <div className="fv-hero-bottom-inner">
          <div style={styles.leftContent}>
            <motion.div
              className="fv-hero-subtitle"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : 0.05,
                ease: MOTION_EASE,
              }}
            >
              <span className="fv-hero-subtitle-dot" aria-hidden="true" />
              <span>{institute.tagline}</span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              className="fv-hero-heading"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.1,
                ease: MOTION_EASE,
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
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              delay: shouldReduceMotion ? 0 : 0.16,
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
