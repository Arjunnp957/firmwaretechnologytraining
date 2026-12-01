import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Clock,
  BarChart2,
  BookOpen,
  FolderGit2,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Home,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Code2,
} from 'lucide-react'
import SEO from '../components/common/SEO'
import CourseCard from '../components/courses/CourseCard'
import {
  getCourseBySlug,
  getRelatedCourses,
  getCategoryName,
} from '../utils/courseHelpers'
import { getWhatsAppUrl } from '../utils/whatsapp'
import institute from '../data/institute'

export default function CourseDetail() {
  const { slug } = useParams()
  const course = getCourseBySlug(slug)
  const shouldReduceMotion = useReducedMotion()

  const [openModulesState, setOpenModulesState] = useState({
    slug,
    indices: [0],
  })
  const openModules =
    openModulesState.slug === slug ? openModulesState.indices : [0]

  if (!course) {
    return (
      <section className="bg-canvas py-20 sm:py-28">
        <SEO title="Course Not Found" />
        <div className="container-page text-center max-w-lg">
          <span className="eyebrow">404</span>
          <h1 className="mt-2 text-3xl font-bold text-ink tracking-tight">
            Course Not Found
          </h1>
          <p className="mt-3 text-base text-secondary leading-relaxed">
            The requested course could not be found or is no longer active.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/courses" className="btn btn-primary">
              <span>Browse All Courses</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const categoryName = getCategoryName(course.category)
  const relatedCourses = getRelatedCourses(course, 3)
  const moduleCount = course.syllabus?.length || 0
  const projectCount = course.projects?.length || 0

  const courseWhatsAppUrl = getWhatsAppUrl(
    `Hello ${institute.name}, I would like to enquire about the "${course.title}" course. Please share batch details and fee information.`
  )

  const toggleModule = (index) => {
    setOpenModulesState((prev) => {
      const current = prev.slug === slug ? prev.indices : [0]
      const next = current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index]
      return { slug, indices: next }
    })
  }

  const toggleAllModules = () => {
    if (!course.syllabus) return
    if (openModules.length === course.syllabus.length) {
      setOpenModulesState({ slug, indices: [] })
    } else {
      setOpenModulesState({
        slug,
        indices: course.syllabus.map((_, idx) => idx),
      })
    }
  }

  return (
    <div className="bg-canvas">
      <SEO
        title={`${course.title} Course`}
        description={course.shortDescription}
        canonicalUrl={`/courses/${course.slug}`}
      />

      {/* Editorial Course Introduction */}
      <section className="bg-surface border-b border-border pt-8 pb-10 sm:pt-12 sm:pb-12">
        <div className="container-page">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-muted mb-6"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1 hover:text-primary transition-colors rounded-sm"
            >
              <Home size={13} aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link
              to="/courses"
              className="hover:text-primary transition-colors rounded-sm"
            >
              Courses
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="font-semibold text-ink" aria-current="page">
              {course.title}
            </span>
          </nav>

          <div className="max-w-3xl">
            <span className="eyebrow">{categoryName}</span>
            <h1 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
              {course.title}
            </h1>
            <p className="mt-3.5 text-base sm:text-lg text-secondary leading-relaxed">
              {course.shortDescription}
            </p>

            {/* Verified Metadata Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium text-ink">
              <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-3.5 py-2">
                <Clock size={15} className="text-primary shrink-0" aria-hidden="true" />
                <span>{course.duration}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-3.5 py-2 capitalize">
                <BarChart2 size={15} className="text-primary shrink-0" aria-hidden="true" />
                <span>{course.level} Level</span>
              </div>
              {moduleCount > 0 && (
                <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-3.5 py-2">
                  <BookOpen size={15} className="text-primary shrink-0" aria-hidden="true" />
                  <span>{moduleCount} Modules</span>
                </div>
              )}
              {projectCount > 0 && (
                <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-3.5 py-2">
                  <FolderGit2 size={15} className="text-primary shrink-0" aria-hidden="true" />
                  <span>{projectCount} Projects</span>
                </div>
              )}
            </div>

            {/* Mobile/Tablet Quick Actions (keeps CTAs accessible before scrolling) */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 lg:hidden">
              <Link to="/contact" className="btn btn-primary sm:flex-1">
                <span>Enquire About Course</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={courseWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary sm:flex-1 text-whatsapp hover:border-whatsapp/40 hover:bg-whatsapp-soft"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Desktop Sticky Sidebar */}
      <div className="container-page py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (8 cols): Course Details */}
          <div className="lg:col-span-8 space-y-8">
            {/* Course Overview */}
            <section className="surface-card p-6 sm:p-7">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">
                Course Overview
              </h2>
              <p className="mt-3 text-sm sm:text-base text-secondary leading-relaxed">
                {course.description}
              </p>
            </section>

            {/* Technologies Covered */}
            {course.technologies && course.technologies.length > 0 && (
              <section className="surface-card p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Code2 size={18} aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-ink">
                    Technologies &amp; Tools Covered
                  </h2>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {course.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs sm:text-sm font-medium text-ink"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-primary shrink-0"
                        aria-hidden="true"
                      />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Syllabus Modules Accordion */}
            {moduleCount > 0 && (
              <section className="surface-card p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-ink">
                      Curriculum &amp; Modules
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-secondary">
                      {moduleCount} structured modules covering core concepts and practical implementation
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={toggleAllModules}
                    className="inline-flex min-h-9 items-center rounded-lg px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary-soft transition-colors"
                  >
                    {openModules.length === moduleCount
                      ? 'Collapse All'
                      : 'Expand All'}
                  </button>
                </div>

                <div className="space-y-3">
                  {course.syllabus.map((mod, idx) => {
                    const isOpen = openModules.includes(idx)
                    const panelId = `syllabus-module-${idx}`
                    const moduleNumber = String(idx + 1).padStart(2, '0')
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-border bg-surface overflow-hidden transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => toggleModule(idx)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="w-full flex items-center justify-between gap-4 p-4 sm:px-5 text-left hover:bg-canvas/70 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono-label flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary font-semibold">
                              {moduleNumber}
                            </span>
                            <span className="text-sm sm:text-base font-bold text-ink">
                              {mod.moduleTitle}
                            </span>
                          </div>
                          <ChevronDown
                            size={18}
                            aria-hidden="true"
                            className={`shrink-0 text-muted transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-primary' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              initial={
                                shouldReduceMotion
                                  ? { opacity: 1 }
                                  : { opacity: 0, height: 0 }
                              }
                              animate={
                                shouldReduceMotion
                                  ? { opacity: 1 }
                                  : { opacity: 1, height: 'auto' }
                              }
                              exit={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0, height: 0 }
                              }
                              transition={{ duration: 0.18, ease: 'easeOut' }}
                              className="overflow-hidden"
                            >
                              <div className="px-4 pb-4 pt-3 sm:px-5 text-sm text-secondary leading-relaxed border-t border-border bg-canvas/50">
                                {mod.moduleDescription}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Practical Projects */}
            {projectCount > 0 && (
              <section className="surface-card p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <FolderGit2 size={18} aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-ink">
                    Practical Projects
                  </h2>
                </div>
                <p className="mt-2 text-sm text-secondary">
                  Hands-on projects included in this course:
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.projects.map((project, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-border bg-canvas/70 p-4 flex items-start gap-3"
                    >
                      <span className="font-mono-label mt-0.5 rounded-md bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-sm font-semibold text-ink leading-snug">
                        {project}
                      </h3>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Career Opportunities */}
            {course.careerOpportunities &&
              course.careerOpportunities.length > 0 && (
                <section className="surface-card p-6 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Briefcase size={18} aria-hidden="true" />
                    </div>
                    <h2 className="text-xl font-bold text-ink">
                      Career Opportunities
                    </h2>
                  </div>
                  <p className="mt-2 text-sm text-secondary">
                    Relevant job roles aligned with the skills covered in this program:
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {course.careerOpportunities.map((role, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center rounded-xl border border-primary/15 bg-primary-soft/70 px-3.5 py-2 text-xs sm:text-sm font-semibold text-navy"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </section>
              )}
          </div>

          {/* Right Column (4 cols): Responsive Enquiry Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="surface-card p-6 shadow-[var(--shadow-card-hover)]">
              <span className="eyebrow">Course Summary</span>
              <h2 className="mt-1.5 text-lg font-bold text-ink">
                {course.title}
              </h2>

              <dl className="mt-4 space-y-3 py-4 border-y border-border text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-secondary">Category</dt>
                  <dd className="font-semibold text-ink text-right">
                    {categoryName}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-secondary">Duration</dt>
                  <dd className="font-semibold text-ink">{course.duration}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-secondary">Skill Level</dt>
                  <dd className="font-semibold text-ink capitalize">
                    {course.level}
                  </dd>
                </div>
                {moduleCount > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-secondary">Modules</dt>
                    <dd className="font-semibold text-ink">{moduleCount}</dd>
                  </div>
                )}
                {projectCount > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-secondary">Projects</dt>
                    <dd className="font-semibold text-ink">{projectCount}</dd>
                  </div>
                )}
              </dl>

              {/* Single Prominent Contact/Enquire CTA + One Secondary WhatsApp Action */}
              <div className="mt-5 space-y-3">
                <Link to="/contact" className="btn btn-primary w-full">
                  <span>Enquire About This Course</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>

                <a
                  href={courseWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary w-full text-whatsapp hover:border-whatsapp/40 hover:bg-whatsapp-soft"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Verified Institute Contact Details */}
              <div className="mt-6 pt-5 border-t border-border space-y-2.5 text-xs text-secondary">
                <p className="font-semibold uppercase tracking-wider text-muted">
                  Admissions Desk
                </p>
                <a
                  href={`tel:${institute.phone}`}
                  className="flex items-center gap-2.5 py-1 text-ink hover:text-primary transition-colors font-medium"
                >
                  <Phone
                    size={14}
                    className="text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>{institute.phone}</span>
                </a>
                <a
                  href={`mailto:${institute.email}`}
                  className="flex items-center gap-2.5 py-1 text-ink hover:text-primary transition-colors break-all"
                >
                  <Mail
                    size={14}
                    className="text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>{institute.email}</span>
                </a>
                <div className="flex items-start gap-2.5 pt-1 text-secondary">
                  <MapPin
                    size={14}
                    className="text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{institute.address}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="eyebrow">Related Programs</span>
                <h2 className="mt-2 text-2xl font-bold text-ink">
                  More Courses in {categoryName}
                </h2>
              </div>
              <Link
                to="/courses"
                className="btn btn-secondary btn-sm self-start sm:self-auto"
              >
                <span>All Courses</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCourses.map((rel) => (
                <CourseCard key={rel.id} course={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
