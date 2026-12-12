import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { Phone, Mail, Menu, X, ArrowRight, MessageCircle } from 'lucide-react'
import { MOTION_EASE } from '../animations/motionConfig'
import institute from '../../data/institute'
import { getWhatsAppUrl } from '../../utils/whatsapp'
import { colors, fonts, sharedStyles } from '../../styles/theme'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Courses', path: '/courses' },
  { name: 'Placements', path: '/placements' },
  { name: 'Gallery', path: '/gallery' },
]

const styles = {
  outerBase: {
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    width: '100%',
    paddingBlock: '0.75rem',
    pointerEvents: 'none',
  },
  outerSubpage: {
    position: 'sticky',
    background:
      'linear-gradient(to bottom, rgb(248 250 252 / 0.9) 0%, rgb(248 250 252 / 0.4) 70%, transparent 100%)',
  },
  boxBase: {
    pointerEvents: 'auto',
    borderRadius: '1rem',
    border: '1px solid rgb(226 232 240 / 0.92)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    transition: 'background-color 240ms ease, border-color 240ms ease, box-shadow 240ms ease',
    overflow: 'hidden',
  },
  boxOverlay: {
    backgroundColor: 'rgb(255 255 255 / 0.84)',
    boxShadow:
      '0 10px 28px -8px rgb(15 23 42 / 0.09), 0 2px 6px -2px rgb(15 23 42 / 0.04)',
  },
  boxSolid: {
    backgroundColor: 'rgb(255 255 255 / 0.96)',
    boxShadow:
      '0 10px 25px -5px rgb(15 23 42 / 0.08), 0 4px 10px -4px rgb(15 23 42 / 0.04)',
  },
  barRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.75rem',
    height: '3.5rem',
    paddingInline: '0.875rem',
  },
  logoLink: {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '0.625rem',
    padding: '0.25rem',
    flexShrink: 0,
  },
  faviconImg: {
    height: '2rem',
    width: '2rem',
    objectFit: 'contain',
    flexShrink: 0,
    display: 'block',
  },
  logoFallbackIcon: {
    display: 'inline-flex',
    height: '2rem',
    width: '2rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.5rem',
    backgroundColor: colors.primarySoft,
    color: colors.primary,
    fontFamily: fonts.heading,
    fontWeight: 800,
    fontSize: '0.875rem',
    flexShrink: 0,
  },
  desktopNav: {
    alignItems: 'center',
    gap: '0.25rem',
  },
  desktopLinkBase: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '2.25rem',
    padding: '0.375rem 0.75rem',
    borderRadius: '0.625rem',
    fontSize: '0.875rem',
    whiteSpace: 'nowrap',
  },
  desktopCtaWrap: {
    alignItems: 'center',
    flexShrink: 0,
  },
  desktopCtaBtn: {
    ...sharedStyles.btnWhatsapp,
    minHeight: '2.25rem',
    padding: '0.4375rem 0.9375rem',
    fontSize: '0.8125rem',
    borderRadius: '0.75rem',
  },
  mobileActions: {
    alignItems: 'center',
    gap: '0.5rem',
    flexShrink: 0,
  },
  mobileCtaBtn: {
    ...sharedStyles.btnWhatsapp,
    minHeight: '2.25rem',
    padding: '0.375rem 0.75rem',
    fontSize: '0.75rem',
    borderRadius: '0.625rem',
  },
  menuToggle: {
    display: 'inline-flex',
    height: '2.25rem',
    width: '2.25rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.625rem',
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
  },
  drawerInner: {
    padding: '0.875rem 1rem 1.25rem',
  },
  mobileNavList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  mobileLinkBase: {
    display: 'flex',
    minHeight: '2.625rem',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0.5rem 0.75rem',
    borderRadius: '0.625rem',
    fontSize: '0.9375rem',
  },
  drawerFooter: {
    marginTop: '1rem',
    paddingTop: '1rem',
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
    minHeight: '2.5rem',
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
  const [openPath, setOpenPath] = useState(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const menuToggleRef = useRef(null)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const mobileMenuOpen = openPath === pathname
  const shouldReduceMotion = Boolean(useReducedMotion())

  const closeMobileMenu = () => setOpenPath(null)
  const toggleMobileMenu = () =>
    setOpenPath((prev) => (prev === pathname ? null : pathname))

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeMobileMenu()
        menuToggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const generalWhatsAppUrl = getWhatsAppUrl(
    `Hello ${institute.name}, I would like to inquire about course admissions and upcoming batches.`
  )

  const useHeroOverlayStyle = isHome && !isScrolled && !mobileMenuOpen

  const outerStyle = {
    ...styles.outerBase,
    position: isHome ? 'fixed' : 'sticky',
    ...(isHome ? {} : styles.outerSubpage),
  }

  const boxStyle = {
    ...styles.boxBase,
    ...(useHeroOverlayStyle ? styles.boxOverlay : styles.boxSolid),
  }

  return (
    <motion.header
      style={outerStyle}
      initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        ease: MOTION_EASE,
      }}
    >
      <div className="container-page">
        <div style={boxStyle}>
          <div style={styles.barRow}>
            {/* Left Side: Favicon Logo */}
            <Link
              to="/"
              onClick={closeMobileMenu}
              style={styles.logoLink}
              aria-label={institute.name}
            >
              {!logoError ? (
                <img
                  src="/favicon.svg"
                  alt=""
                  width={32}
                  height={32}
                  style={styles.faviconImg}
                  onError={() => setLogoError(true)}
                  aria-hidden="true"
                />
              ) : (
                <span style={styles.logoFallbackIcon} aria-hidden="true">
                  F
                </span>
              )}
            </Link>

            {/* Desktop Navigation Links */}
            <LayoutGroup id="navbar-desktop-nav">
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
                      '--ui-bg': 'transparent',
                      '--ui-bg-hover': isActive ? colors.primarySoft : colors.canvas,
                      '--ui-color': isActive ? colors.primary : 'rgb(15 23 42 / 0.85)',
                      '--ui-color-hover': colors.primary,
                      '--ui-border': 'transparent',
                      '--ui-border-hover': 'transparent',
                      color: isActive ? colors.primary : 'rgb(15 23 42 / 0.85)',
                      fontWeight: isActive ? 600 : 500,
                    })}
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span
                            layoutId="navbar-active-pill"
                            className="nav-active-pill"
                            aria-hidden="true"
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 34 }
                            }
                          />
                        )}
                        <span style={{ position: 'relative', zIndex: 1 }}>{link.name}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>
            </LayoutGroup>

            {/* Desktop Right Action */}
            <div className="show-md-flex" style={styles.desktopCtaWrap}>
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-btn"
                style={styles.desktopCtaBtn}
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Contact Us</span>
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
                <MessageCircle size={14} aria-hidden="true" />
                <span>Contact Us</span>
              </a>
              <button
                ref={menuToggleRef}
                type="button"
                onClick={toggleMobileMenu}
                className="ui-hover-surface"
                style={styles.menuToggle}
                aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {mobileMenuOpen ? (
                  <X size={20} aria-hidden="true" />
                ) : (
                  <Menu size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu inside the same boxed frame */}
          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-nav-drawer"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: MOTION_EASE }}
                className="hide-md"
                style={{ ...styles.drawer, display: 'block' }}
              >
                <div style={styles.drawerInner}>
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
                          size={15}
                          style={{ color: 'rgb(37 99 235 / 0.6)', flexShrink: 0 }}
                          aria-hidden="true"
                        />
                      </NavLink>
                    ))}
                  </nav>

                  <div style={styles.drawerFooter}>
                    <div style={styles.contactGroup}>
                      <a
                        href={`tel:${institute.phone.replace(/\s+/g, '')}`}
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
        </div>
      </div>
    </motion.header>
  )
}
