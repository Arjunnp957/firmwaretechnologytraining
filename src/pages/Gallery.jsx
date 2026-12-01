import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Maximize2, ArrowRight, Image as ImageIcon } from 'lucide-react'
import SEO from '../components/common/SEO'
import ImageModal from '../components/gallery/ImageModal'
import gallery from '../data/gallery'
import { getActiveSorted } from '../utils/dataHelpers'
import usePointerInteraction from '../hooks/usePointerInteraction'

function getGridSpanClass(index) {
  const pattern = [
    'lg:col-span-7 lg:h-[340px]',
    'lg:col-span-5 lg:h-[340px]',
    'lg:col-span-5 lg:h-[320px]',
    'lg:col-span-7 lg:h-[320px]',
    'lg:col-span-6 lg:h-[310px]',
    'lg:col-span-6 lg:h-[310px]',
  ]
  return pattern[index % pattern.length]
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
      className={`group relative aspect-4/3 lg:aspect-auto w-full overflow-hidden rounded-2xl border border-border bg-canvas text-left shadow-[var(--shadow-card)] transition-[box-shadow,border-color] duration-200 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] ${getGridSpanClass(
        index
      )}`}
    >
      <img
        src={item.image}
        alt={cleanCaption}
        loading={index < 2 ? 'eager' : 'lazy'}
        className="h-full w-full object-cover object-[50%_35%] transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
        onError={(e) => {
          e.currentTarget.src = '/images/placeholder.svg'
        }}
      />

      {/* Contextual Floating Cursor Indicator (fine-pointer desktop hover only) */}
      {canInteract && (
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:inline-flex items-center gap-1.5 absolute z-20 rounded-full bg-ink/90 backdrop-blur-xs px-3 py-1.5 text-xs font-semibold text-white shadow-lg border border-white/15 whitespace-nowrap transition-opacity duration-150"
          style={{
            left: 'clamp(3.75rem, var(--cursor-x, 50%), calc(100% - 3.75rem))',
            top: 'clamp(2.75rem, var(--cursor-y, 50%), calc(100% - 0.75rem))',
            opacity: 'var(--hover-active, 0)',
            transform: 'translate(-50%, -120%)',
          }}
        >
          <Maximize2 size={12} />
          <span>View Image</span>
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent p-4 pt-10 flex items-end justify-between gap-3 text-white opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-200">
        <span className="text-sm font-semibold capitalize line-clamp-1">
          {cleanCaption}
        </span>
        <span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 backdrop-blur-xs text-white md:hidden"
          aria-hidden="true"
        >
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

      {/* Editorial Introduction */}
      <section className="bg-canvas pt-10 pb-10 sm:pt-14 sm:pb-12 border-b border-border">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Campus Gallery</span>
            <h1 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
              Life at Firmware Technology Training
            </h1>
            <p className="mt-3 text-base sm:text-lg text-secondary leading-relaxed">
              A look inside our classrooms, computer labs, workshops, and practical learning sessions.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Photo Gallery */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="container-page">
          {allImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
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
            <div className="surface-card border-dashed border-border-strong p-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary mb-3">
                <ImageIcon size={22} aria-hidden="true" />
              </div>
              <h2 className="text-base font-bold text-ink">
                No gallery photos available yet
              </h2>
              <p className="mt-1 text-sm text-secondary">
                Campus and lab photographs will appear here once added.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Restrained Closing CTA */}
      <section className="bg-canvas py-12 sm:py-14 border-t border-border">
        <div className="container-page">
          <div className="surface-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">
                Visit Our Campus or Explore Training Tracks
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-secondary leading-relaxed">
                See our lab setup in person or browse our courses to find the program that fits your career goals.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link to="/courses" className="btn btn-primary">
                <span>Explore Courses</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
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
