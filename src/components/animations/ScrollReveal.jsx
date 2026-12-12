import { motion, useReducedMotion } from 'framer-motion'
import { MOTION_EASE, VIEWPORT_CONFIG } from './motionConfig'

/**
 * Subtle viewport reveal for sections, headers, and standalone blocks.
 * Respects prefers-reduced-motion and preserves layout styling.
 */
export default function ScrollReveal({
  children,
  className = '',
  style,
  delay = 0,
  duration = 0.48,
  y = 16,
  once = VIEWPORT_CONFIG.once,
  amount = VIEWPORT_CONFIG.amount,
}) {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <motion.div
      className={className}
      style={style}
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: MOTION_EASE,
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Coordinates calm staggered entrances for child <StaggerItem> cards.
 */
export function StaggerContainer({
  children,
  className = '',
  style,
  stagger = 0.055,
  delayChildren = 0.03,
  once = true,
  amount = 0.08,
}) {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <motion.div
      className={className}
      style={style}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'visible'}
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : stagger,
            delayChildren: shouldReduceMotion ? 0 : delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Individual staggered item inside a <StaggerContainer>.
 */
export function StaggerItem({
  children,
  className = '',
  style,
  y = 14,
  duration = 0.44,
}) {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: shouldReduceMotion ? 0 : duration,
            ease: MOTION_EASE,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
