import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Eye } from 'lucide-react'
import SEO from '../components/common/SEO'
import HeroSection from '../components/home/HeroSection'
import StatsSection from '../components/home/StatsSection'
import FeaturesSection from '../components/home/FeaturesSection'
import LearningPathSection from '../components/home/LearningPathSection'
import PlacementHighlightsSection from '../components/home/PlacementHighlightsSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import FAQSection from '../components/home/FAQSection'
import CourseCard from '../components/courses/CourseCard'
import ImageModal from '../components/gallery/ImageModal'
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/animations/ScrollReveal'
import { getActiveCourses, getFeaturedCourses } from '../utils/courseHelpers'
import gallery from '../data/gallery'
import { getActiveSorted } from '../utils/dataHelpers'
import { colors, shadows, sharedStyles } from '../styles/theme'

const styles = {
  heading: {
    marginTop: '0.625rem',
    fontWeight: 700,
    color: colors.ink,
    letterSpacing: '-0.025em',
  },
  lead: {
    marginTop: '0.75rem',
    color: colors.secondary,
    lineHeight: 1.625,
  },
  galleryTile: {
    position: 'relative',
    aspectRatio: '4 / 3',
    width: '100%',
    overflow: 'hidden',
    borderRadius: '1rem',
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.surface,
    textAlign: 'left',
    boxShadow: shadows.card,
    transition: 'box-shadow 200ms ease',
    '--ui-bg': colors.surface,
    '--ui-bg-hover': colors.surface,
    '--ui-border': colors.border,
    '--ui-border-hover': colors.borderStrong,
    '--ui-shadow': shadows.card,
    '--ui-shadow-hover': shadows.cardHover,
  },
  galleryImg: {
    height: '100%',
    width: '100%',
    objectFit: 'cover',
    transition: 'transform 300ms ease',
  },
  galleryOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, rgb(15 23 42 / 0.8), rgb(15 23 42 / 0.2), transparent)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    padding: '1rem',
    color: colors.white,
  },
}

export default function Home() {
  const allCoursesCount = getActiveCourses().length
  const featuredCourses = getFeaturedCourses(6)
  const galleryItems = getActiveSorted(gallery).slice(0, 4)

  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(null)
  const selectedImage =
    selectedGalleryIndex !== null ? galleryItems[selectedGalleryIndex] : null

  const handleGalleryPrev = () => {
    if (selectedGalleryIndex === null || galleryItems.length === 0) return
    setSelectedGalleryIndex(
      (selectedGalleryIndex - 1 + galleryItems.length) % galleryItems.length
    )
  }

  const handleGalleryNext = () => {
    if (selectedGalleryIndex === null || galleryItems.length === 0) return
    setSelectedGalleryIndex((selectedGalleryIndex + 1) % galleryItems.length)
  }

  return (
    <div>
      <SEO
        title="IT Training & Computer Courses in Kannur"
        description="Practical IT training in Kannur across Full Stack Development, Python, Data Analytics, Cloud, Networking, Cyber Security, and hardware with placement support."
        canonicalUrl="/"
        ogImage="/images/hero-student.webp"
      />

      <HeroSection />
      <StatsSection />
      <FeaturesSection />

      {/* Featured Courses */}
      <section className="r-section-py-16-24" style={{ backgroundColor: colors.surface }}>
        <div className="container-page">
          <ScrollReveal duration={0.45} y={14}>
            <div className="r-section-header" style={{ marginBottom: '2rem' }}>
              <div style={{ maxWidth: '42rem' }}>
                <span style={sharedStyles.eyebrow}>Featured Programs</span>
                <h2 className="r-h2-30-36" style={styles.heading}>
                  Career-Focused IT Courses
                </h2>
                <p className="r-lead-16-18" style={styles.lead}>
                  Explore popular tracks from our catalog of {allCoursesCount} practical technology programs.
                </p>
              </div>

              <Link
                to="/courses"
                className="ui-btn"
                style={{ ...sharedStyles.btnSecondary, flexShrink: 0, alignSelf: 'flex-start' }}
              >
                <span>Explore All Courses ({allCoursesCount})</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <StaggerContainer className="r-grid-2-md-3-lg" style={{ gap: '1.25rem' }}>
            {featuredCourses.map((course) => (
              <StaggerItem key={course.id}>
                <CourseCard course={course} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <LearningPathSection />
      <PlacementHighlightsSection />

      {/* Campus & Practical Labs Preview */}
      {galleryItems.length > 0 && (
        <section
          className="r-section-py-16-24"
          style={{ backgroundColor: colors.canvas, borderBottom: `1px solid ${colors.border}` }}
        >
          <div className="container-page">
            <ScrollReveal duration={0.45} y={14}>
              <div className="r-section-header" style={{ marginBottom: '2rem' }}>
                <div style={{ maxWidth: '42rem' }}>
                  <span style={sharedStyles.eyebrow}>Campus &amp; Labs</span>
                  <h2 className="r-h2-30-36" style={styles.heading}>
                    Hands-On Labs &amp; Learning Spaces
                  </h2>
                  <p className="r-lead-16-18" style={styles.lead}>
                    A look inside our classrooms, computer labs, and practical training sessions.
                  </p>
                </div>

                <Link
                  to="/gallery"
                  className="ui-btn"
                  style={{ ...sharedStyles.btnSecondary, flexShrink: 0, alignSelf: 'flex-start' }}
                >
                  <span>View Full Gallery</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <StaggerContainer className="r-grid-2-sm-4-lg" style={{ gap: '1rem' }} stagger={0.05}>
              {galleryItems.map((item, idx) => (
                <StaggerItem key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedGalleryIndex(idx)}
                    aria-label={`Preview campus photo: ${item.caption}`}
                    className="ui-group ui-hover-surface"
                    style={styles.galleryTile}
                  >
                    <img
                      src={item.image}
                      alt={item.caption}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="ui-group-zoom"
                      style={styles.galleryImg}
                      onError={(e) => {
                        e.currentTarget.src = '/images/placeholder.svg'
                      }}
                    />
                    <div className="photo-overlay" style={styles.galleryOverlay}>
                      <p
                        className="clamp-1"
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          textTransform: 'capitalize',
                          color: colors.white,
                        }}
                      >
                        {item.caption}
                      </p>
                      <div
                        style={{
                          marginTop: '0.25rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          fontSize: '0.6875rem',
                          color: colors.slate200,
                        }}
                      >
                        <Eye size={12} aria-hidden="true" />
                        <span>Click to view</span>
                      </div>
                    </div>
                  </button>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      <TestimonialsSection />
      <FAQSection />

      <ImageModal
        image={selectedImage}
        isOpen={selectedImage !== null}
        onClose={() => setSelectedGalleryIndex(null)}
        onPrev={handleGalleryPrev}
        onNext={handleGalleryNext}
        hasPrev={galleryItems.length > 1}
        hasNext={galleryItems.length > 1}
        counterText={
          selectedGalleryIndex !== null
            ? `${selectedGalleryIndex + 1} / ${galleryItems.length}`
            : ''
        }
      />
    </div>
  )
}
