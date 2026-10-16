<script setup lang="ts">
import { ref, computed } from 'vue'
import FaqAccordionSection from '~/components/sections/FaqAccordionSection.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'
import { services } from '~/data/services'

const localePath = useLocalePath()

const { setPageSeo, setFaqSchema } = useSeoSchema()

setPageSeo({
  title: 'Services & Engineering Capabilities',
  description: 'Explore Kairav Studio services: modern brand websites, custom web apps, SEO/GEO architecture, performance engineering, AI automation, and connected systems in Yogyakarta.',
  image: 'https://kairavstudio.com/og-image.jpg'
})

const activeFilter = ref('all')

const filterCategories = [
  { id: 'all', label: 'All Disciplines', count: services.length },
  { id: 'Web Experiences', label: 'Web Experiences', count: services.filter(s => s.category === 'Web Experiences').length },
  { id: 'Systems & Intelligence', label: 'Systems & Intelligence', count: services.filter(s => s.category === 'Systems & Intelligence').length }
]

const filteredServices = computed(() => {
  if (activeFilter.value === 'all') return services
  return services.filter(s => s.category === activeFilter.value)
})

const methodologySteps = [
  {
    num: '01',
    tag: 'Phase 1: Discovery',
    title: 'Audit & Constraint Mapping',
    desc: 'Before writing any code, we analyze your current bottlenecks, business constraints, user friction points, and competitive search landscape.'
  },
  {
    num: '02',
    tag: 'Phase 2: Architecture',
    title: 'Component-First Design System',
    desc: 'We shape clean, accessible visual identities and reusable UI design tokens in code — establishing a consistent design language that scales.'
  },
  {
    num: '03',
    tag: 'Phase 3: Engineering',
    title: 'Static-First High Velocity',
    desc: 'We leverage Nuxt 4, strictly-typed TypeScript, and edge runtime architectures to produce lightning-fast pages that hit perfect Core Web Vitals.'
  },
  {
    num: '04',
    tag: 'Phase 4: Scaling',
    title: 'Measurable Business Outcomes',
    desc: 'We configure conversion analytics, JSON-LD schemas for search engines & AI discovery, and provide clean documentation for effortless team handoff.'
  }
]

const techStacks = [
  {
    category: 'Web & Static Architecture',
    tags: ['Nuxt 4', 'TypeScript', 'Tailwind CSS v4', 'Nuxt UI', 'GSAP', 'Vue 3'],
    desc: 'Zero-JS by default frontend architectures delivering sub-100ms load times and seamless layout animations.'
  },
  {
    category: 'Systems, APIs & Data',
    tags: ['Node.js', 'Python', 'Supabase', 'PostgreSQL', 'SQLite / Prisma'],
    desc: 'Reliable database designs, serverless API endpoints, and clean micro-architectures with strict type safety.'
  },
  {
    category: 'Machine Intelligence & AI',
    tags: ['Claude API', 'Prompt Caching', 'Vector Embeddings', 'Gemini', 'OpenAI'],
    desc: 'Practical, cost-aware AI features, assistant integrations, and automated semantic knowledge bases.'
  },
  {
    category: 'Mobile & Connected Systems',
    tags: ['React Native / Expo', 'Android Native', 'MQTT', 'BLE Protocols'],
    desc: 'Cross-platform mobile apps with local SQLite caching, offline workflows, and real-time device telemetry.'
  }
]

const servicesFaqs = [
  {
    q: 'Can we hire Kairav Studio for a single service or only full-package builds?',
    a: 'You can hire us for any individual capability — whether you only need a Core Web Vitals speed audit, an AI workflow prototype, or a comprehensive end-to-end brand website. Every engagement is scoped clearly with fixed milestones.'
  },
  {
    q: 'How do you price your service engagements?',
    a: 'We offer transparent fixed-cost scopes for well-defined deliverables (such as websites, audits, or MVPs), and monthly engineering retainers for evolving products needing continuous architecture and feature development.'
  },
  {
    q: 'What is your typical turnaround timeline for a brand website vs custom web app?',
    a: 'A focused brand website typically launches in 2 to 4 weeks. Custom web applications, SaaS dashboards, or AI systems typically range from 4 to 8 weeks depending on database complexity and API integrations.'
  },
  {
    q: 'How does communication and reporting work during development?',
    a: 'We are async-first. We provide weekly interactive video walkthroughs (Loom), private staging preview links on every commit, and shared task boards via GitHub / Linear. Direct access to senior engineers without account-manager layers.'
  },
  {
    q: 'Do you provide post-launch maintenance, hosting support, and SEO monitoring?',
    a: 'Yes. Every build includes a 30-day post-launch warranty period. We also offer monthly care retainers covering security updates, performance monitoring, SEO/GEO content expansions, and ongoing improvements.'
  }
]

setFaqSchema(servicesFaqs.map(f => ({ question: f.q, answer: f.a })))
</script>

<template>
  <main class="services-page-main">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. HERO BAND (Dark Blueprint Architecture)                             -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="services-hero-section" aria-label="Services Overview">
      <!-- Background Rotating Watermark -->
      <div class="hero-watermark" aria-hidden="true">
        <svg viewBox="0 0 100 100" fill="none" class="rotor-svg">
          <path
            d="M50 0C50 27.6142 27.6142 50 0 50C27.6142 50 50 72.6142 50 100C50 72.6142 72.6142 50 100 50C72.6142 50 50 27.6142 50 0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div class="services-container">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <!-- Top Blueprint Telemetry Bar -->
        <div class="blueprint-meta-bar" aria-hidden="true">
          <div class="blueprint-meta-left">
            <span class="blueprint-mono">OUR CAPABILITIES</span>
          </div>
          <div class="blueprint-meta-right">
            <span class="blueprint-mono">YOGYAKARTA, ID</span>
          </div>
        </div>

        <div class="band-row hero-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Capabilities
            </div>

            <div class="rail-live-badge">
              Production Ready
            </div>

            <div class="rating-badge">
              <div class="rating-star-box">
                <span class="star-icon">★</span>
                <span class="rating-val">4.9</span>
              </div>
              <span class="rating-sub">50+ Shipped Systems</span>
            </div>

            <div class="rail-spec-box">
              <span class="spec-label">PORTFOLIO DISCIPLINE</span>
              <span class="spec-value">6 Core Capabilities</span>
              <span class="spec-detail">Full lifecycle: design, build, optimize & scale.</span>
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main hero-main">
            <div class="hero-header-wrap">
              <span class="hero-eyebrow">ENGINEERING & ARCHITECTURE · KAIRAV STUDIO</span>
              <h1 class="hero-title">From Brand Flagships to Scalable Systems & Applied AI.</h1>
              <p class="hero-desc">
                We partner with forward-thinking teams to architect high-velocity websites, custom digital platforms, and automated AI workflows. Built with design taste and serious engineering — zero template slop, zero bloat, and sub-100ms page response times by default.
              </p>
            </div>

            <!-- Guarantees & Standards Strip -->
            <div class="hero-standards-strip" aria-label="Engineering Standards">
              <div class="standard-chip">
                <span class="standard-chip__val">&lt; 100ms</span>
                <span class="standard-chip__lbl">Target Page Load</span>
              </div>
              <div class="standard-chip">
                <span class="standard-chip__val">100%</span>
                <span class="standard-chip__lbl">Type-Safe TypeScript</span>
              </div>
              <div class="standard-chip">
                <span class="standard-chip__val">SEO &amp; GEO</span>
                <span class="standard-chip__lbl">AI Search Optimized</span>
              </div>
              <div class="standard-chip">
                <span class="standard-chip__val">Senior</span>
                <span class="standard-chip__lbl">Direct Engineer Access</span>
              </div>
            </div>

            <!-- Filter Chips Bar -->
            <div class="filter-chips-bar" role="tablist" aria-label="Filter services by category">
              <button
                v-for="cat in filterCategories"
                :key="cat.id"
                type="button"
                class="filter-chip"
                :class="{ 'is-active': activeFilter === cat.id }"
                role="tab"
                :aria-selected="activeFilter === cat.id ? 'true' : 'false'"
                @click="activeFilter = cat.id"
              >
                <span>{{ cat.label }}</span>
                <span class="chip-count">{{ cat.count }}</span>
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
    <!-- 2. FLAGSHIP SERVICES SHOWCASE MATRIX (Light Architectural Grid)        -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="services-showcase-section" id="capabilities-matrix" aria-label="Six Core Capabilities">
      <div class="services-container container-light">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl cross-dark" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr cross-dark" aria-hidden="true">+</span>

        <div class="band-row services-list-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-sticky-info">
              <div class="rail-tag rail-tag--dark">
                Service Matrix
              </div>

              <h3 class="rail-info-title">Custom-Architected Solutions</h3>
              <p class="rail-info-desc">
                Every service is delivered with direct senior engineer involvement, transparent milestones, and zero proprietary lock-in.
              </p>

              <div class="rail-metric-box">
                <span class="metric-big-num">100%</span>
                <span class="metric-caption">Static-First Architecture &amp; Zero Bloat Plugins</span>
              </div>

              <div class="rail-action-wrap">
                <AppButton :to="localePath('/contact')" variant="dark">
                  Start a Project
                </AppButton>
              </div>
            </div>
          </aside>

          <!-- Right Main Grid -->
          <div class="band-main main-light services-main-grid">
            <div class="services-header-wrap">
              <h2 class="services-section-title">Six Specialized Engineering Disciplines</h2>
              <p class="services-section-subtitle">
                Explore our core capabilities — from high-velocity Nuxt frontends to resilient custom systems, practical AI integrations, and mobile platforms.
              </p>
            </div>

            <!-- The 6 Architectural Service Cards -->
            <div class="services-cards-grid">
              <article
                v-for="(service, idx) in filteredServices"
                :key="service.id"
                class="service-blueprint-card"
                :style="{ '--svc-accent': service.accent }"
              >
                <!-- Top Image Wrap with Grayscale Hover -->
                <div class="service-card__img-wrap">
                  <img
                    :src="service.image"
                    :alt="service.title"
                    class="service-card__img"
                    loading="lazy"
                    width="640"
                    height="360"
                  />
                  <div class="service-card__img-overlay" />

                  <!-- Floating Icon Badge with inline SVG -->
                  <div
                    class="service-card__icon-float"
                    aria-hidden="true"
                    v-html="service.icon"
                  />
                </div>

                <!-- Card Content -->
                <div class="service-card__content">
                  <div class="service-card__meta">
                    <span class="service-card__index">0{{ idx + 1 }} / SERVICE</span>
                    <span class="service-card__category-badge">{{ service.category }}</span>
                  </div>

                  <h3 class="service-card__title">
                    <NuxtLink :to="localePath(`/tools/${service.id}`)" class="service-card__title-link">
                      {{ service.title }}
                    </NuxtLink>
                  </h3>

                  <p class="service-card__summary">{{ service.summary }}</p>

                  <div class="service-card__who">
                    <span class="who-label">IDEAL FOR:</span>
                    <p class="who-text">{{ service.detail }}</p>
                  </div>

                  <!-- Deliverables Checklist -->
                  <div class="service-card__deliverables-wrap">
                    <span class="deliverables-heading">KEY DELIVERABLES:</span>
                    <ul class="deliverables-list">
                      <li
                        v-for="item in service.deliverables"
                        :key="item"
                        class="deliverable-item"
                      >
                        <span class="deliverable-dot" :style="{ background: service.accent || '#4f7d18' }" />
                        <span>{{ item }}</span>
                      </li>
                    </ul>
                  </div>

                  <!-- Tech Stack Chips -->
                  <div class="service-card__stack-wrap">
                    <span
                      v-for="tech in service.techDirection"
                      :key="tech"
                      class="tech-chip"
                    >
                      {{ tech }}
                    </span>
                  </div>

                  <!-- Footer Actions -->
                  <div class="service-card__footer">
                    <NuxtLink :to="localePath(`/tools/${service.id}`)" class="service-explore-link">
                      <span>Explore Full Breakdown</span>
                      <span class="link-arrow" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M3 8h10M9 4l4 4-4 4"/>
                        </svg>
                      </span>
                    </NuxtLink>

                    <NuxtLink :to="localePath('/contact')" class="service-inquire-btn" :title="`Inquire about ${service.title}`">
                      <span>Book Scope</span>
                      <span aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M3 8h10M9 4l4 4-4 4"/>
                        </svg>
                      </span>
                    </NuxtLink>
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
    <!-- 3. OUR 4-PILLAR METHODOLOGY (Light Architectural Band)                  -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="services-methodology-section" aria-label="Our Delivery Methodology">
      <div class="services-container container-light">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl cross-dark" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr cross-dark" aria-hidden="true">+</span>

        <div class="band-row methodology-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              How We Build
            </div>
            <div class="rail-pill">
              Engineering Standards
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main main-light">
            <div class="methodology-header">
              <h2 class="methodology-section-title">Not Overly Salesy. Just Useful, Clear, and Built to Last.</h2>
              <p class="methodology-section-desc">
                We replace guesswork and heavy frameworks with pragmatic engineering, component-first design, and rigorous performance budgets.
              </p>
            </div>

            <div class="methodology-cards-grid">
              <div
                v-for="step in methodologySteps"
                :key="step.num"
                class="methodology-card"
              >
                <div class="methodology-card-head">
                  <span class="methodology-number">{{ step.num }}</span>
                  <span class="methodology-tag">{{ step.tag }}</span>
                </div>
                <h3 class="methodology-title">{{ step.title }}</h3>
                <p class="methodology-desc">{{ step.desc }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl cross-dark" aria-hidden="true">+</span>
        <span class="grid-cross cross--br cross-dark" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 4. TECHNOLOGY & PROTOCOLS MATRIX (Dark Obsidian Blueprint Canvas)      -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="services-tech-section" aria-label="Technology and Protocols">
      <div class="services-container">
        <!-- Corner Crosshairs -->
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row tech-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Stack &amp; Protocols
            </div>
            <div class="rail-live-badge">
              Vetted Technologies
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main">
            <div class="tech-header-wrap">
              <h2 class="tech-section-title">Modern, Resilient, and Strictly Vetted Technologies</h2>
              <p class="tech-section-desc">
                We select the right tool for the job — minimizing bundle sizes, eliminating fragile dependencies, and preventing proprietary vendor lock-in.
              </p>
            </div>

            <div class="tech-stacks-grid">
              <div
                v-for="stack in techStacks"
                :key="stack.category"
                class="tech-stack-card"
              >
                <h3 class="stack-category-title">{{ stack.category }}</h3>
                <p class="stack-desc">{{ stack.desc }}</p>
                <div class="stack-tags-row">
                  <span
                    v-for="tag in stack.tags"
                    :key="tag"
                    class="stack-tag-chip"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Corner Crosshairs -->
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 5. SERVICES FAQ ACCORDION (Light Canvas)                                -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <FaqAccordionSection
      tag="Services FAQ"
      eyebrow="CLIENT FAQ · KAIRAV STUDIO"
      title="Got Questions About Scope, Sprints, or Collaboration?"
      description="Clear, straightforward answers about how we engage, quote projects, and support digital systems."
      cta-text="Schedule Consultation"
      cta-href="/contact"
      :items="servicesFaqs"
    />
  </main>
</template>

<style scoped>
.services-page-main {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

/* Hero Section */
.services-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .services-hero-section {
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

.services-container {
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

/* Blueprint Meta Bar */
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
}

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

.hero-header-wrap, .services-header-wrap, .methodology-header, .tech-header-wrap {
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

.hero-title, .services-section-title, .methodology-section-title, .tech-section-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: clamp(2rem, 3.8vw, 3.5rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.035em;
  color: #f8f5ec;
  margin: 0;
}

.services-section-title, .methodology-section-title { color: #071415; }

.hero-desc, .services-section-subtitle, .methodology-section-desc, .tech-section-desc {
  font-size: 1.05rem;
  line-height: 1.65;
  color: #94a3b8;
  margin: 0;
}

.services-section-subtitle, .methodology-section-desc { color: #4a5658; }

.hero-standards-strip {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
  padding: 1.5rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

@media (min-width: 1024px) {
  .hero-standards-strip { grid-template-columns: repeat(4, 1fr); }
}

.standard-chip { display: flex; flex-direction: column; gap: 0.25rem; }
.standard-chip__val { font-family: var(--font-heading, "Space Grotesk", sans-serif); font-size: 1.15rem; font-weight: 700; color: #b6ff5c; }
.standard-chip__lbl { font-size: 0.8rem; color: #94a3b8; }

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

/* Services Showcase Section */
.services-showcase-section, .services-methodology-section {
  position: relative;
  background-color: #f3f4ef;
  color: #071415;
  padding: 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .services-showcase-section, .services-methodology-section {
    padding: 0 1.5rem;
  }
}

.rail-sticky-info {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.rail-info-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #071415;
  margin: 0;
}

.rail-info-desc {
  font-size: 0.85rem;
  line-height: 1.5;
  color: #556264;
  margin: 0;
}

.rail-metric-box {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem;
  border-left: 2px solid #4f7d18;
  background: rgba(79, 125, 24, 0.05);
}

.metric-big-num {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.75rem;
  font-weight: 700;
  color: #071415;
}

.metric-caption { font-size: 0.75rem; line-height: 1.4; color: #556264; }

/* Service Cards Grid */
.services-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 900px) {
  .services-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.service-blueprint-card {
  position: relative;
  border: 1px solid rgba(7, 20, 21, 0.1);
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(8px);
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.service-blueprint-card:hover {
  border-color: rgba(7, 20, 21, 0.25);
  box-shadow: 0 12px 36px rgba(7, 20, 21, 0.08);
}

.service-card__img-wrap {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #071415;
  overflow: hidden;
}

.service-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.1);
  transition: all 0.5s ease;
}

.service-blueprint-card:hover .service-card__img {
  filter: grayscale(0);
  transform: scale(1.04);
}

.service-card__img-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.65), transparent);
}

.service-card__icon-float {
  position: absolute;
  bottom: 0.75rem;
  right: 0.75rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(7, 20, 21, 0.85);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

.service-card__content {
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
}

.service-card__meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.service-card__index {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.68rem;
  font-weight: 700;
  color: #617072;
}

.service-card__category-badge {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  color: #4f7d18;
  padding: 0.15rem 0.45rem;
  background: rgba(79, 125, 24, 0.08);
  border-radius: 3px;
  font-weight: 600;
}

.service-card__title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.35rem;
  font-weight: 700;
  color: #071415;
  margin: 0;
}

.service-card__title-link {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}

.service-blueprint-card:hover .service-card__title-link {
  color: #4f7d18;
}

.service-card__summary {
  font-size: 0.92rem;
  line-height: 1.6;
  color: #4a5658;
  margin: 0;
}

.service-card__who {
  padding: 0.85rem;
  background: rgba(7, 20, 21, 0.03);
  border-radius: 3px;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.who-label {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.62rem;
  font-weight: 700;
  color: #617072;
  letter-spacing: 0.08em;
}

.who-text {
  font-size: 0.85rem;
  color: #071415;
  margin: 0;
}

.service-card__deliverables-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.deliverables-heading {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  font-weight: 700;
  color: #617072;
  letter-spacing: 0.08em;
}

.deliverables-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.deliverable-item {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #071415;
}

.deliverable-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.service-card__stack-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.5rem;
}

.tech-chip {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.68rem;
  padding: 0.2rem 0.5rem;
  background: rgba(7, 20, 21, 0.05);
  border: 1px solid rgba(7, 20, 21, 0.08);
  border-radius: 3px;
  color: #071415;
}

.service-card__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(7, 20, 21, 0.08);
  margin-top: auto;
}

.service-explore-link {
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

.service-explore-link:hover { color: #4f7d18; }

.service-inquire-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 0.8rem;
  font-weight: 600;
  background: #071415;
  color: #f8f5ec;
  padding: 0.35rem 0.75rem;
  border-radius: 3px;
  text-decoration: none;
  transition: all 0.2s ease;
}

.service-inquire-btn:hover {
  background: #12282a;
}

/* Methodology Section */
.methodology-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .methodology-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .methodology-cards-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.methodology-card {
  padding: 1.75rem;
  border: 1px solid rgba(7, 20, 21, 0.1);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.methodology-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.methodology-number {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 1.25rem;
  font-weight: 700;
  color: #4f7d18;
}

.methodology-tag {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.65rem;
  font-weight: 700;
  color: #071415;
  padding: 0.2rem 0.5rem;
  background: rgba(7, 20, 21, 0.06);
  border-radius: 3px;
}

.methodology-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #071415;
  margin: 0;
}

.methodology-desc {
  font-size: 0.88rem;
  line-height: 1.55;
  color: #556264;
  margin: 0;
}

/* Tech Section */
.services-tech-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .services-tech-section {
    padding: 0 1.5rem;
  }
}

.tech-stacks-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .tech-stacks-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.tech-stack-card {
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stack-category-title {
  font-family: var(--font-heading, "Space Grotesk", sans-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: #f8f5ec;
  margin: 0;
}

.stack-desc {
  font-size: 0.92rem;
  line-height: 1.6;
  color: #94a3b8;
  margin: 0;
  flex: 1;
}

.stack-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.stack-tag-chip {
  font-family: var(--font-mono, "JetBrains Mono", monospace);
  font-size: 0.72rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #f8f5ec;
}
</style>
