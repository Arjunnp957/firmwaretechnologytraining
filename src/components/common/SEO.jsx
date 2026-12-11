import { Helmet } from 'react-helmet-async'
import institute from '../../data/institute'

const absolute = (path) =>
  !path || /^https?:\/\//.test(path) ? path : `${institute.siteUrl}${path}`

export default function SEO({
  title,
  description,
  canonicalUrl,
  ogImage = institute.logo,
  ogType = 'website',
  schema, // optional extra schema object, e.g. a Course
}) {
  const pageTitle = title
    ? `${title} | ${institute.name}`
    : `${institute.name} | ${institute.tagline}`
  const pageDescription = description || institute.about
  const url = absolute(canonicalUrl || '/')
  const image = absolute(ogImage)

  const organization = {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    name: institute.name,
    description: institute.about,
    url: institute.siteUrl || undefined,
    logo: absolute(institute.logo),
    telephone: institute.phone,
    email: institute.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: institute.address,
      addressLocality: 'Kannur',
      addressRegion: 'Kerala',
      addressCountry: 'IN',
    },
    hasMap: institute.googleMapsLink,
    sameAs: Object.values(institute.socialLinks).filter(Boolean),
  }

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={institute.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={image} />

      <script type="application/ld+json">{JSON.stringify(organization)}</script>
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  )
}