import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="bg-surface py-12 sm:py-16 border-t border-border">
      <div className="container-page">
        <div className="rounded-2xl bg-navy px-6 py-12 sm:px-12 sm:py-16 text-center text-white border border-navy-border shadow-[var(--shadow-elevated)]">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Ready to Build Your Future in Technology?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
              Explore our industry-focused IT courses and take the next step towards a career in technology.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/courses"
                className="btn btn-lg w-full sm:w-auto bg-white text-ink hover:bg-primary-soft shadow-sm"
              >
                <span>Explore Courses</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="btn btn-lg w-full sm:w-auto border border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
