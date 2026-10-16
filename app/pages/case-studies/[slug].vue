<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import HairlineDivider from '~/components/common/HairlineDivider.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'
import { projects } from '~/data/projects'
import type { Project } from '~/data/projects'

const route = useRoute()
const slug = computed(() => (route.params.slug as string) || '')

const project = computed<Project>(() => {
  const found = projects.find((p) => p.slug === slug.value)
  return found || projects[0]!
})

const index = computed(() => {
  return projects.findIndex((p) => p.slug === project.value.slug)
})

const related = computed(() => {
  return projects.filter((p) => p.slug !== project.value.slug)
})

const caseId = computed(() => `CS-${String(index.value + 1).padStart(2, '0')}`)
const projectAccent = computed(() => project.value.accent || '#b6ff5c')

// Rich project metadata lookup with safe defaults
const projectMeta: Record<string, { image: string; timeline: string; metric: string; client: string; categoryLabel: string }> = {
  biolearn: {
    image: '/images/projects/biolearn.avif',
    timeline: '4 Weeks',
    metric: '40+ Visual Modules',
    client: 'BioLearn EdTech',
    categoryLabel: 'Mobile Applications'
  },
  masjidflow: {
    image: '/images/projects/masjidflow.avif',
    timeline: '3 Weeks',
    metric: 'Real-time Approval Flow',
    client: 'MasjidFlow Community',
    categoryLabel: 'Mobile Applications'
  },
  statprov: {
    image: '/images/projects/statprov.avif',
    timeline: '4 Weeks',
    metric: 'Cryptographic Audit Trail',
    client: 'StatProv Research',
    categoryLabel: 'Research & Protocols'
  },
  'sistem-informasi-desa': {
    image: '/images/projects/sistem-informasi-desa.avif',
    timeline: '6 Weeks',
    metric: 'Instant Citizen Portal',
    client: 'Desa Digital Indonesia',
    categoryLabel: 'Web & Portals'
  },
  'kairav-studio-landing-upgrade': {
    image: '/images/projects/kairav-studio-landing-upgrade.avif',
    timeline: '2 Weeks',
    metric: '100/100 Lighthouse Performance',
    client: 'Kairav Studio Internal',
    categoryLabel: 'Systems & Web'
  }
}

const meta = computed(() => {
  return projectMeta[project.value.slug] || {
    image: 'https://framerusercontent.com/images/9zKvRtHkgdsk6GrAEumhiKXosI.png?width=1376&height=768',
    timeline: '3-4 Weeks',
    metric: 'Production Verified',
    client: 'Client Engagement',
    categoryLabel: project.value.type
  }
})

const projectGallery: Record<string, { title: string; image: string; tag: string; metric: string }[]> = {
  'kairav-studio-landing-upgrade': [
    { title: 'Dark Operating Board', image: 'https://framerusercontent.com/images/9zKvRtHkgdsk6GrAEumhiKXosI.png?width=1376&height=768', tag: 'UI TELEMETRY', metric: '60FPS SMOOTH' },
    { title: 'Motion & Parallax Rig', image: 'https://framerusercontent.com/images/Yq4KEmqOVkZqrGpcssu03px94.png?width=1376&height=768', tag: 'GSAP TIMELINE', metric: 'ZERO JANK' },
    { title: 'Static Core Architecture', image: 'https://framerusercontent.com/images/jQ4Hi4oiEduhRH7VSroCWQKfILc.png?width=1376&height=768', tag: 'NUXT 4 ENGINE', metric: '<100MS LOAD' }
  ],
  biolearn: [
    { title: 'Interactive Mobile Quiz', image: 'https://framerusercontent.com/images/2PmXnNCt00qT9vzYVb3QaUnf4zw.png?width=1376&height=768', tag: 'MOBILE UI', metric: '40+ MODULES' },
    { title: 'Learning Curriculum State', image: 'https://framerusercontent.com/images/iixq8RLOqwba1Oy62rZEh6kL4cI.png?width=1376&height=768', tag: 'EXPO RUNTIME', metric: 'ZUSTAND STORE' },
    { title: 'Performance & Offline Sync', image: 'https://framerusercontent.com/images/DSzg39Hm4aY9wgyDlvQ3M0nJ4yw.png?width=1376&height=768', tag: 'OFFLINE FIRST', metric: 'FAST HYDRATION' }
  ],
  masjidflow: [
    { title: 'Community Dashboard View', image: 'https://framerusercontent.com/images/XjlU11jxUwW1F9YareI2KWN9h7U.png?width=1376&height=768', tag: 'COMMUNITY APP', metric: '3-STAGE APPROVAL' },
    { title: 'Role-Based Access Control', image: 'https://framerusercontent.com/images/1Kse6ZxZaIqYjLtJebeRYG2G8s.png?width=1376&height=768', tag: 'AUTH PROTOCOL', metric: 'SECURE JWT' },
    { title: 'Real-time Agenda Schedule', image: 'https://framerusercontent.com/images/ebxeUkq1qqvXG04ito9B2T0yg6A.png?width=1376&height=768', tag: 'AGENDA ENGINE', metric: 'SYNCED CALENDAR' }
  ],
  statprov: [
    { title: 'Statistical Analytics Portal', image: 'https://framerusercontent.com/images/UFrKcEOmaSl26doqir6ihNDhig.png?width=1376&height=768', tag: 'DATA DASHBOARD', metric: '10K+ RECORDS' },
    { title: 'Interactive Data Visualizer', image: 'https://framerusercontent.com/images/dynhmneOOuqyizRngVjQ72c76w.png?width=1376&height=768', tag: 'CHART ENGINE', metric: 'CLIENT CACHED' },
    { title: 'Export Pipeline & Telemetry', image: 'https://framerusercontent.com/images/jQ4Hi4oiEduhRH7VSroCWQKfILc.png?width=1376&height=768', tag: 'API PIPELINE', metric: 'SUB-50MS API' }
  ],
  'sistem-informasi-desa': [
    { title: 'Public Citizen Portal', image: 'https://framerusercontent.com/images/eidAjOUfrcQoUHpfZzJkhQhq904.png?width=1376&height=768', tag: 'PUBLIC PORTAL', metric: 'ACCESSIBLE WCAG' },
    { title: 'Citizen Submission Engine', image: 'https://framerusercontent.com/images/rPuHe16bujQppKTJnkgFk7DPJQ.png?width=1376&height=768', tag: 'DATA INTAKE', metric: 'AUDITED LOGS' },
    { title: 'Village Registry Management', image: 'https://framerusercontent.com/images/1Kse6ZxZaIqYjLtJebeRYG2G8s.png?width=1376&height=768', tag: 'ADMIN CONTROL', metric: 'MODULAR CRUD' }
  ]
}

const { setPageSeo } = useSeoSchema()

watchEffect(() => {
  setPageSeo({
    title: `${project.value.title} — Production Case Study`,
    description: project.value.summary,
    image: meta.value.image,
    type: 'website'
  })
})
</script>

<template>
  <main class="case-study-page" :style="{ '--case-accent': projectAccent }">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. DARK BLUEPRINT HERO (#07080b)                                        -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="case-hero-section" aria-label="Case Study Overview">
      <div class="case-container">
        <!-- Top Telemetry Header Bar -->
        <div class="case-telemetry-bar">
          <div class="telemetry-left">
            <span class="telemetry-text">STATUS: VERIFIED PRODUCTION CASE</span>
            <span class="telemetry-sep">·</span>
            <span class="telemetry-text">ARCHIVE ID: {{ caseId }}</span>
            <span class="telemetry-sep">·</span>
            <span class="telemetry-text">YEAR: {{ project.year }}</span>
          </div>
          <div class="telemetry-right">
            <span class="telemetry-text">CLASSIFICATION: {{ project.type.toUpperCase() }} ARCHITECTURE</span>
            <span class="telemetry-sep">·</span>
            <span class="telemetry-text">YOGYAKARTA (UTC+7)</span>
          </div>
          <span class="grid-cross cross--tl" aria-hidden="true">+</span>
          <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        </div>

        <!-- 24% / 76% Asymmetric Blueprint Band -->
        <div class="band-row">
          <!-- Left Rail: Project Dossier -->
          <aside class="band-rail">
            <div class="rail-tag">
              Case Dossier
            </div>

            <div class="rail-live-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#b6ff5c] animate-pulse"></span>
              Shipped System
            </div>

            <div class="rating-badge">
              <span class="rating-star" aria-hidden="true">★</span>
              <span class="rating-val">4.9</span>
              <span class="rating-desc">Production Sign-off</span>
            </div>

            <div class="dossier-card">
              <span class="dossier-label">CLIENT ENGAGEMENT</span>
              <span class="dossier-val">{{ meta.client }}</span>
              <span class="dossier-desc">{{ meta.categoryLabel }} · {{ meta.timeline }} Sprint</span>
            </div>

            <div class="dossier-card">
              <span class="dossier-label">VERIFIED METRIC</span>
              <span class="dossier-val font-accent text-[#b6ff5c]">{{ meta.metric }}</span>
              <span class="dossier-desc">100% Client-Owned IP & Repository</span>
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main">
            <!-- Breadcrumb & Identifier -->
            <div class="case-meta-top">
              <nav class="case-breadcrumbs" aria-label="Breadcrumbs">
                <NuxtLink to="/works">Works</NuxtLink>
                <span class="crumb-sep">/</span>
                <span class="crumb-cat">{{ meta.categoryLabel }}</span>
                <span class="crumb-sep">/</span>
                <span class="crumb-id">{{ caseId }}</span>
              </nav>

              <span class="case-badge-pill">
                {{ project.type.toUpperCase() }}
              </span>
            </div>

            <!-- Monumental Headline -->
            <h1 class="case-hero-title">
              {{ project.title }}
            </h1>

            <!-- Summary -->
            <p class="case-hero-summary">
              {{ project.summary }}
            </p>

            <!-- Tag Pills Strip -->
            <div class="case-pills-strip">
              <span class="case-pill"># {{ project.type }}</span>
              <span class="case-pill"># {{ project.year }}</span>
              <span v-for="tool in project.stack.slice(0, 3)" :key="tool" class="case-pill">
                # {{ tool }}
              </span>
            </div>

            <!-- Primary Visual Showcase Frame -->
            <div class="case-image-frame">
              <span class="frame-tag">PRIMARY PRODUCTION SURFACE</span>
              <span class="frame-cross cross--tl" aria-hidden="true">+</span>
              <span class="frame-cross cross--tr" aria-hidden="true">+</span>
              <span class="frame-cross cross--bl" aria-hidden="true">+</span>
              <span class="frame-cross cross--br" aria-hidden="true">+</span>
              <img
                :src="meta.image"
                :alt="`${project.title} interface architecture showcase`"
                class="case-hero-img"
                loading="eager"
              />
              <div class="frame-caption">
                <span class="caption-id">{{ caseId }} · UI & SYSTEMS SPEC</span>
                <span class="caption-res">{{ meta.timeline }} BUILD CYCLE · PRODUCTION DEPLOYED</span>
              </div>
            </div>

            <!-- Action Row -->
            <div class="case-action-row">
              <AppButton
                :to="`/contact?type=${encodeURIComponent(project.type)}`"
                variant="lime"
                size="lg"
              >
                Inquire Similar System
              </AppButton>

              <AppButton
                v-if="project.githubUrl"
                :href="project.githubUrl"
                variant="outline"
                size="lg"
                target="_blank"
              >
                GitHub Repository ↗
              </AppButton>

              <AppButton
                v-if="project.liveUrl"
                :href="project.liveUrl"
                variant="outline"
                size="lg"
                target="_blank"
              >
                Live Production ↗
              </AppButton>

              <AppButton
                to="/works"
                variant="ghost"
                size="md"
              >
                ← Back to Selected Works
              </AppButton>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="dark" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 2. CHALLENGE VS SOLUTION MATRIX (Light Canvas #f8f5ec)                  -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="diagnostic-section" aria-label="Problem and Solution Breakdown">
      <div class="case-container container-light">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Diagnostic
            </div>
            <div class="rail-pill">
              Context & Intervention
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main main-light">
            <div class="section-header-wrap">
              <span class="section-eyebrow">01 · STRATEGIC DIAGNOSIS & INTERVENTION</span>
              <h2 class="section-title">The Bottleneck & The Engineering Fix.</h2>
              <p class="section-desc">
                Every project begins by identifying systemic friction points and designing a clean, measurable path to resolution.
              </p>
            </div>

            <!-- Asymmetric Dual Matrix -->
            <div class="diagnostic-grid">
              <!-- Problem Card -->
              <div class="matrix-card card--problem">
                <div class="card-head-pill pill--problem">
                  THE OPERATIONAL BOTTLENECK
                </div>
                <h3 class="matrix-card__title">System Inefficiencies Before Intervention</h3>
                <p class="matrix-card__body">{{ project.problem }}</p>
                <div class="card-footer-box footer-box--problem">
                  <span class="footer-label">ROOT CAUSE IDENTIFIED</span>
                  <p class="footer-text">
                    Lack of structured state management, friction in manual coordination, and absence of focused user workflows.
                  </p>
                </div>
              </div>

              <!-- Solution Card -->
              <div class="matrix-card card--solution">
                <div class="card-head-pill pill--solution">
                  THE ARCHITECTURAL INTERVENTION
                </div>
                <h3 class="matrix-card__title">How We Engineered the Resolution</h3>
                <p class="matrix-card__body">{{ project.solution }}</p>
                <div class="card-footer-box footer-box--solution">
                  <span class="footer-label">DELIVERY VALUE</span>
                  <p class="footer-text">
                    Resilient architecture, clear hierarchy, low latency payloads, and zero dependency bloat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="light" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 3. TECHNICAL ARCHITECTURE & KEY SYSTEMS BAND (Dark Obsidian #07080b)   -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="architecture-section" aria-label="Technical Architecture and Key Features">
      <div class="case-container">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Architecture
            </div>
            <div class="rail-live-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#b6ff5c] animate-pulse"></span>
              Core System Modules
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main">
            <div class="section-header-wrap">
              <span class="section-eyebrow">02 · SYSTEM MODULES & SPECIFICATIONS</span>
              <h2 class="section-title text-light">Engineered for Modularity & Scale.</h2>
              <p class="section-desc text-muted">
                Each subsystem was built with clean separation of concerns, strict typing, and rapid runtime execution.
              </p>
            </div>

            <!-- Feature System Modules Grid -->
            <div class="features-modules-grid">
              <div
                v-for="(feature, fIdx) in project.features"
                :key="feature"
                class="feature-module-card"
              >
                <div class="module-head">
                  <span class="module-num">0{{ fIdx + 1 }}</span>
                  <span class="module-badge">SUBSYSTEM</span>
                </div>
                <h3 class="module-title">{{ feature }}</h3>
                <p class="module-desc">
                  Engineered to isolate operational concerns, reduce runtime errors, and provide predictable client interactions.
                </p>
                <div class="module-status">
                  <span class="status-indicator" aria-hidden="true"></span>
                  <span class="status-text">Integrated & Verified</span>
                </div>
              </div>
            </div>

            <!-- Visual Production Surface Gallery -->
            <div v-if="projectGallery[project.slug]?.length" class="system-gallery-strip">
              <div class="gallery-head">
                <span class="gallery-eyebrow">VERIFIED PRODUCTION SCREENS</span>
                <span class="gallery-meta">ACTIVE DEPLOYMENT INTERFACES</span>
              </div>
              <div class="system-gallery-grid">
                <div
                  v-for="surf in projectGallery[project.slug]"
                  :key="surf.title"
                  class="gallery-surface-card"
                >
                  <div class="surface-img-frame">
                    <span class="surface-tag">{{ surf.tag }}</span>
                    <img
                      :src="surf.image"
                      :alt="`${project.title} - ${surf.title}`"
                      class="surface-img"
                      loading="lazy"
                      width="640"
                      height="360"
                    />
                  </div>
                  <div class="surface-meta-bar">
                    <span class="surface-title">{{ surf.title }}</span>
                    <span class="surface-metric">{{ surf.metric }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Production Arsenal Banner -->
            <div class="tech-arsenal-box">
              <div class="arsenal-top">
                <span class="arsenal-eyebrow">PRODUCTION STACK SELECTION:</span>
                <span class="arsenal-audit">Strictly Typed · Low Latency Runtime</span>
              </div>
              <div class="arsenal-chips-row">
                <span v-for="item in project.stack" :key="item" class="arsenal-chip">
                  {{ item }}
                </span>
              </div>
              <p class="arsenal-rationale">
                Selected strictly on merit: each tool eliminates unnecessary runtime overhead while providing a joyfully typed developer experience.
              </p>
            </div>
          </div>
        </div>

        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="dark" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 4. MEASURABLE RESULTS & VERIFIED VALUE (Light Canvas #f8f5ec)           -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="results-section" aria-label="Measurable Results and Outcomes">
      <div class="case-container container-light">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Verification
            </div>
            <div class="rail-pill">
              Business Impact
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main main-light">
            <div class="section-header-wrap">
              <span class="section-eyebrow">03 · PRODUCTION OUTCOMES & DELIVERABLES</span>
              <h2 class="section-title">Measurable Results & Clean Handover.</h2>
              <p class="section-desc">
                We measure success by durable business outcomes, not just code shipped.
              </p>
            </div>

            <!-- Highlighted Outcome Box -->
            <div class="outcome-highlight-card">
              <div class="outcome-header">
                <span class="outcome-badge">★ VERIFIED OUTCOME SPECIFICATION</span>
                <span class="outcome-metric-pill">{{ meta.metric }}</span>
              </div>
              <h3 class="outcome-title">What Was Delivered & Verified</h3>
              <p class="outcome-body">{{ project.outcome }}</p>
            </div>

            <!-- Split Sub-Dossiers -->
            <div class="handover-grid">
              <!-- Credits Box -->
              <div class="handover-card">
                <div class="handover-card__head">
                  <span class="handover-tag">LEADERSHIP & CRAFT</span>
                  <h4 class="handover-title">Engineering Credits</h4>
                </div>
                <div class="contributors-list">
                  <div
                    v-for="contrib in project.contributors"
                    :key="contrib"
                    class="contributor-item"
                  >
                    <span class="contributor-bullet" aria-hidden="true">›</span>
                    <span class="contributor-name">{{ contrib }}</span>
                    <span class="contributor-role">Core Contributor</span>
                  </div>
                </div>
                <p class="handover-note">
                  Direct senior engineer involvement from start to finish. Zero outsourced handoffs.
                </p>
              </div>

              <!-- Handover & IP Transfer -->
              <div class="handover-card">
                <div class="handover-card__head">
                  <span class="handover-tag">ASSET HANDOVER</span>
                  <h4 class="handover-title">100% IP & Codebase Transfer</h4>
                </div>
                <ul class="transfer-list">
                  <li class="transfer-item">
                    <span class="check-icon" aria-hidden="true">✓</span>
                    <span>Complete private GitHub repository ownership</span>
                  </li>
                  <li class="transfer-item">
                    <span class="check-icon" aria-hidden="true">✓</span>
                    <span>Documented environment variables & CI/CD pipelines</span>
                  </li>
                  <li class="transfer-item">
                    <span class="check-icon" aria-hidden="true">✓</span>
                    <span>Design token system & reusable UI components</span>
                  </li>
                  <li class="transfer-item">
                    <span class="check-icon" aria-hidden="true">✓</span>
                    <span>Zero proprietary licensing fees or vendor lock-in</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="light" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 5. RELATED CASE STUDIES GRID (Dark Obsidian #07080b)                   -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="related-section" aria-label="Other Case Studies">
      <div class="case-container">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Archive
            </div>
            <div class="rail-live-badge">
              More Case Studies
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main">
            <div class="section-header-wrap">
              <div class="header-split-row">
                <div>
                  <span class="section-eyebrow">04 · ARCHIVE & PORTFOLIO</span>
                  <h2 class="section-title text-light">Explore More Shipped Systems.</h2>
                </div>
                <AppButton to="/works" variant="outline" size="sm">
                  View All {{ projects.length }} Works →
                </AppButton>
              </div>
            </div>

            <!-- Related Cards Grid -->
            <div class="related-cards-grid">
              <NuxtLink
                v-for="relProject in related"
                :key="relProject.slug"
                :to="`/case-studies/${relProject.slug}`"
                class="related-case-card"
                :style="{ '--card-accent': relProject.accent || '#b6ff5c' }"
              >
                <div class="related-card-top">
                  <span class="related-card-type">{{ relProject.type }} · {{ relProject.year }}</span>
                  <span class="related-arrow" aria-hidden="true">→</span>
                </div>

                <h3 class="related-card-title">{{ relProject.title }}</h3>
                <p class="related-card-summary">{{ relProject.summary }}</p>

                <div class="related-tags-row">
                  <span v-for="st in relProject.stack.slice(0, 3)" :key="st" class="related-tag-chip">
                    {{ st }}
                  </span>
                </div>
              </NuxtLink>
            </div>
          </div>
        </div>

        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- Hairline Divider -->
    <HairlineDivider tone="dark" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 6. MONUMENTAL BOTTOM CTA BANNER (Dark Obsidian #07080b)                -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="case-cta-section" aria-label="Get in Touch">
      <div class="case-container">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>

        <div class="cta-inner-box">
          <span class="cta-eyebrow">HAVE A SIMILAR SYSTEM TO ARCHITECT?</span>
          <h2 class="cta-title">
            Let's Engineer Your <span class="cta-highlight">{{ project.title }}</span> Alternative.
          </h2>
          <p class="cta-desc">
            Bring the raw concept, the legacy technical debt, or the complex MVP requirements. We will shape it into a high-craft, typed digital product in weeks.
          </p>

          <div class="cta-button-cluster">
            <AppButton
              :to="`/contact?type=${encodeURIComponent(project.type)}`"
              variant="lime"
              size="lg"
            >
              Initiate Project Intake
            </AppButton>
            <AppButton
              to="/works"
              variant="outline"
              size="lg"
            >
              Explore Full Archive
            </AppButton>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.case-study-page {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

.case-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .case-hero-section {
    padding: clamp(6rem, 8vw, 8rem) 1.5rem 0 1.5rem;
  }
}

.case-container {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(7, 8, 11, 0.95);
  z-index: 1;
}

.container-light {
  background: #f8f5ec;
  color: #07080b;
  border-color: rgba(7, 8, 11, 0.12);
}

.grid-cross {
  position: absolute;
  font-family: var(--font-mono, monospace);
  font-size: 1.15rem;
  line-height: 1;
  color: rgba(255, 255, 255, 0.35);
  pointer-events: none;
  user-select: none;
  z-index: 10;
}

.container-light .grid-cross {
  color: rgba(7, 8, 11, 0.3);
}

.cross--tl { top: -0.6rem; left: -0.45rem; }
.cross--tr { top: -0.6rem; right: -0.45rem; }
.cross--bl { bottom: -0.6rem; left: -0.45rem; }
.cross--br { bottom: -0.6rem; right: -0.45rem; }

.case-telemetry-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.5);
}

.telemetry-left,
.telemetry-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.telemetry-sep {
  opacity: 0.4;
}

.band-row {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 900px) {
  .band-row {
    grid-template-columns: 24% 76%;
  }
}

.band-rail {
  padding: 2.25rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

@media (min-width: 900px) {
  .band-rail {
    border-bottom: none;
    border-right: 1px solid rgba(255, 255, 255, 0.08);
  }
}

.rail-light {
  border-color: rgba(7, 8, 11, 0.12) !important;
}

.rail-tag {
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #b6ff5c;
}

.rail-tag--dark {
  color: #07080b !important;
  font-weight: 700;
}

.rail-live-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  background: rgba(182, 255, 92, 0.08);
  border: 1px solid rgba(182, 255, 92, 0.25);
  color: #b6ff5c;
  font-size: 0.72rem;
  font-family: var(--font-mono, monospace);
  letter-spacing: 0.06em;
  width: fit-content;
}

.rating-badge {
  padding: 0.85rem 1rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 4px;
}

.rating-star {
  color: #b6ff5c;
  margin-right: 0.35rem;
}

.rating-val {
  font-weight: 700;
  font-size: 1.1rem;
}

.rating-desc {
  display: block;
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
}

.dossier-card {
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.dossier-label {
  font-size: 0.62rem;
  font-family: var(--font-mono, monospace);
  color: rgba(255, 255, 255, 0.45);
  letter-spacing: 0.08em;
}

.dossier-val {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.05rem;
  font-weight: 700;
  color: #f8f5ec;
}

.dossier-desc {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.55);
}

.band-main {
  padding: 2.25rem 1.5rem;
}

@media (min-width: 640px) {
  .band-main {
    padding: 3rem 2.5rem;
  }
}

.case-meta-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.case-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.55);
}

.case-breadcrumbs a {
  color: #b6ff5c;
}

.case-badge-pill {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: rgba(182, 255, 92, 0.1);
  border: 1px solid rgba(182, 255, 92, 0.3);
  color: #b6ff5c;
  letter-spacing: 0.08em;
}

.case-hero-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 1.25rem;
}

.case-hero-summary {
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.6;
  color: rgba(248, 245, 236, 0.75);
  margin-bottom: 1.75rem;
  max-width: 860px;
}

.case-pills-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2.5rem;
}

.case-pill {
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
  padding: 0.25rem 0.65rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  color: rgba(255, 255, 255, 0.8);
}

.case-image-frame {
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #000000;
  margin-bottom: 2.5rem;
  overflow: hidden;
}

.frame-tag {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: rgba(7, 8, 11, 0.85);
  color: #b6ff5c;
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  padding: 0.25rem 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  z-index: 5;
}

.frame-cross {
  position: absolute;
  font-family: var(--font-mono, monospace);
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.4);
  pointer-events: none;
  z-index: 5;
}

.frame-cross.cross--tl { top: -0.45rem; left: -0.35rem; }
.frame-cross.cross--tr { top: -0.45rem; right: -0.35rem; }
.frame-cross.cross--bl { bottom: -0.45rem; left: -0.35rem; }
.frame-cross.cross--br { bottom: -0.45rem; right: -0.35rem; }

.case-hero-img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.frame-caption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  padding: 0.65rem 1rem;
  background: rgba(7, 8, 11, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  color: rgba(255, 255, 255, 0.6);
}

.case-action-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

/* ── 2. Diagnostic Section (Light Canvas) ─────────────────────────────────── */
.diagnostic-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .diagnostic-section {
    padding: 0 1.5rem;
  }
}

.section-header-wrap {
  margin-bottom: 2.5rem;
}

.section-eyebrow {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #16a34a;
  margin-bottom: 0.75rem;
}

.section-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.75rem;
}

.text-light {
  color: #f8f5ec !important;
}

.text-muted {
  color: rgba(255, 255, 255, 0.65) !important;
}

.section-desc {
  font-size: 1rem;
  color: rgba(7, 8, 11, 0.7);
  max-width: 720px;
}

.diagnostic-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .diagnostic-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.matrix-card {
  padding: 2rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-head-pill {
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.pill--problem {
  color: #dc2626;
}

.pill--solution {
  color: #16a34a;
}

.matrix-card__title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.35rem;
  font-weight: 700;
  color: #07080b;
  margin-bottom: 1rem;
}

.matrix-card__body {
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(7, 8, 11, 0.75);
  margin-bottom: 1.5rem;
}

.card-footer-box {
  padding: 1rem;
  background: #f8f5ec;
  border: 1px solid rgba(7, 8, 11, 0.08);
  border-radius: 4px;
}

.footer-label {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.62rem;
  letter-spacing: 0.08em;
  color: rgba(7, 8, 11, 0.5);
  margin-bottom: 0.35rem;
}

.footer-text {
  font-size: 0.8rem;
  color: rgba(7, 8, 11, 0.7);
  line-height: 1.45;
}

/* ── 3. Architecture Section (Dark Canvas) ────────────────────────────────── */
.architecture-section {
  padding: 0 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .architecture-section {
    padding: 0 1.5rem;
  }
}

.features-modules-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-bottom: 3rem;
}

@media (min-width: 640px) {
  .features-modules-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
}

.feature-module-card {
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.module-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.module-num {
  font-family: var(--font-mono, monospace);
  font-size: 1.15rem;
  font-weight: 700;
  color: #b6ff5c;
}

.module-badge {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  padding: 0.2rem 0.45rem;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 3px;
  color: rgba(255, 255, 255, 0.7);
}

.module-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #f8f5ec;
  margin-bottom: 0.5rem;
}

.module-desc {
  font-size: 0.85rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.65);
  margin-bottom: 1rem;
}

.module-status {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.7rem;
  color: #b6ff5c;
}

.status-indicator {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: #b6ff5c;
}

.system-gallery-strip {
  margin-bottom: 3rem;
}

.gallery-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
}

.gallery-eyebrow {
  color: #b6ff5c;
  letter-spacing: 0.08em;
}

.gallery-meta {
  color: rgba(255, 255, 255, 0.5);
}

.system-gallery-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 768px) {
  .system-gallery-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.gallery-surface-card {
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
  border-radius: 4px;
  overflow: hidden;
}

.surface-img-frame {
  position: relative;
  aspect-ratio: 16 / 9;
}

.surface-tag {
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  background: rgba(7, 8, 11, 0.85);
  color: #b6ff5c;
  font-family: var(--font-mono, monospace);
  font-size: 0.6rem;
  padding: 0.2rem 0.45rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  z-index: 2;
}

.surface-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.surface-meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 0.85rem;
  background: rgba(7, 8, 11, 0.9);
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
}

.surface-title {
  color: #f8f5ec;
  font-weight: 600;
}

.surface-metric {
  color: #b6ff5c;
}

.tech-arsenal-box {
  padding: 1.75rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
}

.arsenal-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
}

.arsenal-eyebrow {
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 0.08em;
}

.arsenal-audit {
  color: #b6ff5c;
}

.arsenal-chips-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.arsenal-chip {
  padding: 0.35rem 0.75rem;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 4px;
  font-family: var(--font-mono, monospace);
  font-size: 0.78rem;
  color: #f8f5ec;
}

.arsenal-rationale {
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.55);
  line-height: 1.5;
}

/* ── 4. Results Section (Light Canvas) ────────────────────────────────────── */
.results-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .results-section {
    padding: 0 1.5rem;
  }
}

.outcome-highlight-card {
  padding: 2rem;
  background: #ffffff;
  border: 2px solid #07080b;
  border-radius: 6px;
  margin-bottom: 2rem;
}

.outcome-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.outcome-badge {
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
  font-weight: 700;
  color: #16a34a;
  letter-spacing: 0.08em;
}

.outcome-metric-pill {
  font-family: var(--font-heading, sans-serif);
  font-size: 0.95rem;
  font-weight: 700;
  padding: 0.35rem 0.85rem;
  background: #07080b;
  color: #b6ff5c;
  border-radius: 9999px;
}

.outcome-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.5rem;
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.75rem;
}

.outcome-body {
  font-size: 1rem;
  line-height: 1.6;
  color: rgba(7, 8, 11, 0.8);
}

.handover-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .handover-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.handover-card {
  padding: 1.75rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 4px;
}

.handover-card__head {
  margin-bottom: 1.25rem;
}

.handover-tag {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  color: rgba(7, 8, 11, 0.45);
}

.handover-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.2rem;
  font-weight: 700;
  color: #07080b;
  margin-top: 0.25rem;
}

.contributors-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.contributor-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.88rem;
}

.contributor-bullet {
  color: #16a34a;
  font-weight: 700;
}

.contributor-name {
  font-weight: 600;
  color: #07080b;
}

.contributor-role {
  font-size: 0.75rem;
  color: rgba(7, 8, 11, 0.5);
  font-family: var(--font-mono, monospace);
}

.handover-note {
  font-size: 0.78rem;
  color: rgba(7, 8, 11, 0.6);
  line-height: 1.45;
  border-top: 1px solid rgba(7, 8, 11, 0.08);
  padding-top: 0.75rem;
}

.transfer-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.transfer-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.85rem;
  color: rgba(7, 8, 11, 0.75);
}

.check-icon {
  color: #16a34a;
  font-weight: 700;
}

/* ── 5. Related Section (Dark Canvas) ─────────────────────────────────────── */
.related-section {
  padding: 0 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .related-section {
    padding: 0 1.5rem;
  }
}

.header-split-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.related-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .related-cards-grid {
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  }
}

.related-case-card {
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.2s ease;
  text-decoration: none;
  color: inherit;
}

.related-case-card:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: var(--card-accent, #b6ff5c);
}

.related-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.related-card-type {
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  color: var(--card-accent, #b6ff5c);
  letter-spacing: 0.06em;
}

.related-arrow {
  color: rgba(255, 255, 255, 0.4);
  transition: transform 0.2s ease;
}

.related-case-card:hover .related-arrow {
  transform: translateX(3px);
  color: #b6ff5c;
}

.related-card-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #f8f5ec;
  margin-bottom: 0.5rem;
}

.related-card-summary {
  font-size: 0.82rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 1rem;
}

.related-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.related-tag-chip {
  font-size: 0.68rem;
  font-family: var(--font-mono, monospace);
  padding: 0.2rem 0.45rem;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 3px;
  color: rgba(255, 255, 255, 0.7);
}

/* ── 6. Bottom CTA Section ────────────────────────────────────────────────── */
.case-cta-section {
  padding: 0 1rem clamp(4rem, 6vw, 6rem) 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .case-cta-section {
    padding: 0 1.5rem clamp(5rem, 6vw, 7rem) 1.5rem;
  }
}

.cta-inner-box {
  padding: clamp(3rem, 6vw, 5rem) 1.5rem;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.cta-eyebrow {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #b6ff5c;
  margin-bottom: 1rem;
}

.cta-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 700;
  line-height: 1.15;
  color: #f8f5ec;
  margin-bottom: 1.25rem;
}

.cta-highlight {
  color: #b6ff5c;
}

.cta-desc {
  font-size: 1.05rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2.25rem;
}

.cta-button-cluster {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}
</style>
