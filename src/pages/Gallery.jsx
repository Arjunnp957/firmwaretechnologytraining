import { useState, useMemo } from 'react'
import { Maximize2, Image as ImageIcon } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/common/SEO'
import ScrollReveal from '../components/animations/ScrollReveal'
import ImageModal from '../components/gallery/ImageModal'
import gallery from '../data/gallery'
import { getActiveSorted } from '../utils/dataHelpers'
import usePointerInteraction from '../hooks/usePointerInteraction'
import { colors, shadows, sharedStyles } from '../styles/theme'

const EASE_OUT = [0.22, 1, 0.36, 1]

function getGridSpanClass(index) {
  const pattern = [
    'r-gallery-tile-7-340',
    'r-gallery-tile-5-340',
    'r-gallery-tile-5-320',
    'r-gallery-tile-7-320',
    'r-gallery-tile-6-310',
    'r-gallery-tile-6-310',
  ]
  return pattern[index % pattern.length]
}

const styles = {
  cardBtn: {
    position: 'relative',
    aspectRatio: '4 / 3',
    width: '100%',
    overflow: 'hidden',
    borderRadius: '1rem',
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.canvas,
    textAlign: 'left',
    boxShadow: shadows.card,
    transition: 'box-shadow 200ms ease, border-color 200ms ease',
    '--ui-bg': colors.canvas,
    '--ui-bg-hover': colors.canvas,
    '--ui-border': colors.border,
    '--ui-border-hover': colors.borderStrong,
    '--ui-shadow': shadows.card,
    '--ui-shadow-hover': shadows.cardHover,
  },
  img: {
    height: '100%',
    width: '100%',
    objectFit: 'cover',
    objectPosition: '50% 35%',
    transition: 'transform 300ms ease',
  },
  cursorBadge: {
    pointerEvents: 'none',
    alignItems: 'center',
    gap: '0.375rem',
    position: 'absolute',
    zIndex: 20,
    borderRadius: '9999px',
    backgroundColor: 'rgb(15 23 42 / 0.9)',
    backdropFilter: 'blur(4px)',
    padding: '0.375rem 0.75rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: colors.white,
    boxShadow: shadows.lg,
    border: '1px solid rgb(255 255 255 / 0.15)',
    whiteSpace: 'nowrap',
    transition: 'opacity 150ms ease',
    left: 'clamp(3.75rem, var(--cursor-x, 50%), calc(100% - 3.75rem))',
    top: 'clamp(2.75rem, var(--cursor-y, 50%), calc(100% - 0.75rem))',
    opacity: 'var(--hover-active, 0)',
    transform: 'translate(-50%, -120%)',
  },
  captionBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
    background: 'linear-gradient(to top, rgb(15 23 42 / 0.8), rgb(15 23 42 / 0.35), transparent)',
    padding: '2.5rem 1rem 1rem',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: '0.75rem',
    color: colors.white,
  },
  mobileHintIcon: {
    display: 'inline-flex',
    height: '2rem',
    width: '2rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.5rem',
    backgroundColor: 'rgb(255 255 255 / 0.15)',
    backdropFilter: 'blur(4px)',
    color: colors.white,
  },
}

function GalleryCard({ item, index, onSelect, shouldReduceMotion }) {
  const { ref, canInteract, handlers } = usePointerInteraction()
  const cleanCaption = item.caption.replace('Placeholder: ', '')

  return (
    <motion.button
      ref={ref}
      {...handlers}
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`View photo: ${cleanCaption}`}
      className={`ui-group ui-hover-surface ${getGridSpanClass(index)}`}
      style={styles.cardBtn}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.48,
        delay: shouldReduceMotion ? 0 : (index % 2) * 0.06,
        ease: EASE_OUT,
      }}
    >
      <img
  src={item.image}
  alt={cleanCaption}
  width={item.width}
  height={item.height}
  loading={index < 2 ? 'eager' : 'lazy'}
  className="ui-group-zoom"
  style={styles.img}
/>

      {canInteract && (
        <span aria-hidden="true" className="show-md-flex" style={styles.cursorBadge}>
          <Maximize2 size={12} />
          <span>View Image</span>
        </span>
      )}

      <div className="photo-overlay" style={styles.captionBar}>
        <span
          className="clamp-1"
          style={{ fontSize: '0.875rem', fontWeight: 600, textTransform: 'capitalize' }}
        >
          {cleanCaption}
        </span>
        <span className="hide-md" style={styles.mobileHintIcon} aria-hidden="true">
          <Maximize2 size={14} />
        </span>
      </div>
    </motion.button>
  )
}

export default function Gallery() {
  const shouldReduceMotion = useReducedMotion()
  const allImages = useMemo(() => getActiveSorted(gallery), [])
  const [selectedIndex, setSelectedIndex] = useState(null)

  const selectedImage =
    selectedIndex !== null ? allImages[selectedIndex] : null

  const handlePrev = () => {
    if (selectedIndex === null || allImages.length === 0) return
    setSelectedIndex((selectedIndex - 1 + allImages.length) % allImages.length)
  }

  const handleNext = () => {
    if (selectedIndex === null || allImages.length === 0) return
    setSelectedIndex((selectedIndex + 1) % allImages.length)
  }

  return (
    <div>
      <SEO
        title="Campus & Computer Lab Gallery in Kannur"
        description="View our computer labs, classrooms, workshops, and practical technical training spaces at Firmware Technology Training in Kannur, Kerala."
        canonicalUrl="/gallery"
      />

      <section
        className="r-section-pt-10-14-pb-10-12"
        style={{ backgroundColor: colors.canvas, borderBottom: `1px solid ${colors.border}` }}
      >
        <div className="container-page">
          <ScrollReveal duration={0.45} y={14}>
            <div style={{ maxWidth: '42rem' }}>
              <span style={sharedStyles.eyebrow}>Campus Gallery</span>
              <h1 className="r-h1-30-36" style={{ marginTop: '0.625rem', fontWeight: 700, color: colors.ink, letterSpacing: '-0.025em', lineHeight: 1.2 }}>
                Life at Firmware Technology Training
              </h1>
              <p className="r-lead-16-18" style={{ marginTop: '0.75rem', color: colors.secondary, lineHeight: 1.625 }}>
                A look inside our classrooms, computer labs, workshops, and practical learning sessions.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="r-section-py-12-16" style={{ backgroundColor: colors.surface }}>
        <div className="container-page">
          {allImages.length > 0 ? (
            <div className="r-gallery-grid" style={{ gap: '1rem' }}>
              {allImages.map((item, idx) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  index={idx}
                  onSelect={setSelectedIndex}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </div>
          ) : (
            <ScrollReveal duration={0.42} y={12}>
              <div
                style={{
                  ...sharedStyles.surfaceCard,
                  border: `1px dashed ${colors.borderStrong}`,
                  padding: '3rem',
                  textAlign: 'center',
                }}
              >
                <div style={{ ...sharedStyles.iconWell, height: '3rem', width: '3rem', marginInline: 'auto', marginBottom: '0.75rem' }}>
                  <ImageIcon size={22} aria-hidden="true" />
                </div>
                <h2 style={{ fontSize: '1rem', fontWeight: 700, color: colors.ink }}>
                  No gallery photos available yet
                </h2>
                <p style={{ marginTop: '0.25rem', fontSize: '0.875rem', color: colors.secondary }}>
                  Campus and lab photographs will appear here once added.
                </p>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      <ImageModal
        image={selectedImage}
        isOpen={selectedImage !== null}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={allImages.length > 1}
        hasNext={allImages.length > 1}
        counterText={
          selectedIndex !== null ? `${selectedIndex + 1} / ${allImages.length}` : ''
        }
      />
    </div>
  )
}
