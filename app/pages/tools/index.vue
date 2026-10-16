<script setup lang="ts">
import { ref, computed } from 'vue'
import HairlineDivider from '~/components/common/HairlineDivider.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'
import ServiceCard from '~/components/cards/ServiceCard.vue'
import FaqAccordionSection from '~/components/sections/FaqAccordionSection.vue'
import { services } from '~/data/services'

const { setPageSeo } = useSeoSchema()

setPageSeo({
  title: 'Engineering Toolkit & Flagship Capabilities',
  description: 'Explore Kairav Studio capabilities: high-velocity web experiences, AI automation, SEO/GEO architecture, custom digital systems, and IoT interfaces in Yogyakarta.',
  image: 'https://kairavstudio.com/og-image.jpg'
})

// Filter categories
const activeCategory = ref('all')

const filterCategories = [
  { id: 'all', label: 'All Disciplines', count: services.length },
  { id: 'Web Experiences', label: 'Web Experiences', count: services.filter(s => s.category === 'Web Experiences').length },
  { id: 'Systems & Intelligence', label: 'Systems & Intelligence', count: services.filter(s => s.category === 'Systems & Intelligence').length }
]

const filteredServices = computed(() => {
  if (activeCategory.value === 'all') return services
  return services.filter(s => s.category === activeCategory.value)
})

// 3-Stage Growth & Stage Fit Matrix
const fitStages = [
  {
    stage: 'STAGE 01',
    label: 'Launch & Brand Authority',
    audience: 'Early-stage products, new studios, and ambitious brand relaunches',
    tools: ['Brand Website', 'SEO & GEO Architecture'],
    desc: 'Establish unmistakable visual gravity, flawless Core Web Vitals, and day-one indexation across Google and modern AI engines (ChatGPT, Perplexity, Claude).',
    timeframe: '2–4 Weeks Delivery',
    accent: '#b6ff5c'
  },
  {
    stage: 'STAGE 02',
    label: 'Velocity & System Scale',
    audience: 'Growing businesses facing frontend performance bottlenecks or scaling pains',
    tools: ['Performance Optimization', 'Custom Digital Systems'],
    desc: 'Slash page weight, decouple sluggish monolithic code, and build custom internal portals, SaaS dashboards, and automated client workflows.',
    timeframe: '3–6 Weeks Delivery',
    accent: '#38bdf8'
  },
  {
    stage: 'STAGE 03',
    label: 'Intelligence & Connected Ecosystems',
    audience: 'Teams looking to automate workflows or bridge hardware and mobile clients',
    tools: ['AI Integration', 'Android & IoT Connected Systems'],
    desc: 'Deploy cost-aware prompt caching pipelines, custom vector search, and cross-platform mobile clients with offline-first SQLite synchronization.',
    timeframe: '4–8 Weeks Delivery',
    accent: '#a855f7'
  }
]

// 4-Stage Implementation Protocol
const implementationSteps = [
  {
    num: '01',
    tag: 'Audit & Scoping',
    title: 'Constraint & Telemetry Mapping',
    desc: 'We analyze current payloads, database structures, search indexation health, and user pain points before writing a single line of production code.'
  },
  {
    num: '02',
    tag: 'Architecture',
    title: 'Component & Protocol Design',
    desc: 'We design strictly-typed interfaces, reusable design system tokens, and edge API contracts that establish clean module boundaries.'
  },
  {
    num: '03',
    tag: 'Engineering',
    title: 'High-Velocity Static-First Sprints',
    desc: 'We build with modern frameworks, TypeScript, and edge runtime architectures, providing weekly Loom video demos and private staging branch deployments.'
  },
  {
    num: '04',
    tag: 'Verification',
    title: 'Automated Testing & Full IP Handoff',
    desc: 'Every system undergoes Core Web Vitals audits, accessibility tests, and clean documentation handoffs. You own 100% of your GitHub repository.'
  }
]

// Tools FAQ
const toolsFaqs = [
  {
    q: 'Can we combine multiple capabilities into a single engagement?',
    a: 'Yes. Most clients combine a Brand Website with SEO/GEO Architecture, or pair Performance Optimization with Custom Digital Systems. We tailor the scope to your exact product requirements without billing for unused capabilities.'
  },
  {
    q: 'How do individual /tools differ from full /services?',
    a: 'The /services page presents our broad business engagement models and retainers. This /tools section provides the deep architectural blueprint for each specific capability — detailing technical stacks, deliverables, problems solved, and measurable outcomes.'
  },
  {
    q: 'Can Kairav Studio refactor our existing codebase instead of building from scratch?',
    a: 'Absolutely. Our Performance Optimization and Custom Digital Systems capabilities frequently operate on legacy codebases — auditing bottlenecks, eliminating JavaScript bloat, and modernizing architectures without requiring a high-risk full rebuild.'
  },
  {
    q: 'What technical documentation do we receive upon project delivery?',
    a: 'You receive complete architectural documentation including component usage guides, design tokens, environment configurations, CI/CD deployment instructions, and full API endpoint documentation.'
  }
]
</script>

<template>
  <main class="tools-page-main">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. HERO BAND (Dark Blueprint Canvas #07080b)                           -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="tools-hero-section" aria-label="Tools and Capabilities Overview">
      <div class="tools-container">
        <!-- Top Blueprint Telemetry Bar -->
        <div class="blueprint-meta-bar" aria-hidden="true">
          <div class="blueprint-meta-left">
            <span class="blueprint-mono">DISCIPLINES & TOOLKIT</span>
          </div>
          <div class="blueprint-meta-right">
            <span class="blueprint-mono">6 CORE ARSENALS · YOGYAKARTA (UTC+7)</span>
          </div>
          <span class="grid-cross cross--tl" aria-hidden="true">+</span>
          <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        </div>

        <div class="band-row hero-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Capabilities
            </div>

            <div class="rail-live-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#b6ff5c] animate-pulse"></span>
              Engineering Toolkit
            </div>

            <div class="roster-meta-card">
              <span class="meta-label">CORE DISCIPLINES</span>
              <span class="meta-val">6 Flagship Tools</span>
              <span class="meta-desc">Purpose-built modules targeting specific growth bottlenecks.</span>
            </div>

            <div class="rating-badge">
              <div class="rating-star-box">
                <span class="star-icon">★</span>
                <span class="rating-val">100/100</span>
              </div>
              <span class="rating-sub">Standard Performance Target</span>
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main hero-main">
            <div class="hero-header-wrap">
              <span class="hero-eyebrow">ENGINEERING CAPABILITIES · PRODUCTION BLUEPRINTS</span>
              <h1 class="hero-title">The Engineering Toolkit for Ambitious Products.</h1>
              <p class="hero-desc">
                We do not sell vague hours. Each capability is an isolated, battle-tested system designed to eliminate technical debt, maximize conversion, and establish undeniable digital authority.
              </p>
            </div>

            <!-- Guarantees Strip -->
            <div class="hero-standards-strip">
              <div class="standard-chip">
                <span class="chip-val">Zero Runtime Bloat</span>
                <span class="chip-sub">Every byte serves a documented functional purpose.</span>
              </div>
              <div class="standard-chip">
                <span class="chip-val">Type Safe Handover</span>
                <span class="chip-sub">Strict TypeScript contracts for all data and components.</span>
              </div>
              <div class="standard-chip">
                <span class="chip-val">Day-One Indexation</span>
                <span class="chip-sub">SEO & GEO schemas ready for Google and AI engines.</span>
              </div>
            </div>

            <!-- Action Row -->
            <div class="hero-action-row">
              <AppButton href="#tools-matrix" variant="lime" size="lg">
                Explore All 6 Tools
              </AppButton>
              <AppButton to="/contact" variant="outline" size="lg">
                Discuss Custom Fit
              </AppButton>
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
    <!-- 2. SIX-TOOL ARCHITECTURAL SHOWCASE (Light Canvas #f8f5ec)               -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="tools-matrix-section" id="tools-matrix" aria-label="Tool Catalog">
      <div class="tools-container container-light">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Discipline Filter
            </div>

            <!-- Interactive Category Filter -->
            <div class="category-filters-list">
              <button
                v-for="cat in filterCategories"
                :key="cat.id"
                type="button"
                class="category-filter-btn"
                :class="{ 'is-active': activeCategory === cat.id }"
                @click="activeCategory = cat.id"
              >
                <span class="cat-label">{{ cat.label }}</span>
                <span class="cat-count">{{ cat.count }}</span>
              </button>
            </div>
          </aside>

          <!-- Right Main Grid -->
          <div class="band-main main-light">
            <div class="matrix-header-wrap">
              <span class="matrix-eyebrow">01 · FLAGSHIP CAPABILITIES</span>
              <h2 class="matrix-title">Architectural Tool Catalog.</h2>
              <p class="matrix-desc">
                Select a tool below to view deep technical specifications, deliverables, and architecture blueprints.
              </p>
            </div>

            <div class="tools-cards-grid">
              <div
                v-for="svc in filteredServices"
                :key="svc.id"
                class="tool-card-wrapper"
              >
                <ServiceCard :service="svc" />
                <div class="tool-spec-link-bar">
                  <NuxtLink :to="`/tools/${svc.id}`" class="spec-btn">
                    <span>View Technical Specification</span>
                    <span aria-hidden="true">→</span>
                  </NuxtLink>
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
    <!-- 3. STAGE FIT MATRIX (Dark Obsidian #07080b)                             -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="fit-matrix-section" aria-label="Which Tool Fits Your Stage">
      <div class="tools-container">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Stage Fit
            </div>
            <div class="rail-live-badge">
              Scoping Calibration
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main">
            <div class="matrix-header-wrap">
              <span class="hero-eyebrow">02 · STAGE-BY-STAGE DEPLOYMENT</span>
              <h2 class="matrix-title text-[#f8f5ec]">Which Capability Fits Your Current Bottleneck?</h2>
              <p class="matrix-desc text-white/70">
                You do not need everything at once. We recommend aligning your first engagement with your immediate growth constraint.
              </p>
            </div>

            <div class="fit-stages-grid">
              <div
                v-for="st in fitStages"
                :key="st.stage"
                class="fit-stage-card"
                :style="{ '--stage-accent': st.accent }"
              >
                <div class="stage-card-head">
                  <span class="stage-code">{{ st.stage }}</span>
                  <span class="stage-timeframe">{{ st.timeframe }}</span>
                </div>
                <h3 class="stage-title">{{ st.label }}</h3>
                <span class="stage-audience">{{ st.audience }}</span>
                <p class="stage-desc">{{ st.desc }}</p>

                <div class="stage-tools-box">
                  <span class="tools-label">RECOMMENDED TOOLS:</span>
                  <div class="tools-tags-row">
                    <span v-for="t in st.tools" :key="t" class="stage-tool-pill">
                      {{ t }}
                    </span>
                  </div>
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
    <HairlineDivider tone="dark" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 4. IMPLEMENTATION PROTOCOL (Light Canvas #f8f5ec)                       -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="implementation-section" aria-label="Our Implementation Protocol">
      <div class="tools-container container-light">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Protocol
            </div>
            <div class="rail-pill">
              Execution Cadence
            </div>
          </aside>

          <!-- Right Main Column -->
          <div class="band-main main-light">
            <div class="matrix-header-wrap">
              <span class="matrix-eyebrow">03 · HOW WE BUILD & SHIP</span>
              <h2 class="matrix-title">Structured 4-Stage Delivery Protocol.</h2>
              <p class="matrix-desc">
                From initial constraint mapping to final repository handover, every sprint follows a clear, verifiable cadence.
              </p>
            </div>

            <div class="protocol-grid">
              <div v-for="step in implementationSteps" :key="step.num" class="step-card">
                <div class="step-card-head">
                  <span class="step-num">{{ step.num }}</span>
                  <span class="step-tag">{{ step.tag }}</span>
                </div>
                <h3 class="step-title">{{ step.title }}</h3>
                <p class="step-desc">{{ step.desc }}</p>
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
    <!-- 5. TOOLS FAQ ACCORDION                                                  -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <FaqAccordionSection
      tag="Toolkit FAQ"
      eyebrow="04 · COMMON QUESTIONS"
      title="Everything You Need to Know About Our Capabilities"
      description="Clear answers on combining services, refactoring legacy systems, and ownership handoff."
      ctaText="Ask a Question"
      ctaHref="/contact"
      :items="toolsFaqs"
    />
  </main>
</template>

<style scoped>
.tools-page-main {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

.tools-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .tools-hero-section {
    padding: clamp(6rem, 8vw, 8rem) 1.5rem 0 1.5rem;
  }
}

.tools-container {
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

.blueprint-meta-bar {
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

.roster-meta-card {
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.meta-label {
  font-size: 0.65rem;
  font-family: var(--font-mono, monospace);
  color: rgba(255, 255, 255, 0.45);
  letter-spacing: 0.08em;
}

.meta-val {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.1rem;
  font-weight: 700;
  color: #f8f5ec;
}

.meta-desc {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.55);
}

.rating-badge {
  padding: 0.85rem 1rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 4px;
}

.rating-star-box {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.star-icon {
  color: #b6ff5c;
}

.rating-val {
  font-weight: 700;
  font-size: 1.1rem;
}

.rating-sub {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.5);
}

.band-main {
  padding: 2.25rem 1.5rem;
}

@media (min-width: 640px) {
  .band-main {
    padding: 3rem 2.5rem;
  }
}

.hero-header-wrap {
  max-width: 860px;
}

.hero-eyebrow {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #b6ff5c;
  margin-bottom: 1rem;
}

.hero-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 1.5rem;
}

.hero-desc {
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.6;
  color: rgba(248, 245, 236, 0.75);
  margin-bottom: 2rem;
}

.hero-standards-strip {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.standard-chip {
  padding: 0.85rem 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
}

.chip-val {
  display: block;
  font-family: var(--font-heading, sans-serif);
  font-size: 0.95rem;
  font-weight: 700;
  color: #b6ff5c;
  margin-bottom: 0.25rem;
}

.chip-sub {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.4;
}

.hero-action-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

/* ── 2. Showcase Matrix (Light Canvas) ────────────────────────────────────── */
.tools-matrix-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .tools-matrix-section {
    padding: 0 1.5rem;
  }
}

.category-filters-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.category-filter-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 0.85rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.1);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.82rem;
  font-weight: 600;
  color: #07080b;
}

.category-filter-btn:hover {
  border-color: #07080b;
}

.category-filter-btn.is-active {
  background: #07080b;
  color: #f8f5ec;
  border-color: #07080b;
}

.category-filter-btn.is-active .cat-count {
  background: rgba(255, 255, 255, 0.15);
  color: #b6ff5c;
}

.cat-count {
  font-family: var(--font-mono, monospace);
  font-size: 0.7rem;
  padding: 0.15rem 0.4rem;
  background: #f4f4f5;
  border-radius: 3px;
  color: rgba(7, 8, 11, 0.6);
}

.matrix-header-wrap {
  margin-bottom: 2.5rem;
}

.matrix-eyebrow {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: #16a34a;
  margin-bottom: 0.75rem;
}

.matrix-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.75rem;
}

.matrix-desc {
  font-size: 1rem;
  color: rgba(7, 8, 11, 0.7);
  max-width: 720px;
}

.tools-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .tools-cards-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.tool-card-wrapper {
  display: flex;
  flex-direction: column;
}

.tool-spec-link-bar {
  margin-top: -0.5rem;
  margin-bottom: 1rem;
}

.spec-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.78rem;
  font-weight: 600;
  color: #07080b;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.spec-btn:hover {
  color: #16a34a;
}

/* ── 3. Fit Matrix (Dark Canvas) ─────────────────────────────────────────── */
.fit-matrix-section {
  padding: 0 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .fit-matrix-section {
    padding: 0 1.5rem;
  }
}

.fit-stages-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .fit-stages-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.fit-stage-card {
  padding: 2rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.stage-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.stage-code {
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--stage-accent, #b6ff5c);
  letter-spacing: 0.08em;
}

.stage-timeframe {
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  color: rgba(255, 255, 255, 0.45);
}

.stage-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.35rem;
  font-weight: 700;
  color: #f8f5ec;
  margin-bottom: 0.35rem;
}

.stage-audience {
  font-size: 0.75rem;
  font-style: italic;
  color: rgba(255, 255, 255, 0.55);
  margin-bottom: 1rem;
  display: block;
}

.stage-desc {
  font-size: 0.88rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 1.5rem;
}

.stage-tools-box {
  padding: 1rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 4px;
}

.tools-label {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.62rem;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.4);
  margin-bottom: 0.5rem;
}

.tools-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.stage-tool-pill {
  font-size: 0.72rem;
  font-family: var(--font-mono, monospace);
  padding: 0.25rem 0.5rem;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 3px;
  color: #f8f5ec;
}

/* ── 4. Implementation Protocol ───────────────────────────────────────────── */
.implementation-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .implementation-section {
    padding: 0 1.5rem;
  }
}

.rail-pill {
  font-size: 0.75rem;
  font-family: var(--font-mono, monospace);
  color: rgba(7, 8, 11, 0.5);
}

.protocol-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .protocol-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.step-card {
  padding: 1.5rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.1);
  border-radius: 4px;
}

.step-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.step-num {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.5rem;
  font-weight: 800;
  color: #07080b;
}

.step-tag {
  font-family: var(--font-mono, monospace);
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  background: #f4f4f5;
  border-radius: 3px;
  color: rgba(7, 8, 11, 0.7);
}

.step-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.5rem;
}

.step-desc {
  font-size: 0.85rem;
  line-height: 1.55;
  color: rgba(7, 8, 11, 0.7);
}
</style>
