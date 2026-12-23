import { useState, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  RotateCcw,
  SlidersHorizontal,
  X,
  ArrowRight,
  MessageCircle,
  Clock,
  BarChart2,
  FolderGit2,
  BookOpen,
} from 'lucide-react'
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/common/SEO'
import ScrollReveal from '../components/animations/ScrollReveal'
import { MOTION_EASE } from '../components/animations/motionConfig'
import { getActiveCourses, getCategoryName, getCourseThumbnailDimensions } from '../utils/courseHelpers'
import categories from '../data/categories'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { colors, shadows, sharedStyles } from '../styles/theme'

const EASE_OUT = MOTION_EASE

const styles = {
  filterCard: {
    ...sharedStyles.surfaceCard,
    padding: '0.875rem 1rem',
    marginBottom: '1.125rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  label: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.3125rem',
    fontSize: '0.6875rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: colors.secondary,
    marginBottom: '0.25rem',
  },
  compactInput: {
    minHeight: '2.25rem',
    borderRadius: '0.625rem',
    padding: '0.4375rem 0.75rem',
    fontSize: '0.8125rem',
  },
  clearBtn: {
    position: 'absolute',
    right: '0.375rem',
    top: '50%',
    transform: 'translateY(-50%)',
    display: 'inline-flex',
    height: '1.625rem',
    width: '1.625rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.375rem',
    '--ui-bg': 'transparent',
    '--ui-bg-hover': colors.canvas,
    '--ui-color': colors.muted,
    '--ui-color-hover': colors.ink,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    color: colors.muted,
  },
  resetLinkBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.375rem',
    borderRadius: '0.5rem',
    padding: '0.25rem 0.625rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    '--ui-bg': 'transparent',
    '--ui-bg-hover': colors.primarySoft,
    '--ui-color': colors.primary,
    '--ui-color-hover': colors.primaryHover,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    color: colors.primary,
  },
  categoryPillBadge: {
    position: 'absolute',
    top: '0.75rem',
    left: '0.75rem',
    zIndex: 2,
    display: 'inline-block',
    borderRadius: '0.5rem',
    backgroundColor: 'rgb(255 255 255 / 0.94)',
    backdropFilter: 'blur(4px)',
    padding: '0.25rem 0.625rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: colors.ink,
    border: '1px solid rgb(226 232 240 / 0.85)',
    boxShadow: shadows.xs,
  },
  metaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.375rem 0.875rem',
    fontSize: '0.75rem',
    fontWeight: 500,
    color: colors.secondary,
  },
  metaItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.375rem',
  },
  description: {
    marginTop: '0.375rem',
    fontSize: '0.875rem',
    color: colors.secondary,
    lineHeight: 1.6,
  },
  techList: {
    marginTop: '0.75rem',
    marginBottom: '0.875rem',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.375rem',
  },
  techTag: {
    display: 'inline-block',
    borderRadius: '0.375rem',
    backgroundColor: colors.canvas,
    border: `1px solid ${colors.border}`,
    padding: '0.125rem 0.5rem',
    fontSize: '0.75rem',
    fontWeight: 500,
    color: colors.secondary,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: '0.875rem',
    borderTop: `1px solid ${colors.border}`,
    display: 'flex',
    alignItems: 'center',
    gap: '0.625rem',
  },
}

function CatalogCourseCard({ course, index, shouldReduceMotion }) {
  const categoryName = getCategoryName(course.category)
  const thumbnailDimensions = getCourseThumbnailDimensions(course.thumbnail)
  const courseWhatsAppUrl = getWhatsAppUrl(
    `Hello! I am interested in the "${course.title}" course. Please share the syllabus, fees, and upcoming batch schedule.`
  )

  return (
    <motion.div
      layout={!shouldReduceMotion ? 'position' : false}
      className="courses-card-wrap"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.3,
        delay: shouldReduceMotion ? 0 : Math.min(index, 5) * 0.035,
        ease: EASE_OUT,
        layout: { duration: shouldReduceMotion ? 0 : 0.22, ease: EASE_OUT },
      }}
    >
      <article className="courses-card">
        <Link
          to={`/courses/${course.slug}`}
          className="courses-card-media"
          aria-label={`Explore ${course.title}`}
        >
          <img
            src={course.thumbnail}
            alt={course.title}
            width={thumbnailDimensions?.width}
            height={thumbnailDimensions?.height}
            loading={index < 3 ? 'eager' : 'lazy'}
            decoding="async"
            className="courses-card-img"
            onError={(e) => {
              e.currentTarget.src = '/images/placeholder.svg'
            }}
          />
          <div aria-hidden="true" className="courses-card-scrim" />
          <span style={styles.categoryPillBadge}>{categoryName}</span>
        </Link>

        <div className="courses-card-body">
          <div style={styles.metaRow}>
            {course.duration && (
              <span style={styles.metaItem}>
                <Clock
                  size={14}
                  style={{ color: colors.primary, flexShrink: 0 }}
                  aria-hidden="true"
                />
                <span>{course.duration}</span>
              </span>
            )}
            {course.level && (
              <span style={{ ...styles.metaItem, textTransform: 'capitalize' }}>
                <BarChart2
                  size={14}
                  style={{ color: colors.primary, flexShrink: 0 }}
                  aria-hidden="true"
                />
                <span>{course.level}</span>
              </span>
            )}
            {course.projects && course.projects.length > 0 && (
              <span style={styles.metaItem}>
                <FolderGit2
                  size={14}
                  style={{ color: colors.primary, flexShrink: 0 }}
                  aria-hidden="true"
                />
                <span>{course.projects.length} Projects</span>
              </span>
            )}
          </div>

          <h2 className="clamp-1 courses-card-title">
            <Link to={`/courses/${course.slug}`} style={{ borderRadius: '0.125rem' }}>
              {course.title}
            </Link>
          </h2>

          <p className="clamp-2" style={styles.description}>
            {course.shortDescription}
          </p>

          {course.technologies && course.technologies.length > 0 && (
            <div style={styles.techList}>
              {course.technologies.slice(0, 3).map((tech, i) => (
                <span key={i} style={styles.techTag}>
                  {tech}
                </span>
              ))}
              {course.technologies.length > 3 && (
                <span style={{ ...styles.techTag, color: colors.muted }}>
                  +{course.technologies.length - 3}
                </span>
              )}
            </div>
          )}

          <div style={styles.footer}>
            <Link
              to={`/courses/${course.slug}`}
              className="ui-btn ui-btn-sm courses-card-cta"
              style={{ ...sharedStyles.btnPrimary, flex: 1 }}
            >
              <span>Explore Course</span>
              <ArrowRight size={14} className="courses-card-arrow" aria-hidden="true" />
            </Link>

            <a
              href={courseWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${course.title} on WhatsApp`}
              className="ui-btn ui-btn-sm"
              style={sharedStyles.btnSecondaryWhatsapp}
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Enquire</span>
            </a>
          </div>
        </div>
      </article>
    </motion.div>
  )
}

export default function Courses() {
  const allCourses = useMemo(() => getActiveCourses(), [])
  const shouldReduceMotion = Boolean(useReducedMotion())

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

  const activeCategoryCount = useMemo(
    () => categories.filter((cat) => (categoryCounts[cat.slug] || 0) > 0).length,
    [categoryCounts]
  )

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

  const activeCategoryName =
    selectedCategory === 'all' ? 'All Programs' : getCategoryName(selectedCategory)

  const categoryTabs = useMemo(
    () => [
      { id: 'all', label: `All Courses (${allCourses.length})` },
      ...categories
        .filter((cat) => (categoryCounts[cat.slug] || 0) > 0)
        .map((cat) => ({
          id: cat.slug,
          label: `${cat.name} (${categoryCounts[cat.slug]})`,
        })),
    ],
    [allCourses.length, categoryCounts]
  )
  const tabRefs = useRef([])

  const handleCategoryTabKeyDown = (e, idx) => {
    const count = categoryTabs.length
    if (count === 0) return

    let nextIndex = -1
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (idx + 1) % count
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (idx - 1 + count) % count
    } else if (e.key === 'Home') {
      nextIndex = 0
    } else if (e.key === 'End') {
      nextIndex = count - 1
    }

    if (nextIndex !== -1) {
      e.preventDefault()
      setSelectedCategory(categoryTabs[nextIndex].id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div>
      <SEO
        title="IT Courses & Technical Programs in Kannur"
        description="Browse practical IT courses in Kannur covering Full Stack, Python, Java, Data Analytics, Cloud, DevOps, Cyber Security, UI/UX Design, and Hardware."
        canonicalUrl="/courses"
      />

      <section className="r-section-pt-10-14-pb-16-20" style={{ backgroundColor: colors.canvas }}>
        <div className="container-page">
          {/* Compact Editorial Page Intro */}
          <motion.div
            className="courses-intro"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE_OUT }}
          >
            <div aria-hidden="true" className="courses-intro-dots" />

            <div className="courses-intro-grid">
              <div style={{ maxWidth: '40rem' }}>
                <span style={sharedStyles.eyebrow}>Explore Our Programs</span>
                <h1
                  className="r-h1-30-36"
                  style={{
                    marginTop: '0.5rem',
                    fontWeight: 700,
                    color: colors.ink,
                    letterSpacing: '-0.025em',
                    lineHeight: 1.2,
                  }}
                >
                  Find the Right Course to Build Your Future.
                </h1>
                <p
                  className="r-body-14-16"
                  style={{
                    marginTop: '0.625rem',
                    color: colors.secondary,
                    lineHeight: 1.625,
                  }}
                >
                  Browse our complete catalogue of technology programs across software, cloud, data, security, and hardware to find a track aligned with your goals.
                </p>
              </div>

              <div className="courses-meta-pills" aria-label="Course catalog overview">
                <span className="courses-meta-pill">
                  <BookOpen size={13} style={{ color: colors.primary }} aria-hidden="true" />
                  <span>{allCourses.length} Programs</span>
                </span>
                <span className="courses-meta-pill">
                  <span>{activeCategoryCount} Domains</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Search & Category Discovery Controls */}
          <motion.div
            style={styles.filterCard}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.42,
              delay: shouldReduceMotion ? 0 : 0.06,
              ease: EASE_OUT,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-end' }}>
              <div style={{ flex: '1 1 15rem', maxWidth: '23rem' }}>
                <label htmlFor="course-search" style={styles.label}>
                  Search Programs
                </label>
                <div style={{ position: 'relative' }}>
                  <Search
                    size={15}
                    style={{
                      pointerEvents: 'none',
                      position: 'absolute',
                      left: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: colors.muted,
                    }}
                    aria-hidden="true"
                  />
                  <input
                    id="course-search"
                    type="text"
                    inputMode="search"
                    enterKeyHint="search"
                    autoComplete="off"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search courses or skills..."
                    className="ui-input"
                    style={{
                      ...styles.compactInput,
                      paddingLeft: '2.125rem',
                      paddingRight: '2.125rem',
                    }}
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      aria-label="Clear search query"
                      className="ui-hover-surface"
                      style={styles.clearBtn}
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div style={{ flex: '0 1 12.5rem', minWidth: '10rem' }}>
                <label htmlFor="level-filter" style={styles.label}>
                  <SlidersHorizontal size={12} style={{ color: colors.primary }} aria-hidden="true" />
                  <span>Skill Level</span>
                </label>
                <select
                  id="level-filter"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="ui-input"
                  style={styles.compactInput}
                >
                  <option value="all">All Skill Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            {/* Category Pills with Animated Active Indicator */}
            <div style={{ paddingTop: '0.75rem', borderTop: `1px solid ${colors.border}` }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.625rem',
                }}
              >
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: colors.muted,
                  }}
                >
                  Filter by Domain
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="ui-hover-surface"
                    style={styles.resetLinkBtn}
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    <span>Clear filters</span>
                  </button>
                )}
              </div>

              <LayoutGroup id="courses-category-tabs">
                <div className="r-filter-chips" role="tablist" aria-label="Course categories">
                  {categoryTabs.map((tab, idx) => {
                    const isActive = selectedCategory === tab.id
                    return (
                      <button
                        key={tab.id}
                        id={`course-tab-${tab.id}`}
                        ref={(el) => {
                          tabRefs.current[idx] = el
                        }}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls="courses-tabpanel"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => setSelectedCategory(tab.id)}
                        onKeyDown={(e) => handleCategoryTabKeyDown(e, idx)}
                        className="courses-cat-chip"
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-category-pill"
                            aria-hidden="true"
                            className="courses-cat-pill-bg"
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 34 }
                            }
                          />
                        )}
                        <span className="courses-cat-chip-label">{tab.label}</span>
                      </button>
                    )
                  })}
                </div>
              </LayoutGroup>
            </div>
          </motion.div>

          {/* Results Summary */}
          <ScrollReveal duration={0.42} delay={0.1} y={10} amount={0.1}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                marginBottom: '1.125rem',
              }}
            >
              <p style={{ fontSize: '0.875rem', color: colors.secondary }} aria-live="polite">
                Showing{' '}
                <span style={{ fontWeight: 600, color: colors.ink }}>
                  {filteredCourses.length}
                </span>{' '}
                of {allCourses.length} {allCourses.length === 1 ? 'program' : 'programs'}
                {selectedCategory !== 'all' ? ` in ${activeCategoryName}` : ''}
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="ui-hover-surface"
                  style={styles.resetLinkBtn}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Clear all filters</span>
                </button>
              )}
            </div>
          </ScrollReveal>

          {/* Course Grid / Empty State */}
          <div
            id="courses-tabpanel"
            role="tabpanel"
            aria-labelledby={`course-tab-${selectedCategory}`}
          >
            {filteredCourses.length > 0 ? (
              <div className="r-grid-2-md-3-lg" style={{ gap: '1.25rem' }}>
                {filteredCourses.map((course, idx) => (
                  <CatalogCourseCard
                    key={course.id}
                    course={course}
                    index={idx}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: EASE_OUT }}
                style={{
                  ...sharedStyles.surfaceCard,
                  border: `1px dashed ${colors.borderStrong}`,
                  padding: '2.75rem 1.5rem',
                  textAlign: 'center',
                  marginBlock: '0.75rem',
                }}
              >
                <div
                  style={{
                    ...sharedStyles.iconWell,
                    height: '3rem',
                    width: '3rem',
                    marginInline: 'auto',
                    marginBottom: '1rem',
                  }}
                >
                  <Search size={22} aria-hidden="true" />
                </div>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: colors.ink }}>
                  No courses found matching your filters
                </h2>
                <p
                  style={{
                    marginTop: '0.5rem',
                    fontSize: '0.875rem',
                    color: colors.secondary,
                    maxWidth: '28rem',
                    marginInline: 'auto',
                    lineHeight: 1.625,
                  }}
                >
                  {searchTerm.trim()
                    ? `We couldn't find any programs matching "${searchTerm.trim()}". Try searching another skill like Python, React, or Cloud, or reset your filters.`
                    : 'Try selecting a different skill level or switching back to All Courses.'}
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="ui-btn"
                  style={{ ...sharedStyles.btnPrimary, marginTop: '1.25rem' }}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>Reset All Filters</span>
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
