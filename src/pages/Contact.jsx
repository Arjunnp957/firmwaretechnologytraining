import { useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import SEO from '../components/common/SEO'
import institute from '../data/institute'
import { getActiveCourses } from '../utils/courseHelpers'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { colors, shadows, sharedStyles } from '../styles/theme'

const styles = {
  infoCard: {
    ...sharedStyles.surfaceCard,
    padding: '1rem 1.125rem',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.875rem',
  },
  fieldLabel: {
    display: 'block',
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: colors.ink,
    marginBottom: '0.375rem',
  },
  errorText: {
    marginTop: '0.375rem',
    fontSize: '0.75rem',
    fontWeight: 500,
    color: colors.red600,
  },
  contactLink: {
    display: 'inline-flex',
    minHeight: '2.5rem',
    alignItems: 'center',
    paddingBlock: '0.25rem',
    fontWeight: 500,
    borderRadius: '0.125rem',
    '--ui-bg': 'transparent',
    '--ui-bg-hover': 'transparent',
    '--ui-color': colors.secondary,
    '--ui-color-hover': colors.primary,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    color: colors.secondary,
  },
  mapsLink: {
    marginTop: '0.375rem',
    display: 'inline-flex',
    minHeight: '2.5rem',
    alignItems: 'center',
    gap: '0.375rem',
    paddingBlock: '0.375rem',
    fontSize: '0.75rem',
    fontWeight: 600,
    borderRadius: '0.125rem',
    '--ui-bg': 'transparent',
    '--ui-bg-hover': 'transparent',
    '--ui-color': colors.primary,
    '--ui-color-hover': colors.primaryHover,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    color: colors.primary,
  },
}

export default function Contact() {
  const courses = getActiveCourses()
  const defaultTiming = 'Morning (10:00 AM - 1:00 PM)'

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: courses[0]?.title || '',
    mode: 'Classroom',
    timing: defaultTiming,
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [submittedUrl, setSubmittedUrl] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const nextErrors = {}
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your full name.'
    }
    const digitsCount = formData.phone.replace(/\D/g, '').length
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter your phone or WhatsApp number.'
    } else if (digitsCount < 7) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    return nextErrors
  }

  const buildEnquiryUrl = (data) => {
    const textLines = [
      `*Admission Enquiry for ${institute.name}*`,
      `• *Name*: ${data.name.trim()}`,
      `• *Phone*: ${data.phone.trim()}`,
      data.email.trim() ? `• *Email*: ${data.email.trim()}` : null,
      `• *Course*: ${data.course}`,
      data.mode ? `• *Training Mode*: ${data.mode}` : null,
      data.timing ? `• *Batch Timing*: ${data.timing}` : null,
      data.message.trim() ? `• *Note/Query*: ${data.message.trim()}` : null,
    ].filter(Boolean)

    return getWhatsAppUrl(textLines.join('\n'))
  }

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validateForm()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const firstInvalidField = Object.keys(nextErrors)[0]
      const fieldIds = {
        name: 'contact-name',
        phone: 'contact-phone',
        email: 'contact-email',
      }
      document.getElementById(fieldIds[firstInvalidField])?.focus()
      return
    }

    const whatsappUrl = buildEnquiryUrl(formData)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setSubmittedUrl(whatsappUrl)
  }

  const handleReset = () => {
    setSubmittedUrl('')
    setErrors({})
    setFormData({
      name: '',
      email: '',
      phone: '',
      course: courses[0]?.title || '',
      mode: 'Classroom',
      timing: defaultTiming,
      message: '',
    })
  }

  const directChatUrl = getWhatsAppUrl(
    `Hello ${institute.name}! I would like to speak with an admissions advisor regarding courses and batch timings.`
  )

  return (
    <div>
      <SEO
        title="Contact & Admissions Office"
        description="Visit our IT training center or contact our admissions team via phone, email, or WhatsApp for course enquiries."
        canonicalUrl="/contact"
      />

      {/* Editorial Introduction */}
      <section
        className="r-section-pt-10-14-pb-14-16"
        style={{ backgroundColor: colors.canvas, borderBottom: `1px solid ${colors.border}` }}
      >
        <div className="container-page">
          <div style={{ maxWidth: '42rem' }}>
            <span style={sharedStyles.eyebrow}>Admissions &amp; Contact</span>
            <h1 className="r-h1-30-36" style={{ marginTop: '0.625rem', fontWeight: 700, color: colors.ink, letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Let&apos;s Start Your Learning Journey.
            </h1>
            <p className="r-lead-16-18" style={{ marginTop: '0.75rem', color: colors.secondary, lineHeight: 1.625 }}>
              Have questions about course syllabi, schedules, or admissions? Reach our team directly or send a structured course enquiry.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Contact Layout */}
      <section className="r-section-py-12-16" style={{ backgroundColor: colors.surface }}>
        <div className="container-page">
          <div className="r-grid-12-lg" style={{ gap: '1.75rem 2.25rem', alignItems: 'flex-start' }}>
            {/* Left Column */}
            <div className="r-lg-col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h2 style={{ fontSize: '1.375rem', fontWeight: 700, color: colors.ink }}>
                  Contact Information
                </h2>
                <p style={{ marginTop: '0.375rem', fontSize: '0.875rem', color: colors.secondary, lineHeight: 1.625 }}>
                  Reach {institute.name} through phone, email, campus visit, or WhatsApp.
                </p>
              </div>

              <div style={styles.infoCard}>
                <div style={sharedStyles.iconWell}>
                  <Phone size={19} aria-hidden="true" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: colors.ink }}>Phone</h3>
                  <div style={{ marginTop: '0.25rem', display: 'flex', flexDirection: 'column', gap: '0.125rem', fontSize: '0.875rem' }}>
                    <div>
                      <a
                        href={`tel:${institute.phone}`}
                        className="ui-hover-surface"
                        style={styles.contactLink}
                      >
                        {institute.phone}
                      </a>
                    </div>
                    {institute.alternatePhone && (
                      <div>
                        <a
                          href={`tel:${institute.alternatePhone}`}
                          className="ui-hover-surface"
                          style={styles.contactLink}
                        >
                          <span>
                            {institute.alternatePhone}{' '}
                            <span style={{ fontSize: '0.75rem', color: colors.muted }}>(Alternate)</span>
                          </span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div style={styles.infoCard}>
                <div style={sharedStyles.iconWell}>
                  <Mail size={19} aria-hidden="true" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: colors.ink }}>Email</h3>
                  <p style={{ marginTop: '0.25rem', fontSize: '0.875rem' }}>
                    <a
                      href={`mailto:${institute.email}`}
                      className="ui-hover-surface"
                      style={{ ...styles.contactLink, wordBreak: 'break-all' }}
                    >
                      {institute.email}
                    </a>
                  </p>
                </div>
              </div>

              <div style={styles.infoCard}>
                <div style={sharedStyles.iconWell}>
                  <MapPin size={19} aria-hidden="true" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: colors.ink }}>
                    Institute Address
                  </h3>
                  <p style={{ marginTop: '0.375rem', fontSize: '0.875rem', color: colors.secondary, lineHeight: 1.625 }}>
                    {institute.address}
                  </p>
                  {institute.googleMapsLink && (
                    <a
                      href={institute.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ui-hover-surface"
                      style={styles.mapsLink}
                    >
                      <span>View Directions on Google Maps</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {institute.whatsappNumber && (
                <div
                  style={{
                    borderRadius: '1rem',
                    border: `1px solid ${colors.border}`,
                    backgroundColor: colors.canvas,
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                  }}
                >
                  <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: colors.ink }}>
                    Direct WhatsApp Desk
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: colors.secondary, lineHeight: 1.625 }}>
                    Prefer a quick message? Chat directly with our admissions counselor for course details and batch availability.
                  </p>
                  <a
                    href={directChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-btn r-btn-w-auto-sm"
                    style={{ ...sharedStyles.btnWhatsapp, alignSelf: 'flex-start' }}
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              )}
            </div>

            {/* Right Column: Enquiry Form */}
            <div className="r-lg-col-span-7">
              <div
                className="r-card-pad-lg"
                style={{
                  ...sharedStyles.surfaceCard,
                  boxShadow: shadows.cardHover,
                }}
              >
                <div style={{ marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: `1px solid ${colors.border}` }}>
                  <h2 style={{ fontSize: '1.375rem', fontWeight: 700, color: colors.ink }}>
                    Course &amp; Admissions Enquiry
                  </h2>
                  <p style={{ marginTop: '0.375rem', fontSize: '0.875rem', color: colors.secondary, lineHeight: 1.625 }}>
                    Share your details and preferred program below. Submitting opens a pre-filled WhatsApp enquiry with our team.
                  </p>
                </div>

                {submittedUrl ? (
                  <div style={{ paddingBlock: '2.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div
                      style={{
                        marginInline: 'auto',
                        display: 'flex',
                        height: '3.5rem',
                        width: '3.5rem',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '9999px',
                        backgroundColor: colors.whatsappSoft,
                        color: colors.whatsapp,
                      }}
                    >
                      <CheckCircle2 size={28} aria-hidden="true" />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: colors.ink }}>
                      Enquiry Prepared for WhatsApp
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: colors.secondary, maxWidth: '28rem', marginInline: 'auto', lineHeight: 1.625 }}>
                      Your course enquiry has been formatted for WhatsApp. If the chat window did not open automatically, use the link below.
                    </p>
                    <div className="r-cta-row" style={{ paddingTop: '0.75rem' }}>
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ui-btn r-btn-w-auto-sm"
                        style={sharedStyles.btnPrimary}
                      >
                        <span>Open Prepared Enquiry</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="ui-btn r-btn-w-auto-sm"
                        style={sharedStyles.btnSecondary}
                      >
                        New Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleWhatsAppSubmit}
                    noValidate
                    style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                  >
                    <div>
                      <label htmlFor="contact-name" style={styles.fieldLabel}>
                        Full Name <span style={{ color: colors.cta }}>*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Enter your full name"
                        className={`ui-input${errors.name ? ' ui-input-error' : ''}`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" style={styles.errorText}>
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="r-grid-2-sm" style={{ gap: '1rem' }}>
                      <div>
                        <label htmlFor="contact-phone" style={styles.fieldLabel}>
                          Phone / WhatsApp <span style={{ color: colors.cta }}>*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          inputMode="tel"
                          name="phone"
                          required
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                          placeholder="+91 98765 43210"
                          className={`ui-input${errors.phone ? ' ui-input-error' : ''}`}
                        />
                        {errors.phone && (
                          <p id="contact-phone-error" role="alert" style={styles.errorText}>
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" style={styles.fieldLabel}>
                          Email Address{' '}
                          <span style={{ color: colors.muted, fontWeight: 400, textTransform: 'none' }}>
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          placeholder="you@example.com"
                          className={`ui-input${errors.email ? ' ui-input-error' : ''}`}
                        />
                        {errors.email && (
                          <p id="contact-email-error" role="alert" style={styles.errorText}>
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="r-grid-2-sm" style={{ gap: '1rem' }}>
                      <div>
                        <label htmlFor="contact-course" style={styles.fieldLabel}>
                          Course Interested In <span style={{ color: colors.cta }}>*</span>
                        </label>
                        <select
                          id="contact-course"
                          name="course"
                          value={formData.course}
                          onChange={handleChange}
                          className="ui-input"
                        >
                          {courses.map((course) => (
                            <option key={course.id} value={course.title}>
                              {course.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-mode" style={styles.fieldLabel}>
                          Preferred Training Mode
                        </label>
                        <select
                          id="contact-mode"
                          name="mode"
                          value={formData.mode}
                          onChange={handleChange}
                          className="ui-input"
                        >
                          <option value="">Select a mode</option>
                          <option value="Classroom">Classroom (In-Person Labs)</option>
                          <option value="Live Online">Live Online (Instructor Led)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-timing" style={styles.fieldLabel}>
                        Preferred Batch Timing
                      </label>
                      <select
                        id="contact-timing"
                        name="timing"
                        value={formData.timing}
                        onChange={handleChange}
                        className="ui-input"
                      >
                        <option value="">Select a timing</option>
                        <option value="Morning (10:00 AM - 1:00 PM)">
                          Morning (10:00 AM – 1:00 PM)
                        </option>
                        <option value="Afternoon (2:00 PM - 5:00 PM)">
                          Afternoon (2:00 PM – 5:00 PM)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" style={styles.fieldLabel}>
                        Questions or Notes{' '}
                        <span style={{ color: colors.muted, fontWeight: 400, textTransform: 'none' }}>
                          (Optional)
                        </span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Ask about syllabus, fees, or demo sessions..."
                        className="ui-input"
                        style={{ minHeight: '6rem', resize: 'vertical', paddingBlock: '0.625rem' }}
                      />
                    </div>

                    <div style={{ paddingTop: '0.25rem' }}>
                      <button
                        type="submit"
                        className="ui-btn ui-btn-lg"
                        style={{ ...sharedStyles.btnPrimary, width: '100%' }}
                      >
                        <span>Submit Enquiry</span>
                        <ArrowRight size={17} aria-hidden="true" />
                      </button>
                      <p style={{ marginTop: '0.625rem', textAlign: 'center', fontSize: '0.75rem', color: colors.muted }}>
                        Opens your pre-filled enquiry directly in WhatsApp.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
