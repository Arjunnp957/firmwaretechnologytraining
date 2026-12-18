import institute from '../../data/institute'
import { colors } from '../../styles/theme'

const DOMAIN_TAGS = ['Full Stack', 'Cloud & DevOps', 'Cyber Security', 'Networking']

const styles = {
  leftContent: {
    minWidth: 0,
    maxWidth: '46rem',
  },
  headingAccent: {
    color: colors.primary,
  },
}

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="fv-hero">
      {/* Hero Student Photograph */}
      <div className="fv-hero-media-stage">
        <div className="fv-hero-media-frame">
          <span aria-hidden="true" className="fv-hero-corner-bar" />
          <img
            src="/images/hero-student.webp"
            alt="Student learning technology on a laptop at Firmware Technology Training"
            width={2752}
            height={1536}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="fv-hero-img"
          />
          <div aria-hidden="true" className="fv-hero-desktop-scrim" />
        </div>
      </div>

      {/* Editorial Content */}
      <div className="fv-hero-bottom">
        <div className="fv-hero-bottom-inner">
          <div style={styles.leftContent}>
            <div className="fv-hero-subtitle">
              <span className="fv-hero-subtitle-dot" aria-hidden="true" />
              <span>{institute.tagline}</span>
            </div>

            <h1 id="hero-heading" className="fv-hero-heading">
              Learn Technology,
              <br />
              Build Your <span style={styles.headingAccent}>Career.</span>
            </h1>
          </div>

          <div className="fv-hero-tags" aria-label="Key training tracks">
            {DOMAIN_TAGS.map((tag) => (
              <span key={tag} className="fv-hero-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
