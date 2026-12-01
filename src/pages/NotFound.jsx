import { Link } from 'react-router-dom'
import { Home, BookOpen, Compass } from 'lucide-react'
import SEO from '../components/common/SEO'

export default function NotFound() {
  return (
    <section className="bg-canvas py-20 sm:py-28">
      <SEO title="Page Not Found" />
      <div className="container-page flex flex-col items-center text-center max-w-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary mb-6">
          <Compass size={30} aria-hidden="true" />
        </div>

        <span className="eyebrow">404 Error</span>

        <h1 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight">
          Page Not Found
        </h1>

        <p className="mt-3 text-base text-secondary leading-relaxed">
          The link you followed may be broken, or the page may have been moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            <Home size={16} aria-hidden="true" />
            <span>Go to Homepage</span>
          </Link>

          <Link to="/courses" className="btn btn-secondary">
            <BookOpen size={16} aria-hidden="true" />
            <span>Browse Courses</span>
          </Link>

          <Link to="/contact" className="btn btn-secondary">
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
