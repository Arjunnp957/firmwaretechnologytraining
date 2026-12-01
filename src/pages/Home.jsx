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
import CTASection from '../components/home/CTASection'
import CourseCard from '../components/courses/CourseCard'
import ImageModal from '../components/gallery/ImageModal'
import { getActiveCourses, getFeaturedCourses } from '../utils/courseHelpers'
import gallery from '../data/gallery'
import { getActiveSorted } from '../utils/dataHelpers'

export default function Home() {
  const allCoursesCount = getActiveCourses().length
  const featuredCourses = getFeaturedCourses(6)
  const galleryItems = getActiveSorted(gallery).slice(0, 4)

  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <div>
      <SEO
        title="Best IT Training & Certification Institute"
        description="Launch your IT career with practical, job-oriented training in Full Stack Development, Python, Data Analytics, Cloud, and Cyber Security with dedicated placement assistance."
      />

      {/* Protected Hero Banner (Untouched) */}
      <HeroSection />

      {/* A. Institute Statistics / Highlights */}
      <StatsSection />

      {/* B. Why Choose Firmware Technology Training? */}
      <FeaturesSection />

      {/* C. Featured Courses */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <span className="eyebrow">Featured Programs</span>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight">
                Career-Focused IT Courses
              </h2>
              <p className="mt-3 text-base sm:text-lg text-secondary leading-relaxed">
                Explore popular tracks from our catalog of {allCoursesCount} practical technology programs.
              </p>
            </div>

            <Link
              to="/courses"
              className="btn btn-secondary shrink-0 self-start md:self-auto"
            >
              <span>Explore All Courses ({allCoursesCount})</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* D. Learning Path */}
      <LearningPathSection />

      {/* E. Placement Highlights */}
      <PlacementHighlightsSection />

      {/* Campus & Practical Labs Preview */}
      {galleryItems.length > 0 && (
        <section className="bg-canvas py-16 sm:py-24 border-b border-border">
          <div className="container-page">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <span className="eyebrow">Campus & Labs</span>
                <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight">
                  Hands-On Labs & Learning Spaces
                </h2>
                <p className="mt-3 text-base sm:text-lg text-secondary leading-relaxed">
                  A look inside our classrooms, computer labs, and practical training sessions.
                </p>
              </div>

              <Link
                to="/gallery"
                className="btn btn-secondary shrink-0 self-start md:self-auto"
              >
                <span>View Full Gallery</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {galleryItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedImage(item)}
                  aria-label={`Preview campus photo: ${item.caption}`}
                  className="group relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-[var(--shadow-card)] transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    onError={(e) => {
                      e.currentTarget.src = '/images/placeholder.svg'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 text-white">
                    <p className="text-xs font-semibold capitalize line-clamp-1">
                      {item.caption}
                    </p>
                    <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-200">
                      <Eye size={12} aria-hidden="true" />
                      <span>Click to view</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* F. Testimonials */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* G. Final Call to Action */}
      <CTASection />

      {/* Lightbox Modal */}
      <ImageModal
        image={selectedImage}
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  )
}
