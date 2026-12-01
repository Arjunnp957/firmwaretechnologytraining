import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Phone, Mail, Menu, X, ArrowRight, MessageCircle } from 'lucide-react'
import institute from '../../data/institute'
import { getWhatsAppUrl } from '../../utils/whatsapp'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Courses', path: '/courses' },
  { name: 'Placements', path: '/placements' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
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
    <header className="sticky top-0 z-40 w-full bg-surface/95 backdrop-blur-md border-b border-border shadow-[0_1px_2px_0_rgb(15_23_42/0.03)]">
      <div className="container-page">
        <div className="flex h-16 sm:h-[4.5rem] items-center justify-between gap-4">
          {/* Logo & Institute Name */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 rounded-lg py-1 group shrink-0"
          >
            <img
              src={institute.logo}
              alt={institute.name}
              className="h-10 sm:h-11 w-auto max-w-[155px] sm:max-w-[200px] object-contain transition-opacity duration-150 group-hover:opacity-90"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
                const fallback = e.currentTarget.nextElementSibling
                if (fallback) fallback.classList.remove('hidden')
              }}
            />
            <div className="hidden flex-col">
              <span className="font-heading font-bold text-base sm:text-lg text-ink leading-tight">
                {institute.name}
              </span>
              <span className="text-xs text-primary font-medium tracking-wide">
                {institute.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `inline-flex items-center min-h-10 px-3 lg:px-3.5 py-2 rounded-lg text-sm whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? 'text-primary bg-primary-soft font-semibold'
                      : 'text-ink/80 font-medium hover:text-primary hover:bg-canvas'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Action */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp !min-h-10 !px-4 !py-2 text-sm"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp !min-h-10 !px-3 !py-1.5 text-xs"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-ink hover:bg-canvas transition-colors"
              aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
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
            className="md:hidden overflow-hidden border-t border-border bg-surface shadow-lg"
          >
            <div className="container-page py-4 pb-6">
              <nav className="space-y-1" aria-label="Mobile Navigation">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    end={link.path === '/'}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center justify-between px-3.5 py-2.5 rounded-xl text-base transition-colors ${
                        isActive
                          ? 'bg-primary-soft text-primary font-semibold'
                          : 'text-ink font-medium hover:bg-canvas hover:text-primary'
                      }`
                    }
                  >
                    <span>{link.name}</span>
                    <ArrowRight size={16} className="text-primary/60 shrink-0" aria-hidden="true" />
                  </NavLink>
                ))}
              </nav>

              <div className="mt-5 pt-5 border-t border-border space-y-3">
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="btn btn-whatsapp w-full text-sm"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <div className="space-y-1 pt-1">
                  <a
                    href={`tel:${institute.phone}`}
                    className="flex min-h-11 items-center gap-2.5 rounded-lg px-2 text-sm text-secondary hover:text-primary transition-colors"
                  >
                    <Phone size={15} className="text-primary shrink-0" aria-hidden="true" />
                    <span>{institute.phone}</span>
                  </a>
                  <a
                    href={`mailto:${institute.email}`}
                    className="flex min-h-11 items-center gap-2.5 rounded-lg px-2 text-sm text-secondary hover:text-primary transition-colors break-all"
                  >
                    <Mail size={15} className="text-primary shrink-0" aria-hidden="true" />
                    <span>{institute.email}</span>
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
