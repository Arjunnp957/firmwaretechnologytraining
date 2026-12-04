import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { colors, sharedStyles } from '../../styles/theme'

const styles = {
  section: {
    backgroundColor: colors.surface,
    borderTop: `1px solid ${colors.border}`,
  },
  banner: {
    ...sharedStyles.darkBannerCard,
    textAlign: 'center',
  },
  heading: {
    fontWeight: 700,
    color: colors.white,
    letterSpacing: '-0.025em',
  },
  lead: {
    marginTop: '1rem',
    color: colors.slate200,
    lineHeight: 1.625,
  },
}

export default function CTASection() {
  return (
    <section className="r-section-py-12-16" style={styles.section}>
      <div className="container-page">
        <div className="r-cta-card" style={styles.banner}>
          <div style={{ marginInline: 'auto', maxWidth: '42rem' }}>
            <h2 className="r-h2-30-36" style={styles.heading}>
              Ready to Build Your Future in Technology?
            </h2>
            <p className="r-lead-16-18" style={styles.lead}>
              Explore our industry-focused IT courses and take the next step towards a career in technology.
            </p>

            <div className="r-cta-row" style={{ marginTop: '1.5rem' }}>
              <Link
                to="/courses"
                className="ui-btn ui-btn-lg r-btn-w-auto-sm"
                style={sharedStyles.btnOnDarkWhite}
              >
                <span>Explore Courses</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="ui-btn ui-btn-lg r-btn-w-auto-sm"
                style={sharedStyles.btnOnDarkGhost}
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
