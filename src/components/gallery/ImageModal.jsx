import { useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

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
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/85 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }
            }
            animate={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }
            }
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
            }
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative z-10 max-w-4xl w-full overflow-hidden rounded-2xl bg-ink shadow-2xl border border-white/15"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 text-white border border-white/20 hover:bg-ink transition-colors"
              aria-label="Close image preview"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="relative bg-black/95 flex items-center justify-center min-h-[240px] sm:min-h-[380px]">
              <img
                src={image.image}
                alt={image.caption}
                className="max-h-[75vh] w-full object-contain"
                onError={(e) => {
                  e.currentTarget.src = '/images/placeholder.svg'
                }}
              />

              {hasPrev && onPrev && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 text-white border border-white/20 hover:bg-ink transition-colors"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
              )}

              {hasNext && onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 text-white border border-white/20 hover:bg-ink transition-colors"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="px-5 py-4 bg-ink border-t border-white/10 flex items-center justify-between gap-4">
              <p
                id="gallery-modal-caption"
                className="text-sm font-medium text-white capitalize"
              >
                {image.caption.replace('Placeholder: ', '')}
              </p>
              <span className="font-mono-label text-xs text-slate-300 shrink-0 hidden sm:inline">
                ESC to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
