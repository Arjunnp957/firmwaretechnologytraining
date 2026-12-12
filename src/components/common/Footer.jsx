import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react'
import institute from '../../data/institute'
import { getFeaturedCourses } from '../../utils/courseHelpers'
import { getWhatsAppUrl } from '../../utils/whatsapp'
import { colors, fonts, shadows } from '../../styles/theme'

const currentYear = new Date().getFullYear()

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Courses', path: '/courses' },
  { name: 'About Us', path: '/about' },
  { name: 'Placements', path: '/placements' },
  { name: 'Gallery', path: '/gallery' },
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
    width: '2.5rem',
    height: '2.5rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.625rem',
    '--ui-bg': 'rgb(255 255 255 / 0.06)',
    '--ui-bg-hover': 'rgb(255 255 255 / 0.12)',
    '--ui-color': colors.slate200,
    '--ui-color-hover': colors.white,
    '--ui-border': colors.navyBorder,
    '--ui-border-hover': colors.skyBlue,
    backgroundColor: 'rgb(255 255 255 / 0.06)',
    border: `1px solid ${colors.navyBorder}`,
    color: colors.slate200,
  },
  whatsappSocialLink: {
    '--ui-border-hover': colors.emerald300,
    '--ui-color-hover': colors.emerald200,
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

function SocialIcon({ name }) {
  const key = name.toLowerCase()

  if (key === 'instagram') {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    )
  }

  if (key === 'linkedin') {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  }

  if (key === 'youtube') {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    )
  }

  if (key === 'whatsapp') {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 2a9.93 9.93 0 0 0-8.48 15.13L2.5 22l4.98-1.31A9.93 9.93 0 1 0 12.05 2m0 18.08a8.15 8.15 0 0 1-4.15-1.14l-.3-.18-2.95.78.79-2.88-.19-.3A8.16 8.16 0 1 1 12.05 20.08" />
      </svg>
    )
  }

  return <span>{name}</span>
}

const SOCIAL_LABELS = {
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
}

export default function Footer() {
  const [logoError, setLogoError] = useState(false)
  const featuredCourses = getFeaturedCourses(5)
  const socialEntries = Object.entries(institute.socialLinks || {}).filter(
    ([, url]) => Boolean(url)
  )
  const whatsappUrl = institute.whatsappNumber
    ? getWhatsAppUrl(
        `Hello ${institute.name}, I would like to inquire about courses and upcoming admissions.`
      )
    : ''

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

            {(socialEntries.length > 0 || whatsappUrl) && (
              <div style={styles.socialWrap}>
                {socialEntries.map(([name, url]) => {
                  const label = SOCIAL_LABELS[name.toLowerCase()] || name
                  return (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${institute.name} on ${label}`}
                      title={label}
                      className="ui-hover-surface focus-outline-white"
                      style={styles.socialLink}
                    >
                      <SocialIcon name={name} />
                    </a>
                  )
                })}

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    title="WhatsApp"
                    className="ui-hover-surface focus-outline-white"
                    style={{ ...styles.socialLink, ...styles.whatsappSocialLink }}
                  >
                    <SocialIcon name="whatsapp" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="r-lg-col-span-2">
            <h2 style={styles.colHeading}>Navigation</h2>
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
            <h2 style={styles.colHeading}>Featured Programs</h2>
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
          <div id="contact-details" className="r-lg-col-span-3">
            <h2 style={styles.colHeading}>Contact</h2>
            <div style={styles.contactList}>
              <div style={styles.contactRow}>
                <MapPin
                  size={16}
                  style={{ color: colors.skyBlue, flexShrink: 0, marginTop: '0.25rem' }}
                  aria-hidden="true"
                />
                {institute.googleMapsLink ? (
                  <a
                    href={institute.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${institute.address} on Google Maps`}
                    className="ui-hover-surface focus-outline-white"
                    style={{
                      ...styles.navLinkItem,
                      minHeight: 'auto',
                      alignItems: 'flex-start',
                      lineHeight: 1.625,
                      '--ui-color': colors.slate200,
                      color: colors.slate200,
                    }}
                  >
                    {institute.address}
                  </a>
                ) : (
                  <span style={{ lineHeight: 1.625, color: colors.slate300 }}>
                    {institute.address}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem' }}>
                <Phone
                  size={16}
                  style={{ color: colors.skyBlue, flexShrink: 0, marginTop: '0.625rem' }}
                  aria-hidden="true"
                />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <a
                    href={`tel:${institute.phone.replace(/\s+/g, '')}`}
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
                      href={`tel:${institute.alternatePhone.replace(/\s+/g, '')}`}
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
          <span style={{ color: colors.slate300 }}>
            {institute.tagline}
          </span>
        </div>
      </div>
    </footer>
  )
}
