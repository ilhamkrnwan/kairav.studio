import sharp from 'sharp'
import { mkdir, stat } from 'node:fs/promises'
import { join, dirname } from 'node:path'

interface ImageTarget {
  url: string
  dest: string
}

const targets: ImageTarget[] = [
  // About Milestones
  {
    url: 'https://framerusercontent.com/images/aHX2BnKMKr0LkJqGw1RcII9s5bQ.png',
    dest: 'public/images/about/studio-timeline-1.avif'
  },
  {
    url: 'https://framerusercontent.com/images/ZfFx6nRRG7sZTHZZQrQxpOEOX4.png',
    dest: 'public/images/about/studio-timeline-2.avif'
  },
  {
    url: 'https://framerusercontent.com/images/GyK3AtNLekgEHkSpVancgMTzlHA.png',
    dest: 'public/images/about/studio-timeline-3.avif'
  },
  {
    url: 'https://framerusercontent.com/images/aNMoikae0tri8qOXqhOTMYSdpLY.png',
    dest: 'public/images/about/studio-timeline-4.avif'
  },

  // Team Lab
  {
    url: 'https://framerusercontent.com/images/Yq4KEmqOVkZqrGpcssu03px94.png',
    dest: 'public/images/team/engineering-lab.avif'
  },

  // Case Studies Gallery Images
  {
    url: 'https://framerusercontent.com/images/9zKvRtHkgdsk6GrAEumhiKXosI.png',
    dest: 'public/images/case-studies/kairav-operating-board.avif'
  },
  {
    url: 'https://framerusercontent.com/images/Yq4KEmqOVkZqrGpcssu03px94.png',
    dest: 'public/images/case-studies/kairav-motion-rig.avif'
  },
  {
    url: 'https://framerusercontent.com/images/jQ4Hi4oiEduhRH7VSroCWQKfILc.png',
    dest: 'public/images/case-studies/kairav-static-core.avif'
  },
  {
    url: 'https://framerusercontent.com/images/2PmXnNCt00qT9vzYVb3QaUnf4zw.png',
    dest: 'public/images/case-studies/biolearn-mobile-quiz.avif'
  },
  {
    url: 'https://framerusercontent.com/images/iixq8RLOqwba1Oy62rZEh6kL4cI.png',
    dest: 'public/images/case-studies/biolearn-curriculum.avif'
  },
  {
    url: 'https://framerusercontent.com/images/DSzg39Hm4aY9wgyDlvQ3M0nJ4yw.png',
    dest: 'public/images/case-studies/biolearn-offline-sync.avif'
  },
  {
    url: 'https://framerusercontent.com/images/XjlU11jxUwW1F9YareI2KWN9h7U.png',
    dest: 'public/images/case-studies/masjidflow-dashboard.avif'
  },
  {
    url: 'https://framerusercontent.com/images/1Kse6ZxZaIqYjLtJebeRYG2G8s.png',
    dest: 'public/images/case-studies/masjidflow-rbac.avif'
  },
  {
    url: 'https://framerusercontent.com/images/ebxeUkq1qqvXG04ito9B2T0yg6A.png',
    dest: 'public/images/case-studies/masjidflow-agenda.avif'
  },
  {
    url: 'https://framerusercontent.com/images/UFrKcEOmaSl26doqir6ihNDhig.png',
    dest: 'public/images/case-studies/statprov-portal.avif'
  },
  {
    url: 'https://framerusercontent.com/images/dynhmneOOuqyizRngVjQ72c76w.png',
    dest: 'public/images/case-studies/statprov-visualizer.avif'
  },
  {
    url: 'https://framerusercontent.com/images/eidAjOUfrcQoUHpfZzJkhQhq904.png',
    dest: 'public/images/case-studies/desa-citizen-portal.avif'
  },
  {
    url: 'https://framerusercontent.com/images/rPuHe16bujQppKTJnkgFk7DPJQ.png',
    dest: 'public/images/case-studies/desa-submission-engine.avif'
  },

  // Testimonials Avatars & Brand marks
  {
    url: 'https://framerusercontent.com/images/NMDBJVrTVDFVPhOT0z5bCIRdk.png',
    dest: 'public/images/testimonials/client-avatar-1.avif'
  },
  {
    url: 'https://framerusercontent.com/images/5MChKuwrMnhjGbtXsrwrcWp8h8.png',
    dest: 'public/images/testimonials/client-avatar-2.avif'
  },
  {
    url: 'https://framerusercontent.com/images/ycjy9zLBKK9pduWZeYakSre6Ig4.png',
    dest: 'public/images/testimonials/client-avatar-3.avif'
  },
  {
    url: 'https://framerusercontent.com/images/2aREOjBLZVwIVp8mjIq88WEeFG0.png',
    dest: 'public/images/testimonials/client-avatar-4.avif'
  },
  {
    url: 'https://framerusercontent.com/images/ma3SkKwbnJSYT5zrIsvpOL0R2g.png',
    dest: 'public/images/testimonials/client-avatar-5.avif'
  }
]

async function main() {
  console.log(`Starting download and AVIF conversion of ${targets.length} assets...`)
  let totalOrig = 0
  let totalAvif = 0

  for (const item of targets) {
    try {
      await mkdir(dirname(item.dest), { recursive: true })
      console.log(`Downloading ${item.url} ...`)
      const res = await fetch(item.url)
      if (!res.ok) {
        console.error(`Failed to fetch ${item.url}: ${res.statusText}`)
        continue
      }
      const buffer = Buffer.from(await res.arrayBuffer())
      const origSize = buffer.length
      totalOrig += origSize

      await sharp(buffer)
        .avif({
          quality: 85,
          effort: 6,
          chromaSubsampling: '4:4:4'
        })
        .toFile(item.dest)

      const avifStats = await stat(item.dest)
      totalAvif += avifStats.size
      const reduction = (((origSize - avifStats.size) / origSize) * 100).toFixed(1)
      console.log(`✓ ${item.dest}: ${(origSize / 1024).toFixed(1)} KB -> ${(avifStats.size / 1024).toFixed(1)} KB (-${reduction}%)`)
    } catch (err: any) {
      console.error(`Error processing ${item.dest}:`, err.message)
    }
  }

  const overallReduction = (((totalOrig - totalAvif) / totalOrig) * 100).toFixed(1)
  console.log(`\nALL DONE! Total: ${(totalOrig / 1024 / 1024).toFixed(2)} MB -> ${(totalAvif / 1024 / 1024).toFixed(2)} MB (-${overallReduction}%)`)
}

main().catch(console.error)
