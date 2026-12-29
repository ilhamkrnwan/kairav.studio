import { members } from '../../app/data/members'
import { projects } from '../../app/data/projects'

// Every page in both languages: Indonesian at /, English at /en (kairavstudio.md K31).
export default defineEventHandler((event) => {
  const paths = [
    '', '/about', '/teams', '/works', '/contact', '/privacy-policy', '/terms',
    ...members.map(m => `/teams/${m.handle.toLowerCase()}`),
    ...projects.map(p => `/works/${p.slug}`)
  ]

  const urls = paths.flatMap((path) => {
    const id = `${site.url}${path || '/'}`
    const en = `${site.url}/en${path}`
    const alt = `
    <xhtml:link rel="alternate" hreflang="id" href="${id}" />
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${id}" />`
    return [id, en].map(loc => `  <url>
    <loc>${loc}</loc>${alt}
  </url>`)
  })

  setHeader(event, 'Content-Type', 'application/xml')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`
})
