<script setup lang="ts">
import { ref, computed } from 'vue'

const localePath = useLocalePath()

interface FeaturedSlide {
  client: string
  logoText: string
  title: string
  services: string
  scope: string
  timeline: string
  image: string
  caption: string
  link: string
}

const featuredSlides: FeaturedSlide[] = [
  {
    client: 'Mustaka',
    logoText: 'K',
    title: 'Mustaka – AI Automation Platform Launch',
    services: 'AI Automation · Digital Marketing · Web Design',
    scope: 'Product Positioning · Workflow Automation · Launch',
    timeline: '4 Weeks',
    image: '/images/projects/kairav-studio-landing-upgrade.avif',
    caption: 'We positioned Mustaka as the go-to AI automation tool with a sharp brand narrative, a high-converting website, and a launch campaign that drove 2,000+ signups in week one.',
    link: '/works'
  },
  {
    client: 'StatProv',
    logoText: 'S',
    title: 'StatProv – Regional Open Data & Analytical Hub',
    services: 'Data Architecture · Interactive Dashboards · Web Platform',
    scope: 'Public Information System · Geospatial Mapping · High-speed Visuals',
    timeline: '6 Weeks',
    image: '/images/projects/statprov.avif',
    caption: 'Engineered an accessible public information intelligence suite for provincial data dissemination, reducing query latency by 72% across 14 statistical indicators.',
    link: '/works'
  }
]

const currentSlideIndex = ref(0)
const currentFeaturedSlide = computed(() => featuredSlides[currentSlideIndex.value] ?? featuredSlides[0]!)
const nextSlide = () => {
  currentSlideIndex.value = (currentSlideIndex.value + 1) % featuredSlides.length
}
const prevSlide = () => {
  currentSlideIndex.value = (currentSlideIndex.value - 1 + featuredSlides.length) % featuredSlides.length
}

interface ProjectTableRow {
  id: number
  company: string
  service: string
  year: string
  timeline: string
  image: string
}

type ProjectItem = ProjectTableRow

const tableProjects: ProjectTableRow[] = [
  {
    id: 1,
    company: 'Biolearn',
    service: 'Web Application',
    year: '2025',
    timeline: '6 Weeks',
    image: '/images/projects/biolearn.avif'
  },
  {
    id: 2,
    company: 'MasjidFlow',
    service: 'Brand Architecture',
    year: '2025',
    timeline: '3 Weeks',
    image: '/images/projects/masjidflow.avif'
  },
  {
    id: 3,
    company: 'StatProv',
    service: 'Web Design & Systems',
    year: '2025',
    timeline: '4 Weeks',
    image: '/images/projects/statprov.avif'
  },
  {
    id: 4,
    company: 'Desa Digital',
    service: 'System Platform',
    year: '2025',
    timeline: '6 Weeks',
    image: '/images/projects/sistem-informasi-desa.avif'
  }
]

const activeRows = ref<Set<number>>(new Set([3]))
const hoveredRow = ref<ProjectItem | null>(null)

const toggleRow = (id: number) => {
  if (activeRows.value.has(id)) {
    activeRows.value.delete(id)
  } else {
    activeRows.value.add(id)
  }
}

const onRowEnter = (row: ProjectItem) => {
  hoveredRow.value = row
}

const onRowLeave = () => {
  hoveredRow.value = null
}
</script>

<template>
  <section class="projects-showcase-section" id="works" data-projects-showcase>
    <div class="projects-container">
      <!-- Corner Crosshairs -->
      <span class="grid-cross cross--tl" aria-hidden="true">+</span>
      <span class="grid-cross cross--tr" aria-hidden="true">+</span>

      <!-- ── ROW 1: Header Band ────────────────────────────────────────────── -->
      <div class="band-row band-header">
        <aside class="band-rail">
          <div class="rail-tag">
            <span class="rail-label">SELECTED WORKS</span>
          </div>
        </aside>

        <div class="band-main projects-header-block">
          <div class="header-copy">
            <h2 class="projects-title">Work That Speaks Louder Than Pitches.</h2>
            <p class="projects-desc">
              Real results for real brands. Here's what happens when bold ideas meet flawless execution.
            </p>
          </div>

          <AppButton to="/works" variant="solid" size="md" data-magnetic data-cursor-badge="WORKS">
            View All Work
          </AppButton>
        </div>
      </div>

      <!-- Divider with Crosshairs -->
      <div class="hairline-divider" aria-hidden="true">
        <span class="divider-cross cross-left">+</span>
        <span class="divider-cross cross-mid">+</span>
        <span class="divider-cross cross-right">+</span>
      </div>

      <!-- ── ROW 2: Featured Project Showcase Card ─────────────────────────── -->
      <div class="band-row band-featured">
        <div class="band-rail rail-empty" aria-hidden="true" />

        <div class="band-main featured-project-card">
          <div class="featured-meta-header">
            <div class="client-brand">
              <div class="client-logo-circle" aria-hidden="true">{{ currentFeaturedSlide.logoText }}</div>
              <span class="client-name">{{ currentFeaturedSlide.client }}</span>
            </div>

            <h3 class="featured-project-title">
              {{ currentFeaturedSlide.title }}
            </h3>

            <div class="featured-specs-grid">
              <div class="spec-col">
                <span class="spec-label">SERVICES</span>
                <span class="spec-val">{{ currentFeaturedSlide.services }}</span>
              </div>
              <div class="spec-col">
                <span class="spec-label">SCOPE</span>
                <span class="spec-val">{{ currentFeaturedSlide.scope }}</span>
              </div>
              <div class="spec-col">
                <span class="spec-label">TIMELINE</span>
                <span class="spec-val">{{ currentFeaturedSlide.timeline }}</span>
              </div>
            </div>
          </div>

          <!-- Interactive Media Frame -->
          <div class="featured-media-frame">
            <div class="media-nav-arrows">
              <button type="button" class="nav-arrow-btn" data-magnetic data-cursor-badge="PREV" aria-label="Previous slide" @click="prevSlide">
                <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M13 8H3M7 4L3 8l4 4"/>
                </svg>
              </button>
              <button type="button" class="nav-arrow-btn" data-magnetic data-cursor-badge="NEXT" aria-label="Next slide" @click="nextSlide">
                <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 8h10M9 4l4 4-4 4"/>
                </svg>
              </button>
            </div>

            <img
              :src="currentFeaturedSlide.image"
              :alt="currentFeaturedSlide.title"
              class="featured-hero-img"
              width="1300"
              height="600"
              loading="lazy"
            />

            <div class="featured-caption-overlay">
              <p class="featured-caption-text">
                {{ currentFeaturedSlide.caption }}
              </p>
              <NuxtLink :to="localePath('/works')" class="featured-case-link" data-cursor-badge="CASE">
                <span>View Case Study</span>
                <span aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 8h10M9 4l4 4-4 4"/>
                  </svg>
                </span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Divider with Crosshairs -->
      <div class="hairline-divider" aria-hidden="true">
        <span class="divider-cross cross-left">+</span>
        <span class="divider-cross cross-mid">+</span>
        <span class="divider-cross cross-right">+</span>
      </div>

      <!-- ── ROW 3: Interactive Projects Table ─────────────────────────────── -->
      <div class="band-row band-table">
        <div class="band-rail rail-empty" aria-hidden="true" />

        <div class="band-main projects-table-block" data-projects-table>
            <div class="table-header-row" aria-hidden="true">
              <span class="th-company">COMPANY</span>
              <span class="th-service">SERVICE</span>
              <span class="th-year">YEAR</span>
              <span class="th-timeline">TIMELINE</span>
            </div>

            <div class="table-rows-list">
              <div
                v-for="row in tableProjects"
                :key="row.id"
                class="project-table-row"
                :class="{ 'is-active': activeRows.has(row.id) }"
                data-cursor-badge="PREVIEW"
                @click="toggleRow(row.id)"
                @mouseenter="onRowEnter(row)"
                @mouseleave="onRowLeave"
              >
                <div class="row-content">
                  <span class="td-company">{{ row.company }}</span>
                  <span class="td-service">{{ row.service }}</span>
                  <span class="td-year">{{ row.year }}</span>
                  <span class="td-timeline">{{ row.timeline }}</span>
                </div>
                <div class="row-preview-collapse" :class="{ 'is-open': activeRows.has(row.id) }">
                  <div class="row-preview-inner">
                    <div class="row-preview-banner">
                      <img
                        :src="row.image"
                        :alt="`${row.company} project banner`"
                        class="row-banner-img"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Floating Interactive Cursor Preview Card (Desktop) -->
            <div
              class="floating-project-card"
              :class="{ 'is-visible': hoveredRow !== null }"
              data-floating-project-card
              aria-hidden="true"
            >
              <div class="floating-card-inner">
                <img
                  v-if="hoveredRow"
                  :src="hoveredRow.image"
                  :alt="hoveredRow.company"
                  class="floating-card-img"
                />
                <div class="floating-card-meta">
                  <span class="floating-card-company">{{ hoveredRow?.company }}</span>
                  <span class="floating-card-service">{{ hoveredRow?.service }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      <!-- Bottom Crosshairs -->
      <span class="grid-cross cross--bl" aria-hidden="true">+</span>
      <span class="grid-cross cross--br" aria-hidden="true">+</span>
    </div>
  </section>
</template>

<style scoped>
/* ── Canvas & Frame ───────────────────────────────────────────────────────── */
.projects-showcase-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: 0 1rem;
  overflow: hidden;
  isolation: isolate;
}

@media (min-width: 640px) {
  .projects-showcase-section {
    padding: 0 1.5rem;
  }
}

.projects-container {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  border-left: 1px solid rgba(255, 255, 255, 0.08);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background-color: rgba(7, 8, 11, 0.78);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

/* ── Crosshairs ───────────────────────────────────────────────────────────── */
.grid-cross {
  position: absolute;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 13px;
  line-height: 1;
  color: rgba(255, 255, 255, 0.35);
  pointer-events: none;
  z-index: 10;
  user-select: none;
}

.cross--tl { top: -7px; left: -5px; }
.cross--tr { top: -7px; right: -5px; }
.cross--bl { bottom: -7px; left: -5px; }
.cross--br { bottom: -7px; right: -5px; }

/* ── Section Dividers ─────────────────────────────────────────────────────── */
.hairline-divider {
  position: relative;
  width: 100%;
  height: 1px;
  background-color: rgba(255, 255, 255, 0.08);
  z-index: 2;
}

.divider-cross {
  position: absolute;
  top: -7px;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 13px;
  line-height: 1;
  color: rgba(255, 255, 255, 0.35);
  user-select: none;
}

.cross-left { left: -5px; }
.cross-mid {
  left: 20%;
  transform: translateX(-50%);
  display: none;
}
.cross-right { right: -5px; }

@media (min-width: 1024px) {
  .cross-mid {
    display: block;
  }
}

/* ── Grid Layout ──────────────────────────────────────────────────────────── */
.band-row {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 1024px) {
  .band-row {
    grid-template-columns: 20% 80%;
  }
}

.band-rail {
  padding: 2rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 1024px) {
  .band-rail {
    padding: 3.5rem 1.5rem;
    border-right: 1px solid rgba(255, 255, 255, 0.08);
    border-bottom: none;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.band-rail.rail-empty {
  display: none;
}

@media (min-width: 1024px) {
  .band-rail.rail-empty {
    display: flex;
    padding: 0;
  }
}

.rail-tag {
  display: inline-flex;
  align-items: center;
}

@media (min-width: 1024px) {
  .rail-tag {
    writing-mode: vertical-lr;
    transform: rotate(180deg);
  }
}

.rail-label {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #94a3b8;
}

/* Right Main Column */
.band-main {
  display: flex;
  flex-direction: column;
  width: 100%;
}

/* Header */
.projects-header-block {
  padding: 2.5rem 1.5rem 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (min-width: 768px) {
  .projects-header-block {
    padding: 3.5rem 3rem 2.5rem 3rem;
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2.5rem;
  }
}

.header-copy {
  max-width: 720px;
}

.projects-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(2rem, 3.8vw, 3.25rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.035em;
  color: #f8f5ec;
  margin: 0 0 1rem 0;
}

.projects-desc {
  font-size: 1rem;
  line-height: 1.6;
  color: #94a3b8;
  margin: 0;
}

/* Clonix Action Button */
.clonix-action-btn {
  display: inline-flex;
  align-items: center;
  background-color: #f8f5ec;
  color: #07080b;
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 0.92rem;
  font-weight: 600;
  padding: 3px 3px 3px 18px;
  border-radius: 4px;
  text-decoration: none;
  transition: all 0.2s ease;
  align-self: flex-start;
  flex-shrink: 0;
}

.clonix-action-btn span:first-child {
  padding-right: 14px;
}

.clonix-action-btn:hover {
  background-color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 4px 20px rgba(255, 255, 255, 0.25);
}

.btn-arrow-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  background-color: #07080b;
  color: #ffffff;
  border-radius: 3px;
  font-size: 0.85rem;
  transition: transform 0.2s ease;
}

.clonix-action-btn:hover .btn-arrow-box {
  transform: translateX(2px);
}

/* ── Featured Project Showcase ────────────────────────────────────────────── */
.featured-project-card {
  padding: 2.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
}

@media (min-width: 768px) {
  .featured-project-card {
    padding: 3.5rem 3rem;
  }
}

.featured-meta-header {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.client-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.client-logo-circle {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background-color: #f8f5ec;
  color: #07080b;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-weight: 700;
  font-size: 0.8rem;
}

.client-name {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.05rem;
  font-weight: 700;
  color: #f8f5ec;
}

.featured-project-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(1.8rem, 3.2vw, 2.75rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: #f8f5ec;
  margin: 0;
}

.featured-specs-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 640px) {
  .featured-specs-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.spec-col {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.spec-label {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.7rem;
  font-weight: 700;
  color: #64748b;
  letter-spacing: 0.08em;
}

.spec-val {
  font-size: 0.88rem;
  color: #cbd5e1;
  line-height: 1.4;
}

/* Featured Media Frame */
.featured-media-frame {
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.6);
  background-color: #0b0f14;
}

.media-nav-arrows {
  position: absolute;
  top: 1.25rem;
  left: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  z-index: 10;
}

.nav-arrow-btn {
  width: 32px;
  height: 32px;
  border-radius: 4px;
  background-color: rgba(7, 8, 11, 0.65);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #f8f5ec;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.nav-arrow-btn:hover {
  background-color: #ffffff;
  color: #07080b;
  border-color: #ffffff;
}

.featured-hero-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 8;
  object-fit: cover;
  display: block;
  will-change: transform;
}

.featured-caption-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 2rem 1.5rem;
  background: linear-gradient(to top, rgba(7, 8, 11, 0.95) 0%, rgba(7, 8, 11, 0.7) 60%, transparent 100%);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (min-width: 768px) {
  .featured-caption-overlay {
    padding: 2.5rem 2.5rem;
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
}

.featured-caption-text {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #cbd5e1;
  max-width: 650px;
  margin: 0;
}

.featured-case-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #f8f5ec;
  text-decoration: none;
  flex-shrink: 0;
  transition: gap 0.2s ease, color 0.2s ease;
}

.featured-case-link:hover {
  gap: 0.75rem;
  color: #ffffff;
}

/* ── Interactive Projects Table ───────────────────────────────────────────── */
.projects-table-block {
  display: flex;
  flex-direction: column;
}

.table-header-row {
  display: none;
  padding: 1.25rem 3rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  font-weight: 700;
  color: #64748b;
  letter-spacing: 0.08em;
}

@media (min-width: 768px) {
  .table-header-row {
    display: grid;
    grid-template-columns: 2fr 2fr 1fr 1fr;
  }
}

.table-rows-list {
  display: flex;
  flex-direction: column;
}

.project-table-row {
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition: background-color 0.2s ease;
  cursor: pointer;
}

.project-table-row:last-child {
  border-bottom: none;
}

.project-table-row:hover,
.project-table-row.is-active {
  background-color: rgba(255, 255, 255, 0.03);
}

.row-content {
  padding: 1.5rem 1.5rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  align-items: center;
}

@media (min-width: 768px) {
  .row-content {
    padding: 1.75rem 3rem;
    grid-template-columns: 2fr 2fr 1fr 1fr;
    gap: 1rem;
  }
}

.td-company {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: #f8f5ec;
  transition: color 0.2s ease;
}

.project-table-row:hover .td-company,
.project-table-row.is-active .td-company {
  color: #ffffff;
}

.td-service {
  font-size: 0.92rem;
  color: #94a3b8;
}

.td-year {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.85rem;
  color: #cbd5e1;
}

.td-timeline {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.85rem;
  color: #94a3b8;
}

.row-preview-collapse {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 380ms cubic-bezier(0.16, 1, 0.3, 1);
}

.row-preview-collapse.is-open {
  grid-template-rows: 1fr;
}

.row-preview-inner {
  overflow: hidden;
  min-height: 0;
}

/* Reveal Banner */
.row-preview-banner {
  padding: 0 1.5rem 1.75rem 1.5rem;
}

@media (min-width: 768px) {
  .row-preview-banner {
    padding: 0 3rem 2rem 3rem;
  }
}

.row-banner-img {
  width: 100%;
  height: auto;
  max-height: 260px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  display: block;
}

/* ── Floating Interactive Project Preview (Desktop) ── */
.floating-project-card {
  position: fixed;
  top: 0;
  left: 0;
  width: 290px;
  height: 185px;
  pointer-events: none;
  z-index: 999;
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.85);
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.15);
  background: #0d1117;
  will-change: transform, opacity;
  transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  display: none;
}

@media (min-width: 1024px) {
  .floating-project-card {
    display: block;
  }
}

.floating-project-card.is-visible {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.floating-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
}

.floating-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.floating-card-meta {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0.65rem 0.85rem;
  background: linear-gradient(to top, rgba(7, 8, 11, 0.95) 0%, rgba(7, 8, 11, 0.6) 70%, transparent 100%);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
}

.floating-card-company {
  font-weight: 700;
  color: #f8f5ec;
}

.floating-card-service {
  color: #a1a1aa;
}
</style>
