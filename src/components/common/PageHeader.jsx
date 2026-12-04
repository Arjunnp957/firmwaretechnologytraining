import { Link } from 'react-router-dom'
import { Home, ChevronRight } from 'lucide-react'
import TechRainBackground from './TechRainBackground'
import { colors, shadows } from '../../styles/theme'

const styles = {
  wrapper: {
    position: 'relative',
    overflow: 'hidden',
    borderBottom: `1px solid ${colors.border}`,
    backgroundColor: colors.lightBlue,
    display: 'flex',
    alignItems: 'center',
  },
  glowLeft: {
    position: 'absolute',
    top: 0,
    left: '-5rem',
    width: '20rem',
    height: '20rem',
    backgroundColor: 'rgb(37 99 235 / 0.08)',
    borderRadius: '9999px',
    filter: 'blur(64px)',
    pointerEvents: 'none',
  },
  glowRight: {
    position: 'absolute',
    top: '2.5rem',
    right: 0,
    width: '24rem',
    height: '24rem',
    backgroundColor: 'rgb(96 165 250 / 0.12)',
    borderRadius: '9999px',
    filter: 'blur(64px)',
    pointerEvents: 'none',
  },
  bottomFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '3.5rem',
    background: 'linear-gradient(to top, #EAF4FF, rgb(234 244 255 / 0.6), transparent)',
    pointerEvents: 'none',
    zIndex: 10,
  },
  content: {
    position: 'relative',
    zIndex: 20,
    width: '100%',
  },
  breadcrumbNav: {
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.75rem',
    color: colors.secondary,
    flexWrap: 'wrap',
  },
  crumbLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.25rem',
    '--ui-bg': 'transparent',
    '--ui-bg-hover': 'transparent',
    '--ui-color': colors.secondary,
    '--ui-color-hover': colors.primary,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    color: colors.secondary,
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '9999px',
    backgroundColor: 'rgb(255 255 255 / 0.95)',
    backdropFilter: 'blur(12px)',
    padding: '0.25rem 0.875rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: colors.primary,
    border: '1px solid #BFDBFE',
    marginBottom: '0.875rem',
    boxShadow: shadows.xs,
  },
  title: {
    fontWeight: 800,
    letterSpacing: '-0.025em',
    color: colors.navy,
  },
  description: {
    marginTop: '0.875rem',
    color: colors.secondary,
    lineHeight: 1.625,
    maxWidth: '42rem',
    backgroundColor: 'rgb(255 255 255 / 0.45)',
    backdropFilter: 'blur(4px)',
    borderRadius: '0.75rem',
    padding: '0.25rem',
    marginLeft: '-0.25rem',
  },
}

export default function PageHeader({
  badge,
  title,
  description,
  breadcrumbs = [],
  action,
}) {
  return (
    <div className="r-page-header" style={styles.wrapper}>
      <TechRainBackground />

      <div style={styles.glowLeft} aria-hidden="true" />
      <div style={styles.glowRight} aria-hidden="true" />
      <div style={styles.bottomFade} aria-hidden="true" />

      <div className="container-page" style={styles.content}>
        <nav aria-label="Breadcrumb" style={styles.breadcrumbNav}>
          <Link to="/" className="ui-hover-surface" style={styles.crumbLink}>
            <Home size={13} style={{ color: colors.primary }} aria-hidden="true" />
            <span>Home</span>
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <div
              key={idx}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <ChevronRight size={12} style={{ color: colors.slate400 }} aria-hidden="true" />
              {crumb.path ? (
                <Link
                  to={crumb.path}
                  className="ui-hover-surface"
                  style={styles.crumbLink}
                >
                  {crumb.label}
                </Link>
              ) : (
                <span style={{ color: colors.navy, fontWeight: 600 }}>{crumb.label}</span>
              )}
            </div>
          ))}
        </nav>

        <div style={{ maxWidth: '48rem' }}>
          {badge && <span style={styles.badge}>{badge}</span>}
          <h1 className="r-hero-h1" style={styles.title}>
            {title}
          </h1>
          {description && (
            <p className="r-lead-16-18" style={styles.description}>
              {description}
            </p>
          )}
          {action && <div style={{ marginTop: '1.5rem', flexShrink: 0 }}>{action}</div>}
        </div>
      </div>
    </div>
  )
}
