import { useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { MOTION_EASE } from '../animations/motionConfig'
import { colors, shadows, sharedStyles } from '../../styles/theme'

const styles = {
  dialogWrapper: {
    position: 'fixed',
    inset: 0,
    zIndex: 50,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.75rem',
  },
  backdrop: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgb(15 23 42 / 0.85)',
    backdropFilter: 'blur(4px)',
  },
  modalCard: {
    position: 'relative',
    zIndex: 10,
    maxWidth: '56rem',
    width: '100%',
    overflow: 'hidden',
    borderRadius: '1rem',
    backgroundColor: colors.ink,
    boxShadow: shadows.xxl,
    border: '1px solid rgb(255 255 255 / 0.15)',
  },
  iconBtnBase: {
    position: 'absolute',
    display: 'inline-flex',
    height: '2.75rem',
    width: '2.75rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '9999px',
    '--ui-bg': 'rgb(15 23 42 / 0.8)',
    '--ui-bg-hover': colors.ink,
    '--ui-color': colors.white,
    '--ui-color-hover': colors.white,
    '--ui-border': 'rgb(255 255 255 / 0.2)',
    '--ui-border-hover': 'rgb(255 255 255 / 0.2)',
    backgroundColor: 'rgb(15 23 42 / 0.8)',
    color: colors.white,
    border: '1px solid rgb(255 255 255 / 0.2)',
  },
  mediaBox: {
    position: 'relative',
    backgroundColor: 'rgb(0 0 0 / 0.95)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    maxHeight: '75vh',
    width: '100%',
    objectFit: 'contain',
  },
  footer: {
    padding: '1rem 1.25rem',
    backgroundColor: colors.ink,
    borderTop: '1px solid rgb(255 255 255 / 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
  },
  caption: {
    fontSize: '0.875rem',
    fontWeight: 500,
    color: colors.white,
    textTransform: 'capitalize',
  },
  hint: {
    ...sharedStyles.monoLabel,
    color: colors.slate300,
    flexShrink: 0,
  },
}

export default function ImageModal({
  image,
  isOpen,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  counterText = '',
}) {
  const modalCardRef = useRef(null)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)
  const touchStartRef = useRef(null)
  const callbacksRef = useRef({ onClose, onPrev, onNext, hasPrev, hasNext })
  const shouldReduceMotion = Boolean(useReducedMotion())

  useEffect(() => {
    callbacksRef.current = { onClose, onPrev, onNext, hasPrev, hasNext }
  })

  useEffect(() => {
    if (!isOpen) return

    previousFocusRef.current = document.activeElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 0)

    const handleKeyDown = (e) => {
      const {
        onClose: closeModal,
        onPrev: prevImage,
        onNext: nextImage,
        hasPrev: canPrev,
        hasNext: canNext,
      } = callbacksRef.current

      if (e.key === 'Escape') {
        closeModal()
      } else if (e.key === 'ArrowLeft' && canPrev && prevImage) {
        prevImage()
      } else if (e.key === 'ArrowRight' && canNext && nextImage) {
        nextImage()
      } else if (e.key === 'Tab' && modalCardRef.current) {
        const focusables = modalCardRef.current.querySelectorAll(
          'button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus()
      }
    }
  }, [isOpen])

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
      if (dx < 0 && hasNext && onNext) onNext()
      else if (dx > 0 && hasPrev && onPrev) onPrev()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-caption"
          style={styles.dialogWrapper}
        >
          {/* Backdrop */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease: MOTION_EASE }}
            onClick={onClose}
            style={styles.backdrop}
          />

          {/* Modal Container */}
          <motion.div
            ref={modalCardRef}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: MOTION_EASE }}
            style={styles.modalCard}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="ui-hover-surface"
              style={{ ...styles.iconBtnBase, right: '0.75rem', top: '0.75rem', zIndex: 20 }}
              aria-label="Close image preview"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div
              className="r-modal-media"
              style={styles.mediaBox}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={image.image}
                  src={image.image}
                  alt={image.caption}
                  width={image.width}
                  height={image.height}
                  decoding="async"
                  style={styles.img}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: MOTION_EASE }}
                  onError={(e) => {
                    e.currentTarget.src = '/images/placeholder.svg'
                  }}
                />
              </AnimatePresence>

              {hasPrev && onPrev && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photo"
                  className="ui-hover-surface"
                  style={{
                    ...styles.iconBtnBase,
                    left: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                  }}
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
              )}

              {hasNext && onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photo"
                  className="ui-hover-surface"
                  style={{
                    ...styles.iconBtnBase,
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                  }}
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              )}
            </div>

            <div style={styles.footer}>
              <p id="gallery-modal-caption" style={styles.caption}>
                {image.caption.replace('Placeholder: ', '')}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                {counterText && (
                  <span style={styles.hint}>{counterText}</span>
                )}
                <span className="show-sm-inline" style={styles.hint}>
                  ESC to close
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
