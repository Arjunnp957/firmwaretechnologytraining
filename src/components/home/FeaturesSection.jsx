import { Code2, BookOpenCheck, Users2, FolderGit2 } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { colors, fonts, sharedStyles } from '../../styles/theme'

const EASE_OUT = [0.22, 1, 0.36, 1]

const features = [
  {
    number: '01',
    icon: Code2,
    title: 'Practical Training',
    description:
      'Every module pairs core concepts with guided lab work, debugging drills, and production tooling rather than passive slide lectures.',
    featured: true,
  },
  {
    number: '02',
    icon: BookOpenCheck,
    title: 'Industry-Relevant Curriculum',
    description:
      'Structured around current engineering practices and global ecosystems like Cisco, Microsoft, and EC-Council.',
  },
  {
    number: '03',
    icon: Users2,
    title: 'Expert Guidance',
    description:
      'Guidance from instructors across cloud, DevOps, full stack, hardware, and digital tracks.',
  },
  {
    number: '04',
    icon: FolderGit2,
    title: 'Project-Based Learning',
    description:
      'Complete practical capstone builds and technical case studies that demonstrate verifiable skills.',
  },
]

const styles = {
  section: {
    backgroundColor: colors.canvas,
    borderBottom: `1px solid ${colors.border}`,
  },
  heading: {
    marginTop: '0.625rem',
    fontWeight: 700,
    color: colors.ink,
    letterSpacing: '-0.025em',
  },
  lead: {
    marginTop: '0.75rem',
    color: colors.secondary,
    lineHeight: 1.625,
  },
  topRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
  },
  title: {
    marginTop: '1.125rem',
    fontFamily: fonts.heading,
    fontSize: '1.125rem',
    fontWeight: 700,
    color: colors.ink,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
  },
  desc: {
    marginTop: '0.5rem',
    fontSize: '0.875rem',
    color: colors.secondary,
    lineHeight: 1.625,
  },
}

export default function FeaturesSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="features-section-heading"
      className="r-section-py-12-16"
      style={styles.section}
    >
      <div className="container-page">
        <motion.div
          style={{ maxWidth: '40rem' }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE_OUT }}
        >
          <span style={sharedStyles.eyebrow}>Why Choose Us</span>
          <h2 id="features-section-heading" className="r-h2-30-36" style={styles.heading}>
            A Better Way to Learn Technology.
          </h2>
          <p className="r-lead-16-18" style={styles.lead}>
            Focused technical instruction designed to bridge classroom fundamentals and real workplace expectations.
          </p>
        </motion.div>

        <div className="feat-grid" style={{ marginTop: '2rem' }}>
          {features.map((feature, idx) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.number}
                className="feat-cell"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.48,
                  delay: shouldReduceMotion ? 0 : idx * 0.07,
                  ease: EASE_OUT,
                }}
              >
                <article
                  className={
                    feature.featured ? 'feat-card feat-card--featured' : 'feat-card'
                  }
                >
                  <span aria-hidden="true" className="feat-card-top-bar" />

                  <div>
                    <div style={styles.topRow}>
                      <div className="feat-card-icon" aria-hidden="true">
                        <Icon size={20} />
                      </div>
                      <span aria-hidden="true" className="feat-card-number">
                        {feature.number}
                      </span>
                    </div>

                    <h3 style={styles.title}>{feature.title}</h3>
                    <p style={styles.desc}>{feature.description}</p>
                  </div>
                </article>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
