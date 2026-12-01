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

      {/* 1. Editorial Introduction */}
      <section className="bg-canvas pt-10 pb-12 sm:pt-14 sm:pb-14 border-b border-border">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Admissions &amp; Contact</span>
            <h1 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
              Let&apos;s Start Your Learning Journey.
            </h1>
            <p className="mt-3 text-base sm:text-lg text-secondary leading-relaxed">
              Have questions about course syllabi, schedules, or admissions? Reach our team directly or send a structured course enquiry.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Contact Layout */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column (5 cols): Verified Contact Info, Location & Direct WhatsApp */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-ink">
                  Contact Information
                </h2>
                <p className="mt-1.5 text-sm text-secondary leading-relaxed">
                  Reach {institute.name} through phone, email, campus visit, or WhatsApp.
                </p>
              </div>

              {/* Phone */}
              <div className="surface-card p-5 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Phone size={19} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-ink">Phone</h3>
                  <div className="mt-1 space-y-0.5 text-sm">
                    <div>
                      <a
                        href={`tel:${institute.phone}`}
                        className="inline-flex min-h-10 items-center py-1 font-medium text-secondary hover:text-primary transition-colors rounded-sm"
                      >
                        {institute.phone}
                      </a>
                    </div>
                    {institute.alternatePhone && (
                      <div>
                        <a
                          href={`tel:${institute.alternatePhone}`}
                          className="inline-flex min-h-10 items-center py-1 font-medium text-secondary hover:text-primary transition-colors rounded-sm"
                        >
                          <span>
                            {institute.alternatePhone}{' '}
                            <span className="text-xs text-muted">(Alternate)</span>
                          </span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="surface-card p-5 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Mail size={19} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-ink">Email</h3>
                  <p className="mt-1 text-sm">
                    <a
                      href={`mailto:${institute.email}`}
                      className="inline-flex min-h-10 items-center py-1 font-medium text-secondary hover:text-primary transition-colors break-all rounded-sm"
                    >
                      {institute.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Location / Address */}
              <div className="surface-card p-5 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <MapPin size={19} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-ink">
                    Institute Address
                  </h3>
                  <p className="mt-1.5 text-sm text-secondary leading-relaxed">
                    {institute.address}
                  </p>
                  {institute.googleMapsLink && (
                    <a
                      href={institute.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex min-h-10 items-center gap-1.5 py-1.5 text-xs font-semibold text-primary hover:text-primary-hover transition-colors rounded-sm"
                    >
                      <span>View Directions on Google Maps</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Single Clear WhatsApp Contact Action */}
              {institute.whatsappNumber && (
                <div className="rounded-2xl border border-border bg-canvas p-5 space-y-3">
                  <h3 className="text-sm font-bold text-ink">
                    Direct WhatsApp Desk
                  </h3>
                  <p className="text-sm text-secondary leading-relaxed">
                    Prefer a quick message? Chat directly with our admissions counselor for course details and batch availability.
                  </p>
                  <a
                    href={directChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp w-full sm:w-auto"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              )}
            </div>

            {/* Right Column (7 cols): Course Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="surface-card p-6 sm:p-8 shadow-[var(--shadow-card-hover)]">
                <div className="mb-6 pb-5 border-b border-border">
                  <h2 className="text-xl sm:text-2xl font-bold text-ink">
                    Course &amp; Admissions Enquiry
                  </h2>
                  <p className="mt-1.5 text-sm text-secondary leading-relaxed">
                    Share your details and preferred program below. Submitting opens a pre-filled WhatsApp enquiry with our team.
                  </p>
                </div>

                {submittedUrl ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp-soft text-whatsapp">
                      <CheckCircle2 size={28} aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-ink">
                      Enquiry Prepared for WhatsApp
                    </h3>
                    <p className="text-sm text-secondary max-w-md mx-auto leading-relaxed">
                      Your course enquiry has been formatted for WhatsApp. If the chat window did not open automatically, use the link below.
                    </p>
                    <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary w-full sm:w-auto"
                      >
                        <span>Open Prepared Enquiry</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="btn btn-secondary w-full sm:w-auto"
                      >
                        New Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleWhatsAppSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                      >
                        Full Name <span className="text-cta">*</span>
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
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder="Enter your full name"
                        className={`input-field ${
                          errors.name
                            ? '!border-red-500 focus:!ring-red-500/20'
                            : ''
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-red-600"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                        >
                          Phone / WhatsApp <span className="text-cta">*</span>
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
                          aria-describedby={
                            errors.phone ? 'contact-phone-error' : undefined
                          }
                          placeholder="+91 98765 43210"
                          className={`input-field ${
                            errors.phone
                              ? '!border-red-500 focus:!ring-red-500/20'
                              : ''
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="contact-phone-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-red-600"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                        >
                          Email Address{' '}
                          <span className="text-muted font-normal normal-case">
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
                          aria-describedby={
                            errors.email ? 'contact-email-error' : undefined
                          }
                          placeholder="you@example.com"
                          className={`input-field ${
                            errors.email
                              ? '!border-red-500 focus:!ring-red-500/20'
                              : ''
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-red-600"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-course"
                          className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                        >
                          Course Interested In <span className="text-cta">*</span>
                        </label>
                        <select
                          id="contact-course"
                          name="course"
                          value={formData.course}
                          onChange={handleChange}
                          className="input-field"
                        >
                          {courses.map((course) => (
                            <option key={course.id} value={course.title}>
                              {course.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-mode"
                          className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                        >
                          Preferred Training Mode
                        </label>
                        <select
                          id="contact-mode"
                          name="mode"
                          value={formData.mode}
                          onChange={handleChange}
                          className="input-field"
                        >
                          <option value="">Select a mode</option>
                          <option value="Classroom">
                            Classroom (In-Person Labs)
                          </option>
                          <option value="Live Online">
                            Live Online (Instructor Led)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-timing"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                      >
                        Preferred Batch Timing
                      </label>
                      <select
                        id="contact-timing"
                        name="timing"
                        value={formData.timing}
                        onChange={handleChange}
                        className="input-field"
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
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5"
                      >
                        Questions or Notes{' '}
                        <span className="text-muted font-normal normal-case">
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
                        className="input-field !min-h-[6rem] resize-y py-2.5"
                      />
                    </div>

                    <div className="pt-1">
                      <button type="submit" className="btn btn-primary btn-lg w-full">
                        <span>Submit Enquiry</span>
                        <ArrowRight size={17} aria-hidden="true" />
                      </button>
                      <p className="mt-2.5 text-center text-xs text-muted">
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
