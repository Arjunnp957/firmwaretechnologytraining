import { Link } from 'react-router-dom'
import { Clock, BarChart2, FolderGit2, ArrowRight, MessageCircle } from 'lucide-react'
import { getCategoryName, getCourseThumbnailDimensions } from '../../utils/courseHelpers'
import { getWhatsAppUrl } from '../../utils/whatsapp'
import usePointerInteraction from '../../hooks/usePointerInteraction'
import { colors, shadows, sharedStyles } from '../../styles/theme'

const styles = {
  article: {
    ...sharedStyles.surfaceCard,
    position: 'relative',
    display: 'flex',
    height: '100%',
    flexDirection: 'column',
    overflow: 'hidden',
    transition: 'box-shadow 200ms ease, border-color 200ms ease',
  },
  spotlight: {
    pointerEvents: 'none',
    position: 'absolute',
    inset: 0,
    zIndex: 10,
    opacity: 'var(--hover-active, 0)',
    background:
      'radial-gradient(340px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(37 99 235 / 0.07), transparent 65%)',
    transition: 'opacity 200ms ease',
  },
  thumbLink: {
    position: 'relative',
    zIndex: 20,
    aspectRatio: '16 / 9',
    width: '100%',
    overflow: 'hidden',
    backgroundColor: colors.canvas,
    display: 'block',
  },
  thumbImg: {
    height: '100%',
    width: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    transition: 'transform 300ms ease',
  },
  categoryWrap: {
    position: 'absolute',
    top: '0.75rem',
    left: '0.75rem',
  },
  categoryPill: {
    display: 'inline-block',
    borderRadius: '0.5rem',
    backgroundColor: 'rgb(255 255 255 / 0.95)',
    backdropFilter: 'blur(4px)',
    padding: '0.25rem 0.625rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: colors.ink,
    border: '1px solid rgb(226 232 240 / 0.8)',
    boxShadow: shadows.xs,
  },
  body: {
    position: 'relative',
    zIndex: 20,
    display: 'flex',
    flex: 1,
    flexDirection: 'column',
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
  title: {
    marginTop: '0.625rem',
    fontSize: '1.0625rem',
    fontWeight: 700,
    color: colors.ink,
    lineHeight: 1.375,
    transition: 'color 150ms ease',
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

export default function CourseCard({ course }) {
  const { ref, canInteract, handlers } = usePointerInteraction({ maxTilt: 2.5 })
  const categoryName = getCategoryName(course.category)
  const thumbnailDimensions = getCourseThumbnailDimensions(course.thumbnail)
  const courseWhatsAppUrl = getWhatsAppUrl(
    `Hello! I am interested in the "${course.title}" course. Please share the syllabus, fees, and upcoming batch schedule.`
  )

  const interactiveStyle = canInteract
    ? {
        ...styles.article,
        transform:
          'perspective(1200px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translateY(calc(var(--hover-active, 0) * -3px))',
        transition:
          'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease, border-color 200ms ease',
      }
    : styles.article

  return (
    <article
      ref={ref}
      {...handlers}
      style={interactiveStyle}
      className="ui-hover-card ui-group"
    >
      {/* Soft Cursor-Following Spotlight */}
      {canInteract && <div aria-hidden="true" style={styles.spotlight} />}

      {/* Thumbnail */}
      <Link
        to={`/courses/${course.slug}`}
        style={styles.thumbLink}
        aria-label={`View ${course.title} course details`}
      >
        <img
          src={course.thumbnail}
          alt={course.title}
          width={thumbnailDimensions?.width}
          height={thumbnailDimensions?.height}
          loading="lazy"
          className="ui-group-zoom"
          style={styles.thumbImg}
          onError={(e) => {
            e.currentTarget.src = '/images/placeholder.svg'
          }}
        />
        <div style={styles.categoryWrap}>
          <span style={styles.categoryPill}>{categoryName}</span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="r-card-pad" style={styles.body}>
        <div style={styles.metaRow}>
          <span style={styles.metaItem}>
            <Clock
              size={14}
              style={{ color: colors.primary, flexShrink: 0 }}
              aria-hidden="true"
            />
            <span>{course.duration}</span>
          </span>
          <span style={{ ...styles.metaItem, textTransform: 'capitalize' }}>
            <BarChart2
              size={14}
              style={{ color: colors.primary, flexShrink: 0 }}
              aria-hidden="true"
            />
            <span>{course.level}</span>
          </span>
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

        <h3 className="clamp-1 ui-group-title-primary" style={styles.title}>
          <Link to={`/courses/${course.slug}`} style={{ borderRadius: '0.125rem' }}>
            {course.title}
          </Link>
        </h3>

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
            className="ui-btn ui-btn-sm ui-group-cta"
            style={{ ...sharedStyles.btnPrimary, flex: 1 }}
          >
            <span>Course Details</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="ui-group-nudge ui-group-cta-nudge"
              style={{ transition: 'transform 200ms ease' }}
            />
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
  )
}
