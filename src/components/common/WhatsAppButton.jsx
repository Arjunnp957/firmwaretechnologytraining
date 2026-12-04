import { MessageCircle } from 'lucide-react'
import institute from '../../data/institute'
import { colors, shadows } from '../../styles/theme'

const styles = {
  button: {
    position: 'fixed',
    bottom: '1.5rem',
    right: '1.5rem',
    zIndex: 40,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    borderRadius: '9999px',
    padding: '0.75rem 1rem',
    fontSize: '0.875rem',
    fontWeight: 600,
    color: colors.white,
    boxShadow: shadows.lg,
    '--ui-bg': colors.whatsapp,
    '--ui-bg-hover': colors.whatsappHover,
    '--ui-color': colors.white,
    '--ui-color-hover': colors.white,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    '--ui-shadow': shadows.lg,
    '--ui-shadow-hover': shadows.xl,
    backgroundColor: colors.whatsapp,
  },
  pingOuter: {
    position: 'relative',
    display: 'flex',
    height: '0.625rem',
    width: '0.625rem',
  },
  pingRing: {
    position: 'absolute',
    display: 'inline-flex',
    height: '100%',
    width: '100%',
    borderRadius: '9999px',
    backgroundColor: colors.emerald300,
    opacity: 0.75,
  },
  pingDot: {
    position: 'relative',
    display: 'inline-flex',
    height: '0.625rem',
    width: '0.625rem',
    borderRadius: '9999px',
    backgroundColor: colors.emerald200,
  },
}

export default function WhatsAppButton() {
  if (!institute.whatsappNumber) return null

  const message = encodeURIComponent(
    `Hello ${institute.name}, I would like to inquire about courses and batch admissions.`
  )
  const whatsappUrl = `https://wa.me/${institute.whatsappNumber}?text=${message}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Admissions Counselor on WhatsApp"
      className="ui-hover-surface ui-hover-scale ui-group focus-outline-whatsapp"
      style={styles.button}
    >
      <MessageCircle
        size={22}
        className="ui-group-rotate"
        style={{ flexShrink: 0, transition: 'transform 200ms ease' }}
        aria-hidden="true"
      />
      <span className="show-sm-inline" style={{ fontWeight: 500 }}>
        Chat on WhatsApp
      </span>
      <span style={styles.pingOuter}>
        <span className="anim-ping" style={styles.pingRing} />
        <span style={styles.pingDot} />
      </span>
    </a>
  )
}
