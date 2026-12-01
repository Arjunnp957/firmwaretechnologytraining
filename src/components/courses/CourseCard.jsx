import { Link } from 'react-router-dom'
import { Clock, BarChart2, FolderGit2, ArrowRight, MessageCircle } from 'lucide-react'
import { getCategoryName } from '../../utils/courseHelpers'
import { getWhatsAppUrl } from '../../utils/whatsapp'
import usePointerInteraction from '../../hooks/usePointerInteraction'

export default function CourseCard({ course }) {
  const { ref, canInteract, handlers } = usePointerInteraction({ maxTilt: 2.5 })
  const categoryName = getCategoryName(course.category)
  const courseWhatsAppUrl = getWhatsAppUrl(
    `Hello! I am interested in the "${course.title}" course. Please share the syllabus, fees, and upcoming batch schedule.`
  )

  return (
    <article
      ref={ref}
      {...handlers}
      style={
        canInteract
          ? {
              transform:
                'perspective(1200px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translateY(calc(var(--hover-active, 0) * -3px))',
              transition:
                'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease, border-color 200ms ease',
            }
          : undefined
      }
      className="surface-card group relative flex h-full flex-col overflow-hidden transition-[box-shadow,border-color] duration-200 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)]"
    >
      {/* Soft Cursor-Following Spotlight (fine-pointer hover only) */}
      {canInteract && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{
            opacity: 'var(--hover-active, 0)',
            background:
              'radial-gradient(340px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(37 99 235 / 0.07), transparent 65%)',
          }}
        />
      )}

      {/* Thumbnail */}
      <Link
        to={`/courses/${course.slug}`}
        className="relative z-20 aspect-video w-full overflow-hidden bg-canvas block"
        aria-label={`View ${course.title} course details`}
      >
        <img
          src={course.thumbnail}
          alt={course.title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
          onError={(e) => {
            e.currentTarget.src = '/images/placeholder.svg'
          }}
        />
        <div className="absolute top-3 left-3">
          <span className="inline-block rounded-lg bg-surface/95 backdrop-blur-xs px-2.5 py-1 text-xs font-semibold text-ink border border-border/80 shadow-xs">
            {categoryName}
          </span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="relative z-20 flex flex-1 flex-col p-6">
        {/* Scannable Meta Row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-secondary">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} className="text-primary shrink-0" aria-hidden="true" />
            <span>{course.duration}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 capitalize">
            <BarChart2 size={14} className="text-primary shrink-0" aria-hidden="true" />
            <span>{course.level}</span>
          </span>
          {course.projects && course.projects.length > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <FolderGit2 size={14} className="text-primary shrink-0" aria-hidden="true" />
              <span>{course.projects.length} Projects</span>
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="mt-3 text-lg font-bold text-ink leading-snug line-clamp-1 group-hover:text-primary transition-colors">
          <Link to={`/courses/${course.slug}`} className="rounded-sm">
            {course.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="mt-2 text-sm text-secondary line-clamp-2 leading-relaxed">
          {course.shortDescription}
        </p>

        {/* Key Technologies */}
        {course.technologies && course.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {course.technologies.slice(0, 3).map((tech, i) => (
              <span
                key={i}
                className="inline-block rounded-md bg-canvas border border-border px-2 py-0.5 text-xs font-medium text-secondary"
              >
                {tech}
              </span>
            ))}
            {course.technologies.length > 3 && (
              <span className="inline-block rounded-md bg-canvas border border-border px-2 py-0.5 text-xs font-medium text-muted">
                +{course.technologies.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-auto pt-5 border-t border-border flex items-center gap-2.5">
          <Link
            to={`/courses/${course.slug}`}
            className="btn btn-primary btn-sm flex-1 group/cta"
          >
            <span>Course Details</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover/cta:translate-x-1 motion-reduce:transform-none"
            />
          </Link>

          <a
            href={courseWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${course.title} on WhatsApp`}
            className="btn btn-secondary btn-sm text-whatsapp hover:border-whatsapp/40 hover:bg-whatsapp-soft"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </article>
  )
}
