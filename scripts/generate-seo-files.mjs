import { writeFileSync, mkdirSync } from 'node:fs'
import courses from '../src/data/courses.js'

try {
  process.loadEnvFile('.env')
} catch {
  // No .env file, that is fine.
}

const siteUrl = (process.env.VITE_SITE_URL || '').replace(/\/$/, '')
mkdirSync('public', { recursive: true })

if (!siteUrl) {
  // No domain yet: block indexing so test builds never end up in Google.
  writeFileSync('public/robots.txt', 'User-agent: *\nDisallow: /\n')
  console.log('SEO: no VITE_SITE_URL set, wrote a blocking robots.txt and skipped the sitemap.')
} else {
  const pages = ['', '/courses', '/about', '/placements', '/gallery']
  const coursePages = courses
    .filter((c) => c.isActive !== false)
    .map((c) => `/courses/${c.slug}`)
  const today = new Date().toISOString().slice(0, 10)

  const urls = [...pages, ...coursePages]
    .map((p) => `  <url><loc>${siteUrl}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')

  writeFileSync(
    'public/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  writeFileSync(
    'public/robots.txt',
    `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  )
  console.log(`SEO: wrote sitemap.xml (${pages.length + coursePages.length} URLs) and robots.txt`)
}
