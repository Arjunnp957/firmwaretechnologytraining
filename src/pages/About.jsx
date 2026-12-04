import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Target,
  Compass,
  Code2,
  BookOpenCheck,
  FolderGit2,
  Users2,
  Monitor,
  Wifi,
  Cpu,
  Users,
  ArrowRight,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/common/SEO'
import institute from '../data/institute'
import trainers from '../data/trainers'
import { getActiveSorted } from '../utils/dataHelpers'
import usePointerInteraction from '../hooks/usePointerInteraction'
import { colors, fonts, sharedStyles } from '../styles/theme'

const EASE_OUT = [0.22, 1, 0.36, 1]

const learningApproach = [
  {
    step: '01',
    icon: Code2,
    tone: 'blue',
    title: 'Hands-On Practical Training',
    description:
      'Guided lab sessions and practical exercises that strengthen technical skills.',
  },
  {
    step: '02',
    icon: BookOpenCheck,
    tone: 'white',
    title: 'Industry-Relevant Content',
    description:
      'Learn technical concepts and tools aligned with modern industry requirements.',
  },
  {
    step: '03',
    icon: FolderGit2,
    tone: 'white',
    title: 'Real-World Projects',
    description:
      'Apply your knowledge through practical projects and case studies.',
  },
  {
    step: '04',
    icon: Users2,
    tone: 'blue',
    title: 'Personal Guidance & Career Prep',
    description:
      'Receive learning guidance, mentorship, and career preparation support.',
  },
]

const facilitySpecs = [
  {
    icon: Monitor,
    title: 'Computer Laboratories',
    description:
      'Workstations configured with current developer tooling, networking simulators, and industry SDKs.',
  },
  {
    icon: Wifi,
    title: 'High-Speed Connectivity',
    description:
      'Reliable fiber internet supporting cloud deployments, package workflows, and remote lab environments.',
  },
  {
    icon: Cpu,
    title: 'Practical Learning Zones',
    description:
      'Collaborative spaces built for pair programming, hardware diagnostics, and project reviews.',
  },
  {
    icon: Users,
    title: 'Dedicated Mentorship',
    description:
      'One-on-one guidance desks where instructors help resolve doubts at each learner’s pace.',
  },
]

const styles = {
  trainerCard: {
    ...sharedStyles.surfaceCard,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    transition: 'box-shadow 200ms ease, border-color 200ms ease',
  },
  trainerPhotoBox: {
    aspectRatio: '4 / 3',
    width: '100%',
    backgroundColor: colors.canvas,
    overflow: 'hidden',
    borderBottom: `1px solid ${colors.border}`,
  },
  linkedinBtn: {
    display: 'inline-flex',
    height: '2rem',
    width: '2rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.5rem',
    '--ui-bg': 'transparent',
    '--ui-bg-hover': colors.primarySoft,
    '--ui-color': colors.muted,
    '--ui-color-hover': colors.primary,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    color: colors.muted,
  },
  skillChip: {
    borderRadius: '0.375rem',
    backgroundColor: colors.canvas,
    border: `1px solid ${colors.border}`,
    padding: '0.125rem 0.5rem',
    fontSize: '0.75rem',
    fontWeight: 500,
    color: colors.secondary,
  },
  subtleCard: {
    borderRadius: '1rem',
    border: `1px solid ${colors.border}`,
    backgroundColor: 'rgb(248 250 252 / 0.6)',
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
}

function TrainerCard({ trainer }) {
  const { ref, canInteract, handlers } = usePointerInteraction({ maxParallax: 4 })
  const [imgError, setImgError] = useState(false)
  const cleanName = trainer.name.replace(' (placeholder)', '').trim()
  const visibleSkills = trainer.expertise?.slice(0, 5) || []
  const extraSkillsCount =
    trainer.expertise && trainer.expertise.length > 5
      ? trainer.expertise.length - 5
      : 0

  return (
    <article
      ref={ref}
      {...handlers}
      className="ui-hover-card"
      style={styles.trainerCard}
    >
      <div style={styles.trainerPhotoBox}>
        <img
          src={imgError ? '/images/placeholder.svg' : trainer.photo}
          alt={`${cleanName}, ${trainer.designation}`}
          loading="lazy"
          style={{
            height: '100%',
            width: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
            ...(canInteract
              ? {
                  transform:
                    'translate3d(var(--parallax-x, 0px), var(--parallax-y, 0px), 0) scale(calc(1 + var(--hover-active, 0) * 0.05))',
                  transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
                }
              : {}),
          }}
          onError={() => setImgError(true)}
        />
      </div>

      <div style={{ display: 'flex', flex: 1, flexDirection: 'column', padding: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
          <div style={{ minWidth: 0 }}>
            <h3 className="truncate-1" style={{ fontSize: '1rem', fontWeight: 700, color: colors.ink }}>
              {cleanName}
            </h3>
            <p style={{ marginTop: '0.125rem', fontSize: '0.75rem', fontWeight: 600, color: colors.primary, lineHeight: 1.375 }}>
              {trainer.designation}
            </p>
          </div>

          {trainer.linkedinUrl && (
            <a
              href={trainer.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-hover-surface"
              style={styles.linkedinBtn}
              aria-label={`${cleanName} LinkedIn Profile`}
            >
              <svg
                style={{ height: '1rem', width: '1rem', fill: 'currentColor' }}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          )}
        </div>

        {trainer.experience && (
          <p style={{ ...sharedStyles.monoLabel, marginTop: '0.5rem', color: colors.muted }}>
            {trainer.experience} experience
          </p>
        )}

        {visibleSkills.length > 0 && (
          <div
            style={{
              marginTop: '1rem',
              paddingTop: '1rem',
              borderTop: `1px solid ${colors.border}`,
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.375rem',
            }}
          >
            {visibleSkills.map((skill, sIdx) => (
              <span key={sIdx} style={styles.skillChip}>
                {skill}
              </span>
            ))}
            {extraSkillsCount > 0 && (
              <span style={{ ...styles.skillChip, color: colors.muted }}>
                +{extraSkillsCount}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function About() {
  const activeTrainers = getActiveSorted(trainers)
  const shouldReduceMotion = useReducedMotion()

  return (
    <div>
      <SEO
        title="About Us | Dedicated IT Training Institute"
        description="Learn about our mission, experienced faculty, modern lab facilities, and commitment to practical technology education."
        canonicalUrl="/about"
      />

      {/* Intro + Vision & Mission */}
      <section className="r-section-pt-10-14-pb-16-20" style={{ backgroundColor: colors.canvas }}>
        <div className="container-page">
          <div className="r-grid-12-lg" style={{ gap: '2rem 2.5rem', alignItems: 'center' }}>
            <motion.div
              className="r-lg-col-span-7"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: EASE_OUT }}
            >
              <span style={sharedStyles.eyebrow}>About {institute.name}</span>
              <h1
                className="r-h1-30-36"
                style={{
                  marginTop: '0.625rem',
                  fontWeight: 700,
                  color: colors.ink,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.2,
                }}
              >
                Empowering the Next Generation of IT Professionals.
              </h1>
              <p
                className="r-lead-16-18"
                style={{
                  marginTop: '1rem',
                  color: colors.secondary,
                  lineHeight: 1.65,
                  maxWidth: '40rem',
                }}
              >
                At Firmware Technology Training, we focus on helping learners build practical technology skills through structured classes, hands-on lab work, and experienced mentorship.
              </p>
              <p
                className="r-body-14-16"
                style={{
                  marginTop: '0.875rem',
                  color: colors.secondary,
                  lineHeight: 1.65,
                  maxWidth: '40rem',
                }}
              >
                Programs align with global ecosystems including Cisco, Microsoft, and EC-Council across software, cloud, networking, hardware, and IT support tracks.
              </p>
            </motion.div>

            <motion.div
              className="r-lg-col-span-5"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                delay: shouldReduceMotion ? 0 : 0.08,
                ease: EASE_OUT,
              }}
            >
              <figure className="about-classroom-frame">
                <div className="about-classroom-viewport">
                  <img
                    src="/images/trainers/m3.jpeg"
                    alt="Druvraj K, CEO and Founder of Firmware Technology Training"
                    className="about-classroom-img"
                    onError={(e) => {
                      e.currentTarget.src = '/images/placeholder.svg'
                    }}
                  />
                </div>
                <figcaption className="about-ceo-caption">
                  <span className="about-ceo-tag">Meet our CEO and Founder</span>
                  <span className="about-ceo-name">Druvraj K</span>
                </figcaption>
              </figure>
            </motion.div>
          </div>

          {/* Alternating Vision & Mission Cards */}
          <div className="r-grid-2-md" style={{ marginTop: '2.25rem', gap: '1.25rem', alignItems: 'stretch' }}>
            <motion.div
              className="about-vm-cell"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: EASE_OUT }}
            >
              <article className="about-vm-card about-vm-card--vision">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                    <div className="about-vm-icon about-vm-icon--vision" aria-hidden="true">
                      <Target size={20} />
                    </div>
                    <h2
                      style={{
                        fontFamily: fonts.heading,
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: colors.white,
                      }}
                    >
                      Our Vision
                    </h2>
                  </div>
                  <p
                    style={{
                      marginTop: '1rem',
                      fontSize: '0.9375rem',
                      color: colors.primarySoft,
                      lineHeight: 1.65,
                    }}
                  >
                    To be a trusted launchpad for aspiring technologists—uniting hands-on practice with real-world standards so career-ready IT skills stay clear and attainable for every learner.
                  </p>
                </div>

                <div>
                  <Link
                    to="/courses"
                    className="about-vm-link focus-outline-white"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.375rem',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: colors.white,
                    }}
                  >
                    <span>Explore Programs</span>
                    <ArrowRight size={16} className="about-vm-arrow" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </motion.div>

            <motion.div
              className="about-vm-cell"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.1,
                ease: EASE_OUT,
              }}
            >
              <article className="about-vm-card about-vm-card--mission">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                    <div className="about-vm-icon about-vm-icon--mission" aria-hidden="true">
                      <Compass size={20} />
                    </div>
                    <h2
                      style={{
                        fontFamily: fonts.heading,
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: colors.ink,
                      }}
                    >
                      Our Mission
                    </h2>
                  </div>
                  <p
                    style={{
                      marginTop: '1rem',
                      fontSize: '0.9375rem',
                      color: colors.secondary,
                      lineHeight: 1.65,
                    }}
                  >
                    Deliver structured, hands-on training that bridges theory and real-world execution—backing every learner with guided lab practice, current industry tools, and supportive mentorship.
                  </p>
                </div>

                <div>
                  <Link
                    to="/placements"
                    className="about-vm-link"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.375rem',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: colors.primary,
                    }}
                  >
                    <span>Placement Support</span>
                    <ArrowRight size={16} className="about-vm-arrow" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section
        aria-labelledby="about-approach-heading"
        className="r-section-py-16-20"
        style={{
          backgroundColor: colors.surface,
          borderTop: `1px solid ${colors.border}`,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div className="container-page">
          <motion.div
            style={{ maxWidth: '38rem' }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE_OUT }}
          >
            <span style={sharedStyles.eyebrow}>Our Approach</span>
            <h2
              id="about-approach-heading"
              className="r-h2-24-30"
              style={{
                marginTop: '0.5rem',
                fontWeight: 700,
                color: colors.ink,
                letterSpacing: '-0.025em',
              }}
            >
              Learning That Goes Beyond Theory.
            </h2>
            <p
              style={{
                marginTop: '0.625rem',
                fontSize: '1rem',
                color: colors.secondary,
                lineHeight: 1.6,
              }}
            >
              Practical training designed around real-world skills.
            </p>
          </motion.div>

          <div className="about-approach-grid" style={{ marginTop: '2rem' }}>
            {learningApproach.map((item, idx) => {
              const Icon = item.icon
              const isBlue = item.tone === 'blue'

              return (
                <motion.div
                  key={item.step}
                  className="about-approach-cell"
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
                      isBlue
                        ? 'about-approach-card about-approach-card--blue'
                        : 'about-approach-card about-approach-card--white'
                    }
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                        }}
                      >
                        <div
                          className={
                            isBlue
                              ? 'about-approach-icon about-approach-icon--blue'
                              : 'about-approach-icon about-approach-icon--white'
                          }
                          aria-hidden="true"
                        >
                          <Icon size={20} />
                        </div>
                        <span
                          aria-hidden="true"
                          className={
                            isBlue
                              ? 'about-approach-step about-approach-step--blue'
                              : 'about-approach-step about-approach-step--white'
                          }
                        >
                          {item.step}
                        </span>
                      </div>

                      <h3
                        style={{
                          marginTop: '1.125rem',
                          fontFamily: fonts.heading,
                          fontSize: '1.0625rem',
                          fontWeight: 700,
                          color: isBlue ? colors.white : colors.ink,
                          lineHeight: 1.35,
                          letterSpacing: '-0.015em',
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        style={{
                          marginTop: '0.5rem',
                          fontSize: '0.875rem',
                          color: isBlue ? colors.primarySoft : colors.secondary,
                          lineHeight: 1.6,
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </article>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Faculty */}
      {activeTrainers.length > 0 && (
        <section
          className="r-section-py-16-20"
          style={{ backgroundColor: colors.canvas, borderBottom: `1px solid ${colors.border}` }}
        >
          <div className="container-page">
            <div style={{ maxWidth: '42rem' }}>
              <span style={sharedStyles.eyebrow}>Faculty &amp; Training</span>
              <h2 className="r-h2-24-30" style={{ marginTop: '0.625rem', fontWeight: 700, color: colors.ink, letterSpacing: '-0.025em' }}>
                Learn From Dedicated Technical Trainers
              </h2>
              <p style={{ marginTop: '0.75rem', fontSize: '1rem', color: colors.secondary, lineHeight: 1.625 }}>
                Our instructors guide students through cloud, full-stack development, hardware systems, and digital marketing tracks.
              </p>
            </div>

            <div className="r-grid-2-sm-4-lg" style={{ marginTop: '1.75rem', gap: '1.25rem' }}>
              {activeTrainers.map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Facilities */}
      <section className="r-section-py-16-20" style={{ backgroundColor: colors.surface }}>
        <div className="container-page">
          <div className="r-section-header">
            <div style={{ maxWidth: '42rem' }}>
              <span style={sharedStyles.eyebrow}>Facilities &amp; Environment</span>
              <h2 className="r-h2-24-30" style={{ marginTop: '0.625rem', fontWeight: 700, color: colors.ink, letterSpacing: '-0.025em' }}>
                Spaces Designed for Focused Technical Training
              </h2>
              <p style={{ marginTop: '0.75rem', fontSize: '1rem', color: colors.secondary, lineHeight: 1.625 }}>
                Explore our computer labs, classrooms, and practical training setups where students build hands-on skills.
              </p>
            </div>

            <Link
              to="/gallery"
              className="ui-btn"
              style={{ ...sharedStyles.btnSecondary, flexShrink: 0, alignSelf: 'flex-start' }}
            >
              <span>View Gallery</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="r-grid-2-sm-4-lg" style={{ marginTop: '1.75rem', gap: '1.125rem' }}>
            {facilitySpecs.map((spec) => {
              const Icon = spec.icon
              return (
                <div key={spec.title} style={{ ...styles.subtleCard, padding: '1.25rem' }}>
                  <div style={sharedStyles.iconWell}>
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 style={{ marginTop: '1rem', fontSize: '1rem', fontWeight: 700, color: colors.ink }}>
                    {spec.title}
                  </h3>
                  <p style={{ marginTop: '0.375rem', fontSize: '0.875rem', color: colors.secondary, lineHeight: 1.625 }}>
                    {spec.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="r-section-py-12-16"
        style={{ backgroundColor: colors.surface, borderTop: `1px solid ${colors.border}` }}
      >
        <div className="container-page">
          <div
            className="r-cta-card"
            style={{ ...sharedStyles.darkBannerCard, textAlign: 'center' }}
          >
            <div style={{ marginInline: 'auto', maxWidth: '42rem' }}>
              <h2 className="r-h2-30-36" style={{ fontWeight: 700, color: colors.white, letterSpacing: '-0.025em' }}>
                Take the Next Step in Your Technology Career.
              </h2>
              <p className="r-lead-16-18" style={{ marginTop: '1rem', color: colors.slate200, lineHeight: 1.625 }}>
                Explore our IT training programs and discover a learning path that matches your goals.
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
    </div>
  )
}
