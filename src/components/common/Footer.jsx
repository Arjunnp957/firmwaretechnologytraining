import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react'
import institute from '../../data/institute'
import { getFeaturedCourses } from '../../utils/courseHelpers'

const currentYear = new Date().getFullYear()

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Courses', path: '/courses' },
  { name: 'About Us', path: '/about' },
  { name: 'Placements', path: '/placements' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

export default function Footer() {
  const featuredCourses = getFeaturedCourses(5)
  const socialEntries = Object.entries(institute.socialLinks || {}).filter(
    ([, url]) => Boolean(url)
  )

  return (
    <footer className="bg-navy text-slate-200 text-sm border-t border-navy-border">
      {/* Main Footer Grid */}
      <div className="container-page py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Social */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-block rounded-xl focus-visible:outline-white"
            >
              <div className="inline-flex items-center rounded-xl bg-surface px-3 py-2 shadow-xs">
                <img
                  src={institute.logo}
                  alt={institute.name}
                  className="h-9 w-auto object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    const fallback =
                      e.currentTarget.parentElement?.nextElementSibling
                    if (fallback) fallback.classList.remove('hidden')
                  }}
                />
              </div>
              <span className="hidden font-heading font-bold text-lg text-white">
                {institute.name}
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              {institute.tagline}. Practical IT training, project-based learning, and career preparation.
            </p>

            {socialEntries.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {socialEntries.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center rounded-lg border border-navy-border bg-white/5 px-3 py-1.5 text-xs font-medium capitalize text-slate-200 transition-colors hover:border-sky-blue hover:bg-white/10 hover:text-white focus-visible:outline-white"
                  >
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-1 text-sm">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex min-h-9 items-center text-slate-300 hover:text-white transition-colors rounded-sm focus-visible:outline-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Featured Programs */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Featured Programs
            </h3>
            <ul className="space-y-1 text-sm">
              {featuredCourses.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="inline-flex min-h-9 items-center gap-2 text-slate-300 hover:text-white transition-colors rounded-sm focus-visible:outline-white"
                  >
                    <ArrowRight
                      size={13}
                      className="text-sky-blue shrink-0"
                      aria-hidden="true"
                    />
                    <span className="line-clamp-1">{course.title}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/courses"
                  className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-sky-blue hover:text-white transition-colors rounded-sm focus-visible:outline-white"
                >
                  <span>View all courses</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex items-start gap-2.5 py-1">
                <MapPin
                  size={16}
                  className="text-sky-blue shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{institute.address}</span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone
                  size={16}
                  className="text-sky-blue shrink-0 mt-2.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <a
                    href={`tel:${institute.phone}`}
                    className="inline-flex min-h-9 items-center text-slate-200 hover:text-white transition-colors font-medium rounded-sm focus-visible:outline-white"
                  >
                    {institute.phone}
                  </a>
                  {institute.alternatePhone && (
                    <a
                      href={`tel:${institute.alternatePhone}`}
                      className="inline-flex min-h-9 items-center text-slate-300 hover:text-white transition-colors rounded-sm focus-visible:outline-white"
                    >
                      {institute.alternatePhone}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail
                  size={16}
                  className="text-sky-blue shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${institute.email}`}
                  className="inline-flex min-h-9 items-center text-slate-200 hover:text-white transition-colors break-all rounded-sm focus-visible:outline-white"
                >
                  {institute.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-navy-border bg-navy-dark py-5 text-xs text-slate-300">
        <div className="container-page flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-300">
            © {currentYear} {institute.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-slate-300">
            <span>{institute.tagline}</span>
            <span aria-hidden="true">•</span>
            <Link
              to="/contact"
              className="inline-flex min-h-9 items-center text-slate-200 hover:text-white transition-colors rounded-sm focus-visible:outline-white"
            >
              Admissions Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
