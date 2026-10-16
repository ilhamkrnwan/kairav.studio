import { defineEventHandler } from 'h3'

export default defineEventHandler((event) => {
  const baseUrl = 'https://kairavstudio.com'
  const currentDate = new Date().toISOString().split('T')[0]

  const staticPages = [
    { path: '', changefreq: 'weekly', priority: '1.0' },
    { path: '/services', changefreq: 'weekly', priority: '0.9' },
    { path: '/works', changefreq: 'weekly', priority: '0.9' },
    { path: '/tools', changefreq: 'weekly', priority: '0.85' },
    { path: '/about', changefreq: 'monthly', priority: '0.8' },
    { path: '/teams', changefreq: 'monthly', priority: '0.8' },
    { path: '/insights', changefreq: 'daily', priority: '0.85' },
    { path: '/contact', changefreq: 'monthly', priority: '0.8' },
    { path: '/privacy-policy', changefreq: 'yearly', priority: '0.4' },
    { path: '/terms', changefreq: 'yearly', priority: '0.4' },
    { path: '/security-sla', changefreq: 'yearly', priority: '0.5' }
  ]

  const toolPages = [
    'fast-mvp-websites',
    'custom-web-apps',
    'landing-page-performance',
    'ai-workflow-integrations',
    'seo-geo-architecture',
    'technical-advisory'
  ].map((slug) => ({ path: `/tools/${slug}`, changefreq: 'weekly', priority: '0.8' }))

  const caseStudyPages = [
    'mustaka-automation-platform',
    'nexa-design-system',
    'artisan-roastery-ecommerce',
    'fintech-compliance-dashboard',
    'alumni-portal-network',
    'logistic-fleet-telemetry'
  ].map((slug) => ({ path: `/case-studies/${slug}`, changefreq: 'monthly', priority: '0.75' }))

  const insightPages = [
    'why-fast-websites-still-matter',
    'building-with-an-open-source-spirit',
    'seo-and-geo-for-modern-brands'
  ].map((slug) => ({ path: `/insights/${slug}`, changefreq: 'monthly', priority: '0.75' }))

  const allRoutes = [...staticPages, ...toolPages, ...caseStudyPages, ...insightPages]

  const urlsXml = allRoutes
    .map((item) => {
      const idUrl = `${baseUrl}${item.path}`
      const enUrl = `${baseUrl}/en${item.path}`

      return `  <url>
    <loc>${idUrl}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${idUrl}" />
  </url>
  <url>
    <loc>${enUrl}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${idUrl}" />
  </url>`
    })
    .join('\n')

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}
</urlset>`

  event.node.res.setHeader('Content-Type', 'application/xml')
  event.node.res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400')
  return sitemapXml
})
