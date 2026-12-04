import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Phone, Mail, Menu, X, ArrowRight, MessageCircle } from 'lucide-react'
import institute from '../../data/institute'
import { getWhatsAppUrl } from '../../utils/whatsapp'
import { colors, fonts, shadows, sharedStyles } from '../../styles/theme'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Courses', path: '/courses' },
  { name: 'Placements', path: '/placements' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 40,
    width: '100%',
    backgroundColor: 'rgb(255 255 255 / 0.95)',
    backdropFilter: 'blur(12px)',
    borderBottom: `1px solid ${colors.border}`,
    boxShadow: '0 1px 2px 0 rgb(15 23 42 / 0.03)',
  },
  barRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
  },
  logoLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    borderRadius: '0.5rem',
    paddingBlock: '0.25rem',
    flexShrink: 0,
  },
  logoImg: {
    width: 'auto',
    objectFit: 'contain',
    transition: 'opacity 150ms ease',
  },
  logoFallback: {
    display: 'flex',
    flexDirection: 'column',
  },
  logoTitle: {
    fontFamily: fonts.heading,
    fontWeight: 700,
    fontSize: '1.0625rem',
    color: colors.ink,
    lineHeight: 1.25,
  },
  logoTagline: {
    fontSize: '0.75rem',
    color: colors.primary,
    fontWeight: 500,
    letterSpacing: '0.025em',
  },
  desktopNav: {
    alignItems: 'center',
    gap: '0.375rem',
  },
  desktopLinkBase: {
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '2.5rem',
    padding: '0.5rem 0.875rem',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    whiteSpace: 'nowrap',
  },
  desktopCtaWrap: {
    alignItems: 'center',
    flexShrink: 0,
  },
  desktopCtaBtn: {
    ...sharedStyles.btnWhatsapp,
    minHeight: '2.5rem',
    padding: '0.5rem 1rem',
    fontSize: '0.875rem',
  },
  mobileActions: {
    alignItems: 'center',
    gap: '0.5rem',
    flexShrink: 0,
  },
  mobileCtaBtn: {
    ...sharedStyles.btnWhatsapp,
    minHeight: '2.5rem',
    padding: '0.375rem 0.75rem',
    fontSize: '0.75rem',
  },
  menuToggle: {
    display: 'inline-flex',
    height: '2.75rem',
    width: '2.75rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.75rem',
    color: colors.ink,
    '--ui-bg': 'transparent',
    '--ui-bg-hover': colors.canvas,
    '--ui-color': colors.ink,
    '--ui-color-hover': colors.ink,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
  },
  drawer: {
    overflow: 'hidden',
    borderTop: `1px solid ${colors.border}`,
    backgroundColor: colors.surface,
    boxShadow: shadows.lg,
  },
  drawerInner: {
    paddingTop: '1rem',
    paddingBottom: '1.5rem',
  },
  mobileNavList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  mobileLinkBase: {
    display: 'flex',
    minHeight: '2.75rem',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0.625rem 0.875rem',
    borderRadius: '0.75rem',
    fontSize: '1rem',
  },
  drawerFooter: {
    marginTop: '1.25rem',
    paddingTop: '1.25rem',
    borderTop: `1px solid ${colors.border}`,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  contactGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    paddingTop: '0.25rem',
  },
  contactLink: {
    display: 'flex',
    minHeight: '2.75rem',
    alignItems: 'center',
    gap: '0.625rem',
    borderRadius: '0.5rem',
    paddingInline: '0.5rem',
    fontSize: '0.875rem',
    '--ui-bg': 'transparent',
    '--ui-bg-hover': 'transparent',
    '--ui-color': colors.secondary,
    '--ui-color-hover': colors.primary,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
  },
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const closeMobileMenu = () => setMobileMenuOpen(false)

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeMobileMenu()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const generalWhatsAppUrl = getWhatsAppUrl(
    `Hello ${institute.name}, I would like to inquire about course admissions and upcoming batches.`
  )

  return (
    <header style={styles.header}>
      <div className="container-page">
        <div className="r-header-row" style={styles.barRow}>
          {/* Logo & Institute Name */}
          <Link to="/" onClick={closeMobileMenu} style={styles.logoLink}>
            {!logoError ? (
              <img
                src={institute.logo}
                alt={institute.name}
                className="r-nav-logo-img"
                style={styles.logoImg}
                onError={() => setLogoError(true)}
              />
            ) : (
              <div style={styles.logoFallback}>
                <span style={styles.logoTitle}>{institute.name}</span>
                <span style={styles.logoTagline}>{institute.tagline}</span>
              </div>
            )}
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="show-md-flex"
            style={styles.desktopNav}
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className="ui-hover-surface"
                style={({ isActive }) => ({
                  ...styles.desktopLinkBase,
                  '--ui-bg': isActive ? colors.primarySoft : 'transparent',
                  '--ui-bg-hover': isActive ? colors.primarySoft : colors.canvas,
                  '--ui-color': isActive ? colors.primary : 'rgb(15 23 42 / 0.8)',
                  '--ui-color-hover': colors.primary,
                  '--ui-border': 'transparent',
                  '--ui-border-hover': 'transparent',
                  backgroundColor: isActive ? colors.primarySoft : 'transparent',
                  color: isActive ? colors.primary : 'rgb(15 23 42 / 0.8)',
                  fontWeight: isActive ? 600 : 500,
                })}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Action */}
          <div className="show-md-flex" style={styles.desktopCtaWrap}>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn"
              style={styles.desktopCtaBtn}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="hide-md" style={styles.mobileActions}>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn"
              style={styles.mobileCtaBtn}
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="ui-hover-surface"
              style={styles.menuToggle}
              aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="hide-md"
            style={{ ...styles.drawer, display: 'block' }}
          >
            <div className="container-page" style={styles.drawerInner}>
              <nav style={styles.mobileNavList} aria-label="Mobile Navigation">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    end={link.path === '/'}
                    onClick={closeMobileMenu}
                    className="ui-hover-surface"
                    style={({ isActive }) => ({
                      ...styles.mobileLinkBase,
                      '--ui-bg': isActive ? colors.primarySoft : 'transparent',
                      '--ui-bg-hover': isActive ? colors.primarySoft : colors.canvas,
                      '--ui-color': isActive ? colors.primary : colors.ink,
                      '--ui-color-hover': colors.primary,
                      '--ui-border': 'transparent',
                      '--ui-border-hover': 'transparent',
                      backgroundColor: isActive ? colors.primarySoft : 'transparent',
                      color: isActive ? colors.primary : colors.ink,
                      fontWeight: isActive ? 600 : 500,
                    })}
                  >
                    <span>{link.name}</span>
                    <ArrowRight
                      size={16}
                      style={{ color: 'rgb(37 99 235 / 0.6)', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                  </NavLink>
                ))}
              </nav>

              <div style={styles.drawerFooter}>
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="ui-btn"
                  style={{ ...sharedStyles.btnWhatsapp, width: '100%' }}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <div style={styles.contactGroup}>
                  <a
                    href={`tel:${institute.phone}`}
                    className="ui-hover-surface"
                    style={styles.contactLink}
                  >
                    <Phone
                      size={15}
                      style={{ color: colors.primary, flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <span style={{ color: colors.secondary }}>{institute.phone}</span>
                  </a>
                  <a
                    href={`mailto:${institute.email}`}
                    className="ui-hover-surface"
                    style={{ ...styles.contactLink, wordBreak: 'break-all' }}
                  >
                    <Mail
                      size={15}
                      style={{ color: colors.primary, flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <span style={{ color: colors.secondary }}>{institute.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
