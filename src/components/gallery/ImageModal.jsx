import { useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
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
}) {
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)
  const callbacksRef = useRef({ onClose, onPrev, onNext, hasPrev, hasNext })
  const shouldReduceMotion = useReducedMotion()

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
            transition={{ duration: 0.16 }}
            onClick={onClose}
            style={styles.backdrop}
          />

          {/* Modal Container */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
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

            <div className="r-modal-media" style={styles.mediaBox}>
              <img
                src={image.image}
                alt={image.caption}
                style={styles.img}
                onError={(e) => {
                  e.currentTarget.src = '/images/placeholder.svg'
                }}
              />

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
              <span className="show-sm-inline" style={styles.hint}>
                ESC to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
