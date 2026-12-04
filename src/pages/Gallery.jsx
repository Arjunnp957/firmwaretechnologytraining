import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Maximize2, ArrowRight, Image as ImageIcon } from 'lucide-react'
import SEO from '../components/common/SEO'
import ImageModal from '../components/gallery/ImageModal'
import gallery from '../data/gallery'
import { getActiveSorted } from '../utils/dataHelpers'
import usePointerInteraction from '../hooks/usePointerInteraction'
import { colors, shadows, sharedStyles } from '../styles/theme'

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

function GalleryCard({ item, index, onSelect }) {
  const { ref, canInteract, handlers } = usePointerInteraction()
  const cleanCaption = item.caption.replace('Placeholder: ', '')

  return (
    <button
      ref={ref}
      {...handlers}
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`View photo: ${cleanCaption}`}
      className={`ui-group ui-hover-surface ${getGridSpanClass(index)}`}
      style={styles.cardBtn}
    >
      <img
        src={item.image}
        alt={cleanCaption}
        loading={index < 2 ? 'eager' : 'lazy'}
        className="ui-group-zoom"
        style={styles.img}
        onError={(e) => {
          e.currentTarget.src = '/images/placeholder.svg'
        }}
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
    </button>
  )
}

export default function Gallery() {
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
        title="Campus & Computer Lab Gallery"
        description="Take a visual tour of our modern computer labs, classrooms, project demo sessions, and student workshops."
        canonicalUrl="/gallery"
      />

      <section
        className="r-section-pt-10-14-pb-10-12"
        style={{ backgroundColor: colors.canvas, borderBottom: `1px solid ${colors.border}` }}
      >
        <div className="container-page">
          <div style={{ maxWidth: '42rem' }}>
            <span style={sharedStyles.eyebrow}>Campus Gallery</span>
            <h1 className="r-h1-30-36" style={{ marginTop: '0.625rem', fontWeight: 700, color: colors.ink, letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Life at Firmware Technology Training
            </h1>
            <p className="r-lead-16-18" style={{ marginTop: '0.75rem', color: colors.secondary, lineHeight: 1.625 }}>
              A look inside our classrooms, computer labs, workshops, and practical learning sessions.
            </p>
          </div>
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
                />
              ))}
            </div>
          ) : (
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
          )}
        </div>
      </section>

      <section
        className="r-section-py-12-14"
        style={{ backgroundColor: colors.canvas, borderTop: `1px solid ${colors.border}` }}
      >
        <div className="container-page">
          <div
            className="r-section-header r-card-pad-lg"
            style={{ ...sharedStyles.surfaceCard, alignItems: 'center' }}
          >
            <div style={{ maxWidth: '36rem' }}>
              <h2 style={{ fontSize: '1.375rem', fontWeight: 700, color: colors.ink }}>
                Visit Our Campus or Explore Training Tracks
              </h2>
              <p className="r-body-14-16" style={{ marginTop: '0.375rem', color: colors.secondary, lineHeight: 1.625 }}>
                See our lab setup in person or browse our courses to find the program that fits your career goals.
              </p>
            </div>

            <div className="r-hero-actions" style={{ flexShrink: 0 }}>
              <Link to="/courses" className="ui-btn" style={sharedStyles.btnPrimary}>
                <span>Explore Courses</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="ui-btn" style={sharedStyles.btnSecondary}>
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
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
      />
    </div>
  )
}
