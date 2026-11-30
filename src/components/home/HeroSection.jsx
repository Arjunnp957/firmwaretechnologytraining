import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle,
  Sparkles,
  Star,
  MessageCircle,
} from 'lucide-react'
import banners from '../../data/banners'
import institute from '../../data/institute'
import { getWhatsAppUrl } from '../../utils/whatsapp'

export default function HeroSection() {
  const hero = banners.hero

  const demoWhatsAppUrl = getWhatsAppUrl(
    `Hello ${institute.name}! I would like to book a free demo session for IT certification courses.`
  )

  return (
    <section className="relative overflow-hidden bg-[#EAF4FF] border-b border-[#E2E8F0] pt-0 pb-16 lg:pt-16 lg:pb-24">
      {/* Decorative subtle background glows */}
      <div className="absolute top-0 -left-20 h-72 w-72 rounded-full bg-[#60A5FA]/15 blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl pointer-events-none" />

      {/* Mobile/tablet hero photo (hidden on desktop) */}
      <div className="relative h-72 sm:h-96 lg:hidden">
        <img
          src="/images/hero-student.webp"
          alt="Student learning on a laptop"
          fetchPriority="high"
          className="h-full w-full object-cover object-[72%_25%]"
        />
        {/* Fade into the light blue page background below */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#EAF4FF] to-transparent" />
      </div>

      {/* Hero photo: right side, fades into the page background (desktop only) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[65%] lg:block">
        <img
          src="/images/hero-student.webp"
          alt="Student learning on a laptop"
          className="h-full w-full object-cover object-right"
        />
        {/* Left fade into light blue */}
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#EAF4FF] via-[#EAF4FF]/60 to-transparent" />
        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#EAF4FF] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:mt-0 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Admissions Banner Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E2E8F0] px-3.5 py-1.5 text-xs font-semibold text-[#1E3A5F] shadow-xs">
              <Sparkles size={14} className="text-[#2563EB] animate-pulse" />
              <span>Admissions Open for 2026 Batches</span>
              <span className="hidden sm:inline text-[#60A5FA]">•</span>
              <span className="hidden sm:inline text-[#2563EB] font-bold">Online & Classroom</span>
            </div>

            {/* Main Headline: Navy Blue with Primary Blue Accent */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#1E3A5F] leading-[1.12]">
              {hero.title.split('Technology')[0]}
              <span className="text-[#2563EB]">
                Technology
              </span>
              {hero.title.split('Technology')[1] || ''}
            </h1>

            {/* Subtitle: Slate Gray */}
            <p className="text-lg sm:text-xl text-[#475569] leading-relaxed max-w-2xl font-normal">
              {hero.subtitle} Master in-demand programming, web development, data, and cloud stacks with 80% practical labs and assured placement assistance.
            </p>

            {/* Trust Points */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-sm text-[#1E3A5F]">
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-[#2563EB] shrink-0" />
                <span className="font-semibold">100% Practical Lab Training</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-[#2563EB] shrink-0" />
                <span className="font-semibold">Dedicated Placement Cell</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-[#2563EB] shrink-0" />
                <span className="font-semibold">Industry Expert Mentors</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-[#2563EB] shrink-0" />
                <span className="font-semibold">Recognized Certifications</span>
              </div>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Primary Button: Blue background with white text */}
              <Link
                to={hero.buttonUrl || '/courses'}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-base font-bold text-white shadow-md hover:bg-[#1D4ED8] hover:shadow-lg transition-all active:scale-98"
              >
                <span>{hero.buttonText || 'Explore Courses'}</span>
                <ArrowRight size={18} />
              </Link>

              {/* Secondary Button: White background with blue borders and text */}
              <a
                href={demoWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#2563EB] bg-white px-6 py-3.5 text-base font-bold text-[#2563EB] hover:bg-[#EAF4FF] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-all shadow-xs"
              >
                <MessageCircle size={19} className="text-[#2563EB]" />
                <span>Book Demo on WhatsApp</span>
              </a>
            </div>

            {/* Social Proof Snippet */}
            <div className="pt-4 flex items-center gap-4">
              <div className="flex -space-x-2">
                {['#2563eb', '#1e3a5f', '#059669', '#d97706'].map((bg, idx) => (
                  <div
                    key={idx}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white shadow-xs"
                    style={{ backgroundColor: bg }}
                  >
                    {['AK', 'PS', 'RG', 'NV'][idx]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                  <span className="ml-1 text-xs font-bold text-[#1E3A5F]">4.9 / 5.0</span>
                </div>
                <p className="text-xs text-[#475569]">Rated by 1,200+ trained students & alumni</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
