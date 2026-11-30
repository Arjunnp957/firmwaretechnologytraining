import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Phone, Mail, Clock, Menu, X, ArrowRight, MessageCircle } from 'lucide-react'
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
  const closeMobileMenu = () => setMobileMenuOpen(false)

  const generalWhatsAppUrl = getWhatsAppUrl(
    `Hello ${institute.name}, I would like to inquire about course admissions and upcoming batches.`
  )

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E2E8F0] shadow-xs">
      {/* Top Notification & Contact Bar: Light Blue background with Navy text */}
      <div className="bg-[#EAF4FF] text-[#1E3A5F] text-xs py-2 px-4 sm:px-8 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-2">
          {/* Announcement */}
          <div className="flex items-center gap-2 text-center md:text-left">
            <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#2563EB] border border-[#E2E8F0]">
              New Batches
            </span>
            <span className="font-medium text-[#1E3A5F]">Admissions open for upcoming IT certification batches. Limited seats!</span>
          </div>

          {/* Quick Contact Info */}
          <div className="hidden sm:flex items-center gap-6">
            <a
              href={`tel:${institute.phone}`}
              className="flex items-center gap-1.5 text-[#1E3A5F] hover:text-[#2563EB] transition-colors font-medium"
            >
              <Phone size={13} className="text-[#2563EB]" />
              <span>{institute.phone}</span>
            </a>
            <a
              href={`mailto:${institute.email}`}
              className="flex items-center gap-1.5 text-[#1E3A5F] hover:text-[#2563EB] transition-colors font-medium"
            >
              <Mail size={13} className="text-[#2563EB]" />
              <span>{institute.email}</span>
            </a>
            <div className="hidden lg:flex items-center gap-1.5 text-[#475569]">
              <Clock size={13} className="text-[#2563EB]" />
              <span>Mon - Sat: 09:30 AM - 05:30 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar: White background with Navy text */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo & Institute Name */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 group focus-visible:outline-none"
          >
            <img
              src={institute.logo}
              alt={institute.name}
              className="h-11 w-auto max-w-[160px] sm:max-w-[200px] object-contain transition-transform group-hover:scale-102"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
                const fallback = e.currentTarget.nextElementSibling
                if (fallback) fallback.classList.remove('hidden')
              }}
            />
            {/* Text Fallback */}
            <div className="hidden flex-col">
              <span className="font-bold text-lg text-[#1E3A5F] leading-tight">
                {institute.name}
              </span>
              <span className="text-xs text-[#2563EB] font-medium tracking-wide">
                {institute.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'text-[#2563EB] bg-[#EAF4FF] font-semibold'
                      : 'text-[#1E3A5F] font-medium hover:text-[#2563EB] hover:bg-[#EAF4FF]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Action: Primary Blue CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] hover:shadow-md transition-all active:scale-98"
            >
              <MessageCircle size={17} />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white flex items-center gap-1 hover:bg-[#1D4ED8]"
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 text-[#1E3A5F] hover:bg-[#EAF4FF] focus:outline-none"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-white px-4 pt-3 pb-6 shadow-lg">
          <nav className="space-y-1.5" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-xl text-base transition-colors ${
                    isActive
                      ? 'bg-[#EAF4FF] text-[#2563EB] font-semibold'
                      : 'text-[#1E3A5F] font-medium hover:bg-[#EAF4FF] hover:text-[#2563EB]'
                  }`
                }
              >
                <span>{link.name}</span>
                <ArrowRight size={16} className="text-[#60A5FA]" />
              </NavLink>
            ))}
          </nav>

          <div className="mt-6 pt-6 border-t border-[#E2E8F0] space-y-3">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8]"
            >
              <MessageCircle size={18} />
              <span>Chat on WhatsApp</span>
            </a>

            <div className="space-y-2 text-xs pt-2">
              <a
                href={`tel:${institute.phone}`}
                className="flex items-center gap-2 text-[#1E3A5F] hover:text-[#2563EB]"
              >
                <Phone size={14} className="text-[#2563EB]" />
                <span>{institute.phone}</span>
              </a>
              <a
                href={`mailto:${institute.email}`}
                className="flex items-center gap-2 text-[#1E3A5F] hover:text-[#2563EB]"
              >
                <Mail size={14} className="text-[#2563EB]" />
                <span>{institute.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
