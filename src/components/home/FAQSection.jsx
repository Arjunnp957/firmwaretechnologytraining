import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import ScrollReveal from '../animations/ScrollReveal'
import { MOTION_EASE } from '../animations/motionConfig'
import { colors, sharedStyles } from '../../styles/theme'

const faqs = [
  {
    question: 'Are your courses suitable for complete beginners with no coding background?',
    answer:
      'Yes, absolutely! Most of our foundational courses (such as Full Stack Web Development, Python Programming, and Networking Fundamentals) start from scratch without assuming prior programming knowledge. Our instructors guide you step-by-step from core basics to advanced practical applications.',
  },
  {
    question: 'What are the training modes available? Can I learn online?',
    answer:
      'We offer both in-person classroom training with state-of-the-art computer labs, and interactive live online batches. You can also opt for hybrid learning or weekend batches tailored for working professionals and university students.',
  },
  {
    question: 'How does the placement assistance process work?',
    answer:
      'Our dedicated placement cell assists you with resume crafting, LinkedIn profile optimization, GitHub portfolio reviews, and intensive technical & HR mock interviews. We also arrange direct recruitment interviews with our partner companies and corporate hiring networks.',
  },
  {
    question: 'Can I attend a free demo class before enrolling?',
    answer:
      'Yes! We encourage every prospective student to attend a free 1-on-1 demo or classroom observation session to experience our teaching methodology, inspect our lab facilities, and interact with the faculty.',
  },
  {
    question: 'What kind of certificate will I receive upon completing a program?',
    answer:
      'Upon successful completion of the course syllabus and your capstone project evaluation, you will receive an official Course Completion Certificate with a verifiable credential ID that you can display on your resume and LinkedIn profile.',
  },
  {
    question: 'Do you offer installment options for course fees?',
    answer:
      'Yes, we provide flexible, interest-free installment payment plans to ensure quality technical education remains accessible to all aspiring students. Speak with our admissions counselor during your visit to select a plan that fits you best.',
  },
]

const styles = {
  section: {
    backgroundColor: colors.canvas,
  },
  container: {
    maxWidth: '56rem',
  },
  header: {
    textAlign: 'center',
    maxWidth: '42rem',
    marginInline: 'auto',
  },
  heading: {
    marginTop: '0.625rem',
    fontWeight: 700,
    color: colors.ink,
    letterSpacing: '-0.025em',
  },
  lead: {
    marginTop: '0.75rem',
    fontSize: '1rem',
    color: colors.secondary,
    lineHeight: 1.625,
  },
  list: {
    marginTop: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.625rem',
  },
  card: {
    ...sharedStyles.surfaceCard,
    overflow: 'hidden',
    transition: 'border-color 150ms ease',
  },
  button: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    padding: '1rem 1.25rem',
    textAlign: 'left',
    fontSize: '0.9375rem',
    fontWeight: 700,
    '--ui-bg': 'transparent',
    '--ui-bg-hover': 'transparent',
    '--ui-color': colors.ink,
    '--ui-color-hover': colors.primary,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    color: colors.ink,
  },
  answerBody: {
    padding: '0.75rem 1.25rem 1rem',
    fontSize: '0.875rem',
    color: colors.secondary,
    lineHeight: 1.625,
    borderTop: `1px solid ${colors.border}`,
  },
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  return (
    <section className="r-section-py-16-24" style={styles.section}>
      <div className="container-page" style={styles.container}>
        <ScrollReveal duration={0.45} y={14} style={styles.header}>
          <span style={sharedStyles.eyebrow}>Frequently Asked</span>
          <h2 className="r-h2-30-36" style={styles.heading}>
            Common Questions About Admissions &amp; Training
          </h2>
          <p style={styles.lead}>
            Everything you need to know about our courses, batch modes, and placement assistance.
          </p>
        </ScrollReveal>

        <div style={styles.list}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            const panelId = `faq-panel-${idx}`
            return (
              <div key={idx} style={styles.card}>
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="ui-hover-surface"
                  style={styles.button}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    style={{
                      flexShrink: 0,
                      color: isOpen ? colors.primary : colors.muted,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: shouldReduceMotion
                        ? 'none'
                        : 'transform 200ms ease, color 200ms ease',
                    }}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.2,
                        ease: MOTION_EASE,
                      }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={styles.answerBody}>{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
