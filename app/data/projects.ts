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
  }
]

export const findProject = (slug: string) => projects.find(p => p.slug === slug)
