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
  Code2,
  Cloud,
  Shield,
  Database,
  Cpu,
  PenTool,
  Terminal,
  GitBranch,
  Layers,
  Wrench,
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
import { colors, fonts, shadows, sharedStyles } from '../styles/theme'

const EASE_OUT = [0.22, 1, 0.36, 1]

const TECH_BADGE_MAP = {
  HTML: { mark: 'HTML' },
  CSS: { mark: 'CSS' },
  JavaScript: { mark: 'JS' },
  React: { mark: 'React' },
  'Node.js': { mark: 'Node' },
  'Express.js': { mark: 'Exp' },
  MongoDB: { mark: 'MDB' },
  Python: { mark: 'Py' },
  Django: { mark: 'Dj' },
  Java: { mark: 'Java' },
  'Spring Boot': { mark: 'SB' },
  SQL: { mark: 'SQL' },
  MySQL: { mark: 'SQL' },
  PostgreSQL: { mark: 'PG' },
  AWS: { mark: 'AWS' },
  Azure: { mark: 'AZ' },
  'Microsoft Azure': { mark: 'AZ' },
  'Google Cloud': { mark: 'GCP' },
  'Google Cloud Platform': { mark: 'GCP' },
  Docker: { mark: 'DK' },
  Kubernetes: { mark: 'K8s' },
  Terraform: { mark: 'TF' },
  Jenkins: { mark: 'JK' },
  Ansible: { mark: 'AN' },
  Git: { mark: 'Git' },
  GitHub: { mark: 'GH' },
  Linux: { mark: 'LNX' },
  'Kali Linux': { mark: 'KL' },
  Figma: { mark: 'FIG' },
  Canva: { mark: 'CNV' },
  'Adobe Photoshop': { mark: 'Ps' },
  'Adobe Illustrator': { mark: 'Ai' },
  'Adobe XD': { mark: 'Xd' },
  'Power BI': { mark: 'BI' },
  Tableau: { mark: 'TB' },
  Excel: { mark: 'XLS' },
  TensorFlow: { mark: 'TF' },
  PyTorch: { mark: 'PT' },
  Pandas: { mark: 'PD' },
  Numpy: { mark: 'NP' },
  Postman: { mark: 'PM' },
  JIRA: { mark: 'JIRA' },
  Selenium: { mark: 'SE' },
  SEO: { mark: 'SEO' },
}

const TECH_ICON_GROUPS = [
  { match: /aws|azure|cloud|docker|kubernetes|terraform|prometheus|grafana/i, icon: Cloud },
  { match: /security|firewall|ids|ips|siem|kali|cryptography|vulnerability|penetration|incident|vpn/i, icon: Shield },
  { match: /sql|mongo|postgres|data|pandas|numpy|tableau|power bi|excel|matplotlib|seaborn/i, icon: Database },
  { match: /linux|cli|command|shell|git|bash|server/i, icon: Terminal },
  { match: /figma|adobe|canva|sketch|design|ui|ux|wirefram|prototyp|color|typography|layout|brand/i, icon: PenTool },
  { match: /hardware|laptop|mobile|motherboard|battery|camera|charging|display|solder|cctv|dvr|nvr|cabling|electron|speaker/i, icon: Wrench },
  { match: /network|cisco|tcp|vlan|osi|routing|subnet|wireshark/i, icon: Cpu },
  { match: /branch|ci|cd|github|jenkins|ansible/i, icon: GitBranch },
  { match: /test|qa|jira|selenium|bug/i, icon: Layers },
]

function TechBadge({ label }) {
  const mapped = TECH_BADGE_MAP[label]
  if (mapped) {
    return (
      <span aria-hidden="true" className="cd-tech-badge">
        {mapped.mark}
      </span>
    )
  }
  const group = TECH_ICON_GROUPS.find((entry) => entry.match.test(label))
  const Icon = group ? group.icon : Code2
  return (
    <span aria-hidden="true" className="cd-tech-badge">
      <Icon size={14} strokeWidth={2.2} />
    </span>
  )
}

const styles = {
  metaChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45rem',
    borderRadius: '0.75rem',
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.surface,
    padding: '0.45rem 0.75rem',
  },
  heroCornerBar: {
    position: 'absolute',
    top: 0,
    left: '1.25rem',
    width: '3.25rem',
    height: '3px',
    backgroundColor: colors.primary,
    borderBottomLeftRadius: '9999px',
    borderBottomRightRadius: '9999px',
    zIndex: 2,
    pointerEvents: 'none',
  },
  sectionHeading: {
    fontFamily: fonts.heading,
    fontSize: '1.375rem',
    fontWeight: 700,
    color: colors.ink,
    letterSpacing: '-0.02em',
  },
  moduleBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    padding: '0.9375rem 1.125rem',
    textAlign: 'left',
    '--ui-bg': 'transparent',
    '--ui-bg-hover': 'rgb(248 250 252 / 0.7)',
    '--ui-color': colors.ink,
    '--ui-color-hover': colors.ink,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
  },
  projectCard: {
    borderRadius: '0.875rem',
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.surface,
    padding: '0.875rem 1rem',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
  },
  roleChip: {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '0.75rem',
    border: '1px solid rgb(37 99 235 / 0.16)',
    backgroundColor: 'rgb(239 246 255 / 0.7)',
    padding: '0.45rem 0.875rem',
    fontSize: '0.8125rem',
    fontWeight: 600,
    color: colors.navy,
  },
  crumbLink: {
    '--ui-bg': 'transparent',
    '--ui-bg-hover': 'transparent',
    '--ui-color': colors.muted,
    '--ui-color-hover': colors.primary,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    color: colors.muted,
  },
  sidebarTopAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    backgroundColor: colors.primary,
  },
}

export default function CourseDetail() {
  const { slug } = useParams()
  const course = getCourseBySlug(slug)
  const shouldReduceMotion = Boolean(useReducedMotion())

  const [openModulesState, setOpenModulesState] = useState({
    slug,
    indices: [0],
  })
  const openModules =
    openModulesState.slug === slug ? openModulesState.indices : [0]

  if (!course) {
    return (
      <section className="r-section-py-20-28" style={{ backgroundColor: colors.canvas }}>
        <SEO title="Course Not Found" />
        <div className="container-page" style={{ textAlign: 'center', maxWidth: '32rem' }}>
          <span style={sharedStyles.eyebrow}>404</span>
          <h1 style={{ marginTop: '0.5rem', fontSize: '1.875rem', fontWeight: 700, color: colors.ink }}>
            Course Not Found
          </h1>
          <p style={{ marginTop: '0.75rem', fontSize: '1rem', color: colors.secondary, lineHeight: 1.625 }}>
            The requested course could not be found or is no longer active.
          </p>
          <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
            <Link to="/courses" className="ui-btn" style={sharedStyles.btnPrimary}>
              <span>Browse All Courses</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="ui-btn" style={sharedStyles.btnSecondary}>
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
  const careerCount = course.careerOpportunities?.length || 0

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
    <div className="cd-page-root" style={{ backgroundColor: colors.canvas }}>
      <SEO
        title={`${course.title} Course`}
        description={course.shortDescription}
        canonicalUrl={`/courses/${course.slug}`}
      />

      {/* Editorial Split-Layout Course Hero */}
      <section className="cd-hero r-section-pt-8-12-pb-10-12">
        <div aria-hidden="true" className="cd-hero-dots" />

        <div className="container-page">
          <nav
            aria-label="Breadcrumb"
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.375rem',
              fontSize: '0.75rem',
              color: colors.muted,
              marginBottom: '1.25rem',
            }}
          >
            <Link
              to="/"
              className="ui-hover-surface"
              style={{ ...styles.crumbLink, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
            >
              <Home size={13} aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to="/courses" className="ui-hover-surface" style={styles.crumbLink}>
              Courses
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span style={{ fontWeight: 600, color: colors.ink }} aria-current="page">
              {course.title}
            </span>
          </nav>

          <div className="cd-hero-split">
            {/* Left Side */}
            <motion.div
              style={{ minWidth: 0 }}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.48, ease: EASE_OUT }}
            >
              <span style={sharedStyles.eyebrow}>{categoryName}</span>
              <h1
                className="r-h1-30-36"
                style={{
                  marginTop: '0.5rem',
                  fontWeight: 700,
                  color: colors.ink,
                  lineHeight: 1.18,
                  letterSpacing: '-0.025em',
                }}
              >
                {course.title}
              </h1>
              <p
                className="r-lead-16-18"
                style={{
                  marginTop: '0.875rem',
                  color: colors.secondary,
                  lineHeight: 1.625,
                  maxWidth: '40rem',
                }}
              >
                {course.shortDescription}
              </p>

              {/* Metadata Strip */}
              <div
                style={{
                  marginTop: '1.25rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  color: colors.ink,
                }}
              >
                {course.duration && (
                  <div style={styles.metaChip}>
                    <Clock size={15} style={{ color: colors.primary, flexShrink: 0 }} aria-hidden="true" />
                    <span>{course.duration}</span>
                  </div>
                )}
                {course.level && (
                  <div style={{ ...styles.metaChip, textTransform: 'capitalize' }}>
                    <BarChart2 size={15} style={{ color: colors.primary, flexShrink: 0 }} aria-hidden="true" />
                    <span>{course.level} Level</span>
                  </div>
                )}
                {moduleCount > 0 && (
                  <div style={styles.metaChip}>
                    <BookOpen size={15} style={{ color: colors.primary, flexShrink: 0 }} aria-hidden="true" />
                    <span>{moduleCount} Modules</span>
                  </div>
                )}
                {projectCount > 0 && (
                  <div style={styles.metaChip}>
                    <FolderGit2 size={15} style={{ color: colors.primary, flexShrink: 0 }} aria-hidden="true" />
                    <span>{projectCount} Projects</span>
                  </div>
                )}
              </div>

              {/* Hero CTAs */}
              <div className="r-hero-actions" style={{ marginTop: '1.5rem' }}>
                <Link
                  to="/contact"
                  className="ui-btn ui-group-cta"
                  style={sharedStyles.btnPrimary}
                >
                  <span>Enquire About Course</span>
                  <ArrowRight size={16} className="ui-group-cta-nudge" aria-hidden="true" />
                </Link>

                <a
                  href={courseWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-btn"
                  style={sharedStyles.btnSecondaryWhatsapp}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </motion.div>

            {/* Right Side Visual */}
            <motion.div
              className="cd-hero-media-stage"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.56,
                delay: shouldReduceMotion ? 0 : 0.08,
                ease: EASE_OUT,
              }}
            >
              <div aria-hidden="true" className="cd-hero-backdrop" />
              <div className="cd-hero-media-frame">
                <span aria-hidden="true" style={styles.heroCornerBar} />
                <img
                  src={course.thumbnail}
                  alt={`${course.title} course overview`}
                  loading="eager"
                  decoding="async"
                  className="cd-hero-media-img"
                  onError={(e) => {
                    e.currentTarget.src = '/images/placeholder.svg'
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content + Desktop Sticky Sidebar */}
      <div className="container-page r-section-py-10-14">
        <div className="r-grid-12-lg" style={{ gap: '2rem 2.25rem', alignItems: 'flex-start' }}>
          {/* Left Column (8 cols) */}
          <div
            className="r-lg-col-span-8"
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >
            {/* Editorial Course Overview */}
            <motion.section
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE_OUT }}
            >
              <span style={sharedStyles.eyebrow}>Program Overview</span>
              <h2 style={{ ...styles.sectionHeading, marginTop: '0.375rem' }}>
                What This Course Covers
              </h2>
              <p
                className="r-body-14-16"
                style={{
                  marginTop: '0.75rem',
                  color: colors.secondary,
                  lineHeight: 1.7,
                  maxWidth: '64ch',
                }}
              >
                {course.description}
              </p>

              {(projectCount > 0 || careerCount > 0) && (
                <div className="cd-overview-highlights">
                  {projectCount > 0 && (
                    <div className="cd-overview-stat">
                      <div style={sharedStyles.iconWellSm} aria-hidden="true">
                        <FolderGit2 size={17} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: colors.ink }}>
                          {projectCount} Hands-On {projectCount === 1 ? 'Project' : 'Projects'}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: colors.secondary }}>
                          Included in practical lab work
                        </div>
                      </div>
                    </div>
                  )}

                  {careerCount > 0 && (
                    <div className="cd-overview-stat">
                      <div style={sharedStyles.iconWellSm} aria-hidden="true">
                        <Briefcase size={17} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: colors.ink }}>
                          {careerCount} Target Career Roles
                        </div>
                        <div style={{ fontSize: '0.75rem', color: colors.secondary }}>
                          Skills mapped to technical tracks
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.section>

            {/* Technologies & Tools Showcase */}
            {course.technologies && course.technologies.length > 0 && (
              <motion.section
                className="cd-section-divider"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE_OUT }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                  <div style={sharedStyles.iconWellSm} aria-hidden="true">
                    <Code2 size={18} />
                  </div>
                  <h2 style={styles.sectionHeading}>Technologies &amp; Tools Covered</h2>
                </div>

                <div className="cd-tech-grid">
                  {course.technologies.map((tech, idx) => (
                    <div key={idx} className="cd-tech-tile">
                      <TechBadge label={tech} />
                      <span
                        className="clamp-1"
                        style={{
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          color: colors.ink,
                        }}
                      >
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Curriculum & Modules Roadmap */}
            {moduleCount > 0 && (
              <motion.section
                className="cd-section-divider"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.48, ease: EASE_OUT }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  <div>
                    <span style={sharedStyles.eyebrow}>Learning Roadmap</span>
                    <h2 style={{ ...styles.sectionHeading, marginTop: '0.375rem' }}>
                      Curriculum &amp; Modules
                    </h2>
                    <p style={{ marginTop: '0.25rem', fontSize: '0.8125rem', color: colors.secondary }}>
                      {moduleCount} structured modules covering core concepts and practical implementation
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={toggleAllModules}
                    className="ui-hover-surface"
                    style={{
                      display: 'inline-flex',
                      minHeight: '2.25rem',
                      alignItems: 'center',
                      borderRadius: '0.5rem',
                      padding: '0.375rem 0.75rem',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      '--ui-bg': colors.surface,
                      '--ui-bg-hover': colors.primarySoft,
                      '--ui-color': colors.primary,
                      '--ui-color-hover': colors.primaryHover,
                      '--ui-border': colors.border,
                      '--ui-border-hover': 'rgb(37 99 235 / 0.35)',
                      border: `1px solid ${colors.border}`,
                      backgroundColor: colors.surface,
                      color: colors.primary,
                    }}
                  >
                    {openModules.length === moduleCount ? 'Collapse All' : 'Expand All'}
                  </button>
                </div>

                <div className="cd-roadmap">
                  {moduleCount > 1 && <div aria-hidden="true" className="cd-roadmap-line" />}

                  {course.syllabus.map((mod, idx) => {
                    const isOpen = openModules.includes(idx)
                    const panelId = `syllabus-module-${idx}`
                    const moduleNumber = String(idx + 1).padStart(2, '0')
                    return (
                      <div
                        key={idx}
                        className={isOpen ? 'cd-module cd-module--open' : 'cd-module'}
                      >
                        <button
                          type="button"
                          onClick={() => toggleModule(idx)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="ui-hover-surface"
                          style={styles.moduleBtn}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', minWidth: 0 }}>
                            <span className="cd-module-num">{moduleNumber}</span>
                            <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: colors.ink }}>
                              {mod.moduleTitle}
                            </span>
                          </div>
                          <ChevronDown
                            size={18}
                            aria-hidden="true"
                            style={{
                              flexShrink: 0,
                              color: isOpen ? colors.primary : colors.muted,
                              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: shouldReduceMotion
                                ? 'none'
                                : 'transform 200ms ease, color 200ms ease',
                            }}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                              transition={{
                                duration: shouldReduceMotion ? 0 : 0.2,
                                ease: 'easeOut',
                              }}
                              style={{ overflow: 'hidden' }}
                            >
                              <div
                                style={{
                                  padding: '0.75rem 1.125rem 1rem 3.875rem',
                                  fontSize: '0.875rem',
                                  color: colors.secondary,
                                  lineHeight: 1.625,
                                  borderTop: `1px solid ${colors.border}`,
                                }}
                              >
                                {mod.moduleDescription}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </motion.section>
            )}

            {/* Practical Projects */}
            {projectCount > 0 && (
              <motion.section
                className="cd-section-divider"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE_OUT }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                  <div style={sharedStyles.iconWellSm} aria-hidden="true">
                    <FolderGit2 size={18} />
                  </div>
                  <h2 style={styles.sectionHeading}>Practical Projects</h2>
                </div>
                <p style={{ marginTop: '0.375rem', fontSize: '0.875rem', color: colors.secondary }}>
                  Hands-on projects included in this course:
                </p>

                <div className="r-grid-2-sm" style={{ marginTop: '1rem', gap: '0.875rem' }}>
                  {course.projects.map((project, idx) => (
                    <div key={idx} style={styles.projectCard}>
                      <span
                        style={{
                          ...sharedStyles.monoLabel,
                          marginTop: '0.125rem',
                          borderRadius: '0.375rem',
                          backgroundColor: colors.primarySoft,
                          padding: '0.125rem 0.5rem',
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          color: colors.primary,
                          flexShrink: 0,
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: colors.ink, lineHeight: 1.375 }}>
                        {project}
                      </h3>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Career Opportunities */}
            {careerCount > 0 && (
              <motion.section
                className="cd-section-divider"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE_OUT }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                  <div style={sharedStyles.iconWellSm} aria-hidden="true">
                    <Briefcase size={18} />
                  </div>
                  <h2 style={styles.sectionHeading}>Career Opportunities</h2>
                </div>
                <p style={{ marginTop: '0.375rem', fontSize: '0.875rem', color: colors.secondary }}>
                  Relevant job roles aligned with the skills covered in this program:
                </p>

                <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {course.careerOpportunities.map((role, idx) => (
                    <span key={idx} style={styles.roleChip}>
                      {role}
                    </span>
                  ))}
                </div>
              </motion.section>
            )}
          </div>

          {/* Right Column (4 cols): Sticky Summary Sidebar */}
          <motion.aside
            className="r-lg-col-span-4 r-sticky-sidebar"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.48,
              delay: shouldReduceMotion ? 0 : 0.12,
              ease: EASE_OUT,
            }}
          >
            <div
              style={{
                ...sharedStyles.surfaceCard,
                position: 'relative',
                overflow: 'hidden',
                padding: '1.5rem',
                boxShadow: shadows.cardHover,
              }}
            >
              <span aria-hidden="true" style={styles.sidebarTopAccent} />
              <span style={sharedStyles.eyebrow}>Course Summary</span>
              <h2 style={{ marginTop: '0.375rem', fontSize: '1.125rem', fontWeight: 700, color: colors.ink }}>
                {course.title}
              </h2>

              <dl
                style={{
                  marginTop: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  paddingBlock: '1rem',
                  borderTop: `1px solid ${colors.border}`,
                  borderBottom: `1px solid ${colors.border}`,
                  fontSize: '0.875rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <dt style={{ color: colors.secondary }}>Category</dt>
                  <dd style={{ fontWeight: 600, color: colors.ink, textAlign: 'right' }}>
                    {categoryName}
                  </dd>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <dt style={{ color: colors.secondary }}>Duration</dt>
                  <dd style={{ fontWeight: 600, color: colors.ink }}>{course.duration}</dd>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <dt style={{ color: colors.secondary }}>Skill Level</dt>
                  <dd style={{ fontWeight: 600, color: colors.ink, textTransform: 'capitalize' }}>
                    {course.level}
                  </dd>
                </div>
                {moduleCount > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                    <dt style={{ color: colors.secondary }}>Modules</dt>
                    <dd style={{ fontWeight: 600, color: colors.ink }}>{moduleCount}</dd>
                  </div>
                )}
                {projectCount > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                    <dt style={{ color: colors.secondary }}>Projects</dt>
                    <dd style={{ fontWeight: 600, color: colors.ink }}>{projectCount}</dd>
                  </div>
                )}
              </dl>

              <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                <Link
                  to="/contact"
                  className="ui-btn ui-group-cta"
                  style={{ ...sharedStyles.btnPrimary, width: '100%' }}
                >
                  <span>Enquire About This Course</span>
                  <ArrowRight size={16} className="ui-group-cta-nudge" aria-hidden="true" />
                </Link>

                <a
                  href={courseWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-btn"
                  style={{ ...sharedStyles.btnSecondaryWhatsapp, width: '100%' }}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div
                style={{
                  marginTop: '1.25rem',
                  paddingTop: '1rem',
                  borderTop: `1px solid ${colors.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  fontSize: '0.75rem',
                  color: colors.secondary,
                }}
              >
                <p style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: colors.muted }}>
                  Admissions Desk
                </p>
                <a
                  href={`tel:${institute.phone}`}
                  className="ui-hover-surface"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.625rem',
                    paddingBlock: '0.25rem',
                    fontWeight: 500,
                    '--ui-bg': 'transparent',
                    '--ui-bg-hover': 'transparent',
                    '--ui-color': colors.ink,
                    '--ui-color-hover': colors.primary,
                    '--ui-border': 'transparent',
                    '--ui-border-hover': 'transparent',
                    color: colors.ink,
                  }}
                >
                  <Phone size={14} style={{ color: colors.primary, flexShrink: 0 }} aria-hidden="true" />
                  <span>{institute.phone}</span>
                </a>
                <a
                  href={`mailto:${institute.email}`}
                  className="ui-hover-surface"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.625rem',
                    paddingBlock: '0.25rem',
                    wordBreak: 'break-all',
                    '--ui-bg': 'transparent',
                    '--ui-bg-hover': 'transparent',
                    '--ui-color': colors.ink,
                    '--ui-color-hover': colors.primary,
                    '--ui-border': 'transparent',
                    '--ui-border-hover': 'transparent',
                    color: colors.ink,
                  }}
                >
                  <Mail size={14} style={{ color: colors.primary, flexShrink: 0 }} aria-hidden="true" />
                  <span>{institute.email}</span>
                </a>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem', paddingTop: '0.25rem', color: colors.secondary }}>
                  <MapPin size={14} style={{ color: colors.primary, flexShrink: 0, marginTop: '0.125rem' }} aria-hidden="true" />
                  <span>{institute.address}</span>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <section style={{ marginTop: '2.75rem', paddingTop: '2.25rem', borderTop: `1px solid ${colors.border}` }}>
            <div className="r-section-header" style={{ marginBottom: '1.5rem' }}>
              <div>
                <span style={sharedStyles.eyebrow}>Related Programs</span>
                <h2 style={{ marginTop: '0.375rem', fontSize: '1.5rem', fontWeight: 700, color: colors.ink }}>
                  More Courses in {categoryName}
                </h2>
              </div>
              <Link
                to="/courses"
                className="ui-btn ui-btn-sm"
                style={{ ...sharedStyles.btnSecondary, alignSelf: 'flex-start' }}
              >
                <span>All Courses</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="r-grid-2-md-3-lg" style={{ gap: '1.25rem' }}>
              {relatedCourses.map((rel) => (
                <CourseCard key={rel.id} course={rel} />
              ))}
            </div>
          </section>
        )}

        {/* Final Enquiry CTA */}
        <motion.section
          style={{ marginTop: '2.75rem' }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.48, ease: EASE_OUT }}
        >
          <div className="cd-final-cta">
            <div className="r-section-header" style={{ alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ maxWidth: '40rem' }}>
                <span
                  style={{
                    ...sharedStyles.eyebrow,
                    color: colors.skyBlue,
                  }}
                >
                  Admissions &amp; Counselling
                </span>
                <h2
                  className="r-h2-24-30"
                  style={{
                    marginTop: '0.375rem',
                    fontWeight: 700,
                    color: colors.white,
                    letterSpacing: '-0.025em',
                  }}
                >
                  Interested in {course.title}?
                </h2>
                <p
                  className="r-body-14-16"
                  style={{
                    marginTop: '0.5rem',
                    color: colors.slate200,
                    lineHeight: 1.625,
                  }}
                >
                  Reach our admissions team for syllabus guidance, batch schedules, and hands-on lab details.
                </p>
              </div>

              <div className="r-hero-actions" style={{ flexShrink: 0 }}>
                <Link
                  to="/contact"
                  className="ui-btn ui-group-cta focus-outline-white"
                  style={sharedStyles.btnOnDarkWhite}
                >
                  <span>Enquire Now</span>
                  <ArrowRight size={16} className="ui-group-cta-nudge" aria-hidden="true" />
                </Link>

                <a
                  href={courseWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-btn focus-outline-white"
                  style={sharedStyles.btnOnDarkGhost}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      </div>

      {/* Mobile Compact Fixed Enquiry Bar */}
      <div className="cd-mobile-bar" role="region" aria-label="Course quick enquiry">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Link
            to="/contact"
            className="ui-btn ui-btn-sm"
            style={{ ...sharedStyles.btnPrimary, flex: 1 }}
          >
            <span>Enquire Now</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            href={courseWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat about ${course.title} on WhatsApp`}
            className="ui-btn ui-btn-sm"
            style={sharedStyles.btnWhatsapp}
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  )
}
