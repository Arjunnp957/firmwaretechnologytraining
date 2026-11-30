import { Link } from 'react-router-dom'
import { Home, ChevronRight } from 'lucide-react'
import TechRainBackground from './TechRainBackground'

export default function PageHeader({
  badge,
  title,
  description,
  breadcrumbs = [],
  action,
}) {
  return (
    <div className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#EAF4FF] py-14 sm:py-20 min-h-[260px] sm:min-h-[300px] flex items-center">
      {/* Full-width 3D Tech Stack Rain Effect across the entire header */}
      <TechRainBackground />

      {/* Decorative subtle ambient background glows */}
      <div className="absolute top-0 -left-20 w-80 h-80 bg-[#2563EB]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-0 w-96 h-96 bg-[#60A5FA]/12 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle bottom gradient veil so rain drops vanish smoothly at the border */}
      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#EAF4FF] via-[#EAF4FF]/60 to-transparent pointer-events-none z-10" />

      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#475569]">
          <Link to="/" className="flex items-center gap-1 hover:text-[#2563EB] transition-colors">
            <Home size={13} className="text-[#2563EB]" />
            <span>Home</span>
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <ChevronRight size={12} className="text-slate-400" />
              {crumb.path ? (
                <Link to={crumb.path} className="hover:text-[#2563EB] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#1E3A5F] font-semibold">{crumb.label}</span>
              )}
            </div>
          ))}
        </nav>

        <div className="max-w-3xl">
          {badge && (
            <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-[#2563EB] border border-[#BFDBFE] mb-3.5 shadow-2xs">
              {badge}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E3A5F] drop-shadow-2xs">
            {title}
          </h1>
          {description && (
            <p className="mt-3.5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl bg-white/45 backdrop-blur-xs rounded-xl p-1 -ml-1">
              {description}
            </p>
          )}

          {action && <div className="mt-6 shrink-0">{action}</div>}
        </div>
      </div>
    </div>
  )
}