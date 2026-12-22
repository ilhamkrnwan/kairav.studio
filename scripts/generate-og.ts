// Render once per release of the artwork. Nuxt serves the checked-in JPEGs offline.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { chromium } from 'playwright'
import { avatar, members } from '../app/data/members.ts'
import { projects } from '../app/data/projects.ts'
import { site } from '../shared/utils/site.ts'

type Card = {
  path: string
  kind: 'home' | 'about' | 'teams' | 'member' | 'profile' | 'contact' | 'works' | 'project' | 'terms' | 'privacy'
  theme: 'dark' | 'paper' | 'lime'
  title: string
  category?: string
  subtitle?: string
  image?: string
}

const messages: Record<string, string> = {}
for (const file of ['common', 'home', 'about', 'teams', 'works', 'contact', 'legal', 'og']) {
  Object.assign(messages, JSON.parse(await readFile(`i18n/lang/id/${file}.json`, 'utf8')))
}
const cards: Card[] = [
  { path: '/', kind: 'home', theme: 'dark', title: site.name, subtitle: 'Websites, system integration, AI and IoT' },
  { path: '/about', kind: 'about', theme: 'paper', title: 'About us', subtitle: 'Developers based in Sleman, Yogyakarta' },
  { path: '/teams', kind: 'teams', theme: 'dark', title: 'Our team' },
  { path: '/contact', kind: 'contact', theme: 'lime', title: 'Contact us', subtitle: site.email },
  { path: '/works', kind: 'works', theme: 'paper', title: 'Selected projects', subtitle: projects[0]?.title, image: projects[0]?.img },
  { path: '/privacy-policy', kind: 'privacy', theme: 'paper', title: 'Privacy policy' },
  { path: '/terms', kind: 'terms', theme: 'lime', title: 'Terms of use' }
]
for (const m of members) {
  cards.push({ path: '/teams/' + m.handle.toLowerCase(), kind: 'profile', theme: 'dark',
    title: m.name, category: 'Team member', subtitle: m.role ?? 'Developer', image: avatar(m, 480) })
}
for (const p of projects) {
  cards.push({ path: '/works/' + p.slug, kind: 'project', theme: 'dark',
    title: p.title, category: 'Projects', subtitle: p.institution, image: p.img })
}

// Only the avatars already displayed on member pages need network access.
// Never publish a card with a blank portrait or substitute font.
const files: Record<string, string> = {
  '/': 'scripts/og.html',
  '/display.woff2': 'node_modules/@fontsource-variable/red-hat-display/files/red-hat-display-latin-wght-normal.woff2',
  '/text.woff2': 'node_modules/@fontsource-variable/red-hat-text/files/red-hat-text-latin-wght-normal.woff2',
  '/logo-mark.avif': 'public/logo-mark.avif'
}
for (const p of projects) files[p.img] = 'public' + p.img
const photos = members.map(m => avatar(m, 480))
const avatars = new Map<string, { body: Buffer, contentType: string }>()
for (const url of photos) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'error' })
  const contentType = response.headers.get('content-type')
  if (!response.ok || !contentType?.startsWith('image/')) {
    throw new Error(`Cannot load member image ${url} (${response.status})`)
  }
  avatars.set(url, { body: Buffer.from(await response.arrayBuffer()), contentType })
}

const browser = await chromium.launch()
const outputs = new Map<string, Buffer>()
const manifest: Record<string, { image: string, alt: string }> = {}
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    const photo = avatars.get(url.href)
    if (photo) return route.fulfill(photo)
    const file = files[url.pathname]
    if (url.origin !== 'http://og.local' || !file) return route.abort()
    return route.fulfill({ path: resolve(file) })
  })
  for (const lang of ['id', 'en']) {
    const t = (text: string) => lang === 'id' ? messages[text] ?? text : text
    // The HTML prototype uses one query-based member page. Crawlers see its generic cover.
    const list: Card[] = lang === 'id' ? [...cards, { path: '/member', kind: 'member', theme: 'lime', title: 'Profil anggota' }] : cards
    for (const card of list) {
      const key = (lang === 'en' ? '/en' : '') + (card.path === '/' ? '' : card.path) || '/'
      const image = '/og/' + lang + (card.path === '/' ? '/home' : card.path) + '.jpg'
      if (!/^\/og\/(id|en)\/[a-z0-9/-]+\.jpg$/.test(image) || outputs.has(image)) throw new Error('Invalid or duplicate image ' + image)
      const title = t(card.title)
      const subtitle = t(card.subtitle ?? '')
      const category = t(card.category ?? '')
      await page.goto('http://og.local/')
      await page.evaluate(async ({ card, title, subtitle, category, lang, photos, host }) => {
        const { kind, theme, image } = card
        document.documentElement.lang = lang
        document.body.className = kind + ' ' + theme
        const art = document.querySelector('aside')!
        const heading = document.querySelector('h1')!
        document.querySelector('footer small')!.textContent = category
        heading.textContent = title
        document.querySelector('p')!.textContent = subtitle
        document.querySelector('footer span')!.textContent = host
        function addImage(src: string, css: string, parent: Element = art) {
          const img = new Image()
          img.src = src
          img.className = css
          parent.append(img)
        }

        if (kind === 'teams' || kind === 'member') {
          const gallery = document.createElement('div')
          gallery.className = 'gallery'
          art.append(gallery)
          for (const group of [photos.slice(0, 4), photos.slice(4, 8), photos.slice(8)]) {
            const row = document.createElement('div')
            row.className = 'row'
            gallery.append(row)
            for (const url of group) addImage(url, '', row)
          }
        } else if (image) {
          addImage(image, 'photo')
        } else {
          // Keep the strokes distinct when social apps downsample the cover.
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          svg.setAttribute('class', 'waves')
          svg.setAttribute('viewBox', '0 0 1200 630')
          const count = 38
          for (let i = 0; i <= count; i++) {
            const t = i / count
            const line = document.createElementNS(svg.namespaceURI, 'path')
            const start = 650 + 530 * t
            const end = -205 + 545 * t
            line.setAttribute('d', `M${start} 690 C${1360 - 380 * t} ${220 + 210 * t} ${340 + 615 * t} ${470 - 510 * t} 1320 ${end}`)
            line.setAttribute('opacity', String(.24 + .73 * Math.sin(t * Math.PI)))
            svg.append(line)
          }
          art.append(svg)
        }
        await Promise.all([...document.images].map(img => img.decode()))
        await document.fonts.ready
        if ([...document.fonts].some(font => font.status !== 'loaded')) throw new Error('Missing font')
        const copy = document.querySelector('main')!
        for (let size = 108; size >= 52; size -= 2) {
          heading.style.fontSize = size + 'px'
          if (copy.scrollWidth <= copy.clientWidth && heading.offsetHeight + (subtitle ? 24 + copy.querySelector('p')!.offsetHeight : 0) <= copy.clientHeight) return
        }
        throw new Error('Title overflows: ' + title)
      }, { card, title, subtitle, category, lang, photos, host: new URL(site.url).hostname })
      const jpeg = await page.screenshot({ type: 'jpeg', quality: 92 })
      outputs.set(image, jpeg)
      manifest[key] = { image, alt: [card.kind === 'home' ? '' : site.name, category, title, subtitle].filter(Boolean).join(' · ') }
      console.log(image, Math.round(jpeg.length / 1024), 'KB')
    }
  }
} finally {
  await browser.close()
}

for (const [image, bytes] of outputs) {
  await mkdir(dirname('public' + image), { recursive: true })
  await writeFile('public' + image, bytes)
}
const prototypes: Record<string, string> = {
  index: '/', tentang: '/about', anggota: '/teams', 'anggota-detail': '/member',
  project: '/works', 'project-genius-unu': '/works/genius-unu', kontak: '/contact'
}
for (const [name, key] of Object.entries(prototypes)) {
  const filename = 'design/contoh/' + name + '.html'
  const html = await readFile(filename, 'utf8')
  const card = manifest[key]!
  const url = site.url + card.image
  const alt = card.alt.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  const meta = [
    `<meta property="og:image" content="${url}">`,
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${alt}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:image" content="${url}">`,
    `<meta name="twitter:image:alt" content="${alt}">`
  ].join(html.includes('\r\n') ? '\r\n' : '\n')
  const block = /<meta property="og:image"[^>]*>(?:\r?\n<meta (?:property="og:image:[^"]+"|name="twitter:(?:card|image|image:alt)")[^>]*>)*/
  if (!block.test(html)) throw new Error('Missing social metadata in ' + filename)
  const updated = html.replace(block, () => meta)
  if (updated !== html) await writeFile(filename, updated)
}
delete manifest['/member']
await writeFile('app/data/og.json', JSON.stringify(manifest, null, 2) + '\n')
