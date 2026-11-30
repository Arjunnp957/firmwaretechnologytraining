import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Clock, BarChart2, FolderGit2, ArrowRight, MessageCircle } from 'lucide-react'
import { getCategoryName } from '../../utils/courseHelpers'
import { getWhatsAppUrl } from '../../utils/whatsapp'

export default function CourseCard({ course }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 })
  const [isHovered, setIsHovered] = useState(false)

  const categoryName = getCategoryName(course.category)
  const courseWhatsAppUrl = getWhatsAppUrl(
    `Hello! I am interested in the "${course.title}" course. Please share the syllabus, fees, and upcoming batch schedule.`
  )

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // Max tilt angle 6 degrees for smooth, subtle 3D response
    const rotateX = ((y - centerY) / centerY) * -6
    const rotateY = ((x - centerX) / centerX) * 6

    setTilt({
      x: rotateX,
      y: rotateY,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
    })
  }

  const handleMouseEnter = () => setIsHovered(true)

  const handleMouseLeave = () => {
    setIsHovered(false)
    setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.02, 1.02, 1.02)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: isHovered
          ? 'transform 0.1s ease-out'
          : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease-out',
        transformStyle: 'preserve-3d',
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-[#E2E8F0] shadow-xs hover:shadow-xl will-change-transform"
    >
      {/* 3D Dynamic Light Glare Reflection */}
      {isHovered && (
        <div
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 65%)`,
          }}
        />
      )}

      {/* Thumbnail & Badges */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#F8FAFC]">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = '/images/placeholder.svg'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A5F]/70 via-transparent to-transparent opacity-80" />

        {/* Category Pill */}
        <div className="absolute top-3 left-3">
          <span className="inline-block rounded-lg bg-[#2563EB] px-2.5 py-1 text-xs font-semibold text-white shadow-xs">
            {categoryName}
          </span>
        </div>

        {/* Level Pill */}
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#1E3A5F] capitalize shadow-xs">
            <BarChart2 size={12} className="text-[#2563EB]" />
            {course.level}
          </span>
        </div>

        {/* Duration indicator at bottom of thumbnail */}
        <div className="absolute bottom-3 left-3 text-white text-xs font-medium flex items-center gap-1.5 drop-shadow-md">
          <Clock size={14} className="text-[#60A5FA]" />
          <span>{course.duration}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-[#1E3A5F] group-hover:text-[#2563EB] transition-colors line-clamp-1">
          <Link to={`/courses/${course.slug}`}>{course.title}</Link>
        </h3>

        <p className="mt-2 text-xs text-[#475569] line-clamp-2 leading-relaxed">
          {course.shortDescription}
        </p>

        {/* Key Technologies Tags */}
        {course.technologies && course.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {course.technologies.slice(0, 4).map((tech, i) => (
              <span
                key={i}
                className="inline-block rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 text-[11px] font-medium text-[#475569]"
              >
                {tech}
              </span>
            ))}
            {course.technologies.length > 4 && (
              <span className="inline-block rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-1.5 py-0.5 text-[11px] font-medium text-[#475569]/70">
                +{course.technologies.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Projects highlight */}
        {course.projects && course.projects.length > 0 && (
          <div className="mt-3 flex items-center gap-1.5 text-xs text-[#475569]">
            <FolderGit2 size={14} className="text-[#2563EB] shrink-0" />
            <span>{course.projects.length} Practical Capstone Projects</span>
          </div>
        )}

        <div className="mt-auto pt-5 border-t border-[#E2E8F0] flex items-center gap-2">
          <Link
            to={`/courses/${course.slug}`}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#EAF4FF] px-3.5 py-2.5 text-xs font-semibold text-[#2563EB] hover:bg-[#d8ebff] transition-colors"
          >
            <span>Course Details</span>
            <ArrowRight size={14} />
          </Link>

          <a
            href={courseWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${course.title} on WhatsApp`}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
          >
            <MessageCircle size={14} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  )
}
