/**
 * INSTITUTE DETAILS
 * ---------------------------------------------------------------
 * Edit this file to update the institute's name, contact details,
 * and social links everywhere on the website.
 *
 * !! PLACEHOLDER CONTENT !!
 * Every value below marked "PLACEHOLDER" is sample text. Replace it
 * with the institute's real information before launch.
 */

const institute = {
  // PLACEHOLDER: replace with the real institute name
  name: 'Firmware Technology Training',

  // Logo shown in the navbar, hero and footer.
  logo: '/images/LOGO_-removebg-preview.png',

  // PLACEHOLDER
  tagline: 'Industry Oriented Computer Training Centre',

  // PLACEHOLDER: short introduction shown on Home and About pages
  about:
    'Firmware Technology Training is a practical tech training and career-development hub focused on industry-aligned IT skills and global vendor ecosystems such as Cisco, Microsoft, and EC-Council. We build job-ready talent across infrastructure, cloud, software, and technical support—covering tracks like Network Engineer, DevOps Engineer, Cloud Engineer, Web Development, CCTV Technician, and IT Technician.',
  // PLACEHOLDER
  vision:
    'To be a go-to launchpad for aspiring technologists and professionals building resilient careers in modern IT. We picture a learning space where hands-on practice meets real-world standards, making career-ready technical skills clear, accessible, and attainable for every learner.',
  // PLACEHOLDER
  mission:
    'Our mission is to deliver structured, hands-on training that bridges theory and real-world execution so learners can step into technical roles with confidence. We back every cohort with guided practice, current industry tools, and supportive mentorship that keeps pace with shifting tech demands.',
  // PLACEHOLDER: replace with the real address
  address: 'Prabath Annex, Fort Road, Kannur, Kerala',

  // PLACEHOLDER: replace with real numbers
  phone: '+91 9400884116',
  alternatePhone: '+91 9400884140',

  // PLACEHOLDER
  email: 'firmwaretechnologytraining@gmail.com',

  // WhatsApp number in international format WITHOUT the "+" sign
  // and without spaces. Example for India: 919876543210
  // PLACEHOLDER
  whatsappNumber: '919400884116',

  // Paste the "Share" link from Google Maps for the institute's location.
  // PLACEHOLDER
  googleMapsLink: 'https://www.google.com/maps/place/Firmware+Technology+Training/data=!4m2!3m1!1s0x0:0xd5a5fb9ec1a0c1a6?sa=X&ved=1t:2428&ictx=111&cshid=1795069764715',

  // Public website address, no trailing slash. Used for SEO tags,
  // structured data and the sitemap (Phase 8).
  // PLACEHOLDER: replace with the real domain
  siteUrl: (import.meta.env?.VITE_SITE_URL || '').replace(/\/$/, ''),
  // Social media pages. Leave a value as '' to hide that link.
  // (Shown as text links, not brand icons.)
  socialLinks: {
    instagram: 'https://www.instagram.com/firmwarekannur/',
    linkedin: 'https://www.linkedin.com/in/firmwaretechnology-training-b202a6339/',
    youtube: 'https://www.youtube.com/@firmwaretechnologytraining',
  },
}

export default institute
