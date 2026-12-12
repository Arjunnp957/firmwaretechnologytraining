import { Link } from 'react-router-dom'
import { Home, BookOpen, Compass } from 'lucide-react'
import SEO from '../components/common/SEO'
import ScrollReveal from '../components/animations/ScrollReveal'
import { scrollToContactDetails } from '../utils/scrollToContact'
import { colors, sharedStyles } from '../styles/theme'

export default function NotFound() {
  return (
    <section className="r-section-py-20-28" style={{ backgroundColor: colors.canvas }}>
      <SEO title="Page Not Found" noindex />
      <ScrollReveal duration={0.42} y={14}>
        <div
          className="container-page"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            maxWidth: '32rem',
          }}
        >
          <div
            style={{
              marginInline: 'auto',
              display: 'flex',
              height: '4rem',
              width: '4rem',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '1rem',
              backgroundColor: colors.primarySoft,
              color: colors.primary,
              marginBottom: '1.5rem',
            }}
          >
            <Compass size={30} aria-hidden="true" />
          </div>

          <span style={sharedStyles.eyebrow}>404 Error</span>

          <h1 className="r-h1-30-36" style={{ marginTop: '0.625rem', fontWeight: 700, color: colors.ink, letterSpacing: '-0.025em', lineHeight: 1.2 }}>
            Page Not Found
          </h1>

          <p style={{ marginTop: '0.75rem', fontSize: '1rem', color: colors.secondary, lineHeight: 1.625 }}>
            The link you followed may be broken, or the page may have been moved.
          </p>

          <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
            <Link to="/" className="ui-btn" style={sharedStyles.btnPrimary}>
              <Home size={16} aria-hidden="true" />
              <span>Go to Homepage</span>
            </Link>

            <Link to="/courses" className="ui-btn" style={sharedStyles.btnSecondary}>
              <BookOpen size={16} aria-hidden="true" />
              <span>Browse Courses</span>
            </Link>

            <a
              href="#contact-details"
              onClick={scrollToContactDetails}
              className="ui-btn"
              style={sharedStyles.btnSecondary}
            >
              <span>Contact Us</span>
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
