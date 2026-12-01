import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  RotateCcw,
  SlidersHorizontal,
  X,
  ArrowRight,
  MessageCircle,
} from 'lucide-react'
import SEO from '../components/common/SEO'
import CourseCard from '../components/courses/CourseCard'
import { getActiveCourses } from '../utils/courseHelpers'
import categories from '../data/categories'
import institute from '../data/institute'
import { getWhatsAppUrl } from '../utils/whatsapp'

export default function Courses() {
  const allCourses = useMemo(() => getActiveCourses(), [])

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')

  const categoryCounts = useMemo(() => {
    const counts = {}
    for (const course of allCourses) {
      counts[course.category] = (counts[course.category] || 0) + 1
    }
    return counts
  }, [allCourses])

  const filteredCourses = useMemo(() => {
    const query = searchTerm.toLowerCase().trim()

    return allCourses.filter((course) => {
      if (selectedCategory !== 'all' && course.category !== selectedCategory) {
        return false
      }

      if (
        selectedLevel !== 'all' &&
        course.level.toLowerCase() !== selectedLevel.toLowerCase()
      ) {
        return false
      }

      if (query) {
        const matchesTitle = course.title.toLowerCase().includes(query)
        const matchesDesc = course.shortDescription.toLowerCase().includes(query)
        const matchesTech = course.technologies?.some((t) =>
          t.toLowerCase().includes(query)
        )
        if (!matchesTitle && !matchesDesc && !matchesTech) {
          return false
        }
      }

      return true
    })
  }, [allCourses, selectedCategory, selectedLevel, searchTerm])

  const handleResetFilters = () => {
    setSearchTerm('')
    setSelectedCategory('all')
    setSelectedLevel('all')
  }

  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedLevel !== 'all'

  const guidanceWhatsAppUrl = getWhatsAppUrl(
    `Hello ${institute.name}, I would like guidance on choosing the right IT training program.`
  )

  return (
    <div>
      <SEO
        title="All IT Courses & Certifications"
        description="Browse all industry-accredited courses in Full Stack, Python, Java, Data Analytics, Cloud Computing, Cyber Security, and UI/UX Design. Flexible batches."
        canonicalUrl="/courses"
      />

      <section className="bg-canvas pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="container-page">
          {/* A. Page Introduction */}
          <div className="mb-8 pb-8 border-b border-border">
            <span className="eyebrow">Career Programs</span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Explore Our IT Training Programs
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-secondary max-w-2xl leading-relaxed">
              Discover practical, career-focused courses designed to help you develop the technical skills employers value.
            </p>
          </div>

          {/* B. Search & Filter Interface */}
          <div className="surface-card p-4 sm:p-6 mb-8 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              {/* Search Input */}
              <div className="md:col-span-8">
                <label
                  htmlFor="course-search"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
                >
                  Search Programs
                </label>
                <div className="relative">
                  <Search
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="course-search"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by course or skill (e.g. React, Python, Cloud)..."
                    className="input-field !pl-10 !pr-10"
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      aria-label="Clear search query"
                      className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-canvas hover:text-ink transition-colors"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Skill Level Selector */}
              <div className="md:col-span-4">
                <label
                  htmlFor="level-filter"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
                >
                  <SlidersHorizontal size={13} className="text-primary" aria-hidden="true" />
                  <span>Skill Level</span>
                </label>
                <select
                  id="level-filter"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Skill Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            {/* Category Filter Strip (Horizontally scrollable on mobile, wrapping on md+) */}
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Filter by Domain
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary-soft transition-colors"
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    <span>Reset filters</span>
                  </button>
                )}
              </div>

              <div
                className="flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible pb-1.5 md:pb-0 -mx-1 px-1"
                role="group"
                aria-label="Course categories"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  aria-pressed={selectedCategory === 'all'}
                  className={`shrink-0 whitespace-nowrap inline-flex items-center min-h-10 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-primary text-white border border-primary'
                      : 'bg-canvas text-secondary border border-border hover:bg-primary-soft hover:text-primary hover:border-primary/25'
                  }`}
                >
                  All Courses ({allCourses.length})
                </button>

                {categories.map((cat) => {
                  const count = categoryCounts[cat.slug] || 0
                  if (count === 0) return null
                  const isActive = selectedCategory === cat.slug
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => setSelectedCategory(cat.slug)}
                      aria-pressed={isActive}
                      className={`shrink-0 whitespace-nowrap inline-flex items-center min-h-10 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-primary text-white border border-primary'
                          : 'bg-canvas text-secondary border border-border hover:bg-primary-soft hover:text-primary hover:border-primary/25'
                      }`}
                    >
                      {cat.name} ({count})
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <p className="text-sm text-secondary" aria-live="polite">
              Showing{' '}
              <span className="font-semibold text-ink">
                {filteredCourses.length}
              </span>{' '}
              of {allCourses.length} programs
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover transition-colors"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Clear all filters</span>
              </button>
            )}
          </div>

          {/* C. Course Listing / D. Empty State */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="surface-card border-dashed border-border-strong p-10 sm:p-14 text-center my-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary mb-4">
                <Search size={22} aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-ink">
                No courses found matching your criteria
              </h2>
              <p className="mt-2 text-sm text-secondary max-w-md mx-auto leading-relaxed">
                {searchTerm.trim()
                  ? `We couldn't find any programs matching "${searchTerm.trim()}". Try searching another skill like Python, React, or Cloud, or reset your filters.`
                  : 'Try selecting a different skill level or switching back to All Courses.'}
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn btn-primary mt-6"
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* E. Final Restrained CTA */}
      <section className="bg-surface py-12 sm:py-16 border-t border-border">
        <div className="container-page">
          <div className="rounded-2xl bg-navy px-6 py-10 sm:px-10 sm:py-12 text-white border border-navy-border shadow-[var(--shadow-elevated)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Need Guidance Choosing the Right Course?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                Speak with our academic counselors for curriculum details, batch schedules, and personalized career track advice.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="btn bg-white text-ink hover:bg-primary-soft shadow-sm"
              >
                <span>Contact Us</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>

              <a
                href={guidanceWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
