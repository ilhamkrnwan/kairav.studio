<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import HairlineDivider from '~/components/common/HairlineDivider.vue'
import AppButton from '~/components/common/AppButton.vue'
import AppBadge from '~/components/common/AppBadge.vue'
import FaqAccordionSection from '~/components/sections/FaqAccordionSection.vue'
import { services } from '~/data/services'
import type { Service } from '~/data/services'

const route = useRoute()
const slug = computed(() => (route.params.slug as string) || '')

const service = computed<Service>(() => {
  const found = services.find((s) => s.id === slug.value)
  return found || services[0]!
})

const related = computed(() => {
  return services.filter((s) => s.id !== service.value.id)
})

const { setPageSeo } = useSeoSchema()

watchEffect(() => {
  setPageSeo({
    title: `${service.value.title} — Technical Specification`,
    description: service.value.summary,
    image: 'https://kairavstudio.com/og-image.jpg',
    type: 'website'
  })
})
</script>

<template>
  <main class="tool-spec-main" :style="{ '--svc-accent': service.accent || '#b6ff5c' }">
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 1. HERO BAND (Dark Blueprint Canvas #07080b)                           -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="tool-hero-section" aria-label="Tool Engineering Specification">
      <div class="tool-container">
        <!-- Blueprint Telemetry Bar -->
        <div class="blueprint-meta-bar" aria-label="Tool Specification Telemetry">
          <div class="blueprint-meta-left">
            <span class="blueprint-mono">STATUS: ACTIVE SPECIFICATION · TOOL ID: {{ service.id.toUpperCase() }} · 2026 ARCHIVE</span>
          </div>
          <div class="blueprint-meta-right">
            <span class="blueprint-mono">STANDARDS: ZERO RUNTIME WASTE · TYPE SAFE · YOGYAKARTA (UTC+7)</span>
          </div>
          <span class="grid-cross cross--tl" aria-hidden="true">+</span>
          <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        </div>

        <div class="band-row hero-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Tool Dossier
            </div>

            <div class="rail-live-badge">
              <span class="w-1.5 h-1.5 rounded-full bg-[#b6ff5c] animate-pulse"></span>
              Flagship Capability
            </div>

            <div class="rating-badge">
              <span class="rating-star" aria-hidden="true">★</span>
              <span class="rating-val">4.9/5.0</span>
              <span class="rating-desc">Client Verification Score</span>
            </div>

            <div class="dossier-card">
              <span class="dossier-label">DELIVERY TIMELINE</span>
              <span class="dossier-val">{{ service.timeline || '2–4 Weeks' }}</span>
              <span class="dossier-desc">Milestone-driven sprint cadence</span>
            </div>

            <div class="dossier-card">
              <span class="dossier-label">MEASURABLE OUTCOME</span>
              <span class="dossier-val font-accent text-[#b6ff5c]">{{ service.metric || service.outcome }}</span>
              <span class="dossier-desc">Strictly verified before sign-off</span>
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main hero-main">
            <div class="tool-meta-top">
              <nav class="tool-breadcrumbs" aria-label="Breadcrumbs">
                <NuxtLink to="/tools">Tools</NuxtLink>
                <span class="crumb-sep">/</span>
                <span class="crumb-current">{{ service.title }}</span>
              </nav>

              <span class="tool-badge-pill">
                {{ service.category.toUpperCase() }}
              </span>
            </div>

            <h1 class="tool-hero-title">
              {{ service.title }}
            </h1>

            <p class="tool-hero-summary">
              {{ service.summary }}
            </p>

            <div class="tool-action-row">
              <AppButton
                :to="`/contact?tool=${service.id}`"
                variant="lime"
                size="lg"
              >
                Inquire This Capability
              </AppButton>
              <AppButton
                to="/tools"
                variant="outline"
                size="lg"
              >
                ← Back to All Tools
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
    <!-- 2. MANDATE & PROBLEM MATRIX (Light Canvas #f8f5ec)                     -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="mandate-section" aria-label="Mandate and Problem Diagnostics">
      <div class="tool-container container-light">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail rail-light">
            <div class="rail-tag rail-tag--dark">
              Diagnostic
            </div>
            <div class="rail-pill">
              Problem & Audience
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main main-light">
            <div class="section-header-wrap">
              <span class="section-eyebrow">01 · STRATEGIC MANDATE</span>
              <h2 class="section-title">What It Solves & Who It's Engineered For.</h2>
              <p class="section-desc">
                Clear boundaries determine product success. Here is exactly what this capability covers and the friction it eliminates.
              </p>
            </div>

            <div class="mandate-cards-grid">
              <!-- What it is -->
              <div class="mandate-card">
                <span class="card-tag">CAPABILITY DEFINITION</span>
                <h3 class="card-title">What It Is</h3>
                <p class="card-body">{{ service.whatItIs }}</p>
              </div>

              <!-- Who it is for -->
              <div class="mandate-card">
                <span class="card-tag">TARGET PARTNER PROFILE</span>
                <h3 class="card-title">Who It's For</h3>
                <p class="card-body">{{ service.whoItsFor }}</p>
              </div>

              <!-- Problem eliminated -->
              <div class="mandate-card card--highlight">
                <span class="card-tag text-red-600">BOTTLENECK ELIMINATED</span>
                <h3 class="card-title">Problem It Solves</h3>
                <p class="card-body">{{ service.problemItSolves || service.problem }}</p>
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
    <!-- 3. SCOPE & ARSENAL BAND (Dark Obsidian #07080b)                        -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="arsenal-section" aria-label="Scope and Arsenal">
      <div class="tool-container">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Deliverables
            </div>
            <div class="rail-live-badge">
              Production Scope
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main">
            <div class="section-header-wrap">
              <span class="section-eyebrow">02 · DELIVERABLES & ARSENAL</span>
              <h2 class="section-title text-light">Documented Deliverables & Tech Stack.</h2>
              <p class="section-desc text-muted">
                Every milestone produces concrete, tangible assets owned 100% by your team upon project handover.
              </p>
            </div>

            <!-- Deliverables List -->
            <div class="deliverables-grid">
              <div
                v-for="(deliv, dIdx) in service.deliverables"
                :key="deliv"
                class="deliverable-item"
              >
                <div class="deliv-num">0{{ dIdx + 1 }}</div>
                <div class="deliv-body">
                  <h4 class="deliv-title">{{ deliv }}</h4>
                  <p class="deliv-desc">Engineered to strict production standards with complete documentation.</p>
                </div>
              </div>
            </div>

            <!-- Tech Stack Row -->
            <div class="tech-stack-card">
              <span class="stack-card-label">PRIMARY ARSENAL & FRAMEWORKS:</span>
              <div class="stack-badges-row">
                <span v-for="st in (service.techStack || service.techDirection)" :key="st" class="stack-badge">
                  {{ st }}
                </span>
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
    <!-- 4. TOOL-SPECIFIC FAQ ACCORDION                                         -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <FaqAccordionSection
      v-if="service.faq?.length"
      tag="Capability FAQ"
      eyebrow="03 · SPECIFICATION DETAILS"
      :title="`Questions Regarding ${service.title}`"
      description="Specific technical and logistical answers for this engineering capability."
      ctaText="Discuss Scoping"
      :ctaHref="`/contact?tool=${service.id}`"
      :items="service.faq"
    />

    <!-- Hairline Divider -->
    <HairlineDivider tone="light" />

    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <!-- 5. ADJACENT TOOLS CATALOG (Dark Obsidian #07080b)                      -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="adjacent-tools-section" aria-label="Adjacent Capabilities">
      <div class="tool-container">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>

        <div class="band-row">
          <!-- Left Rail -->
          <aside class="band-rail">
            <div class="rail-tag">
              Catalog
            </div>
            <div class="rail-live-badge">
              Complementary Tools
            </div>
          </aside>

          <!-- Right Main Stage -->
          <div class="band-main">
            <div class="section-header-wrap">
              <div class="header-split-row">
                <div>
                  <span class="section-eyebrow">04 · EXTEND THE SYSTEM</span>
                  <h2 class="section-title text-light">Pair with Adjacent Capabilities.</h2>
                </div>
                <AppButton to="/tools" variant="outline" size="sm">
                  View Full Toolkit →
                </AppButton>
              </div>
            </div>

            <div class="adjacent-grid">
              <NuxtLink
                v-for="rel in related.slice(0, 3)"
                :key="rel.id"
                :to="`/tools/${rel.id}`"
                class="adjacent-card"
              >
                <span class="adj-category">{{ rel.category }}</span>
                <h3 class="adj-title">{{ rel.title }}</h3>
                <p class="adj-summary">{{ rel.summary }}</p>
                <span class="adj-metric">{{ rel.metric || rel.outcome }}</span>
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
    <!-- 6. BOTTOM CTA BANNER                                                    -->
    <!-- ═══════════════════════════════════════════════════════════════════════ -->
    <section class="tool-cta-section" aria-label="Get in Touch">
      <div class="tool-container">
        <span class="grid-cross cross--tl" aria-hidden="true">+</span>
        <span class="grid-cross cross--tr" aria-hidden="true">+</span>
        <span class="grid-cross cross--bl" aria-hidden="true">+</span>
        <span class="grid-cross cross--br" aria-hidden="true">+</span>

        <div class="cta-inner-box">
          <span class="cta-eyebrow">READY TO DEPLOY {{ service.title.toUpperCase() }}?</span>
          <h2 class="cta-title">
            Let's Engineer Your Production Solution.
          </h2>
          <p class="cta-desc">
            We review requirements, audit bottlenecks, and deliver fixed-scope architectural proposals within 24 hours.
          </p>

          <div class="cta-button-cluster">
            <AppButton
              :to="`/contact?tool=${service.id}`"
              variant="lime"
              size="lg"
            >
              Initiate Project Intake
            </AppButton>
            <AppButton
              to="/tools"
              variant="outline"
              size="lg"
            >
              Explore Other Capabilities
            </AppButton>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.tool-spec-main {
  position: relative;
  width: 100%;
  overflow-x: hidden;
}

.tool-hero-section {
  position: relative;
  background-color: #07080b;
  color: #f8f5ec;
  padding: clamp(5.5rem, 8vw, 7.5rem) 1rem 0 1rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .tool-hero-section {
    padding: clamp(6rem, 8vw, 8rem) 1.5rem 0 1.5rem;
  }
}

.tool-container {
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

.tool-meta-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.tool-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.55);
}

.tool-breadcrumbs a {
  color: #b6ff5c;
}

.tool-badge-pill {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: rgba(182, 255, 92, 0.1);
  border: 1px solid rgba(182, 255, 92, 0.3);
  color: #b6ff5c;
  letter-spacing: 0.08em;
}

.tool-hero-title {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 1.25rem;
}

.tool-hero-summary {
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.6;
  color: rgba(248, 245, 236, 0.75);
  margin-bottom: 2rem;
  max-width: 860px;
}

.tool-action-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

/* ── 2. Mandate Section (Light Canvas) ────────────────────────────────────── */
.mandate-section {
  padding: 0 1rem;
  background: #f8f5ec;
}

@media (min-width: 640px) {
  .mandate-section {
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

.mandate-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .mandate-cards-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.mandate-card {
  padding: 1.75rem;
  background: #ffffff;
  border: 1px solid rgba(7, 8, 11, 0.12);
  border-radius: 4px;
}

.card--highlight {
  border-color: #ef4444;
  background: #fffbfa;
}

.card-tag {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  color: rgba(7, 8, 11, 0.5);
  margin-bottom: 0.75rem;
}

.card-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: #07080b;
  margin-bottom: 0.75rem;
}

.card-body {
  font-size: 0.88rem;
  line-height: 1.55;
  color: rgba(7, 8, 11, 0.75);
}

/* ── 3. Arsenal Section (Dark Canvas) ─────────────────────────────────────── */
.arsenal-section {
  padding: 0 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .arsenal-section {
    padding: 0 1.5rem;
  }
}

.deliverables-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 640px) {
  .deliverables-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.deliverable-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.25rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
}

.deliv-num {
  font-family: var(--font-mono, monospace);
  font-size: 1.15rem;
  font-weight: 700;
  color: #b6ff5c;
  line-height: 1;
}

.deliv-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1rem;
  font-weight: 700;
  color: #f8f5ec;
  margin-bottom: 0.25rem;
}

.deliv-desc {
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.4;
}

.tech-stack-card {
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 4px;
}

.stack-card-label {
  display: block;
  font-family: var(--font-mono, monospace);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.45);
  margin-bottom: 0.75rem;
}

.stack-badges-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.stack-badge {
  padding: 0.35rem 0.75rem;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 4px;
  font-family: var(--font-mono, monospace);
  font-size: 0.78rem;
  color: #b6ff5c;
}

/* ── 5. Adjacent Section (Dark Canvas) ────────────────────────────────────── */
.adjacent-tools-section {
  padding: 0 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .adjacent-tools-section {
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

.adjacent-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .adjacent-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.adjacent-card {
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s ease;
}

.adjacent-card:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: #b6ff5c;
}

.adj-category {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  color: #b6ff5c;
  letter-spacing: 0.08em;
  margin-bottom: 0.5rem;
}

.adj-title {
  font-family: var(--font-heading, sans-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: #f8f5ec;
  margin-bottom: 0.5rem;
}

.adj-summary {
  font-size: 0.8rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 1rem;
}

.adj-metric {
  font-family: var(--font-mono, monospace);
  font-size: 0.72rem;
  color: #b6ff5c;
}

/* ── 6. Bottom CTA Section ────────────────────────────────────────────────── */
.tool-cta-section {
  padding: 0 1rem clamp(4rem, 6vw, 6rem) 1rem;
  background: #07080b;
}

@media (min-width: 640px) {
  .tool-cta-section {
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
