import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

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

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  return (
    <section className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">Frequently Asked</span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            Common Questions About Admissions & Training
          </h2>
          <p className="mt-3 text-base text-secondary leading-relaxed">
            Everything you need to know about our courses, batch modes, and placement assistance.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            const panelId = `faq-panel-${idx}`
            return (
              <div
                key={idx}
                className="surface-card overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:px-6 text-left text-base font-bold text-ink hover:text-primary transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 text-muted transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-3 sm:px-6 text-sm text-secondary leading-relaxed border-t border-border">
                        {faq.answer}
                      </div>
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
