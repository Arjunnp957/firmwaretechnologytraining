import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react'
import institute from '../../data/institute'
import { getFeaturedCourses } from '../../utils/courseHelpers'
import { colors, fonts, shadows } from '../../styles/theme'

const currentYear = new Date().getFullYear()

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Courses', path: '/courses' },
  { name: 'About Us', path: '/about' },
  { name: 'Placements', path: '/placements' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

const styles = {
  footer: {
    backgroundColor: colors.navy,
    color: colors.slate200,
    fontSize: '0.875rem',
    borderTop: `1px solid ${colors.navyBorder}`,
  },
  grid: {
    gap: '2rem 2rem',
  },
  brandCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  logoPill: {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '0.75rem',
    backgroundColor: colors.surface,
    padding: '0.5rem 0.75rem',
    boxShadow: shadows.xs,
  },
  logoImg: {
    height: '2.25rem',
    width: 'auto',
    objectFit: 'contain',
  },
  logoFallback: {
    fontFamily: fonts.heading,
    fontWeight: 700,
    fontSize: '1.125rem',
    color: colors.white,
  },
  taglineText: {
    fontSize: '0.875rem',
    lineHeight: 1.625,
    color: colors.slate300,
    maxWidth: '24rem',
  },
  socialWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    paddingTop: '0.25rem',
  },
  socialLink: {
    display: 'inline-flex',
    minHeight: '2.25rem',
    alignItems: 'center',
    borderRadius: '0.5rem',
    padding: '0.375rem 0.75rem',
    fontSize: '0.75rem',
    fontWeight: 500,
    textTransform: 'capitalize',
    '--ui-bg': 'rgb(255 255 255 / 0.05)',
    '--ui-bg-hover': 'rgb(255 255 255 / 0.1)',
    '--ui-color': colors.slate200,
    '--ui-color-hover': colors.white,
    '--ui-border': colors.navyBorder,
    '--ui-border-hover': colors.skyBlue,
    backgroundColor: 'rgb(255 255 255 / 0.05)',
    border: `1px solid ${colors.navyBorder}`,
    color: colors.slate200,
  },
  colHeading: {
    fontSize: '0.75rem',
    fontWeight: 600,
    color: colors.white,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '1rem',
  },
  linkList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    fontSize: '0.875rem',
  },
  navLinkItem: {
    display: 'inline-flex',
    minHeight: '2.25rem',
    alignItems: 'center',
    gap: '0.5rem',
    borderRadius: '0.125rem',
    '--ui-bg': 'transparent',
    '--ui-bg-hover': 'transparent',
    '--ui-color': colors.slate300,
    '--ui-color-hover': colors.white,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    color: colors.slate300,
  },
  viewAllLink: {
    display: 'inline-flex',
    minHeight: '2.25rem',
    alignItems: 'center',
    gap: '0.375rem',
    fontSize: '0.875rem',
    fontWeight: 600,
    borderRadius: '0.125rem',
    '--ui-bg': 'transparent',
    '--ui-bg-hover': 'transparent',
    '--ui-color': colors.skyBlue,
    '--ui-color-hover': colors.white,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    color: colors.skyBlue,
  },
  contactList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    fontSize: '0.875rem',
    color: colors.slate300,
  },
  contactRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.625rem',
    paddingBlock: '0.25rem',
  },
  legalBar: {
    borderTop: `1px solid ${colors.navyBorder}`,
    backgroundColor: colors.navyDark,
    paddingBlock: '1rem',
    fontSize: '0.75rem',
    color: colors.slate300,
  },
  legalInner: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.75rem',
  },
}

export default function Footer() {
  const [logoError, setLogoError] = useState(false)
  const featuredCourses = getFeaturedCourses(5)
  const socialEntries = Object.entries(institute.socialLinks || {}).filter(
    ([, url]) => Boolean(url)
  )

  return (
    <footer style={styles.footer}>
      {/* Main Footer Grid */}
      <div className="container-page r-section-py-12-16">
        <div className="r-footer-grid" style={styles.grid}>
          {/* Column 1: Brand & Social */}
          <div className="r-lg-col-span-4" style={styles.brandCol}>
            <Link
              to="/"
              className="focus-outline-white"
              style={{ display: 'inline-block', borderRadius: '0.75rem', alignSelf: 'flex-start' }}
            >
              {!logoError ? (
                <div style={styles.logoPill}>
                  <img
                    src={institute.logo}
                    alt={institute.name}
                    style={styles.logoImg}
                    onError={() => setLogoError(true)}
                  />
                </div>
              ) : (
                <span style={styles.logoFallback}>{institute.name}</span>
              )}
            </Link>

            <p style={styles.taglineText}>
              {institute.tagline}. Practical IT training, project-based learning, and career preparation.
            </p>

            {socialEntries.length > 0 && (
              <div style={styles.socialWrap}>
                {socialEntries.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-hover-surface focus-outline-white"
                    style={styles.socialLink}
                  >
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="r-lg-col-span-2">
            <h3 style={styles.colHeading}>Navigation</h3>
            <ul style={styles.linkList}>
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="ui-hover-surface focus-outline-white"
                    style={styles.navLinkItem}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Featured Programs */}
          <div className="r-lg-col-span-3">
            <h3 style={styles.colHeading}>Featured Programs</h3>
            <ul style={styles.linkList}>
              {featuredCourses.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="ui-hover-surface focus-outline-white"
                    style={styles.navLinkItem}
                  >
                    <ArrowRight
                      size={13}
                      style={{ color: colors.skyBlue, flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <span className="clamp-1">{course.title}</span>
                  </Link>
                </li>
              ))}
              <li style={{ paddingTop: '0.25rem' }}>
                <Link
                  to="/courses"
                  className="ui-hover-surface focus-outline-white"
                  style={styles.viewAllLink}
                >
                  <span>View all courses</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Contact Details */}
          <div className="r-lg-col-span-3">
            <h3 style={styles.colHeading}>Contact</h3>
            <div style={styles.contactList}>
              <div style={styles.contactRow}>
                <MapPin
                  size={16}
                  style={{ color: colors.skyBlue, flexShrink: 0, marginTop: '0.25rem' }}
                  aria-hidden="true"
                />
                <span style={{ lineHeight: 1.625, color: colors.slate300 }}>
                  {institute.address}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem' }}>
                <Phone
                  size={16}
                  style={{ color: colors.skyBlue, flexShrink: 0, marginTop: '0.625rem' }}
                  aria-hidden="true"
                />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <a
                    href={`tel:${institute.phone}`}
                    className="ui-hover-surface focus-outline-white"
                    style={{
                      ...styles.navLinkItem,
                      '--ui-color': colors.slate200,
                      color: colors.slate200,
                      fontWeight: 500,
                    }}
                  >
                    {institute.phone}
                  </a>
                  {institute.alternatePhone && (
                    <a
                      href={`tel:${institute.alternatePhone}`}
                      className="ui-hover-surface focus-outline-white"
                      style={styles.navLinkItem}
                    >
                      {institute.alternatePhone}
                    </a>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                <Mail
                  size={16}
                  style={{ color: colors.skyBlue, flexShrink: 0 }}
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${institute.email}`}
                  className="ui-hover-surface focus-outline-white"
                  style={{
                    ...styles.navLinkItem,
                    '--ui-color': colors.slate200,
                    color: colors.slate200,
                    wordBreak: 'break-all',
                  }}
                >
                  {institute.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div style={styles.legalBar}>
        <div
          className="container-page r-hero-actions"
          style={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <p style={{ color: colors.slate300 }}>
            © {currentYear} {institute.name}. All rights reserved.
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              color: colors.slate300,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <span>{institute.tagline}</span>
            <span aria-hidden="true">•</span>
            <Link
              to="/contact"
              className="ui-hover-surface focus-outline-white"
              style={{
                ...styles.navLinkItem,
                '--ui-color': colors.slate200,
                color: colors.slate200,
              }}
            >
              Admissions Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
