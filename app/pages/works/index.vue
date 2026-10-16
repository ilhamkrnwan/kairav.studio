<script setup lang="ts">
import { ref, computed } from 'vue'
import FaqAccordionSection from '~/components/sections/FaqAccordionSection.vue'
import AppButton from '~/components/common/AppButton.vue'
import HairlineDivider from '~/components/common/HairlineDivider.vue'

const localePath = useLocalePath()

const { setPageSeo } = useSeoSchema()

setPageSeo({
  title: 'Selected Works & Production Case Studies',
  description: 'Explore verified production case studies, custom web architecture, mobile applications, and digital systems built by Kairav Studio in Yogyakarta.',
  image: 'https://kairavstudio.com/og-image.jpg'
})

interface ProjectItem {
  slug: string
  title: string
  company: string
  category: string
  categoryLabel: string
  year: string
  timeline: string
  summary: string
  metric: string
  services: string
  scope: string
  stack: string[]
  image: string
  accent: string
  githubUrl?: string
  liveUrl?: string
}

const projectList: ProjectItem[] = [
  {
    slug: 'kairav-studio-landing-upgrade',
    title: 'Kairav Studio Landing',
    company: 'Kairav Studio',
    category: 'systems',
    categoryLabel: 'Systems & Architecture',
    year: '2026',
    timeline: '3 Weeks',
    summary: 'Cinematic design-led technology studio landing experience, featuring custom operating board and GSAP parallax.',
    metric: '<100ms Page Load',
    services: 'Design Systems · Nuxt Architecture · Animation',
    scope: 'Operating Board · Static Engine · SEO/GEO Ready',
    stack: ['Nuxt 4', 'TypeScript', 'GSAP', 'Tailwind CSS v4'],
    image: '/images/projects/kairav-studio-landing-upgrade.avif',
    accent: '#b6ff5c',
    githubUrl: 'https://github.com/ilhamkrnwan/kairav.studio',
    liveUrl: '/'
  },
  {
    slug: 'biolearn',
    title: 'BioLearn',
    company: 'BioLearn Inc.',
    category: 'mobile',
    categoryLabel: 'Mobile Applications',
    year: '2026',
    timeline: '4 Weeks',
    summary: 'Biology learning mobile application concept featuring role-based entry, interactive mock quizzes, and performance tracking.',
    metric: '40+ Visual Modules',
    services: 'Mobile MVP · Interactive UX · State Architecture',
    scope: 'Role-based Entry · Quizzes · Progress Dashboard',
    stack: ['Expo', 'React Native', 'TypeScript', 'Zustand'],
    image: '/images/projects/biolearn.avif',
    accent: '#b6ff5c',
    githubUrl: 'https://github.com/Reyyy-05/BioLearn'
  },
  {
    slug: 'masjidflow',
    title: 'MasjidFlow',
    company: 'MasjidFlow',
    category: 'mobile',
    categoryLabel: 'Mobile Applications',
    year: '2026',
    timeline: '3 Weeks',
    summary: 'Community event management, approval flow, agenda tracking, and role-based access control mobile application.',
    metric: 'Real-time Approval Flow',
    services: 'Mobile App · Workflow Architecture · API',
    scope: 'Approval Chains · Committee Tasks · Agenda Tracker',
    stack: ['Expo', 'React Native', 'TypeScript', 'Zustand'],
    image: '/images/projects/masjidflow.avif',
    accent: '#06b6d4',
    githubUrl: 'https://github.com/Reyyy-05/masjidflow'
  },
  {
    slug: 'statprov',
    title: 'StatProv',
    company: 'StatProv Research',
    category: 'research',
    categoryLabel: 'Research & Protocols',
    year: '2026',
    timeline: '4 Weeks',
    summary: 'Dataset provenance and integrity verification system concept with cryptographic hashing and version timelines.',
    metric: 'Cryptographic Audit Trail',
    services: 'Research Prototype · Integrity Protocols · Data UX',
    scope: 'Hash Verification · Version Timeline · Audit Logs',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'SQLite'],
    image: '/images/projects/statprov.avif',
    accent: '#7c5cfc'
  },
  {
    slug: 'sistem-informasi-desa',
    title: 'Sistem Informasi Desa',
    company: 'Desa Digital',
    category: 'web',
    categoryLabel: 'Web & Portals',
    year: '2025',
    timeline: '6 Weeks',
    summary: 'Village information portal with public-facing pages for local UMKM businesses, culture, news, and admin CRUD dashboards.',
    metric: 'Instant Citizen Portal',
    services: 'Web Design · CMS Architecture · Admin CRUD',
    scope: 'UMKM Showcase · Culture CMS · Tourism Portal',
    stack: ['PHP Native', 'MySQL', 'Tailwind CSS', 'Chart.js'],
    image: '/images/projects/sistem-informasi-desa.avif',
    accent: '#f97316'
  }
]

const featuredProject = projectList[0]!

const activeFilter = ref('all')
const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') return projectList
  return projectList.filter(p => p.category === activeFilter.value)
})

const activeTableRow = ref<string | null>(projectList[0]?.slug ?? null)
const toggleTableRow = (slug: string) => {
  activeTableRow.value = activeTableRow.value === slug ? null : slug
}

const worksFaqs = [
  {
    q: 'How long does a production build take from kickoff to deployment?',
    a: 'Most scoped web applications, brand platforms, and MVPs launch within 2 to 6 weeks. We operate in rapid, high-velocity weekly sprints with direct asynchronous progress demos and zero bureaucratic overhead.'
  },
  {
    q: 'Can Kairav Studio work under strict NDA or white-label arrangements?',
    a: 'Yes. Many of our enterprise and agency partnerships operate under strict non-disclosure agreements. We respect IP confidentiality completely, and unreleased systems are never published to our public portfolio without written authorization.'
  },
  {
    q: 'Who owns the codebase, design tokens, and infrastructure assets upon completion?',
    a: 'You retain 100% full intellectual property and repository ownership. We do not use proprietary vendor lock-in. Clean GitHub repositories, documentation, and automated deployment pipelines are handed over directly to your team.'
  },
  {
    q: 'Do you provide ongoing post-launch maintenance and performance retainers?',
    a: 'Yes. Following launch, we offer dedicated monthly engineering retainers covering Core Web Vitals monitoring, security updates, schema enhancements for AI search, and continuous feature expansion.'
  },
  {
    q: 'How do you coordinate with our internal engineering and product teams?',
    a: 'We integrate directly with your modern stack and workflows via GitHub PRs, Linear / Notion boards, and concise Loom video walkthroughs. We believe in high-transparency, async-first collaboration that moves faster than traditional agencies.'
  }
]
</script>

<template>
  <main class="works-page-main">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. HERO BAND (Dark Obsidian Canvas)                                    -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="works-hero-section" aria-label="Works Overview">
      <!-- Background Rotating Watermark -->
      <div class="hero-watermark" aria-hidden="true">
        <svg viewBox="0 0 100 100" fill="none" class="rotor-svg">
          <path
            d="M50 0C50 27.6142 27.6142 50 0 50C27.6142 50 50 72.6142 50 100C50 72.6142 72.6142 50 100 50C72.6142 50 50 27.6142 50 0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div class="works-container">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <!-- Blueprint Telemetry Bar -->
        <div class="blueprint-meta-bar" aria-label="Studio Production Telemetry">
          <div class="blueprint-meta-left">
            <span class="blueprint-mono">PRODUCTION ARCHIVE</span>
          </div>
          <div class="blueprint-meta-right">
            <span class="blueprint-mono">YOGYAKARTA, ID</span>
          </div>
        </div>

        <div class="band-row hero-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Works Archive
            </div>

            <div class="rail-live-badge">
              Selected Portfolio
            </div>

            <!-- Rating Pill -->
            <div class="rating-badge">
              <div class="rating-star-box">
                <span class="star-icon">★</span>
                <span class="rating-val">4.9</span>
              </div>
              <span class="rating-sub">50+ Shipped Systems</span>
            </div>

            <div class="rail-spec-box">
              <span class="spec-label">INDEX RANGE</span>
              <span class="spec-value">2025–2026</span>
              <span class="spec-detail">Selected systems spanning high-speed web apps, mobile apps, and research platforms.</span>
            </div>

            <div class="rail-spec-box">
              <span class="spec-label">CODE RIGOR</span>
              <span class="spec-value">Full IP Ownership</span>
              <span class="spec-detail">Zero proprietary lock-in. Clean GitHub repository handoff upon completion.</span>
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main hero-main">
            <div class="hero-header-wrap">
              <span class="hero-eyebrow">PORTFOLIO INDEX · 2025–2026</span>
              <h1 class="hero-title">Proof Over Promises.</h1>
              <p class="hero-desc">
                Real brands. Real challenges. Measurable outcomes. See how we turn bold ideas into high-velocity web platforms, mobile applications, and resilient digital systems.
              </p>
            </div>

            <!-- Studio Metrics Strip -->
            <div class="hero-metrics-strip" aria-label="Studio Performance Track Record">
              <div class="metric-chip">
                <span class="metric-chip__val">5+</span>
                <span class="metric-chip__lbl">Systems Shipped</span>
              </div>
              <div class="metric-chip">
                <span class="metric-chip__val">100%</span>
                <span class="metric-chip__lbl">On-Time Launch</span>
              </div>
              <div class="metric-chip">
                <span class="metric-chip__val">&lt;100ms</span>
                <span class="metric-chip__lbl">Avg Page Load</span>
              </div>
              <div class="metric-chip">
                <span class="metric-chip__val">0</span>
                <span class="metric-chip__lbl">Tech Debt</span>
              </div>
            </div>

            <!-- Category Filter Chips Bar -->
            <div class="filter-chips-bar" role="tablist" aria-label="Filter works by discipline">
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': activeFilter === 'all' }"
                role="tab"
                :aria-selected="activeFilter === 'all' ? 'true' : 'false'"
                @click="activeFilter = 'all'"
              >
                <span>All Projects</span>
                <span class="chip-count">{{ projectList.length }}</span>
              </button>
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': activeFilter === 'systems' }"
                role="tab"
                :aria-selected="activeFilter === 'systems' ? 'true' : 'false'"
                @click="activeFilter = 'systems'"
              >
                <span>Systems & Architecture</span>
                <span class="chip-count">{{ projectList.filter(p => p.category === 'systems').length }}</span>
              </button>
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': activeFilter === 'mobile' }"
                role="tab"
                :aria-selected="activeFilter === 'mobile' ? 'true' : 'false'"
                @click="activeFilter = 'mobile'"
              >
                <span>Mobile Apps</span>
                <span class="chip-count">{{ projectList.filter(p => p.category === 'mobile').length }}</span>
              </button>
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': activeFilter === 'web' }"
                role="tab"
                :aria-selected="activeFilter === 'web' ? 'true' : 'false'"
                @click="activeFilter = 'web'"
              >
                <span>Web & Portals</span>
                <span class="chip-count">{{ projectList.filter(p => p.category === 'web').length }}</span>
              </button>
              <button
                type="button"
                class="filter-chip"
                :class="{ 'is-active': activeFilter === 'research' }"
                role="tab"
                :aria-selected="activeFilter === 'research' ? 'true' : 'false'"
                @click="activeFilter = 'research'"
              >
                <span>Research & Protocols</span>
                <span class="chip-count">{{ projectList.filter(p => p.category === 'research').length }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 2. FEATURED PROJECT BAND (Light Architectural Canvas)                  -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="works-featured-section" aria-label="Featured Case Study">
      <div class="works-container container-light">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl cross-dark" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr cross-dark" aria-hidden="true">+</span>

        <div class="band-row featured-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Featured Project
            </div>
          </aside>

          <!-- Right Main Content -->
          <div class="band-main main-light">
            <div class="featured-project-card">
              <div class="featured-header">
                <div class="brand-row">
                  <div class="brand-circle">K</div>
                  <span class="brand-name">{{ featuredProject.company }}</span>
                </div>

                <h2 class="featured-title">
                  {{ featuredProject.title }} – High-Velocity Web & Operating Architecture
                </h2>

                <div class="featured-specs-grid">
                  <div class="spec-col">
                    <span class="spec-label">SERVICES</span>
                    <span class="spec-val">{{ featuredProject.services }}</span>
                  </div>
                  <div class="spec-col">
                    <span class="spec-label">SCOPE</span>
                    <span class="spec-val">{{ featuredProject.scope }}</span>
                  </div>
                  <div class="spec-col">
                    <span class="spec-label">TIMELINE</span>
                    <span class="spec-val">{{ featuredProject.timeline }}</span>
                  </div>
                </div>
              </div>

              <!-- Visual Display Frame -->
              <div class="featured-visual-frame">
                <img
                  :src="featuredProject.image"
                  :alt="featuredProject.title"
                  class="featured-display-img"
                  width="1376"
                  height="768"
                  loading="eager"
                />

                <div class="featured-caption-bar">
                  <p class="caption-text">
                    "Complete transformation into an editorial, design-first digital atelier with pre-rendered pages, sub-second route changes, and dynamic operating boards."
                  </p>
                  <AppButton :to="localePath(`/case-studies/${featuredProject.slug}`)" variant="lime">
                    View Case Study
                  </AppButton>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Horizontal Hairline Divider with Crosshairs -->
        <HairlineDivider tone="light" />

        <!-- ═════════════════════════════════════════════════════════════════════ -->
        <!-- 3. INTERACTIVE PROJECT ARCHIVE TABLE                                  -->
        <!-- ═════════════════════════════════════════════════════════════════════ -->
        <div class="band-row archive-row">
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Archive Index
            </div>
          </aside>

          <div class="band-main main-light">
            <div class="projects-table-wrap">
              <div class="table-header" aria-hidden="true">
                <span class="th-client">COMPANY / CLIENT</span>
                <span class="th-category">DISCIPLINE</span>
                <span class="th-year">YEAR</span>
                <span class="th-duration">TIMELINE</span>
                <span class="th-action">ACTION</span>
              </div>

              <div class="table-rows-group">
                <div
                  v-for="item in projectList"
                  :key="item.slug"
                  class="table-project-row"
                  :class="{ 'is-active': activeTableRow === item.slug }"
                  @click="toggleTableRow(item.slug)"
                >
                  <div class="row-cell-client">
                    <span class="client-name-text">{{ item.title }}</span>
                    <span class="client-sub">{{ item.company }}</span>
                  </div>

                  <div class="row-cell-category">
                    <span class="cat-pill">{{ item.categoryLabel }}</span>
                  </div>

                  <div class="row-cell-year">
                    <span class="mono-num">{{ item.year }}</span>
                  </div>

                  <div class="row-cell-duration">
                    <span class="mono-num">{{ item.timeline }}</span>
                  </div>

                  <div class="row-cell-action">
                    <NuxtLink :to="localePath(`/case-studies/${item.slug}`)" class="row-link" @click.stop>
                      <span>Case Study</span>
                      <span class="row-arrow" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M3 8h10M9 4l4 4-4 4"/>
                        </svg>
                      </span>
                    </NuxtLink>
                  </div>

                  <!-- Preview visual on hover / active -->
                  <div v-if="activeTableRow === item.slug" class="row-hover-banner">
                    <img :src="item.image" :alt="item.title" class="banner-img" loading="lazy" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Horizontal Hairline Divider with Crosshairs -->
        <HairlineDivider tone="light" />

        <!-- ═════════════════════════════════════════════════════════════════════ -->
        <!-- 4. ALL PROJECTS VISUAL CARDS GRID                                     -->
        <!-- ═════════════════════════════════════════════════════════════════════ -->
        <div class="band-row gallery-row">
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              All Projects
            </div>
          </aside>

          <div class="band-main main-light gallery-main">
            <div class="gallery-cards-grid">
              <article
                v-for="proj in filteredProjects"
                :key="proj.slug"
                class="project-tile-card"
                :style="{ '--tile-accent': proj.accent }"
              >
                <NuxtLink :to="localePath(`/case-studies/${proj.slug}`)" class="tile-image-frame" :aria-label="`View ${proj.title} case study`">
                  <img
                    :src="proj.image"
                    :alt="proj.title"
                    class="tile-img"
                    loading="lazy"
                    width="680"
                    height="400"
                  />
                  <div class="tile-category-tag">
                    <span>{{ proj.categoryLabel }}</span>
                  </div>
                  <div class="tile-metric-badge">
                    <span>{{ proj.metric }}</span>
                  </div>
                </NuxtLink>

                <div class="tile-body">
                  <div class="tile-meta-header">
                    <h3 class="tile-title">
                      <NuxtLink :to="localePath(`/case-studies/${proj.slug}`)">{{ proj.title }}</NuxtLink>
                    </h3>
                    <span class="tile-year">{{ proj.year }}</span>
                  </div>

                  <p class="tile-summary">{{ proj.summary }}</p>

                  <div class="tile-stack-list">
                    <span v-for="s in proj.stack" :key="s" class="stack-chip">{{ s }}</span>
                  </div>

                  <div class="tile-footer-actions">
                    <NuxtLink :to="localePath(`/case-studies/${proj.slug}`)" class="tile-action-primary">
                      <span>Read Case Study</span>
                      <span class="action-arrow" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M3 8h10M9 4l4 4-4 4"/>
                        </svg>
                      </span>
                    </NuxtLink>

                    <div class="tile-external-links">
                      <a
                        v-if="proj.githubUrl"
                        :href="proj.githubUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="icon-link"
                        title="GitHub Source"
                        :aria-label="`${proj.title} GitHub Source`"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                          <path d="M9 18c-4.51 2-5-2-7-2"/>
                        </svg>
                      </a>

                      <a
                        v-if="proj.liveUrl"
                        :href="proj.liveUrl"
                        class="icon-link"
                        title="Live Demo"
                        :aria-label="`${proj.title} Live Demo`"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15 3 21 3 21 9"/>
                          <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl cross-dark" aria-hidden="true">+</span>
        <span class="grid-cross cross--br cross-dark" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 5. WORKS & DELIVERY FAQ ACCORDION (Light Canvas)                        -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <FaqAccordionSection
      tag="Works FAQ"
      eyebrow="CLIENT ACCURACY · KAIRAV STUDIO"
      title="Common Questions About Our Case Studies & Delivery"
      description="Everything you need to know about our sprints, code ownership, NDAs, and production commitments."
      cta-text="Start a Project"
      cta-href="/contact"
      :items="worksFaqs"
    />
  </main>
</template>

<style scoped>
.works-page-main {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

/* Hero Section */
.works-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .works-hero-section {
    padding: clamp(6rem, 8vw, 8rem) 1.5rem 0 1.5rem;
  }
}

.hero-watermark {
  position: absolute;
  top: 50%;
  right: -10%;
  transform: translateY(-50%);
  width: 60vw;
  max-width: 800px;
  height: 60vw;
  max-height: 800px;
  opacity: 0.035;
  pointer-events: none;
  z-index: 0;
  color: #ffffff;
}

.rotor-svg {
  width: 100%;
  height: 100%;
  animation: slowSpin 140s linear infinite;
}

@keyframes slowSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.works-container {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(7, 8, 11, 0.95);
  z-index: 1;
}

.container-light {
  border-color: rgba(7, 20, 21, 0.1);
  background: #f8f5ec;
}

/* Crosshairs */
.grid-cross {
  position: absolute;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 1.15rem;
  line-height: 1;
  color: rgba(255, 255, 255, 0.35);
  pointer-events: none;
  user-select: none;
  z-index: 10;
}

.cross-dark { color: rgba(7, 20, 21, 0.35); }
.cross--tl { top: -9px; left: -6px; }
.cross--tr { top: -9px; right: -6px; }
.cross--bl { bottom: -9px; left: -6px; }
.cross--br { bottom: -9px; right: -6px; }

/* Blueprint Telemetry Bar */
.blueprint-meta-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.65rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
}

.blueprint-mono {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  color: rgba(248, 245, 236, 0.55);
}

/* Band Architecture */
.band-row {
  display: grid;
  grid-template-columns: 1fr;
  border-bottom: 1px solid rgba(7, 20, 21, 0.1);
}

.hero-row { border-bottom: none; }

@media (min-width: 900px) {
  .band-row {
    grid-template-columns: 20% 80%;
  }
}

.band-rail {
  padding: 2.5rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (min-width: 900px) {
  .band-rail {
    padding: 3rem 1.75rem;
    border-right: 1px solid rgba(255, 255, 255, 0.08);
    border-bottom: none;
  }
}

.rail-light {
  border-color: rgba(7, 20, 21, 0.1);
  background: rgba(7, 20, 21, 0.015);
}

.rail-tag {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #b6ff5c;
  text-transform: uppercase;
}

.rail-tag--dark { color: #4f7d18; }

.rail-live-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.68rem;
  color: #f8f5ec;
  padding: 0.35rem 0.65rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  width: fit-content;
}

.rating-badge {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.75rem;
  border-left: 2px solid #b6ff5c;
  background: rgba(182, 255, 92, 0.03);
}

.rating-star-box { display: flex; align-items: center; gap: 0.35rem; }
.star-icon { color: #b6ff5c; font-size: 0.85rem; }
.rating-val { font-family: var(--font-mono, "JetBrains Mono", monospace); font-weight: 700; font-size: 0.88rem; color: #f8f5ec; }
.rating-sub { font-size: 0.72rem; color: #94a3b8; }

.rail-spec-box { display: flex; flex-direction: column; gap: 0.25rem; }
.spec-label { font-family: var(--font-mono, "JetBrains Mono", monospace); font-size: 0.65rem; color: #64748b; letter-spacing: 0.08em; font-weight: 700; }
.spec-value { font-family: var(--font-heading, "Space Grotesk", sans-serif); font-size: 0.95rem; font-weight: 700; color: #f8f5ec; }
.spec-detail { font-size: 0.8rem; line-height: 1.45; color: #94a3b8; }

.band-main {
  display: flex;
  flex-direction: column;
  padding: 2.5rem 1.5rem;
  gap: 2.5rem;
}

@media (min-width: 768px) {
  .band-main { padding: 3.5rem 3rem; }
}

.main-light { color: #071415; }

.hero-header-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 820px;
}

.hero-eyebrow {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #b6ff5c;
  text-transform: uppercase;
}

.hero-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(2rem, 3.8vw, 3.5rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.035em;
  color: #f8f5ec;
  margin: 0;
}

.hero-desc {
  font-size: 1.05rem;
  line-height: 1.65;
  color: #94a3b8;
  margin: 0;
}

.hero-metrics-strip {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
  padding: 1.5rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 1024px) {
  .hero-metrics-strip { grid-template-columns: repeat(4, 1fr); }
}

.metric-chip { display: flex; flex-direction: column; gap: 0.25rem; }
.metric-chip__val { font-family: var(--font-heading, "Space Grotesk", sans-serif); font-size: 1.35rem; font-weight: 700; color: #b6ff5c; }
.metric-chip__lbl { font-size: 0.8rem; color: #94a3b8; }

/* Filter Chips Bar */
.filter-chips-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.5rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.02);
  border-radius: 999px;
  color: #cbd5e1;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.78rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-chip:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.25);
}

.filter-chip.is-active {
  background: #b6ff5c;
  color: #07080b;
  border-color: #b6ff5c;
  font-weight: 700;
}

.chip-count {
  font-size: 0.7rem;
  padding: 0.15rem 0.45rem;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.15);
}

.filter-chip.is-active .chip-count {
  background: #07080b;
  color: #b6ff5c;
}

/* Works Featured Section */
.works-featured-section {
  position: relative;
  background-color: #f3f4ef;
  color: #071415;
  padding: 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .works-featured-section {
    padding: 0 1.5rem;
  }
}

.featured-project-card {
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
}

.featured-header {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.brand-row {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.brand-circle {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #071415;
  color: #f8f5ec;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-weight: 700;
  font-size: 0.85rem;
}

.brand-name {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.05rem;
  font-weight: 700;
  color: #071415;
}

.featured-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(1.6rem, 3vw, 2.5rem);
  font-weight: 700;
  color: #071415;
  line-height: 1.2;
  margin: 0;
}

.featured-specs-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(7, 20, 21, 0.1);
}

@media (min-width: 640px) {
  .featured-specs-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.spec-col { display: flex; flex-direction: column; gap: 0.25rem; }
.spec-label { font-family: var(--font-mono, "JetBrains Mono", monospace); font-size: 0.68rem; font-weight: 700; color: #617072; letter-spacing: 0.08em; }
.spec-val { font-size: 0.88rem; color: #071415; }

.featured-visual-frame {
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(7, 20, 21, 0.12);
  box-shadow: 0 16px 48px rgba(7, 20, 21, 0.08);
}

.featured-display-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.featured-caption-bar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(7, 20, 21, 0.95);
  color: #f8f5ec;
}

@media (min-width: 768px) {
  .featured-caption-bar {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 1.75rem 2.25rem;
  }
}

.caption-text {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #cbd5e1;
  max-width: 650px;
  margin: 0;
}

/* Projects Table */
.projects-table-wrap {
  display: flex;
  flex-direction: column;
}

.table-header {
  display: none;
  grid-template-columns: 2fr 1.5fr 1fr 1fr 1fr;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid rgba(7, 20, 21, 0.1);
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  font-weight: 700;
  color: #617072;
  letter-spacing: 0.08em;
}

@media (min-width: 768px) {
  .table-header { display: grid; }
}

.table-project-row {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid rgba(7, 20, 21, 0.08);
  cursor: pointer;
  transition: background 0.2s ease;
}

@media (min-width: 768px) {
  .table-project-row {
    grid-template-columns: 2fr 1.5fr 1fr 1fr 1fr;
    gap: 1rem;
    align-items: center;
  }
}

.table-project-row:hover, .table-project-row.is-active {
  background: rgba(7, 20, 21, 0.03);
}

.client-name-text {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #071415;
  display: block;
}

.client-sub {
  font-size: 0.8rem;
  color: #617072;
}

.cat-pill {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  padding: 0.2rem 0.5rem;
  background: rgba(7, 20, 21, 0.06);
  border-radius: 3px;
  color: #071415;
}

.mono-num {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.85rem;
  color: #4a5658;
}

.row-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.78rem;
  font-weight: 700;
  color: #4f7d18;
  text-decoration: none;
}

.row-hover-banner {
  grid-column: 1 / -1;
  padding: 0.75rem 0 0 0;
}

.banner-img {
  width: 100%;
  max-height: 220px;
  object-fit: cover;
  border-radius: 3px;
  border: 1px solid rgba(7, 20, 21, 0.1);
}

/* Gallery Grid */
.gallery-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .gallery-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.project-tile-card {
  border: 1px solid rgba(7, 20, 21, 0.1);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.project-tile-card:hover {
  border-color: rgba(7, 20, 21, 0.25);
  box-shadow: 0 12px 36px rgba(7, 20, 21, 0.08);
}

.tile-image-frame {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #071415;
  display: block;
}

.tile-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-tile-card:hover .tile-img {
  transform: scale(1.04);
}

.tile-category-tag {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  font-weight: 700;
  background: rgba(7, 20, 21, 0.85);
  color: #f8f5ec;
  padding: 0.2rem 0.5rem;
  border-radius: 3px;
}

.tile-metric-badge {
  position: absolute;
  bottom: 0.75rem;
  right: 0.75rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  font-weight: 700;
  background: #b6ff5c;
  color: #07080b;
  padding: 0.2rem 0.5rem;
  border-radius: 3px;
}

.tile-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  flex: 1;
}

.tile-meta-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.tile-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: #071415;
  margin: 0;
}

.tile-title a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}

.project-tile-card:hover .tile-title a { color: #4f7d18; }

.tile-year {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.8rem;
  color: #617072;
}

.tile-summary {
  font-size: 0.9rem;
  line-height: 1.55;
  color: #556264;
  margin: 0;
}

.tile-stack-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.stack-chip {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  padding: 0.15rem 0.45rem;
  background: rgba(7, 20, 21, 0.05);
  border-radius: 3px;
  color: #071415;
}

.tile-footer-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid rgba(7, 20, 21, 0.08);
  margin-top: auto;
}

.tile-action-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.75rem;
  font-weight: 700;
  color: #071415;
  text-decoration: none;
  transition: color 0.2s ease;
}

.tile-action-primary:hover { color: #4f7d18; }

.tile-external-links {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.icon-link {
  color: #617072;
  transition: color 0.2s ease;
  padding: 0.25rem;
}

.icon-link:hover { color: #071415; }
</style>
