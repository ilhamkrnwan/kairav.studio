// Kairav Studio projects (kairavstudio.md §4.1): one list for every page. Only projects that meet §4.1.
// Text fields are i18n keys: English here, Indonesian in i18n/lang/id/works.json. No tech stack on the site (K29).
export type Project = {
  slug: string
  title: string
  /** one line for cards */
  summary: string
  /** the longer intro on the detail page */
  lead: string
  /** meta description of the detail page */
  description: string
  img: string
  imgAlt: string
  /** shown as "Collaboration", "Done" and the year on cards */
  kind: 'Collaboration' | 'Solo'
  status: 'Done' | 'In progress'
  year: number
  /** proper noun, not translated */
  institution: string
  service: string
  demo: string
  /** what was built, in plain words (not the stack) */
  built: string[]
  gallery: { src: string, alt: string, caption: string }[]
  /** member handle → role in this project */
  roles: Record<string, string>
}

export const projects: Project[] = [
  {
    // facts from kairavstudio.md §4.2a
    slug: 'genius-unu',
    title: 'GENIUS UNU Jogja 2026',
    summary: 'A new-student orientation platform for UNU Yogyakarta, with game-style missions and a leaderboard.',
    lead: 'A new-student orientation platform for Universitas Nahdlatul Ulama Yogyakarta: RPG-style campus exploration, interactive challenges, digital stamps, and a leaderboard. Used in PKKMB 2026.',
    description: 'GENIUS UNU Jogja 2026: a new-student orientation platform for UNU Yogyakarta, built by the Kairav Studio team.',
    img: '/images/genius-hero.jpg',
    imgAlt: 'Home page of GENIUS UNU Jogja 2026',
    kind: 'Collaboration',
    status: 'Done',
    year: 2026,
    institution: 'Universitas Nahdlatul Ulama Yogyakarta',
    service: 'Websites',
    demo: 'https://genius-unujogja.vercel.app/',
    built: ['Game-style campus exploration', 'Interactive challenges', 'Digital stamps', 'Leaderboard'],
    gallery: [
      { src: '/images/genius-hero.jpg', alt: 'Home page of GENIUS UNU Jogja 2026', caption: 'Home page' },
      { src: '/images/genius-lantai.jpg', alt: 'Building floor map in GENIUS UNU Jogja 2026', caption: 'Building floor map' }
    ],
    roles: {
      ilhamkrnwan: 'Backend Developer',
      JurisDataNerd: 'Lead IT & Digital Support',
      adianvel: 'Team member',
      HudaMuliya: 'Team member',
      Mofttach: 'Team member'
    }
  },
  {
    slug: 'future-quest-siap-impact',
    title: 'Future Quest Siap Impact 2026',
    summary: 'A gamification platform for the Siap Impact program held by Kemendukbangga and ECC Career Center Yogyakarta, joined by 425 participants.',
    lead: 'A gamification platform built for the Siap Impact 2026 program held by Kemendukbangga and ECC Career Center Yogyakarta, guiding 425 participants through learning tracks and interactive quests.',
    description: 'Future Quest Siap Impact 2026: a gamification platform for the Siap Impact program by Kemendukbangga and ECC Career Center Yogyakarta, built by the Kairav Studio team.',
    img: '/images/ecc-future-quest-1.jpg',
    imgAlt: 'Home page of Future Quest Siap Impact 2026',
    kind: 'Collaboration',
    status: 'Done',
    year: 2026,
    institution: 'Kemendukbangga & ECC Career Center Yogyakarta',
    service: 'Websites',
    demo: 'https://bootcamp-siapimpact.ecc.co.id/',
    built: ['Quest-based gamification platform', 'Participant track selection', 'Program journey guide'],
    gallery: [
      { src: '/images/ecc-future-quest-1.jpg', alt: 'Home page of Future Quest Siap Impact 2026', caption: 'Home page' }
    ],
    roles: {
      JurisDataNerd: 'Fullstack Developer',
      adianvel: 'Fullstack Developer'
    }
  }
]

export const findProject = (slug: string) => projects.find(p => p.slug === slug)
