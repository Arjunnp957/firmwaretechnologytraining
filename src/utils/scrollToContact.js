/**
 * Smoothly scrolls to the footer contact details section (#contact-details),
 * replacing legacy /contact page navigation while respecting reduced-motion preferences.
 */
export function scrollToContactDetails(event) {
  const target = document.getElementById('contact-details')
  if (!target) return

  if (event) {
    event.preventDefault()
  }

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches

  target.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'center',
  })
}
